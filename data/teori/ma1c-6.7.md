---
id: ma1c-6.7
title: Subtraktion av vektorer
course: Matematik nivå 1c
chapter: Trigonometri
chapterNumber: 6
section: '6.7'
---

# Subtraktion av vektorer

::: formel "Subtraktion av vektorer"
En subtraktion av vektorer skrivs om som en addition enligt

$$
\vec{u} - \vec{v} = \vec{u} + (-\vec{v})
$$

Vi adderar alltså den motsatta vektorn, vilket sedan beräknas med
parallellförflyttning enligt tidigare.
:::

::: exempel "Exempel 1 — Subtrahera vektorer (Grund)"
hjälpmedel: utan
**Figuren visar vektorerna $\vec{u}$ och $\vec{v}$. Rita vektorn
$\vec{w} = \vec{u} - \vec{v}$.**

::: handskrift
typ: subtraheravektorer
:::

::: textlosning
::: figur
<svg viewBox="4 -2 216 128" width="293" height="174" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två vektorer i ett rutnät: u är lång och vågrät åt höger, v är kortare och pekar snett uppåt höger."><line x1="0" y1="0" x2="0" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="22" y1="0" x2="22" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="44" y1="0" x2="44" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="66" y1="0" x2="66" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="88" y1="0" x2="88" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="110" y1="0" x2="110" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="132" y1="0" x2="132" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="154" y1="0" x2="154" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="176" y1="0" x2="176" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="198" y1="0" x2="198" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="220" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="22" x2="220" y2="22" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="44" x2="220" y2="44" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="66" x2="220" y2="66" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="88" x2="220" y2="88" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="110" x2="220" y2="110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="132" x2="220" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="20.0" y1="30.0" x2="190.0" y2="30.0" stroke="#1f2530" stroke-width="2.2" stroke-linecap="butt"/><polygon points="0,0 -10,4.5 -10,-4.5" transform="translate(200.0,30.0) rotate(0.0)" fill="#1f2530"/><text x="110" y="20" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">u</tspan></text><line x1="106.0" y1="6" x2="114.0" y2="6" stroke="#1f2530" stroke-width="1"/><polygon points="117.0,6 113.0,4 113.0,8" fill="#1f2530"/><line x1="80.0" y1="116.0" x2="124.9" y2="71.1" stroke="#1f2530" stroke-width="2.2" stroke-linecap="butt"/><polygon points="0,0 -10,4.5 -10,-4.5" transform="translate(132.0,64.0) rotate(-45.0)" fill="#1f2530"/><text x="84" y="86" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">v</tspan></text><line x1="80.0" y1="72" x2="88.0" y2="72" stroke="#1f2530" stroke-width="1"/><polygon points="91.0,72 87.0,70 87.0,74" fill="#1f2530"/></svg>
:::

Vi skriver om $\vec{w}$ som en addition, det vill säga
$\vec{w} = \vec{u} + (-\vec{v})$. Vi ritar nu $-\vec{v}$, alltså den
motsatta vektorn till $\vec{v}$. Den är lika lång, men motriktad:

::: figur
<svg viewBox="4 -2 216 128" width="293" height="174" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Samma u, men i stället för v är den motsatta vektorn minus v ritad: lika lång som v men riktad snett nedåt vänster."><line x1="0" y1="0" x2="0" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="22" y1="0" x2="22" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="44" y1="0" x2="44" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="66" y1="0" x2="66" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="88" y1="0" x2="88" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="110" y1="0" x2="110" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="132" y1="0" x2="132" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="154" y1="0" x2="154" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="176" y1="0" x2="176" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="198" y1="0" x2="198" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="220" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="22" x2="220" y2="22" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="44" x2="220" y2="44" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="66" x2="220" y2="66" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="88" x2="220" y2="88" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="110" x2="220" y2="110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="132" x2="220" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="20.0" y1="30.0" x2="190.0" y2="30.0" stroke="#1f2530" stroke-width="2.2" stroke-linecap="butt"/><polygon points="0,0 -10,4.5 -10,-4.5" transform="translate(200.0,30.0) rotate(0.0)" fill="#1f2530"/><text x="110" y="20" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">u</tspan></text><line x1="106.0" y1="6" x2="114.0" y2="6" stroke="#1f2530" stroke-width="1"/><polygon points="117.0,6 113.0,4 113.0,8" fill="#1f2530"/><line x1="132.0" y1="64.0" x2="87.1" y2="108.9" stroke="#1f2530" stroke-width="2.2" stroke-linecap="butt"/><polygon points="0,0 -10,4.5 -10,-4.5" transform="translate(80.0,116.0) rotate(135.0)" fill="#1f2530"/><text x="84" y="86" font-size="14" text-anchor="middle" fill="#1f2530">−<tspan font-style="italic">v</tspan></text><line x1="84.0" y1="72" x2="92.0" y2="72" stroke="#1f2530" stroke-width="1"/><polygon points="95.0,72 91.0,70 91.0,74" fill="#1f2530"/></svg>
:::

