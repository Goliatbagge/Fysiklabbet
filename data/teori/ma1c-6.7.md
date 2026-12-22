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
En subtraktion av vektorer skrivs om som en addition:

$$
\vec{u} - \vec{v} = \vec{u} + (-\vec{v})
$$

Att subtrahera $\vec{v}$ är alltså samma sak som att addera den motsatta
vektorn $-\vec{v}$. Additionen görs med polygonmetoden:
parallellförflytta $-\vec{v}$ så att den startar vid spetsen hos $\vec{u}$,
och dra resultanten från startpunkten hos $\vec{u}$ till spetsen hos
$-\vec{v}$.
:::

::: exempel "Exempel 1 — Subtrahera vektorer (Grund)"
hjälpmedel: utan
**Figuren visar vektorerna $\vec{u}$ och $\vec{v}$. Rita vektorn
$\vec{w} = \vec{u} - \vec{v}$.**

::: figur
<svg viewBox="-4 -4 250 140" width="338" height="189" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två vektorer i ett rutnät: u pekar sex rutor åt höger, och v pekar två rutor åt höger och tre uppåt."><line x1="0" y1="0" x2="0" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="22" y1="0" x2="22" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="44" y1="0" x2="44" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="66" y1="0" x2="66" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="88" y1="0" x2="88" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="110" y1="0" x2="110" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="132" y1="0" x2="132" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="154" y1="0" x2="154" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="176" y1="0" x2="176" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="198" y1="0" x2="198" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="242" y1="0" x2="242" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="242" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="22" x2="242" y2="22" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="44" x2="242" y2="44" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="66" x2="242" y2="66" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="88" x2="242" y2="88" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="110" x2="242" y2="110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="132" x2="242" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="22" y1="22" x2="144" y2="22" stroke="#1f2530" stroke-width="2.4" stroke-linecap="butt"/><polygon points="0,0 -10,4.5 -10,-4.5" transform="translate(154,22) rotate(0)" fill="#1f2530"/><text x="84" y="16" font-size="14" fill="#1f2530" xml:space="preserve"><tspan font-style="italic">u</tspan></text><line x1="83.8" y1="3.5" x2="91.8" y2="3.5" stroke="#1f2530" stroke-width="1"/><polygon points="94.8,3.5 90.8,1.5 90.8,5.5" fill="#1f2530"/><line x1="176" y1="110" x2="214.5" y2="52.3" stroke="#1f2530" stroke-width="2.4" stroke-linecap="butt"/><polygon points="0,0 -10,4.5 -10,-4.5" transform="translate(220,44) rotate(-56.3)" fill="#1f2530"/><text x="178.6" y="72" font-size="14" fill="#1f2530" xml:space="preserve"><tspan font-style="italic">v</tspan></text><line x1="177.8" y1="59.5" x2="185.8" y2="59.5" stroke="#1f2530" stroke-width="1"/><polygon points="188.8,59.5 184.8,57.5 184.8,61.5" fill="#1f2530"/></svg>
:::

::: handskrift
typ: subtraheravektorer
:::

::: textlosning
Vi skriver om subtraktionen som en addition:

$$
\vec{w} = \vec{u} - \vec{v} = \vec{u} + (-\vec{v})
$$

Vi ritar den motsatta vektorn $-\vec{v}$. Den är lika lång som $\vec{v}$
men pekar åt motsatt håll:

::: figur
<svg viewBox="-4 -4 250 140" width="338" height="189" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Vektorn u är oförändrad. I stället för v är den motsatta vektorn −v ritad: den är lika lång som v men pekar två rutor åt vänster och tre nedåt."><line x1="0" y1="0" x2="0" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="22" y1="0" x2="22" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="44" y1="0" x2="44" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="66" y1="0" x2="66" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="88" y1="0" x2="88" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="110" y1="0" x2="110" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="132" y1="0" x2="132" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="154" y1="0" x2="154" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="176" y1="0" x2="176" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="198" y1="0" x2="198" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="242" y1="0" x2="242" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="242" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="22" x2="242" y2="22" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="44" x2="242" y2="44" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="66" x2="242" y2="66" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="88" x2="242" y2="88" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="110" x2="242" y2="110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="132" x2="242" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="22" y1="22" x2="144" y2="22" stroke="#1f2530" stroke-width="2.4" stroke-linecap="butt"/><polygon points="0,0 -10,4.5 -10,-4.5" transform="translate(154,22) rotate(0)" fill="#1f2530"/><text x="84" y="16" font-size="14" fill="#1f2530" xml:space="preserve"><tspan font-style="italic">u</tspan></text><line x1="83.8" y1="3.5" x2="91.8" y2="3.5" stroke="#1f2530" stroke-width="1"/><polygon points="94.8,3.5 90.8,1.5 90.8,5.5" fill="#1f2530"/><line x1="220" y1="44" x2="181.5" y2="101.7" stroke="#1f2530" stroke-width="2.4" stroke-linecap="butt"/><polygon points="0,0 -10,4.5 -10,-4.5" transform="translate(176,110) rotate(123.7)" fill="#1f2530"/><text x="169.9" y="72" font-size="14" fill="#1f2530" xml:space="preserve">−<tspan font-style="italic">v</tspan></text><line x1="178.6" y1="59.5" x2="186.6" y2="59.5" stroke="#1f2530" stroke-width="1"/><polygon points="189.6,59.5 185.6,57.5 185.6,61.5" fill="#1f2530"/></svg>
:::

Sedan parallellförflyttar vi $-\vec{v}$ så att den startar vid spetsen hos
$\vec{u}$. Till sist drar vi resultanten $\vec{w}$ från startpunkten hos
$\vec{u}$ till spetsen hos $-\vec{v}$:

::: figur
<svg viewBox="-4 -4 184 118" width="248" height="159" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Vektorn −v har parallellförflyttats så att den startar vid spetsen hos u. Resultanten w = u − v är ritad som en röd pil från startpunkten hos u till spetsen hos −v. Den pekar fyra rutor åt höger och tre nedåt."><line x1="0" y1="0" x2="0" y2="110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="22" y1="0" x2="22" y2="110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="44" y1="0" x2="44" y2="110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="66" y1="0" x2="66" y2="110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="88" y1="0" x2="88" y2="110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="110" y1="0" x2="110" y2="110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="132" y1="0" x2="132" y2="110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="154" y1="0" x2="154" y2="110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="176" y1="0" x2="176" y2="110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="176" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="22" x2="176" y2="22" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="44" x2="176" y2="44" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="66" x2="176" y2="66" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="88" x2="176" y2="88" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="110" x2="176" y2="110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="22" y1="22" x2="144" y2="22" stroke="#1f2530" stroke-width="2.4" stroke-linecap="butt"/><polygon points="0,0 -10,4.5 -10,-4.5" transform="translate(154,22) rotate(0)" fill="#1f2530"/><text x="84" y="16" font-size="14" fill="#1f2530" xml:space="preserve"><tspan font-style="italic">u</tspan></text><line x1="83.8" y1="3.5" x2="91.8" y2="3.5" stroke="#1f2530" stroke-width="1"/><polygon points="94.8,3.5 90.8,1.5 90.8,5.5" fill="#1f2530"/><line x1="154" y1="22" x2="115.5" y2="79.7" stroke="#1f2530" stroke-width="2.4" stroke-linecap="butt"/><polygon points="0,0 -10,4.5 -10,-4.5" transform="translate(110,88) rotate(123.7)" fill="#1f2530"/><text x="141.9" y="64" font-size="14" fill="#1f2530" xml:space="preserve">−<tspan font-style="italic">v</tspan></text><line x1="150.6" y1="51.5" x2="158.6" y2="51.5" stroke="#1f2530" stroke-width="1"/><polygon points="161.6,51.5 157.6,49.5 157.6,53.5" fill="#1f2530"/><line x1="22" y1="22" x2="102" y2="82" stroke="#c8324a" stroke-width="2.4" stroke-linecap="butt"/><polygon points="0,0 -10,4.5 -10,-4.5" transform="translate(110,88) rotate(36.9)" fill="#c8324a"/><text x="12.4" y="80" font-size="14" fill="#c8324a" xml:space="preserve"><tspan font-style="italic">w</tspan> = <tspan font-style="italic">u</tspan> − <tspan font-style="italic">v</tspan></text><line x1="13.2" y1="67.5" x2="21.2" y2="67.5" stroke="#c8324a" stroke-width="1"/><polygon points="24.2,67.5 20.2,65.5 20.2,69.5" fill="#c8324a"/><line x1="39.5" y1="67.5" x2="47.5" y2="67.5" stroke="#c8324a" stroke-width="1"/><polygon points="50.5,67.5 46.5,65.5 46.5,69.5" fill="#c8324a"/><line x1="64.1" y1="67.5" x2="72.1" y2="67.5" stroke="#c8324a" stroke-width="1"/><polygon points="75.1,67.5 71.1,65.5 71.1,69.5" fill="#c8324a"/></svg>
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
<svg viewBox="0 10 150 82" width="178" height="97" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Vektorn minus v är ritad från spetsen av u. Resultanten u minus v går från startpunkten av u till spetsen av minus v."><line x1="14" y1="36" x2="124" y2="36" stroke="#1f2530" stroke-width="2.4" stroke-linecap="butt"/><polygon points="134,36 124,40.5 124,31.5" fill="#1f2530"/><line x1="134" y1="36" x2="91.1" y2="78.9" stroke="#1f2530" stroke-width="2.4" stroke-linecap="butt"/><polygon points="84,86 87.9,75.7 94.3,82.1" fill="#1f2530"/><line x1="14" y1="36" x2="75.9" y2="80.2" stroke="#2563c9" stroke-width="2.6" stroke-linecap="butt"/><polygon points="84,86 73.2,83.8 78.5,76.5" fill="#2563c9"/><text x="69.5" y="26" font-size="16" fill="#1f2530" xml:space="preserve"><tspan font-style="italic">u</tspan></text><line x1="70.2" y1="12.9" x2="78.5" y2="12.9" stroke="#1f2530" stroke-width="1"/><polygon points="81.7,12.9 77.8,10.5 77.8,15.3" fill="#1f2530"/><text x="118" y="72" font-size="16" fill="#1f2530" xml:space="preserve">−<tspan font-style="italic">v</tspan></text><line x1="128.9" y1="58.9" x2="137.3" y2="58.9" stroke="#1f2530" stroke-width="1"/><polygon points="140.5,58.9 136.6,56.5 136.6,61.3" fill="#1f2530"/><text x="5.6" y="78" font-size="16" fill="#2563c9" xml:space="preserve"><tspan font-style="italic">u</tspan> − <tspan font-style="italic">v</tspan></text><line x1="6.3" y1="64.9" x2="14.6" y2="64.9" stroke="#2563c9" stroke-width="1"/><polygon points="17.8,64.9 13.9,62.5 13.9,67.3" fill="#2563c9"/><line x1="34.3" y1="64.9" x2="42.6" y2="64.9" stroke="#2563c9" stroke-width="1"/><polygon points="45.8,64.9 42,62.5 42,67.3" fill="#2563c9"/></svg>
:::
:::

::: sampunkt "Ordningen spelar roll här"
- $\vec{u} - \vec{v}$ och $\vec{v} - \vec{u}$ är **motsatta** vektorer.
- De är lika långa men pekar åt motsatt håll. Kontrollera därför vilken
  vektor som ska dras bort.
:::
:::
