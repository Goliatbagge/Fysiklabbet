---
id: ma3c-6.3
title: Trigonometriska ekvationer
course: Matematik fortsättning nivå 1c
chapter: Trigonometri och triangelsatserna
chapterNumber: 6
section: '6.3'
---

# Trigonometriska ekvationer

I enhetscirkeln ger varje vinkel $v$ en punkt med koordinaterna
$(\cos v,\ \sin v)$. Hittills har vi känt vinkeln och bestämt värdet av
sinus eller cosinus. Nu gör vi tvärtom: vi känner värdet och söker vinkeln.

En ekvation där den obekanta vinkeln står i sinus, cosinus eller tangens, som
$\sin v = 0{,}5$, kallas en **trigonometrisk ekvation**.

## Läsa av värden i enhetscirkeln

::: exempel "Exempel 1 — Sinus och cosinus för kvarts och halva varv (Grund)"
hjälpmedel: utan
**Använd enhetscirkeln och bestäm<br>a)&nbsp;$\sin 90^\circ$&emsp;&emsp;b)&nbsp;$\cos 180^\circ$**

::: handskrift
typ: enhetscirkelvarden
:::

::: textlosning
**a)** Vi börjar på den positiva *x*-axeln och vrider $90^\circ$ moturs.
Punkten hamnar högst upp på cirkeln, i $(0, 1)$. Sinus är punktens
*y*-koordinat:

$$
\sin 90^\circ = 1
$$

**Svar:** $1$

**b)** Vi vrider $180^\circ$ moturs. Punkten hamnar längst till vänster på
cirkeln, i $(-1, 0)$. Cosinus är punktens *x*-koordinat:

$$
\cos 180^\circ = -1
$$

**Svar:** $-1$
:::
:::

::: exempel "Exempel 2 — Läs av närmevärden i enhetscirkeln (Grund)"
hjälpmedel: utan
**Använd enhetscirkeln i figuren och bestäm ett närmevärde till<br>a)&nbsp;$\sin 45^\circ$&emsp;&emsp;b)&nbsp;$\cos 220^\circ$**