Sedan parallellförflyttar vi $-\vec{v}$, så att den startar vid spetsen
hos $\vec{u}$:

::: figur
<svg viewBox="4 -2 216 128" width="293" height="174" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Minus v har parallellförflyttats så att den startar vid spetsen av u."><line x1="0" y1="0" x2="0" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="22" y1="0" x2="22" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="44" y1="0" x2="44" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="66" y1="0" x2="66" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="88" y1="0" x2="88" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="110" y1="0" x2="110" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="132" y1="0" x2="132" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="154" y1="0" x2="154" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="176" y1="0" x2="176" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="198" y1="0" x2="198" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="220" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="22" x2="220" y2="22" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="44" x2="220" y2="44" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="66" x2="220" y2="66" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="88" x2="220" y2="88" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="110" x2="220" y2="110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="132" x2="220" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="20.0" y1="30.0" x2="190.0" y2="30.0" stroke="#1f2530" stroke-width="2.2" stroke-linecap="butt"/><polygon points="0,0 -10,4.5 -10,-4.5" transform="translate(200.0,30.0) rotate(0.0)" fill="#1f2530"/><text x="110" y="20" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">u</tspan></text><line x1="106.0" y1="6" x2="114.0" y2="6" stroke="#1f2530" stroke-width="1"/><polygon points="117.0,6 113.0,4 113.0,8" fill="#1f2530"/><line x1="200.0" y1="30.0" x2="155.1" y2="74.9" stroke="#1f2530" stroke-width="2.2" stroke-linecap="butt"/><polygon points="0,0 -10,4.5 -10,-4.5" transform="translate(148.0,82.0) rotate(135.0)" fill="#1f2530"/><text x="196" y="72" font-size="14" text-anchor="middle" fill="#1f2530">−<tspan font-style="italic">v</tspan></text><line x1="196.0" y1="58" x2="204.0" y2="58" stroke="#1f2530" stroke-width="1"/><polygon points="207.0,58 203.0,56 203.0,60" fill="#1f2530"/></svg>
:::

Till sist drar vi den resulterande vektorn $\vec{w}$ från startpunkten
till slutpunkten:

::: figur
<svg viewBox="4 -2 216 128" width="293" height="174" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Resultanten w lika med u minus v är dragen som en blå pil från startpunkten av u till spetsen av minus v."><line x1="0" y1="0" x2="0" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="22" y1="0" x2="22" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="44" y1="0" x2="44" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="66" y1="0" x2="66" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="88" y1="0" x2="88" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="110" y1="0" x2="110" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="132" y1="0" x2="132" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="154" y1="0" x2="154" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="176" y1="0" x2="176" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="198" y1="0" x2="198" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="220" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="22" x2="220" y2="22" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="44" x2="220" y2="44" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="66" x2="220" y2="66" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="88" x2="220" y2="88" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="110" x2="220" y2="110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="132" x2="220" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="20.0" y1="30.0" x2="190.0" y2="30.0" stroke="#1f2530" stroke-width="2.2" stroke-linecap="butt"/><polygon points="0,0 -10,4.5 -10,-4.5" transform="translate(200.0,30.0) rotate(0.0)" fill="#1f2530"/><text x="110" y="20" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">u</tspan></text><line x1="106.0" y1="6" x2="114.0" y2="6" stroke="#1f2530" stroke-width="1"/><polygon points="117.0,6 113.0,4 113.0,8" fill="#1f2530"/><line x1="200.0" y1="30.0" x2="155.1" y2="74.9" stroke="#1f2530" stroke-width="2.2" stroke-linecap="butt"/><polygon points="0,0 -10,4.5 -10,-4.5" transform="translate(148.0,82.0) rotate(135.0)" fill="#1f2530"/><text x="196" y="72" font-size="14" text-anchor="middle" fill="#1f2530">−<tspan font-style="italic">v</tspan></text><line x1="196.0" y1="58" x2="204.0" y2="58" stroke="#1f2530" stroke-width="1"/><polygon points="207.0,58 203.0,56 203.0,60" fill="#1f2530"/><line x1="20.0" y1="30.0" x2="138.7" y2="78.2" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt"/><polygon points="0,0 -10,4.5 -10,-4.5" transform="translate(148.0,82.0) rotate(22.1)" fill="#2563c9"/><text x="80" y="76" font-size="13" text-anchor="middle" fill="#2563c9" transform="rotate(22 80 76)"><tspan font-style="italic">w</tspan> = <tspan font-style="italic">u</tspan> − <tspan font-style="italic">v</tspan></text></svg>
:::
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Subtraktion blir addition"
- $\vec{u} - \vec{v} = \vec{u} + (-\vec{v})$
- Alltså: **vänd på den vektor som ska dras bort** och addera som
  vanligt.
:::

::: sampunkt "Så ritar du"
1. Rita $-\vec{v}$, alltså $\vec{v}$ med **omvänd** riktning.
2. Parallellförflytta den till spetsen av $\vec{u}$.
3. Dra resultanten från $\vec{u}$:s start till den nya spetsen.

::: figur
<svg viewBox="0 10 150 82" width="178" height="97" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Vektorn minus v ar ritad fran spetsen av u. Resultanten u minus v gar fran startpunkten av u till spetsen av minus v."><line x1="14" y1="36" x2="124" y2="36" stroke="#1f2530" stroke-width="2.4" stroke-linecap="butt"/><polygon points="134,36 124,40.5 124,31.5" fill="#1f2530"/><line x1="134" y1="36" x2="91.1" y2="78.9" stroke="#1f2530" stroke-width="2.4" stroke-linecap="butt"/><polygon points="84,86 87.9,75.7 94.3,82.1" fill="#1f2530"/><line x1="14" y1="36" x2="75.9" y2="80.2" stroke="#2563c9" stroke-width="2.6" stroke-linecap="butt"/><polygon points="84,86 73.2,83.8 78.5,76.5" fill="#2563c9"/><text x="69.5" y="26" font-size="16" fill="#1f2530" xml:space="preserve"><tspan font-style="italic">u</tspan></text><line x1="70.2" y1="12.9" x2="78.5" y2="12.9" stroke="#1f2530" stroke-width="1"/><polygon points="81.7,12.9 77.8,10.5 77.8,15.3" fill="#1f2530"/><text x="118" y="72" font-size="16" fill="#1f2530" xml:space="preserve">−<tspan font-style="italic">v</tspan></text><line x1="128.9" y1="58.9" x2="137.3" y2="58.9" stroke="#1f2530" stroke-width="1"/><polygon points="140.5,58.9 136.6,56.5 136.6,61.3" fill="#1f2530"/><text x="5.6" y="78" font-size="16" fill="#2563c9" xml:space="preserve"><tspan font-style="italic">u</tspan> − <tspan font-style="italic">v</tspan></text><line x1="6.3" y1="64.9" x2="14.6" y2="64.9" stroke="#2563c9" stroke-width="1"/><polygon points="17.8,64.9 13.9,62.5 13.9,67.3" fill="#2563c9"/><line x1="34.3" y1="64.9" x2="42.6" y2="64.9" stroke="#2563c9" stroke-width="1"/><polygon points="45.8,64.9 42,62.5 42,67.3" fill="#2563c9"/></svg>
:::
:::

::: sampunkt "Ordningen spelar roll här"
- $\vec{u} - \vec{v}$ och $\vec{v} - \vec{u}$ är **motsatta** vektorer.
- De är lika långa men pekar åt motsatt håll. Läs uppgiften noga.
:::
:::