::: figur
<svg viewBox="2 4 308 302" width="330" height="323" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med gradskala runt cirkeln och en skala med tiondelar längs båda axlarna."><line x1="71.2" y1="92.4" x2="71.2" y2="219.6" stroke="#c9d3df" stroke-width="0.8"/><line x1="92.4" y1="71.2" x2="219.6" y2="71.2" stroke="#c9d3df" stroke-width="0.8"/><line x1="92.4" y1="71.2" x2="92.4" y2="240.8" stroke="#c9d3df" stroke-width="0.8"/><line x1="71.2" y1="92.4" x2="240.8" y2="92.4" stroke="#c9d3df" stroke-width="0.8"/><line x1="113.6" y1="58.8" x2="113.6" y2="253.2" stroke="#c9d3df" stroke-width="0.8"/><line x1="58.8" y1="113.6" x2="253.2" y2="113.6" stroke="#c9d3df" stroke-width="0.8"/><line x1="134.8" y1="52.1" x2="134.8" y2="259.9" stroke="#c9d3df" stroke-width="0.8"/><line x1="52.1" y1="134.8" x2="259.9" y2="134.8" stroke="#c9d3df" stroke-width="0.8"/><line x1="177.2" y1="52.1" x2="177.2" y2="259.9" stroke="#c9d3df" stroke-width="0.8"/><line x1="52.1" y1="177.2" x2="259.9" y2="177.2" stroke="#c9d3df" stroke-width="0.8"/><line x1="198.4" y1="58.8" x2="198.4" y2="253.2" stroke="#c9d3df" stroke-width="0.8"/><line x1="58.8" y1="198.4" x2="253.2" y2="198.4" stroke="#c9d3df" stroke-width="0.8"/><line x1="219.6" y1="71.2" x2="219.6" y2="240.8" stroke="#c9d3df" stroke-width="0.8"/><line x1="71.2" y1="219.6" x2="240.8" y2="219.6" stroke="#c9d3df" stroke-width="0.8"/><line x1="240.8" y1="92.4" x2="240.8" y2="219.6" stroke="#c9d3df" stroke-width="0.8"/><line x1="92.4" y1="240.8" x2="219.6" y2="240.8" stroke="#c9d3df" stroke-width="0.8"/><circle cx="156" cy="156" r="106" fill="none" stroke="#1f2530" stroke-width="1.5"/><line x1="261.6" y1="146.8" x2="265.1" y2="146.5" stroke="#1f2530" stroke-width="0.8"/><line x1="260.4" y1="137.6" x2="266.3" y2="136.6" stroke="#1f2530" stroke-width="1.2"/><line x1="258.4" y1="128.6" x2="261.8" y2="127.7" stroke="#1f2530" stroke-width="0.8"/><line x1="255.6" y1="119.7" x2="261.2" y2="117.7" stroke="#1f2530" stroke-width="1.2"/><line x1="252.1" y1="111.2" x2="255.2" y2="109.7" stroke="#1f2530" stroke-width="0.8"/><line x1="247.8" y1="103" x2="255.6" y2="98.5" stroke="#1f2530" stroke-width="1.2"/><line x1="242.8" y1="95.2" x2="245.7" y2="93.2" stroke="#1f2530" stroke-width="0.8"/><line x1="237.2" y1="87.9" x2="241.8" y2="84" stroke="#1f2530" stroke-width="1.2"/><line x1="231" y1="81" x2="233.4" y2="78.6" stroke="#1f2530" stroke-width="0.8"/><line x1="224.1" y1="74.8" x2="228" y2="70.2" stroke="#1f2530" stroke-width="1.2"/><line x1="216.8" y1="69.2" x2="218.8" y2="66.3" stroke="#1f2530" stroke-width="0.8"/><line x1="209" y1="64.2" x2="213.5" y2="56.4" stroke="#1f2530" stroke-width="1.2"/><line x1="200.8" y1="59.9" x2="202.3" y2="56.8" stroke="#1f2530" stroke-width="0.8"/><line x1="192.3" y1="56.4" x2="194.3" y2="50.8" stroke="#1f2530" stroke-width="1.2"/><line x1="183.4" y1="53.6" x2="184.3" y2="50.2" stroke="#1f2530" stroke-width="0.8"/><line x1="174.4" y1="51.6" x2="175.4" y2="45.7" stroke="#1f2530" stroke-width="1.2"/><line x1="165.2" y1="50.4" x2="165.5" y2="46.9" stroke="#1f2530" stroke-width="0.8"/><line x1="146.8" y1="50.4" x2="146.5" y2="46.9" stroke="#1f2530" stroke-width="0.8"/><line x1="137.6" y1="51.6" x2="136.6" y2="45.7" stroke="#1f2530" stroke-width="1.2"/><line x1="128.6" y1="53.6" x2="127.7" y2="50.2" stroke="#1f2530" stroke-width="0.8"/><line x1="119.7" y1="56.4" x2="117.7" y2="50.8" stroke="#1f2530" stroke-width="1.2"/><line x1="111.2" y1="59.9" x2="109.7" y2="56.8" stroke="#1f2530" stroke-width="0.8"/><line x1="103" y1="64.2" x2="98.5" y2="56.4" stroke="#1f2530" stroke-width="1.2"/><line x1="95.2" y1="69.2" x2="93.2" y2="66.3" stroke="#1f2530" stroke-width="0.8"/><line x1="87.9" y1="74.8" x2="84" y2="70.2" stroke="#1f2530" stroke-width="1.2"/><line x1="81" y1="81" x2="78.6" y2="78.6" stroke="#1f2530" stroke-width="0.8"/><line x1="74.8" y1="87.9" x2="70.2" y2="84" stroke="#1f2530" stroke-width="1.2"/><line x1="69.2" y1="95.2" x2="66.3" y2="93.2" stroke="#1f2530" stroke-width="0.8"/><line x1="64.2" y1="103" x2="56.4" y2="98.5" stroke="#1f2530" stroke-width="1.2"/><line x1="59.9" y1="111.2" x2="56.8" y2="109.7" stroke="#1f2530" stroke-width="0.8"/><line x1="56.4" y1="119.7" x2="50.8" y2="117.7" stroke="#1f2530" stroke-width="1.2"/><line x1="53.6" y1="128.6" x2="50.2" y2="127.7" stroke="#1f2530" stroke-width="0.8"/><line x1="51.6" y1="137.6" x2="45.7" y2="136.6" stroke="#1f2530" stroke-width="1.2"/><line x1="50.4" y1="146.8" x2="46.9" y2="146.5" stroke="#1f2530" stroke-width="0.8"/><line x1="50.4" y1="165.2" x2="46.9" y2="165.5" stroke="#1f2530" stroke-width="0.8"/><line x1="51.6" y1="174.4" x2="45.7" y2="175.4" stroke="#1f2530" stroke-width="1.2"/><line x1="53.6" y1="183.4" x2="50.2" y2="184.3" stroke="#1f2530" stroke-width="0.8"/><line x1="56.4" y1="192.3" x2="50.8" y2="194.3" stroke="#1f2530" stroke-width="1.2"/><line x1="59.9" y1="200.8" x2="56.8" y2="202.3" stroke="#1f2530" stroke-width="0.8"/><line x1="64.2" y1="209" x2="56.4" y2="213.5" stroke="#1f2530" stroke-width="1.2"/><line x1="69.2" y1="216.8" x2="66.3" y2="218.8" stroke="#1f2530" stroke-width="0.8"/><line x1="74.8" y1="224.1" x2="70.2" y2="228" stroke="#1f2530" stroke-width="1.2"/><line x1="81" y1="231" x2="78.6" y2="233.4" stroke="#1f2530" stroke-width="0.8"/><line x1="87.9" y1="237.2" x2="84" y2="241.8" stroke="#1f2530" stroke-width="1.2"/><line x1="95.2" y1="242.8" x2="93.2" y2="245.7" stroke="#1f2530" stroke-width="0.8"/><line x1="103" y1="247.8" x2="98.5" y2="255.6" stroke="#1f2530" stroke-width="1.2"/><line x1="111.2" y1="252.1" x2="109.7" y2="255.2" stroke="#1f2530" stroke-width="0.8"/><line x1="119.7" y1="255.6" x2="117.7" y2="261.2" stroke="#1f2530" stroke-width="1.2"/><line x1="128.6" y1="258.4" x2="127.7" y2="261.8" stroke="#1f2530" stroke-width="0.8"/><line x1="137.6" y1="260.4" x2="136.6" y2="266.3" stroke="#1f2530" stroke-width="1.2"/><line x1="146.8" y1="261.6" x2="146.5" y2="265.1" stroke="#1f2530" stroke-width="0.8"/><line x1="165.2" y1="261.6" x2="165.5" y2="265.1" stroke="#1f2530" stroke-width="0.8"/><line x1="174.4" y1="260.4" x2="175.4" y2="266.3" stroke="#1f2530" stroke-width="1.2"/><line x1="183.4" y1="258.4" x2="184.3" y2="261.8" stroke="#1f2530" stroke-width="0.8"/><line x1="192.3" y1="255.6" x2="194.3" y2="261.2" stroke="#1f2530" stroke-width="1.2"/><line x1="200.8" y1="252.1" x2="202.3" y2="255.2" stroke="#1f2530" stroke-width="0.8"/><line x1="209" y1="247.8" x2="213.5" y2="255.6" stroke="#1f2530" stroke-width="1.2"/><line x1="216.8" y1="242.8" x2="218.8" y2="245.7" stroke="#1f2530" stroke-width="0.8"/><line x1="224.1" y1="237.2" x2="228" y2="241.8" stroke="#1f2530" stroke-width="1.2"/><line x1="231" y1="231" x2="233.4" y2="233.4" stroke="#1f2530" stroke-width="0.8"/><line x1="237.2" y1="224.1" x2="241.8" y2="228" stroke="#1f2530" stroke-width="1.2"/><line x1="242.8" y1="216.8" x2="245.7" y2="218.8" stroke="#1f2530" stroke-width="0.8"/><line x1="247.8" y1="209" x2="255.6" y2="213.5" stroke="#1f2530" stroke-width="1.2"/><line x1="252.1" y1="200.8" x2="255.2" y2="202.3" stroke="#1f2530" stroke-width="0.8"/><line x1="255.6" y1="192.3" x2="261.2" y2="194.3" stroke="#1f2530" stroke-width="1.2"/><line x1="258.4" y1="183.4" x2="261.8" y2="184.3" stroke="#1f2530" stroke-width="0.8"/><line x1="260.4" y1="174.4" x2="266.3" y2="175.4" stroke="#1f2530" stroke-width="1.2"/><line x1="261.6" y1="165.2" x2="265.1" y2="165.5" stroke="#1f2530" stroke-width="0.8"/><line x1="12" y1="156" x2="296" y2="156" stroke="#1f2530" stroke-width="1.4"/><polygon points="304,156 295,151.5 295,160.5" fill="#1f2530"/><line x1="156" y1="300" x2="156" y2="18" stroke="#1f2530" stroke-width="1.4"/><polygon points="156,10 151.5,19 160.5,19" fill="#1f2530"/><line x1="50" y1="151" x2="50" y2="161" stroke="#1f2530" stroke-width="1.1"/><line x1="151" y1="262" x2="161" y2="262" stroke="#1f2530" stroke-width="1.1"/><line x1="60.6" y1="153" x2="60.6" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="251.4" x2="159" y2="251.4" stroke="#1f2530" stroke-width="1.1"/><line x1="71.2" y1="153" x2="71.2" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="240.8" x2="159" y2="240.8" stroke="#1f2530" stroke-width="1.1"/><line x1="81.8" y1="153" x2="81.8" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="230.2" x2="159" y2="230.2" stroke="#1f2530" stroke-width="1.1"/><line x1="92.4" y1="153" x2="92.4" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="219.6" x2="159" y2="219.6" stroke="#1f2530" stroke-width="1.1"/><line x1="103" y1="151" x2="103" y2="161" stroke="#1f2530" stroke-width="1.1"/><line x1="151" y1="209" x2="161" y2="209" stroke="#1f2530" stroke-width="1.1"/><line x1="113.6" y1="153" x2="113.6" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="198.4" x2="159" y2="198.4" stroke="#1f2530" stroke-width="1.1"/><line x1="124.2" y1="153" x2="124.2" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="187.8" x2="159" y2="187.8" stroke="#1f2530" stroke-width="1.1"/><line x1="134.8" y1="153" x2="134.8" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="177.2" x2="159" y2="177.2" stroke="#1f2530" stroke-width="1.1"/><line x1="145.4" y1="153" x2="145.4" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="166.6" x2="159" y2="166.6" stroke="#1f2530" stroke-width="1.1"/><line x1="166.6" y1="153" x2="166.6" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="145.4" x2="159" y2="145.4" stroke="#1f2530" stroke-width="1.1"/><line x1="177.2" y1="153" x2="177.2" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="134.8" x2="159" y2="134.8" stroke="#1f2530" stroke-width="1.1"/><line x1="187.8" y1="153" x2="187.8" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="124.2" x2="159" y2="124.2" stroke="#1f2530" stroke-width="1.1"/><line x1="198.4" y1="153" x2="198.4" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="113.6" x2="159" y2="113.6" stroke="#1f2530" stroke-width="1.1"/><line x1="209" y1="151" x2="209" y2="161" stroke="#1f2530" stroke-width="1.1"/><line x1="151" y1="103" x2="161" y2="103" stroke="#1f2530" stroke-width="1.1"/><line x1="219.6" y1="153" x2="219.6" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="92.4" x2="159" y2="92.4" stroke="#1f2530" stroke-width="1.1"/><line x1="230.2" y1="153" x2="230.2" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="81.8" x2="159" y2="81.8" stroke="#1f2530" stroke-width="1.1"/><line x1="240.8" y1="153" x2="240.8" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="71.2" x2="159" y2="71.2" stroke="#1f2530" stroke-width="1.1"/><line x1="251.4" y1="153" x2="251.4" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="60.6" x2="159" y2="60.6" stroke="#1f2530" stroke-width="1.1"/><line x1="262" y1="151" x2="262" y2="161" stroke="#1f2530" stroke-width="1.1"/><line x1="151" y1="50" x2="161" y2="50" stroke="#1f2530" stroke-width="1.1"/><text x="209" y="177" font-size="18.5" text-anchor="middle" fill="#1f2530">0,5</text><text x="103" y="177" font-size="18.5" text-anchor="middle" fill="#1f2530">−0,5</text><text x="147" y="108" font-size="18.5" text-anchor="end" fill="#1f2530">0,5</text><text x="147" y="214" font-size="18.5" text-anchor="end" fill="#1f2530">−0,5</text><text x="259.1" y="97.5" font-size="18.5" text-anchor="start" fill="#1f2530">30°</text><text x="215.5" y="53.9" font-size="18.5" text-anchor="start" fill="#1f2530">60°</text><text x="96.5" y="53.9" font-size="18.5" text-anchor="end" fill="#1f2530">120°</text><text x="52.9" y="97.5" font-size="18.5" text-anchor="end" fill="#1f2530">150°</text><text x="52.9" y="225.5" font-size="18.5" text-anchor="end" fill="#1f2530">210°</text><text x="96.5" y="269.1" font-size="18.5" text-anchor="end" fill="#1f2530">240°</text><text x="215.5" y="269.1" font-size="18.5" text-anchor="start" fill="#1f2530">300°</text><text x="259.1" y="225.5" font-size="18.5" text-anchor="start" fill="#1f2530">330°</text><text x="271" y="147" font-size="18.5" text-anchor="start" fill="#1f2530">0°</text><text x="163" y="41" font-size="18.5" text-anchor="start" fill="#1f2530">90°</text><text x="43" y="149" font-size="18.5" text-anchor="end" fill="#1f2530">180°</text><text x="163" y="284" font-size="18.5" text-anchor="start" fill="#1f2530">270°</text><text x="300" y="178" font-size="18.5" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="142" y="22" font-size="18.5" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text></svg>
:::

::: handskrift
typ: enhetscirkelnarme
:::

::: textlosning
**a)** Vi markerar punkten vid $45^\circ$ på cirkeln. Sinus är punktens
*y*-koordinat. Vi går vågrätt från punkten till *y*-axeln och läser av
ungefär $0{,}7$.

**Svar:** Cirka $0{,}7$

**b)** Vi markerar punkten vid $220^\circ$. Cosinus är punktens
*x*-koordinat. Vi går lodrätt från punkten till *x*-axeln och läser av
ungefär $-0{,}8$.

**Svar:** Cirka $-0{,}8$
:::
:::

## Från värde till vinkel

Vi söker de vinklar som uppfyller $\sin v = 0{,}5$. Sinus är
*y*-koordinaten, så vi letar efter punkter på cirkeln med *y*-koordinaten
$0{,}5$. De ligger på den vågräta linjen $y = 0{,}5$.

::: figur
<svg viewBox="14 14 298 242" width="349" height="283" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med en vågrät linje vid y = 0,5. Linjen skär cirkeln i två punkter. Vinklarna, räknade moturs från den positiva x-axeln, är 30 grader och 150 grader."><circle cx="150" cy="140" r="92" fill="none" stroke="#1f2530" stroke-width="1.5"/><line x1="40" y1="140" x2="262" y2="140" stroke="#1f2530" stroke-width="1.4"/><polygon points="270,140 261,135.5 261,144.5" fill="#1f2530"/><line x1="150" y1="252" x2="150" y2="26" stroke="#1f2530" stroke-width="1.4"/><polygon points="150,18 145.5,27 154.5,27" fill="#1f2530"/><text x="266" y="160" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="136" y="30" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="58" y1="94" x2="240" y2="94" stroke="#c8324a" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="150" y1="140" x2="229.7" y2="94" stroke="#1f2530" stroke-width="1.8"/><line x1="150" y1="140" x2="70.3" y2="94" stroke="#2563c9" stroke-width="1.8"/><path d="M194,140 A44,44 0 0 0 188.1,118" fill="none" stroke="#1f2530" stroke-width="1.4"/><path d="M174,140 A24,24 0 0 0 129.2,128" fill="none" stroke="#2563c9" stroke-width="1.4"/><text x="213" y="133" font-size="17" text-anchor="middle" fill="#1f2530">30°</text><text x="62" y="84" font-size="17" text-anchor="end" fill="#2563c9">150°</text><circle cx="229.7" cy="94" r="4" fill="#c8324a"/><circle cx="70.3" cy="94" r="4" fill="#c8324a"/><text x="246" y="99" font-size="17" text-anchor="start" fill="#c8324a"><tspan font-style="italic">y</tspan> = 0,5</text></svg>
:::

Linjen skär cirkeln i två punkter. Ekvationen har därför två lösningar mellan
$0^\circ$ och $360^\circ$: $v = 30^\circ$ och $v = 150^\circ$.

I ekvationen $\cos v = 0{,}5$ är det *x*-koordinaten som ska vara $0{,}5$.
Då drar vi den lodräta linjen $x = 0{,}5$.

::: figur
<svg viewBox="34 14 244 242" width="285" height="283" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med en lodrät linje vid x = 0,5. Linjen skär cirkeln i två punkter. Vinklarna, räknade moturs från den positiva x-axeln, är 60 grader och 300 grader."><circle cx="150" cy="140" r="92" fill="none" stroke="#1f2530" stroke-width="1.5"/><line x1="40" y1="140" x2="262" y2="140" stroke="#1f2530" stroke-width="1.4"/><polygon points="270,140 261,135.5 261,144.5" fill="#1f2530"/><line x1="150" y1="252" x2="150" y2="26" stroke="#1f2530" stroke-width="1.4"/><polygon points="150,18 145.5,27 154.5,27" fill="#1f2530"/><text x="266" y="160" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="136" y="30" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="196" y1="32" x2="196" y2="246" stroke="#c8324a" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="150" y1="140" x2="196" y2="60.3" stroke="#1f2530" stroke-width="1.8"/><line x1="150" y1="140" x2="196" y2="219.7" stroke="#2563c9" stroke-width="1.8"/><path d="M192,140 A42,42 0 0 0 171,103.6" fill="none" stroke="#1f2530" stroke-width="1.4"/><path d="M172,140 A22,22 0 1 0 161,159.1" fill="none" stroke="#2563c9" stroke-width="1.4"/><text x="206" y="62" font-size="17" text-anchor="start" fill="#1f2530">60°</text><text x="206" y="231" font-size="17" text-anchor="start" fill="#2563c9">300°</text><circle cx="196" cy="60.3" r="4" fill="#c8324a"/><circle cx="196" cy="219.7" r="4" fill="#c8324a"/><text x="204" y="38" font-size="17" text-anchor="start" fill="#c8324a"><tspan font-style="italic">x</tspan> = 0,5</text></svg>
:::

Lösningarna mellan $0^\circ$ och $360^\circ$ är $v = 60^\circ$ och
$v = 300^\circ$.

::: formel "Trigonometriska ekvationer i enhetscirkeln"
- $\sin v = a$: dra den **vågräta** linjen $y = a$.
- $\cos v = a$: dra den **lodräta** linjen $x = a$.

Lösningarna är vinklarna till de punkter där linjen skär enhetscirkeln.
:::

**Hur många lösningar finns det?**

- När $a$ ligger mellan $-1$ och $1$ skär linjen cirkeln i två punkter, och
  vi får oftast två lösningar i intervallet
  $0^\circ \leq v \leq 360^\circ$.
- Utan intervall finns det oändligt många lösningar. Vi kan lägga till eller
  dra ifrån hur många hela varv som helst och ändå hamna i samma punkt.
- När $a > 1$ eller $a < -1$ ligger linjen helt utanför cirkeln, eftersom
  radien är $1$. Då saknar ekvationen lösning.

::: exempel "Exempel 3 — Lös ekvationer med enhetscirkeln (Mellan)"
hjälpmedel: utan
**Använd enhetscirkeln i figuren och lös ekvationerna i intervallet $0^\circ \leq v \leq 360^\circ$.<br>a)&nbsp;$\sin v = 0{,}4$&emsp;&emsp;b)&nbsp;$\cos v = 1{,}5$**

::: figur
<svg viewBox="2 4 308 302" width="330" height="323" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med gradskala runt cirkeln och en skala med tiondelar längs båda axlarna."><line x1="71.2" y1="92.4" x2="71.2" y2="219.6" stroke="#c9d3df" stroke-width="0.8"/><line x1="92.4" y1="71.2" x2="219.6" y2="71.2" stroke="#c9d3df" stroke-width="0.8"/><line x1="92.4" y1="71.2" x2="92.4" y2="240.8" stroke="#c9d3df" stroke-width="0.8"/><line x1="71.2" y1="92.4" x2="240.8" y2="92.4" stroke="#c9d3df" stroke-width="0.8"/><line x1="113.6" y1="58.8" x2="113.6" y2="253.2" stroke="#c9d3df" stroke-width="0.8"/><line x1="58.8" y1="113.6" x2="253.2" y2="113.6" stroke="#c9d3df" stroke-width="0.8"/><line x1="134.8" y1="52.1" x2="134.8" y2="259.9" stroke="#c9d3df" stroke-width="0.8"/><line x1="52.1" y1="134.8" x2="259.9" y2="134.8" stroke="#c9d3df" stroke-width="0.8"/><line x1="177.2" y1="52.1" x2="177.2" y2="259.9" stroke="#c9d3df" stroke-width="0.8"/><line x1="52.1" y1="177.2" x2="259.9" y2="177.2" stroke="#c9d3df" stroke-width="0.8"/><line x1="198.4" y1="58.8" x2="198.4" y2="253.2" stroke="#c9d3df" stroke-width="0.8"/><line x1="58.8" y1="198.4" x2="253.2" y2="198.4" stroke="#c9d3df" stroke-width="0.8"/><line x1="219.6" y1="71.2" x2="219.6" y2="240.8" stroke="#c9d3df" stroke-width="0.8"/><line x1="71.2" y1="219.6" x2="240.8" y2="219.6" stroke="#c9d3df" stroke-width="0.8"/><line x1="240.8" y1="92.4" x2="240.8" y2="219.6" stroke="#c9d3df" stroke-width="0.8"/><line x1="92.4" y1="240.8" x2="219.6" y2="240.8" stroke="#c9d3df" stroke-width="0.8"/><circle cx="156" cy="156" r="106" fill="none" stroke="#1f2530" stroke-width="1.5"/><line x1="261.6" y1="146.8" x2="265.1" y2="146.5" stroke="#1f2530" stroke-width="0.8"/><line x1="260.4" y1="137.6" x2="266.3" y2="136.6" stroke="#1f2530" stroke-width="1.2"/><line x1="258.4" y1="128.6" x2="261.8" y2="127.7" stroke="#1f2530" stroke-width="0.8"/><line x1="255.6" y1="119.7" x2="261.2" y2="117.7" stroke="#1f2530" stroke-width="1.2"/><line x1="252.1" y1="111.2" x2="255.2" y2="109.7" stroke="#1f2530" stroke-width="0.8"/><line x1="247.8" y1="103" x2="255.6" y2="98.5" stroke="#1f2530" stroke-width="1.2"/><line x1="242.8" y1="95.2" x2="245.7" y2="93.2" stroke="#1f2530" stroke-width="0.8"/><line x1="237.2" y1="87.9" x2="241.8" y2="84" stroke="#1f2530" stroke-width="1.2"/><line x1="231" y1="81" x2="233.4" y2="78.6" stroke="#1f2530" stroke-width="0.8"/><line x1="224.1" y1="74.8" x2="228" y2="70.2" stroke="#1f2530" stroke-width="1.2"/><line x1="216.8" y1="69.2" x2="218.8" y2="66.3" stroke="#1f2530" stroke-width="0.8"/><line x1="209" y1="64.2" x2="213.5" y2="56.4" stroke="#1f2530" stroke-width="1.2"/><line x1="200.8" y1="59.9" x2="202.3" y2="56.8" stroke="#1f2530" stroke-width="0.8"/><line x1="192.3" y1="56.4" x2="194.3" y2="50.8" stroke="#1f2530" stroke-width="1.2"/><line x1="183.4" y1="53.6" x2="184.3" y2="50.2" stroke="#1f2530" stroke-width="0.8"/><line x1="174.4" y1="51.6" x2="175.4" y2="45.7" stroke="#1f2530" stroke-width="1.2"/><line x1="165.2" y1="50.4" x2="165.5" y2="46.9" stroke="#1f2530" stroke-width="0.8"/><line x1="146.8" y1="50.4" x2="146.5" y2="46.9" stroke="#1f2530" stroke-width="0.8"/><line x1="137.6" y1="51.6" x2="136.6" y2="45.7" stroke="#1f2530" stroke-width="1.2"/><line x1="128.6" y1="53.6" x2="127.7" y2="50.2" stroke="#1f2530" stroke-width="0.8"/><line x1="119.7" y1="56.4" x2="117.7" y2="50.8" stroke="#1f2530" stroke-width="1.2"/><line x1="111.2" y1="59.9" x2="109.7" y2="56.8" stroke="#1f2530" stroke-width="0.8"/><line x1="103" y1="64.2" x2="98.5" y2="56.4" stroke="#1f2530" stroke-width="1.2"/><line x1="95.2" y1="69.2" x2="93.2" y2="66.3" stroke="#1f2530" stroke-width="0.8"/><line x1="87.9" y1="74.8" x2="84" y2="70.2" stroke="#1f2530" stroke-width="1.2"/><line x1="81" y1="81" x2="78.6" y2="78.6" stroke="#1f2530" stroke-width="0.8"/><line x1="74.8" y1="87.9" x2="70.2" y2="84" stroke="#1f2530" stroke-width="1.2"/><line x1="69.2" y1="95.2" x2="66.3" y2="93.2" stroke="#1f2530" stroke-width="0.8"/><line x1="64.2" y1="103" x2="56.4" y2="98.5" stroke="#1f2530" stroke-width="1.2"/><line x1="59.9" y1="111.2" x2="56.8" y2="109.7" stroke="#1f2530" stroke-width="0.8"/><line x1="56.4" y1="119.7" x2="50.8" y2="117.7" stroke="#1f2530" stroke-width="1.2"/><line x1="53.6" y1="128.6" x2="50.2" y2="127.7" stroke="#1f2530" stroke-width="0.8"/><line x1="51.6" y1="137.6" x2="45.7" y2="136.6" stroke="#1f2530" stroke-width="1.2"/><line x1="50.4" y1="146.8" x2="46.9" y2="146.5" stroke="#1f2530" stroke-width="0.8"/><line x1="50.4" y1="165.2" x2="46.9" y2="165.5" stroke="#1f2530" stroke-width="0.8"/><line x1="51.6" y1="174.4" x2="45.7" y2="175.4" stroke="#1f2530" stroke-width="1.2"/><line x1="53.6" y1="183.4" x2="50.2" y2="184.3" stroke="#1f2530" stroke-width="0.8"/><line x1="56.4" y1="192.3" x2="50.8" y2="194.3" stroke="#1f2530" stroke-width="1.2"/><line x1="59.9" y1="200.8" x2="56.8" y2="202.3" stroke="#1f2530" stroke-width="0.8"/><line x1="64.2" y1="209" x2="56.4" y2="213.5" stroke="#1f2530" stroke-width="1.2"/><line x1="69.2" y1="216.8" x2="66.3" y2="218.8" stroke="#1f2530" stroke-width="0.8"/><line x1="74.8" y1="224.1" x2="70.2" y2="228" stroke="#1f2530" stroke-width="1.2"/><line x1="81" y1="231" x2="78.6" y2="233.4" stroke="#1f2530" stroke-width="0.8"/><line x1="87.9" y1="237.2" x2="84" y2="241.8" stroke="#1f2530" stroke-width="1.2"/><line x1="95.2" y1="242.8" x2="93.2" y2="245.7" stroke="#1f2530" stroke-width="0.8"/><line x1="103" y1="247.8" x2="98.5" y2="255.6" stroke="#1f2530" stroke-width="1.2"/><line x1="111.2" y1="252.1" x2="109.7" y2="255.2" stroke="#1f2530" stroke-width="0.8"/><line x1="119.7" y1="255.6" x2="117.7" y2="261.2" stroke="#1f2530" stroke-width="1.2"/><line x1="128.6" y1="258.4" x2="127.7" y2="261.8" stroke="#1f2530" stroke-width="0.8"/><line x1="137.6" y1="260.4" x2="136.6" y2="266.3" stroke="#1f2530" stroke-width="1.2"/><line x1="146.8" y1="261.6" x2="146.5" y2="265.1" stroke="#1f2530" stroke-width="0.8"/><line x1="165.2" y1="261.6" x2="165.5" y2="265.1" stroke="#1f2530" stroke-width="0.8"/><line x1="174.4" y1="260.4" x2="175.4" y2="266.3" stroke="#1f2530" stroke-width="1.2"/><line x1="183.4" y1="258.4" x2="184.3" y2="261.8" stroke="#1f2530" stroke-width="0.8"/><line x1="192.3" y1="255.6" x2="194.3" y2="261.2" stroke="#1f2530" stroke-width="1.2"/><line x1="200.8" y1="252.1" x2="202.3" y2="255.2" stroke="#1f2530" stroke-width="0.8"/><line x1="209" y1="247.8" x2="213.5" y2="255.6" stroke="#1f2530" stroke-width="1.2"/><line x1="216.8" y1="242.8" x2="218.8" y2="245.7" stroke="#1f2530" stroke-width="0.8"/><line x1="224.1" y1="237.2" x2="228" y2="241.8" stroke="#1f2530" stroke-width="1.2"/><line x1="231" y1="231" x2="233.4" y2="233.4" stroke="#1f2530" stroke-width="0.8"/><line x1="237.2" y1="224.1" x2="241.8" y2="228" stroke="#1f2530" stroke-width="1.2"/><line x1="242.8" y1="216.8" x2="245.7" y2="218.8" stroke="#1f2530" stroke-width="0.8"/><line x1="247.8" y1="209" x2="255.6" y2="213.5" stroke="#1f2530" stroke-width="1.2"/><line x1="252.1" y1="200.8" x2="255.2" y2="202.3" stroke="#1f2530" stroke-width="0.8"/><line x1="255.6" y1="192.3" x2="261.2" y2="194.3" stroke="#1f2530" stroke-width="1.2"/><line x1="258.4" y1="183.4" x2="261.8" y2="184.3" stroke="#1f2530" stroke-width="0.8"/><line x1="260.4" y1="174.4" x2="266.3" y2="175.4" stroke="#1f2530" stroke-width="1.2"/><line x1="261.6" y1="165.2" x2="265.1" y2="165.5" stroke="#1f2530" stroke-width="0.8"/><line x1="12" y1="156" x2="296" y2="156" stroke="#1f2530" stroke-width="1.4"/><polygon points="304,156 295,151.5 295,160.5" fill="#1f2530"/><line x1="156" y1="300" x2="156" y2="18" stroke="#1f2530" stroke-width="1.4"/><polygon points="156,10 151.5,19 160.5,19" fill="#1f2530"/><line x1="50" y1="151" x2="50" y2="161" stroke="#1f2530" stroke-width="1.1"/><line x1="151" y1="262" x2="161" y2="262" stroke="#1f2530" stroke-width="1.1"/><line x1="60.6" y1="153" x2="60.6" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="251.4" x2="159" y2="251.4" stroke="#1f2530" stroke-width="1.1"/><line x1="71.2" y1="153" x2="71.2" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="240.8" x2="159" y2="240.8" stroke="#1f2530" stroke-width="1.1"/><line x1="81.8" y1="153" x2="81.8" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="230.2" x2="159" y2="230.2" stroke="#1f2530" stroke-width="1.1"/><line x1="92.4" y1="153" x2="92.4" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="219.6" x2="159" y2="219.6" stroke="#1f2530" stroke-width="1.1"/><line x1="103" y1="151" x2="103" y2="161" stroke="#1f2530" stroke-width="1.1"/><line x1="151" y1="209" x2="161" y2="209" stroke="#1f2530" stroke-width="1.1"/><line x1="113.6" y1="153" x2="113.6" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="198.4" x2="159" y2="198.4" stroke="#1f2530" stroke-width="1.1"/><line x1="124.2" y1="153" x2="124.2" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="187.8" x2="159" y2="187.8" stroke="#1f2530" stroke-width="1.1"/><line x1="134.8" y1="153" x2="134.8" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="177.2" x2="159" y2="177.2" stroke="#1f2530" stroke-width="1.1"/><line x1="145.4" y1="153" x2="145.4" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="166.6" x2="159" y2="166.6" stroke="#1f2530" stroke-width="1.1"/><line x1="166.6" y1="153" x2="166.6" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="145.4" x2="159" y2="145.4" stroke="#1f2530" stroke-width="1.1"/><line x1="177.2" y1="153" x2="177.2" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="134.8" x2="159" y2="134.8" stroke="#1f2530" stroke-width="1.1"/><line x1="187.8" y1="153" x2="187.8" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="124.2" x2="159" y2="124.2" stroke="#1f2530" stroke-width="1.1"/><line x1="198.4" y1="153" x2="198.4" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="113.6" x2="159" y2="113.6" stroke="#1f2530" stroke-width="1.1"/><line x1="209" y1="151" x2="209" y2="161" stroke="#1f2530" stroke-width="1.1"/><line x1="151" y1="103" x2="161" y2="103" stroke="#1f2530" stroke-width="1.1"/><line x1="219.6" y1="153" x2="219.6" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="92.4" x2="159" y2="92.4" stroke="#1f2530" stroke-width="1.1"/><line x1="230.2" y1="153" x2="230.2" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="81.8" x2="159" y2="81.8" stroke="#1f2530" stroke-width="1.1"/><line x1="240.8" y1="153" x2="240.8" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="71.2" x2="159" y2="71.2" stroke="#1f2530" stroke-width="1.1"/><line x1="251.4" y1="153" x2="251.4" y2="159" stroke="#1f2530" stroke-width="1.1"/><line x1="153" y1="60.6" x2="159" y2="60.6" stroke="#1f2530" stroke-width="1.1"/><line x1="262" y1="151" x2="262" y2="161" stroke="#1f2530" stroke-width="1.1"/><line x1="151" y1="50" x2="161" y2="50" stroke="#1f2530" stroke-width="1.1"/><text x="209" y="177" font-size="18.5" text-anchor="middle" fill="#1f2530">0,5</text><text x="103" y="177" font-size="18.5" text-anchor="middle" fill="#1f2530">−0,5</text><text x="147" y="108" font-size="18.5" text-anchor="end" fill="#1f2530">0,5</text><text x="147" y="214" font-size="18.5" text-anchor="end" fill="#1f2530">−0,5</text><text x="259.1" y="97.5" font-size="18.5" text-anchor="start" fill="#1f2530">30°</text><text x="215.5" y="53.9" font-size="18.5" text-anchor="start" fill="#1f2530">60°</text><text x="96.5" y="53.9" font-size="18.5" text-anchor="end" fill="#1f2530">120°</text><text x="52.9" y="97.5" font-size="18.5" text-anchor="end" fill="#1f2530">150°</text><text x="52.9" y="225.5" font-size="18.5" text-anchor="end" fill="#1f2530">210°</text><text x="96.5" y="269.1" font-size="18.5" text-anchor="end" fill="#1f2530">240°</text><text x="215.5" y="269.1" font-size="18.5" text-anchor="start" fill="#1f2530">300°</text><text x="259.1" y="225.5" font-size="18.5" text-anchor="start" fill="#1f2530">330°</text><text x="271" y="147" font-size="18.5" text-anchor="start" fill="#1f2530">0°</text><text x="163" y="41" font-size="18.5" text-anchor="start" fill="#1f2530">90°</text><text x="43" y="149" font-size="18.5" text-anchor="end" fill="#1f2530">180°</text><text x="163" y="284" font-size="18.5" text-anchor="start" fill="#1f2530">270°</text><text x="300" y="178" font-size="18.5" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="142" y="22" font-size="18.5" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text></svg>
:::

::: handskrift
typ: enhetscirkelekv
:::

::: textlosning
**a)** Sinus är *y*-koordinaten. Vi drar därför den vågräta linjen
$y = 0{,}4$. Den skär cirkeln i två punkter. På gradskalan läser vi av
ungefär $24^\circ$ och $156^\circ$.

**Svar:** $v \approx 24^\circ$ och $v \approx 156^\circ$

**b)** Cosinus är *x*-koordinaten. Vi ska därför dra den lodräta linjen
$x = 1{,}5$. Cirkelns radie är bara $1$, så linjen hamnar utanför cirkeln och
skär den aldrig.

**Svar:** Ekvationen saknar lösning.
:::
:::

## Lösa med räknare

Räknaren ger bara en av vinklarna. Vi kallar den $v_1$. Den andra, $v_2$,
hittar vi med hjälp av symmetrin i enhetscirkeln.

- **Sinus:** Punkterna ligger lika högt och är spegelbilder i *y*-axeln.
  Den andra punkten ligger $v_1$ före ett halvt varv, så
  $v_2 = 180^\circ - v_1$.
- **Cosinus:** Punkterna ligger rakt under varandra och är spegelbilder i
  *x*-axeln. Den andra punkten ligger $v_1$ före ett helt varv, så
  $v_2 = 360^\circ - v_1$.

Det stämmer med figurerna ovan: $180^\circ - 30^\circ = 150^\circ$ och
$360^\circ - 60^\circ = 300^\circ$.

::: tips "Lös en trigonometrisk ekvation med räknare"
1. Lös ut $\sin v$ eller $\cos v$.
2. Bestäm $v_1$ med den inversa funktionen, $\sin^{-1}$ eller $\cos^{-1}$.
3. Beräkna den andra lösningen:
   - sinus: $v_2 = 180^\circ - v_1$
   - cosinus: $v_2 = 360^\circ - v_1$
4. Är någon vinkel negativ? Lägg till $360^\circ$.
:::

::: exempel "Exempel 4 — Lös en cosinusekvation med räknare (Mellan)"
hjälpmedel: räknare
**Lös ekvationen $4\cos v + 3{,}28 = 6{,}58$ i intervallet $0^\circ \leq v \leq 360^\circ$. Avrunda till en decimal.**

::: handskrift
typ: raknarekvation
:::

::: textlosning
Vi löser först ut $\cos v$.

$$
4\cos v + 3{,}28 \mathbin{\boldsymbol{-}} \boldsymbol{3{,}28} = 6{,}58 \mathbin{\boldsymbol{-}} \boldsymbol{3{,}28}
$$

$$
4\cos v = 3{,}3
$$

$$
\frac{4\cos v}{\boldsymbol{4}} = \frac{3{,}3}{\boldsymbol{4}}
$$

$$
\cos v = 0{,}825
$$

Den inversa funktionen ger den ena vinkeln.

$$
v_1 = \cos^{-1}(0{,}825) = 34{,}411\ldots^\circ \approx 34{,}4^\circ
$$

För cosinus är den andra lösningen $360^\circ - v_1$. Vi räknar med det
oavrundade värdet.

$$
v_2 = 360^\circ - 34{,}411\ldots^\circ = 325{,}588\ldots^\circ \approx 325{,}6^\circ
$$

**Svar:** $v_1 \approx 34{,}4^\circ$ och $v_2 \approx 325{,}6^\circ$
:::
:::

## När räknaren ger en negativ vinkel

Räknaren svarar inte alltid med en vinkel mellan $0^\circ$ och $360^\circ$:

- $\sin^{-1}$ ger en vinkel från $-90^\circ$ till $90^\circ$.
- $\cos^{-1}$ ger en vinkel från $0^\circ$ till $180^\circ$.

Är sinusvärdet negativt blir alltså räknarens vinkel negativ. Vi lägger då
till ett helt varv, $360^\circ$, och får samma punkt på cirkeln. Med cosinus
uppstår inte problemet.

::: exempel "Exempel 5 — Sinusvärdet är negativt (Mellan)"
hjälpmedel: räknare
**Lös ekvationen $\sin v = -0{,}4$ i intervallet $0^\circ \leq v \leq 360^\circ$. Avrunda till en decimal.**

::: handskrift
typ: negativsinus
:::

::: textlosning
Räknaren ger

$$
v_1 = \sin^{-1}(-0{,}4) = -23{,}578\ldots^\circ
$$

Vinkeln är negativ och ligger utanför intervallet. Den mäts medurs, och
punkten ligger under *x*-axeln.

::: figur
<svg viewBox="14 14 298 242" width="349" height="283" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med en vågrät linje vid y = −0,4. Linjen skär cirkeln i två punkter under x-axeln. Den högra punkten hör till vinkeln −23,6 grader, som mäts medurs, och den vänstra till vinkeln 203,6 grader, som mäts moturs."><circle cx="150" cy="140" r="92" fill="none" stroke="#1f2530" stroke-width="1.5"/><line x1="40" y1="140" x2="262" y2="140" stroke="#1f2530" stroke-width="1.4"/><polygon points="270,140 261,135.5 261,144.5" fill="#1f2530"/><line x1="150" y1="252" x2="150" y2="26" stroke="#1f2530" stroke-width="1.4"/><polygon points="150,18 145.5,27 154.5,27" fill="#1f2530"/><text x="266" y="160" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="136" y="30" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="58" y1="176.8" x2="236" y2="176.8" stroke="#c8324a" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="150" y1="140" x2="234.3" y2="176.8" stroke="#1f2530" stroke-width="1.8"/><line x1="150" y1="140" x2="65.7" y2="176.8" stroke="#2563c9" stroke-width="1.8"/><path d="M190,140 A40,40 0 0 1 186.7,156" fill="none" stroke="#1f2530" stroke-width="1.4"/><path d="M174,140 A24,24 0 1 0 128,149.6" fill="none" stroke="#2563c9" stroke-width="1.4"/><circle cx="234.3" cy="176.8" r="4" fill="#c8324a"/><circle cx="65.7" cy="176.8" r="4" fill="#c8324a"/><text x="240" y="205" font-size="17" text-anchor="start" fill="#1f2530">−23,6°</text><text x="60" y="205" font-size="17" text-anchor="end" fill="#2563c9">203,6°</text><text x="242" y="182" font-size="17" text-anchor="start" fill="#c8324a"><tspan font-style="italic">y</tspan> = −0,4</text></svg>
:::

Vi lägger till ett helt varv för att få samma punkt med en vinkel i
intervallet.

$$
-23{,}578\ldots^\circ + 360^\circ = 336{,}421\ldots^\circ \approx 336{,}4^\circ
$$

Den andra punkten får vi som vanligt för sinus, med
$v_2 = 180^\circ - v_1$.

$$
v_2 = 180^\circ - (-23{,}578\ldots^\circ) = 203{,}578\ldots^\circ \approx 203{,}6^\circ
$$

Rimligt: sinus är negativt under *x*-axeln, och båda vinklarna ligger mellan
$180^\circ$ och $360^\circ$.

**Svar:** $v \approx 203{,}6^\circ$ och $v \approx 336{,}4^\circ$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Trigonometrisk ekvation"
- Den obekanta vinkeln står i sinus, cosinus eller tangens.
- I intervallet $0^\circ \leq v \leq 360^\circ$ finns oftast **två** lösningar.
- Utan intervall finns oändligt många, eftersom vi kan lägga till hela varv.
:::

::: sampunkt "Lösa med enhetscirkeln"
- $\sin v = a$: **vågrät** linje $y = a$.
- $\cos v = a$: **lodrät** linje $x = a$.
- Om $a > 1$ eller $a < -1$ **saknas lösning**.

::: figur
<svg viewBox="0 2 152 104" width="206" height="141" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med den vågräta linjen y = a. Linjen skär cirkeln i två punkter, som ger de två lösningarna till ekvationen sin v = a."><line x1="8" y1="58" x2="110" y2="58" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="118,58 110,61.6 110,54.4" fill="#1f2530"/><line x1="60" y1="108" x2="60" y2="10" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="60,2 63.6,10 56.4,10" fill="#1f2530"/><text x="116" y="73" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="54" y="11" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><circle cx="60" cy="58" r="42" fill="none" stroke="#1f2530" stroke-width="1.6"/><line x1="4" y1="32.8" x2="116" y2="32.8" stroke="#c8324a" stroke-width="1.8"/><line x1="60" y1="58" x2="93.6" y2="32.8" stroke="#1f2530" stroke-width="1.6"/><line x1="60" y1="58" x2="26.4" y2="32.8" stroke="#1f2530" stroke-width="1.6"/><path d="M 80 58 A 20 20 0 0 0 76 46" fill="none" stroke="#1f2530" stroke-width="1.4"/><path d="M 69 58 A 9 9 0 0 0 52.8 52.6" fill="none" stroke="#2563c9" stroke-width="1.4"/><text x="96.6" y="25.8" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">v</tspan>₁</text><text x="23.4" y="25.8" text-anchor="end" font-size="14" fill="#2563c9"><tspan font-style="italic">v</tspan>₂</text><circle cx="93.6" cy="32.8" r="3.4" fill="#c8324a"/><circle cx="26.4" cy="32.8" r="3.4" fill="#c8324a"/><text x="120" y="37.8" text-anchor="start" font-size="14" fill="#c8324a"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">a</tspan></text></svg>
:::
:::

::: sampunkt "Lösa med räknare"
1. Lös ut $\sin v$ eller $\cos v$.
2. Bestäm $v_1$ med $\sin^{-1}$ eller $\cos^{-1}$.
3. Beräkna den andra lösningen:
   - sinus: $v_2 = 180^\circ - v_1$
   - cosinus: $v_2 = 360^\circ - v_1$
:::

::: sampunkt "Negativ vinkel från räknaren"
- Är sinusvärdet negativt ger räknaren en negativ vinkel.
- Lägg till $360^\circ$ för att få en vinkel i intervallet.
- $v_2 = 180^\circ - v_1$ gäller fortfarande, med räknarens negativa vinkel som $v_1$.
:::

:::
