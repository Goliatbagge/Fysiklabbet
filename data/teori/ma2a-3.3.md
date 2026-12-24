---
id: ma2a-3.3
title: Största och minsta värde i tillämpningar
course: Matematik nivå 2a
chapter: Andragradsfunktioner
chapterNumber: 3
section: '3.3'
---

# Största och minsta värde i tillämpningar

Hur ska du bygga en hage för att få så stor area som möjligt? Vilket pris ger störst intäkt?
När är det som kallast på natten? Kan det du undersöker beskrivas med en andragradsfunktion
finns svaret i parabelns högsta eller lägsta punkt.

## Samma nät, olika area

Du har 16 m nät och ska bygga en hage mot en vägg. Väggen är den ena sidan, så nätet räcker till
de tre andra. Hagen kan ändå se ut på många sätt:

::: figur
<svg viewBox="0 -6 346 116" width="415" height="139" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre områden mot en vägg, alla med 16 meter nät. 2 gånger 12 meter ger 24 kvadratmeter, 4 gånger 8 meter ger 32 kvadratmeter och 6 gånger 4 meter ger 24 kvadratmeter."><rect x="4" y="20" width="116" height="14" fill="#d9c9b4" stroke="#1f2530" stroke-width="1.4"/><line x1="18" y1="33" x2="26" y2="21" stroke="#a58f74" stroke-width="1"/><line x1="32" y1="33" x2="40" y2="21" stroke="#a58f74" stroke-width="1"/><line x1="46" y1="33" x2="54" y2="21" stroke="#a58f74" stroke-width="1"/><line x1="60" y1="33" x2="68" y2="21" stroke="#a58f74" stroke-width="1"/><line x1="74" y1="33" x2="82" y2="21" stroke="#a58f74" stroke-width="1"/><line x1="88" y1="33" x2="96" y2="21" stroke="#a58f74" stroke-width="1"/><line x1="102" y1="33" x2="110" y2="21" stroke="#a58f74" stroke-width="1"/><line x1="116" y1="33" x2="120" y2="21" stroke="#a58f74" stroke-width="1"/><rect x="14" y="34" width="96" height="16" fill="#e4efdc"/><path d="M14 34 V50 H110 V34" fill="none" stroke="#1f5fa8" stroke-width="2.6"/><text x="62" y="69" font-size="16" text-anchor="middle" fill="#1f2530">12 m</text><text x="116" y="53" font-size="16" text-anchor="start" fill="#1f2530">2 m</text><text x="62" y="12" font-size="16" text-anchor="middle" fill="#1f2530">24 m²</text><rect x="152" y="20" width="84" height="14" fill="#d9c9b4" stroke="#1f2530" stroke-width="1.4"/><line x1="166" y1="33" x2="174" y2="21" stroke="#a58f74" stroke-width="1"/><line x1="180" y1="33" x2="188" y2="21" stroke="#a58f74" stroke-width="1"/><line x1="194" y1="33" x2="202" y2="21" stroke="#a58f74" stroke-width="1"/><line x1="208" y1="33" x2="216" y2="21" stroke="#a58f74" stroke-width="1"/><line x1="222" y1="33" x2="230" y2="21" stroke="#a58f74" stroke-width="1"/><rect x="162" y="34" width="64" height="32" fill="#cfe5bd"/><path d="M162 34 V66 H226 V34" fill="none" stroke="#1f5fa8" stroke-width="2.6"/><text x="194" y="85" font-size="16" text-anchor="middle" fill="#1f2530">8 m</text><text x="232" y="56" font-size="16" text-anchor="start" fill="#1f2530">4 m</text><text x="194" y="12" font-size="16" text-anchor="middle" fill="#2d6a2f" font-weight="700">32 m²</text><rect x="268" y="20" width="52" height="14" fill="#d9c9b4" stroke="#1f2530" stroke-width="1.4"/><line x1="282" y1="33" x2="290" y2="21" stroke="#a58f74" stroke-width="1"/><line x1="296" y1="33" x2="304" y2="21" stroke="#a58f74" stroke-width="1"/><line x1="310" y1="33" x2="318" y2="21" stroke="#a58f74" stroke-width="1"/><rect x="278" y="34" width="32" height="48" fill="#e4efdc"/><path d="M278 34 V82 H310 V34" fill="none" stroke="#1f5fa8" stroke-width="2.6"/><text x="294" y="101" font-size="16" text-anchor="middle" fill="#1f2530">4 m</text><text x="316" y="64" font-size="16" text-anchor="start" fill="#1f2530">6 m</text><text x="294" y="12" font-size="16" text-anchor="middle" fill="#1f2530">24 m²</text></svg>
:::

Går sidorna 4 m ut från väggen blir arean 32 m². Går det att få en ännu större area? Vi kallar
sidorna ut från väggen för $x$ meter. Då finns det $16 - 2x$ meter nät kvar till den tredje
sidan, och arean blir

$$
A(x) = x(16 - 2x)
$$

Grafen är en parabel med maximipunkt:

::: figur
<svg viewBox="-28 -227 292 267" width="360" height="329" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till A(x) = x(16 − 2x), en parabel med nollställena 0 och 8 och maximipunkten (4, 32). Symmetrilinjen x = 4 är streckad."><line x1="0" y1="0" x2="0" y2="-189" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="26" y1="0" x2="26" y2="-189" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="52" y1="0" x2="52" y2="-189" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="78" y1="0" x2="78" y2="-189" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="104" y1="0" x2="104" y2="-189" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="130" y1="0" x2="130" y2="-189" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="156" y1="0" x2="156" y2="-189" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="182" y1="0" x2="182" y2="-189" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="208" y1="0" x2="208" y2="-189" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="234" y1="0" x2="234" y2="-189" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="234" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-21" x2="234" y2="-21" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-42" x2="234" y2="-42" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-63" x2="234" y2="-63" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-84" x2="234" y2="-84" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-105" x2="234" y2="-105" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-126" x2="234" y2="-126" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-147" x2="234" y2="-147" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-168" x2="234" y2="-168" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-189" x2="234" y2="-189" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="252" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="261,0 251,-4.5 251,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-213" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-222 -4.5,-212 4.5,-212" fill="#1f2530"/><text x="260" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-211" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="260" y="34" font-size="15" text-anchor="end" fill="#1f2530">m</text><text x="-9" y="-211" font-size="15" text-anchor="end" fill="#1f2530">m²</text><text x="52" y="17" font-size="15" text-anchor="middle" fill="#1f2530">2</text><text x="104" y="17" font-size="15" text-anchor="middle" fill="#1f2530">4</text><text x="156" y="17" font-size="15" text-anchor="middle" fill="#1f2530">6</text><text x="208" y="17" font-size="15" text-anchor="middle" fill="#1f2530">8</text><text x="-6" y="-37" font-size="15" text-anchor="end" fill="#1f2530">8</text><text x="-6" y="-79" font-size="15" text-anchor="end" fill="#1f2530">16</text><text x="-6" y="-121" font-size="15" text-anchor="end" fill="#1f2530">24</text><text x="-6" y="-163" font-size="15" text-anchor="end" fill="#1f2530">32</text><line x1="104" y1="0" x2="104" y2="-183.75" stroke="#b8480f" stroke-width="1.6" stroke-dasharray="6 4"/><path d="M0.0 0.0L2.6 -8.3L5.2 -16.4L7.8 -24.3L10.4 -31.9L13.0 -39.4L15.6 -46.6L18.2 -53.6L20.8 -60.5L23.4 -67.1L26.0 -73.5L28.6 -79.7L31.2 -85.7L33.8 -91.5L36.4 -97.0L39.0 -102.4L41.6 -107.5L44.2 -112.5L46.8 -117.2L49.4 -121.7L52.0 -126.0L54.6 -130.1L57.2 -134.0L59.8 -137.7L62.4 -141.1L65.0 -144.4L67.6 -147.4L70.2 -150.3L72.8 -152.9L75.4 -155.3L78.0 -157.5L80.6 -159.5L83.2 -161.3L85.8 -162.8L88.4 -164.2L91.0 -165.4L93.6 -166.3L96.2 -167.1L98.8 -167.6L101.4 -167.9L104.0 -168.0L106.6 -167.9L109.2 -167.6L111.8 -167.1L114.4 -166.3L117.0 -165.4L119.6 -164.2L122.2 -162.8L124.8 -161.3L127.4 -159.5L130.0 -157.5L132.6 -155.3L135.2 -152.9L137.8 -150.3L140.4 -147.4L143.0 -144.4L145.6 -141.1L148.2 -137.7L150.8 -134.0L153.4 -130.1L156.0 -126.0L158.6 -121.7L161.2 -117.2L163.8 -112.5L166.4 -107.5L169.0 -102.4L171.6 -97.0L174.2 -91.5L176.8 -85.7L179.4 -79.7L182.0 -73.5L184.6 -67.1L187.2 -60.5L189.8 -53.7L192.4 -46.6L195.0 -39.4L197.6 -31.9L200.2 -24.3L202.8 -16.4L205.4 -8.3L208.0 0.0" fill="none" stroke="#1f5fa8" stroke-width="2.6" stroke-linejoin="round"/><circle cx="52" cy="-126" r="4.5" fill="#1f5fa8"/><circle cx="156" cy="-126" r="4.5" fill="#1f5fa8"/><circle cx="104" cy="-168" r="4.5" fill="#b8480f"/><circle cx="0" cy="0" r="4.5" fill="#1f5fa8"/><circle cx="208" cy="0" r="4.5" fill="#1f5fa8"/></svg>
:::

När $x = 0$ eller $x = 8$ är arean noll. I det första fallet går hagen inte ut från väggen alls, och
i det andra går allt nät åt till de två sidorna. Den största arean ligger mitt emellan, där
$x = 4$. Ingen hage med 16 m nät kan alltså bli större än 32 m².

::: formel "Så hittar du det största eller minsta värdet"
**1.** Bestäm vad $x$ står för. Skriv en funktion för det som ska bli störst eller minst.

**2.** Bestäm funktionens nollställen.

**3.** Räkna ut symmetrilinjen, mitt emellan nollställena:

$$
x_s = \dfrac{x_1 + x_2}{2}
$$

**4.** Titta på talet framför $x^2$. Är det negativt har parabeln en maximipunkt, och du får ett **största** värde. Är det positivt har den en minimipunkt, och du får ett **minsta** värde.

**5.** Sätt in $x_s$ i funktionen.

**6.** Läs frågan igen. Är det $x$-värdet eller funktionsvärdet som ska vara svaret? Svara med enhet.
:::

::: exempel "Exempel 1 — Störst area mot en vägg (Grund)"
hjälpmedel: utan
::: variant standard
**Ett kaninhägn ska byggas mot en husvägg. Väggen är den ena sidan. De tre andra sidorna görs av 24 m nät. Låt $x$ m vara längden på de två sidor som går ut från väggen, se figuren.**

::: figur
<svg viewBox="18 -8 214 130" width="250" height="152" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Området sett uppifrån. Husvägg är den ena sidan. Två sidor med längden x går ut från den."><rect x="20" y="16" width="210" height="14" fill="#d9c9b4" stroke="#1f2530" stroke-width="1.4"/><line x1="34" y1="29" x2="42" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="48" y1="29" x2="56" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="62" y1="29" x2="70" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="76" y1="29" x2="84" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="90" y1="29" x2="98" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="104" y1="29" x2="112" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="118" y1="29" x2="126" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="132" y1="29" x2="140" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="146" y1="29" x2="154" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="160" y1="29" x2="168" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="174" y1="29" x2="182" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="188" y1="29" x2="196" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="202" y1="29" x2="210" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="216" y1="29" x2="224" y2="17" stroke="#a58f74" stroke-width="1"/><rect x="50" y="30" width="150" height="84" fill="#e4efdc"/><path d="M50 30 V114 H200 V30" fill="none" stroke="#1f5fa8" stroke-width="3"/><text x="115" y="8" font-size="15" text-anchor="middle" fill="#1f2530">Husvägg</text><text x="40" y="77" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="210" y="77" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>
:::

**a) Skriv en funktion $A(x)$ för områdets area.**
**b) Hur stor kan arean högst bli?**

::: handskrift
typ: ma2a-maxhage
variant: standard
:::

::: textlosning
**a)** Två sidor är $x$ m var. Den tredje sidan får resten av nätet, alltså $24 - 2x$ meter. Arean är längden gånger bredden:

$$
A(x) = x(24 - 2x)
$$

**Svar:** $A(x) = x(24 - 2x)$

**b)** Vi bestämmer först funktionens nollställen:

$$
x(24 - 2x) = 0
$$

Nollproduktmetoden ger

$$
x = 0 \quad \text{eller} \quad 24 - 2x = 0
$$

Vi löser den andra ekvationen. Vi adderar $2x$ i båda led:

$$
24 - 2x \mathbin{\mathbf{+}} \boldsymbol{2x} = 0 \mathbin{\mathbf{+}} \boldsymbol{2x}
$$

$$
24 = 2x
$$

Vi dividerar båda led med 2:

$$
\dfrac{24}{\mathbf{2}} = \dfrac{2x}{\mathbf{2}}
$$

$$
12 = x
$$

Nollställena är $x_1 = 0$ och $x_2 = 12$. Symmetrilinjen ligger mitt emellan nollställena:

$$
x_s = \dfrac{x_1 + x_2}{2}
$$

$$
x_s = \dfrac{0 + 12}{2} = 6
$$

Multiplicerar vi in $x$ i parentesen får vi $24x - 2x^2$. Talet framför $x^2$ är negativt, så parabeln har en maximipunkt. Arean är alltså störst när $x = 6$. Vi sätter in $x = 6$ i $A(x) = x(24 - 2x)$:

$$
A(6) = 6 \cdot (24 - 2 \cdot 6) = 6 \cdot 12 = 72
$$

Kontroll: $x = 5$ ger arean $5 \cdot 14 = 70$ och $x = 7$ ger $7 \cdot 10 = 70$. Båda är mindre än 72.

**Svar:** Högst 72 m². Då är sidorna 6 m och 12 m.
:::
:::

::: variant barn
**En lekyta ska hägnas in mot förskolans vägg. Väggen är den ena sidan. De tre andra sidorna görs av 32 m staket. Låt $x$ m vara längden på de två sidor som går ut från väggen, se figuren.**

::: figur
<svg viewBox="18 -8 214 130" width="250" height="152" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Området sett uppifrån. Förskolans vägg är den ena sidan. Två sidor med längden x går ut från den."><rect x="20" y="16" width="210" height="14" fill="#d9c9b4" stroke="#1f2530" stroke-width="1.4"/><line x1="34" y1="29" x2="42" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="48" y1="29" x2="56" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="62" y1="29" x2="70" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="76" y1="29" x2="84" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="90" y1="29" x2="98" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="104" y1="29" x2="112" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="118" y1="29" x2="126" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="132" y1="29" x2="140" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="146" y1="29" x2="154" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="160" y1="29" x2="168" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="174" y1="29" x2="182" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="188" y1="29" x2="196" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="202" y1="29" x2="210" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="216" y1="29" x2="224" y2="17" stroke="#a58f74" stroke-width="1"/><rect x="50" y="30" width="150" height="84" fill="#e4efdc"/><path d="M50 30 V114 H200 V30" fill="none" stroke="#1f5fa8" stroke-width="3"/><text x="115" y="8" font-size="15" text-anchor="middle" fill="#1f2530">Förskolans vägg</text><text x="40" y="77" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="210" y="77" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>
:::

**a) Skriv en funktion $A(x)$ för områdets area.**
**b) Hur stor kan arean högst bli?**

::: handskrift
typ: ma2a-maxhage
variant: barn
:::

::: textlosning
**a)** Två sidor är $x$ m var. Den tredje sidan får resten av staketet, alltså $32 - 2x$ meter. Arean är längden gånger bredden:

$$
A(x) = x(32 - 2x)
$$

**Svar:** $A(x) = x(32 - 2x)$

**b)** Vi bestämmer först funktionens nollställen:

$$
x(32 - 2x) = 0
$$

Nollproduktmetoden ger

$$
x = 0 \quad \text{eller} \quad 32 - 2x = 0
$$

Vi löser den andra ekvationen. Vi adderar $2x$ i båda led:

$$
32 - 2x \mathbin{\mathbf{+}} \boldsymbol{2x} = 0 \mathbin{\mathbf{+}} \boldsymbol{2x}
$$

$$
32 = 2x
$$

Vi dividerar båda led med 2:

$$
\dfrac{32}{\mathbf{2}} = \dfrac{2x}{\mathbf{2}}
$$

$$
16 = x
$$

Nollställena är $x_1 = 0$ och $x_2 = 16$. Symmetrilinjen ligger mitt emellan nollställena:

$$
x_s = \dfrac{x_1 + x_2}{2}
$$

$$
x_s = \dfrac{0 + 16}{2} = 8
$$

Multiplicerar vi in $x$ i parentesen får vi $32x - 2x^2$. Talet framför $x^2$ är negativt, så parabeln har en maximipunkt. Arean är alltså störst när $x = 8$. Vi sätter in $x = 8$ i $A(x) = x(32 - 2x)$:

$$
A(8) = 8 \cdot (32 - 2 \cdot 8) = 8 \cdot 16 = 128
$$

Kontroll: $x = 7$ ger arean $7 \cdot 18 = 126$ och $x = 9$ ger $9 \cdot 14 = 126$. Båda är mindre än 128.

**Svar:** Högst 128 m². Då är sidorna 8 m och 16 m.
:::
:::

::: variant bygg
**Ett arbetsområde ska spärras av mot en husvägg. Väggen är den ena sidan. De tre andra sidorna görs av 40 m byggstängsel. Låt $x$ m vara längden på de två sidor som går ut från väggen, se figuren.**

::: figur
<svg viewBox="18 -8 214 130" width="250" height="152" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Området sett uppifrån. Husvägg är den ena sidan. Två sidor med längden x går ut från den."><rect x="20" y="16" width="210" height="14" fill="#d9c9b4" stroke="#1f2530" stroke-width="1.4"/><line x1="34" y1="29" x2="42" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="48" y1="29" x2="56" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="62" y1="29" x2="70" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="76" y1="29" x2="84" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="90" y1="29" x2="98" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="104" y1="29" x2="112" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="118" y1="29" x2="126" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="132" y1="29" x2="140" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="146" y1="29" x2="154" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="160" y1="29" x2="168" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="174" y1="29" x2="182" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="188" y1="29" x2="196" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="202" y1="29" x2="210" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="216" y1="29" x2="224" y2="17" stroke="#a58f74" stroke-width="1"/><rect x="50" y="30" width="150" height="84" fill="#e4efdc"/><path d="M50 30 V114 H200 V30" fill="none" stroke="#1f5fa8" stroke-width="3"/><text x="115" y="8" font-size="15" text-anchor="middle" fill="#1f2530">Husvägg</text><text x="40" y="77" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="210" y="77" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>
:::

**a) Skriv en funktion $A(x)$ för områdets area.**
**b) Hur stor kan arean högst bli?**

::: handskrift
typ: ma2a-maxhage
variant: bygg
:::

::: textlosning
**a)** Två sidor är $x$ m var. Den tredje sidan får resten av stängslet, alltså $40 - 2x$ meter. Arean är längden gånger bredden:

$$
A(x) = x(40 - 2x)
$$

**Svar:** $A(x) = x(40 - 2x)$

**b)** Vi bestämmer först funktionens nollställen:

$$
x(40 - 2x) = 0
$$

Nollproduktmetoden ger

$$
x = 0 \quad \text{eller} \quad 40 - 2x = 0
$$

Vi löser den andra ekvationen. Vi adderar $2x$ i båda led:

$$
40 - 2x \mathbin{\mathbf{+}} \boldsymbol{2x} = 0 \mathbin{\mathbf{+}} \boldsymbol{2x}
$$

$$
40 = 2x
$$

Vi dividerar båda led med 2:

$$
\dfrac{40}{\mathbf{2}} = \dfrac{2x}{\mathbf{2}}
$$

$$
20 = x
$$

Nollställena är $x_1 = 0$ och $x_2 = 20$. Symmetrilinjen ligger mitt emellan nollställena:

$$
x_s = \dfrac{x_1 + x_2}{2}
$$

$$
x_s = \dfrac{0 + 20}{2} = 10
$$

Multiplicerar vi in $x$ i parentesen får vi $40x - 2x^2$. Talet framför $x^2$ är negativt, så parabeln har en maximipunkt. Arean är alltså störst när $x = 10$. Vi sätter in $x = 10$ i $A(x) = x(40 - 2x)$:

$$
A(10) = 10 \cdot (40 - 2 \cdot 10) = 10 \cdot 20 = 200
$$

Kontroll: $x = 9$ ger arean $9 \cdot 22 = 198$ och $x = 11$ ger $11 \cdot 18 = 198$. Båda är mindre än 200.

**Svar:** Högst 200 m². Då är sidorna 10 m och 20 m.
:::
:::

::: variant el
**Ett område ska spärras av mot väggen till en transformatorstation. Väggen är den ena sidan. De tre andra sidorna görs av 20 m stängsel. Låt $x$ m vara längden på de två sidor som går ut från väggen, se figuren.**

::: figur
<svg viewBox="18 -8 214 130" width="250" height="152" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Området sett uppifrån. Stationens vägg är den ena sidan. Två sidor med längden x går ut från den."><rect x="20" y="16" width="210" height="14" fill="#d9c9b4" stroke="#1f2530" stroke-width="1.4"/><line x1="34" y1="29" x2="42" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="48" y1="29" x2="56" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="62" y1="29" x2="70" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="76" y1="29" x2="84" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="90" y1="29" x2="98" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="104" y1="29" x2="112" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="118" y1="29" x2="126" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="132" y1="29" x2="140" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="146" y1="29" x2="154" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="160" y1="29" x2="168" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="174" y1="29" x2="182" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="188" y1="29" x2="196" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="202" y1="29" x2="210" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="216" y1="29" x2="224" y2="17" stroke="#a58f74" stroke-width="1"/><rect x="50" y="30" width="150" height="84" fill="#e4efdc"/><path d="M50 30 V114 H200 V30" fill="none" stroke="#1f5fa8" stroke-width="3"/><text x="115" y="8" font-size="15" text-anchor="middle" fill="#1f2530">Stationens vägg</text><text x="40" y="77" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="210" y="77" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>
:::

**a) Skriv en funktion $A(x)$ för områdets area.**
**b) Hur stor kan arean högst bli?**

::: handskrift
typ: ma2a-maxhage
variant: el
:::

::: textlosning
**a)** Två sidor är $x$ m var. Den tredje sidan får resten av stängslet, alltså $20 - 2x$ meter. Arean är längden gånger bredden:

$$
A(x) = x(20 - 2x)
$$

**Svar:** $A(x) = x(20 - 2x)$

**b)** Vi bestämmer först funktionens nollställen:

$$
x(20 - 2x) = 0
$$

Nollproduktmetoden ger

$$
x = 0 \quad \text{eller} \quad 20 - 2x = 0
$$

Vi löser den andra ekvationen. Vi adderar $2x$ i båda led:

$$
20 - 2x \mathbin{\mathbf{+}} \boldsymbol{2x} = 0 \mathbin{\mathbf{+}} \boldsymbol{2x}
$$

$$
20 = 2x
$$

Vi dividerar båda led med 2:

$$
\dfrac{20}{\mathbf{2}} = \dfrac{2x}{\mathbf{2}}
$$

$$
10 = x
$$

Nollställena är $x_1 = 0$ och $x_2 = 10$. Symmetrilinjen ligger mitt emellan nollställena:

$$
x_s = \dfrac{x_1 + x_2}{2}
$$

$$
x_s = \dfrac{0 + 10}{2} = 5
$$

Multiplicerar vi in $x$ i parentesen får vi $20x - 2x^2$. Talet framför $x^2$ är negativt, så parabeln har en maximipunkt. Arean är alltså störst när $x = 5$. Vi sätter in $x = 5$ i $A(x) = x(20 - 2x)$:

$$
A(5) = 5 \cdot (20 - 2 \cdot 5) = 5 \cdot 10 = 50
$$

Kontroll: $x = 4$ ger arean $4 \cdot 12 = 48$ och $x = 6$ ger $6 \cdot 8 = 48$. Båda är mindre än 50.

**Svar:** Högst 50 m². Då är sidorna 5 m och 10 m.
:::
:::

::: variant fordon
**En uppställningsplats för bilar ska hägnas in mot verkstadens vägg. Väggen är den ena sidan. De tre andra sidorna görs av 80 m stängsel. Låt $x$ m vara längden på de två sidor som går ut från väggen, se figuren.**

::: figur
<svg viewBox="18 -8 214 130" width="250" height="152" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Området sett uppifrån. Verkstadens vägg är den ena sidan. Två sidor med längden x går ut från den."><rect x="20" y="16" width="210" height="14" fill="#d9c9b4" stroke="#1f2530" stroke-width="1.4"/><line x1="34" y1="29" x2="42" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="48" y1="29" x2="56" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="62" y1="29" x2="70" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="76" y1="29" x2="84" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="90" y1="29" x2="98" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="104" y1="29" x2="112" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="118" y1="29" x2="126" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="132" y1="29" x2="140" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="146" y1="29" x2="154" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="160" y1="29" x2="168" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="174" y1="29" x2="182" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="188" y1="29" x2="196" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="202" y1="29" x2="210" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="216" y1="29" x2="224" y2="17" stroke="#a58f74" stroke-width="1"/><rect x="50" y="30" width="150" height="84" fill="#e4efdc"/><path d="M50 30 V114 H200 V30" fill="none" stroke="#1f5fa8" stroke-width="3"/><text x="115" y="8" font-size="15" text-anchor="middle" fill="#1f2530">Verkstadens vägg</text><text x="40" y="77" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="210" y="77" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>
:::

**a) Skriv en funktion $A(x)$ för områdets area.**
**b) Hur stor kan arean högst bli?**

::: handskrift
typ: ma2a-maxhage
variant: fordon
:::

::: textlosning
**a)** Två sidor är $x$ m var. Den tredje sidan får resten av stängslet, alltså $80 - 2x$ meter. Arean är längden gånger bredden:

$$
A(x) = x(80 - 2x)
$$

**Svar:** $A(x) = x(80 - 2x)$

**b)** Vi bestämmer först funktionens nollställen:

$$
x(80 - 2x) = 0
$$

Nollproduktmetoden ger

$$
x = 0 \quad \text{eller} \quad 80 - 2x = 0
$$

Vi löser den andra ekvationen. Vi adderar $2x$ i båda led:

$$
80 - 2x \mathbin{\mathbf{+}} \boldsymbol{2x} = 0 \mathbin{\mathbf{+}} \boldsymbol{2x}
$$

$$
80 = 2x
$$

Vi dividerar båda led med 2:

$$
\dfrac{80}{\mathbf{2}} = \dfrac{2x}{\mathbf{2}}
$$

$$
40 = x
$$

Nollställena är $x_1 = 0$ och $x_2 = 40$. Symmetrilinjen ligger mitt emellan nollställena:

$$
x_s = \dfrac{x_1 + x_2}{2}
$$

$$
x_s = \dfrac{0 + 40}{2} = 20
$$

Multiplicerar vi in $x$ i parentesen får vi $80x - 2x^2$. Talet framför $x^2$ är negativt, så parabeln har en maximipunkt. Arean är alltså störst när $x = 20$. Vi sätter in $x = 20$ i $A(x) = x(80 - 2x)$:

$$
A(20) = 20 \cdot (80 - 2 \cdot 20) = 20 \cdot 40 = 800
$$

Kontroll: $x = 19$ ger arean $19 \cdot 42 = 798$ och $x = 21$ ger $21 \cdot 38 = 798$. Båda är mindre än 800.

**Svar:** Högst 800 m². Då är sidorna 20 m och 40 m.
:::
:::

::: variant frisor
**En salong ska få en uteplats för kunderna mot husväggen. Väggen är den ena sidan. De tre andra sidorna görs av 20 m spaljé. Låt $x$ m vara längden på de två sidor som går ut från väggen, se figuren.**

::: figur
<svg viewBox="18 -8 214 130" width="250" height="152" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Området sett uppifrån. Salongens vägg är den ena sidan. Två sidor med längden x går ut från den."><rect x="20" y="16" width="210" height="14" fill="#d9c9b4" stroke="#1f2530" stroke-width="1.4"/><line x1="34" y1="29" x2="42" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="48" y1="29" x2="56" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="62" y1="29" x2="70" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="76" y1="29" x2="84" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="90" y1="29" x2="98" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="104" y1="29" x2="112" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="118" y1="29" x2="126" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="132" y1="29" x2="140" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="146" y1="29" x2="154" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="160" y1="29" x2="168" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="174" y1="29" x2="182" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="188" y1="29" x2="196" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="202" y1="29" x2="210" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="216" y1="29" x2="224" y2="17" stroke="#a58f74" stroke-width="1"/><rect x="50" y="30" width="150" height="84" fill="#e4efdc"/><path d="M50 30 V114 H200 V30" fill="none" stroke="#1f5fa8" stroke-width="3"/><text x="115" y="8" font-size="15" text-anchor="middle" fill="#1f2530">Salongens vägg</text><text x="40" y="77" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="210" y="77" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>
:::

**a) Skriv en funktion $A(x)$ för områdets area.**
**b) Hur stor kan arean högst bli?**

::: handskrift
typ: ma2a-maxhage
variant: frisor
:::

::: textlosning
**a)** Två sidor är $x$ m var. Den tredje sidan får resten av spaljén, alltså $20 - 2x$ meter. Arean är längden gånger bredden:

$$
A(x) = x(20 - 2x)
$$

**Svar:** $A(x) = x(20 - 2x)$

**b)** Vi bestämmer först funktionens nollställen:

$$
x(20 - 2x) = 0
$$

Nollproduktmetoden ger

$$
x = 0 \quad \text{eller} \quad 20 - 2x = 0
$$

Vi löser den andra ekvationen. Vi adderar $2x$ i båda led:

$$
20 - 2x \mathbin{\mathbf{+}} \boldsymbol{2x} = 0 \mathbin{\mathbf{+}} \boldsymbol{2x}
$$

$$
20 = 2x
$$

Vi dividerar båda led med 2:

$$
\dfrac{20}{\mathbf{2}} = \dfrac{2x}{\mathbf{2}}
$$

$$
10 = x
$$

Nollställena är $x_1 = 0$ och $x_2 = 10$. Symmetrilinjen ligger mitt emellan nollställena:

$$
x_s = \dfrac{x_1 + x_2}{2}
$$

$$
x_s = \dfrac{0 + 10}{2} = 5
$$

Multiplicerar vi in $x$ i parentesen får vi $20x - 2x^2$. Talet framför $x^2$ är negativt, så parabeln har en maximipunkt. Arean är alltså störst när $x = 5$. Vi sätter in $x = 5$ i $A(x) = x(20 - 2x)$:

$$
A(5) = 5 \cdot (20 - 2 \cdot 5) = 5 \cdot 10 = 50
$$

Kontroll: $x = 4$ ger arean $4 \cdot 12 = 48$ och $x = 6$ ger $6 \cdot 8 = 48$. Båda är mindre än 50.

**Svar:** Högst 50 m². Då är sidorna 5 m och 10 m.
:::
:::

::: variant handel
**En butik ska ha försäljning utomhus. Ytan avgränsas mot fasaden, som är den ena sidan. De tre andra sidorna görs av 28 m rep. Låt $x$ m vara längden på de två sidor som går ut från fasaden, se figuren.**

::: figur
<svg viewBox="18 -8 214 130" width="250" height="152" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Området sett uppifrån. Butikens fasad är den ena sidan. Två sidor med längden x går ut från den."><rect x="20" y="16" width="210" height="14" fill="#d9c9b4" stroke="#1f2530" stroke-width="1.4"/><line x1="34" y1="29" x2="42" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="48" y1="29" x2="56" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="62" y1="29" x2="70" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="76" y1="29" x2="84" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="90" y1="29" x2="98" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="104" y1="29" x2="112" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="118" y1="29" x2="126" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="132" y1="29" x2="140" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="146" y1="29" x2="154" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="160" y1="29" x2="168" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="174" y1="29" x2="182" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="188" y1="29" x2="196" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="202" y1="29" x2="210" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="216" y1="29" x2="224" y2="17" stroke="#a58f74" stroke-width="1"/><rect x="50" y="30" width="150" height="84" fill="#e4efdc"/><path d="M50 30 V114 H200 V30" fill="none" stroke="#1f5fa8" stroke-width="3"/><text x="115" y="8" font-size="15" text-anchor="middle" fill="#1f2530">Butikens fasad</text><text x="40" y="77" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="210" y="77" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>
:::

**a) Skriv en funktion $A(x)$ för områdets area.**
**b) Hur stor kan arean högst bli?**

::: handskrift
typ: ma2a-maxhage
variant: handel
:::

::: textlosning
**a)** Två sidor är $x$ m var. Den tredje sidan får resten av repet, alltså $28 - 2x$ meter. Arean är längden gånger bredden:

$$
A(x) = x(28 - 2x)
$$

**Svar:** $A(x) = x(28 - 2x)$

**b)** Vi bestämmer först funktionens nollställen:

$$
x(28 - 2x) = 0
$$

Nollproduktmetoden ger

$$
x = 0 \quad \text{eller} \quad 28 - 2x = 0
$$

Vi löser den andra ekvationen. Vi adderar $2x$ i båda led:

$$
28 - 2x \mathbin{\mathbf{+}} \boldsymbol{2x} = 0 \mathbin{\mathbf{+}} \boldsymbol{2x}
$$

$$
28 = 2x
$$

Vi dividerar båda led med 2:

$$
\dfrac{28}{\mathbf{2}} = \dfrac{2x}{\mathbf{2}}
$$

$$
14 = x
$$

Nollställena är $x_1 = 0$ och $x_2 = 14$. Symmetrilinjen ligger mitt emellan nollställena:

$$
x_s = \dfrac{x_1 + x_2}{2}
$$

$$
x_s = \dfrac{0 + 14}{2} = 7
$$

Multiplicerar vi in $x$ i parentesen får vi $28x - 2x^2$. Talet framför $x^2$ är negativt, så parabeln har en maximipunkt. Arean är alltså störst när $x = 7$. Vi sätter in $x = 7$ i $A(x) = x(28 - 2x)$:

$$
A(7) = 7 \cdot (28 - 2 \cdot 7) = 7 \cdot 14 = 98
$$

Kontroll: $x = 6$ ger arean $6 \cdot 16 = 96$ och $x = 8$ ger $8 \cdot 12 = 96$. Båda är mindre än 98.

**Svar:** Högst 98 m². Då är sidorna 7 m och 14 m.
:::
:::

::: variant hotell
**Ett hotell ska bygga en uteservering mot fasaden. Fasaden är den ena sidan. De tre andra sidorna görs av 36 m räcke. Låt $x$ m vara längden på de två sidor som går ut från fasaden, se figuren.**

::: figur
<svg viewBox="18 -8 214 130" width="250" height="152" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Området sett uppifrån. Hotellets fasad är den ena sidan. Två sidor med längden x går ut från den."><rect x="20" y="16" width="210" height="14" fill="#d9c9b4" stroke="#1f2530" stroke-width="1.4"/><line x1="34" y1="29" x2="42" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="48" y1="29" x2="56" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="62" y1="29" x2="70" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="76" y1="29" x2="84" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="90" y1="29" x2="98" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="104" y1="29" x2="112" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="118" y1="29" x2="126" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="132" y1="29" x2="140" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="146" y1="29" x2="154" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="160" y1="29" x2="168" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="174" y1="29" x2="182" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="188" y1="29" x2="196" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="202" y1="29" x2="210" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="216" y1="29" x2="224" y2="17" stroke="#a58f74" stroke-width="1"/><rect x="50" y="30" width="150" height="84" fill="#e4efdc"/><path d="M50 30 V114 H200 V30" fill="none" stroke="#1f5fa8" stroke-width="3"/><text x="115" y="8" font-size="15" text-anchor="middle" fill="#1f2530">Hotellets fasad</text><text x="40" y="77" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="210" y="77" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>
:::

**a) Skriv en funktion $A(x)$ för områdets area.**
**b) Hur stor kan arean högst bli?**

::: handskrift
typ: ma2a-maxhage
variant: hotell
:::

::: textlosning
**a)** Två sidor är $x$ m var. Den tredje sidan får resten av räcket, alltså $36 - 2x$ meter. Arean är längden gånger bredden:

$$
A(x) = x(36 - 2x)
$$

**Svar:** $A(x) = x(36 - 2x)$

**b)** Vi bestämmer först funktionens nollställen:

$$
x(36 - 2x) = 0
$$

Nollproduktmetoden ger

$$
x = 0 \quad \text{eller} \quad 36 - 2x = 0
$$

Vi löser den andra ekvationen. Vi adderar $2x$ i båda led:

$$
36 - 2x \mathbin{\mathbf{+}} \boldsymbol{2x} = 0 \mathbin{\mathbf{+}} \boldsymbol{2x}
$$

$$
36 = 2x
$$

Vi dividerar båda led med 2:

$$
\dfrac{36}{\mathbf{2}} = \dfrac{2x}{\mathbf{2}}
$$

$$
18 = x
$$

Nollställena är $x_1 = 0$ och $x_2 = 18$. Symmetrilinjen ligger mitt emellan nollställena:

$$
x_s = \dfrac{x_1 + x_2}{2}
$$

$$
x_s = \dfrac{0 + 18}{2} = 9
$$

Multiplicerar vi in $x$ i parentesen får vi $36x - 2x^2$. Talet framför $x^2$ är negativt, så parabeln har en maximipunkt. Arean är alltså störst när $x = 9$. Vi sätter in $x = 9$ i $A(x) = x(36 - 2x)$:

$$
A(9) = 9 \cdot (36 - 2 \cdot 9) = 9 \cdot 18 = 162
$$

Kontroll: $x = 8$ ger arean $8 \cdot 20 = 160$ och $x = 10$ ger $10 \cdot 16 = 160$. Båda är mindre än 162.

**Svar:** Högst 162 m². Då är sidorna 9 m och 18 m.
:::
:::

::: variant industri
**Ett upplag ska hägnas in mot fabrikens vägg. Väggen är den ena sidan. De tre andra sidorna görs av 80 m stängsel. Låt $x$ m vara längden på de två sidor som går ut från väggen, se figuren.**

::: figur
<svg viewBox="18 -8 214 130" width="250" height="152" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Området sett uppifrån. Fabrikens vägg är den ena sidan. Två sidor med längden x går ut från den."><rect x="20" y="16" width="210" height="14" fill="#d9c9b4" stroke="#1f2530" stroke-width="1.4"/><line x1="34" y1="29" x2="42" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="48" y1="29" x2="56" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="62" y1="29" x2="70" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="76" y1="29" x2="84" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="90" y1="29" x2="98" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="104" y1="29" x2="112" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="118" y1="29" x2="126" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="132" y1="29" x2="140" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="146" y1="29" x2="154" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="160" y1="29" x2="168" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="174" y1="29" x2="182" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="188" y1="29" x2="196" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="202" y1="29" x2="210" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="216" y1="29" x2="224" y2="17" stroke="#a58f74" stroke-width="1"/><rect x="50" y="30" width="150" height="84" fill="#e4efdc"/><path d="M50 30 V114 H200 V30" fill="none" stroke="#1f5fa8" stroke-width="3"/><text x="115" y="8" font-size="15" text-anchor="middle" fill="#1f2530">Fabrikens vägg</text><text x="40" y="77" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="210" y="77" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>
:::

**a) Skriv en funktion $A(x)$ för områdets area.**
**b) Hur stor kan arean högst bli?**

::: handskrift
typ: ma2a-maxhage
variant: industri
:::

::: textlosning
**a)** Två sidor är $x$ m var. Den tredje sidan får resten av stängslet, alltså $80 - 2x$ meter. Arean är längden gånger bredden:

$$
A(x) = x(80 - 2x)
$$

**Svar:** $A(x) = x(80 - 2x)$

**b)** Vi bestämmer först funktionens nollställen:

$$
x(80 - 2x) = 0
$$

Nollproduktmetoden ger

$$
x = 0 \quad \text{eller} \quad 80 - 2x = 0
$$

Vi löser den andra ekvationen. Vi adderar $2x$ i båda led:

$$
80 - 2x \mathbin{\mathbf{+}} \boldsymbol{2x} = 0 \mathbin{\mathbf{+}} \boldsymbol{2x}
$$

$$
80 = 2x
$$

Vi dividerar båda led med 2:

$$
\dfrac{80}{\mathbf{2}} = \dfrac{2x}{\mathbf{2}}
$$

$$
40 = x
$$

Nollställena är $x_1 = 0$ och $x_2 = 40$. Symmetrilinjen ligger mitt emellan nollställena:

$$
x_s = \dfrac{x_1 + x_2}{2}
$$

$$
x_s = \dfrac{0 + 40}{2} = 20
$$

Multiplicerar vi in $x$ i parentesen får vi $80x - 2x^2$. Talet framför $x^2$ är negativt, så parabeln har en maximipunkt. Arean är alltså störst när $x = 20$. Vi sätter in $x = 20$ i $A(x) = x(80 - 2x)$:

$$
A(20) = 20 \cdot (80 - 2 \cdot 20) = 20 \cdot 40 = 800
$$

Kontroll: $x = 19$ ger arean $19 \cdot 42 = 798$ och $x = 21$ ger $21 \cdot 38 = 798$. Båda är mindre än 800.

**Svar:** Högst 800 m². Då är sidorna 20 m och 40 m.
:::
:::

::: variant natur
**En rasthage ska byggas mot ladugårdens vägg. Väggen är den ena sidan. De tre andra sidorna görs av 120 m stängsel. Låt $x$ m vara längden på de två sidor som går ut från väggen, se figuren.**

::: figur
<svg viewBox="18 -8 214 130" width="250" height="152" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Området sett uppifrån. Ladugårdens vägg är den ena sidan. Två sidor med längden x går ut från den."><rect x="20" y="16" width="210" height="14" fill="#d9c9b4" stroke="#1f2530" stroke-width="1.4"/><line x1="34" y1="29" x2="42" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="48" y1="29" x2="56" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="62" y1="29" x2="70" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="76" y1="29" x2="84" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="90" y1="29" x2="98" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="104" y1="29" x2="112" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="118" y1="29" x2="126" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="132" y1="29" x2="140" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="146" y1="29" x2="154" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="160" y1="29" x2="168" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="174" y1="29" x2="182" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="188" y1="29" x2="196" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="202" y1="29" x2="210" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="216" y1="29" x2="224" y2="17" stroke="#a58f74" stroke-width="1"/><rect x="50" y="30" width="150" height="84" fill="#e4efdc"/><path d="M50 30 V114 H200 V30" fill="none" stroke="#1f5fa8" stroke-width="3"/><text x="115" y="8" font-size="15" text-anchor="middle" fill="#1f2530">Ladugårdens vägg</text><text x="40" y="77" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="210" y="77" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>
:::

**a) Skriv en funktion $A(x)$ för områdets area.**
**b) Hur stor kan arean högst bli?**

::: handskrift
typ: ma2a-maxhage
variant: natur
:::

::: textlosning
**a)** Två sidor är $x$ m var. Den tredje sidan får resten av stängslet, alltså $120 - 2x$ meter. Arean är längden gånger bredden:

$$
A(x) = x(120 - 2x)
$$

**Svar:** $A(x) = x(120 - 2x)$

**b)** Vi bestämmer först funktionens nollställen:

$$
x(120 - 2x) = 0
$$

Nollproduktmetoden ger

$$
x = 0 \quad \text{eller} \quad 120 - 2x = 0
$$

Vi löser den andra ekvationen. Vi adderar $2x$ i båda led:

$$
120 - 2x \mathbin{\mathbf{+}} \boldsymbol{2x} = 0 \mathbin{\mathbf{+}} \boldsymbol{2x}
$$

$$
120 = 2x
$$

Vi dividerar båda led med 2:

$$
\dfrac{120}{\mathbf{2}} = \dfrac{2x}{\mathbf{2}}
$$

$$
60 = x
$$

Nollställena är $x_1 = 0$ och $x_2 = 60$. Symmetrilinjen ligger mitt emellan nollställena:

$$
x_s = \dfrac{x_1 + x_2}{2}
$$

$$
x_s = \dfrac{0 + 60}{2} = 30
$$

Multiplicerar vi in $x$ i parentesen får vi $120x - 2x^2$. Talet framför $x^2$ är negativt, så parabeln har en maximipunkt. Arean är alltså störst när $x = 30$. Vi sätter in $x = 30$ i $A(x) = x(120 - 2x)$:

$$
A(30) = 30 \cdot (120 - 2 \cdot 30) = 30 \cdot 60 = 1\,800
$$

Kontroll: $x = 29$ ger arean $29 \cdot 62 = 1\,798$ och $x = 31$ ger $31 \cdot 58 = 1\,798$. Båda är mindre än 1 800.

**Svar:** Högst 1 800 m². Då är sidorna 30 m och 60 m.
:::
:::

::: variant restaurang
**En restaurang ska bygga en uteservering mot sin vägg. Väggen är den ena sidan. De tre andra sidorna görs av 32 m staket. Låt $x$ m vara längden på de två sidor som går ut från väggen, se figuren.**

::: figur
<svg viewBox="18 -8 214 130" width="250" height="152" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Området sett uppifrån. Restaurangens vägg är den ena sidan. Två sidor med längden x går ut från den."><rect x="20" y="16" width="210" height="14" fill="#d9c9b4" stroke="#1f2530" stroke-width="1.4"/><line x1="34" y1="29" x2="42" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="48" y1="29" x2="56" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="62" y1="29" x2="70" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="76" y1="29" x2="84" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="90" y1="29" x2="98" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="104" y1="29" x2="112" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="118" y1="29" x2="126" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="132" y1="29" x2="140" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="146" y1="29" x2="154" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="160" y1="29" x2="168" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="174" y1="29" x2="182" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="188" y1="29" x2="196" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="202" y1="29" x2="210" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="216" y1="29" x2="224" y2="17" stroke="#a58f74" stroke-width="1"/><rect x="50" y="30" width="150" height="84" fill="#e4efdc"/><path d="M50 30 V114 H200 V30" fill="none" stroke="#1f5fa8" stroke-width="3"/><text x="115" y="8" font-size="15" text-anchor="middle" fill="#1f2530">Restaurangens vägg</text><text x="40" y="77" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="210" y="77" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>
:::

**a) Skriv en funktion $A(x)$ för områdets area.**
**b) Hur stor kan arean högst bli?**

::: handskrift
typ: ma2a-maxhage
variant: restaurang
:::

::: textlosning
**a)** Två sidor är $x$ m var. Den tredje sidan får resten av staketet, alltså $32 - 2x$ meter. Arean är längden gånger bredden:

$$
A(x) = x(32 - 2x)
$$

**Svar:** $A(x) = x(32 - 2x)$

**b)** Vi bestämmer först funktionens nollställen:

$$
x(32 - 2x) = 0
$$

Nollproduktmetoden ger

$$
x = 0 \quad \text{eller} \quad 32 - 2x = 0
$$

Vi löser den andra ekvationen. Vi adderar $2x$ i båda led:

$$
32 - 2x \mathbin{\mathbf{+}} \boldsymbol{2x} = 0 \mathbin{\mathbf{+}} \boldsymbol{2x}
$$

$$
32 = 2x
$$

Vi dividerar båda led med 2:

$$
\dfrac{32}{\mathbf{2}} = \dfrac{2x}{\mathbf{2}}
$$

$$
16 = x
$$

Nollställena är $x_1 = 0$ och $x_2 = 16$. Symmetrilinjen ligger mitt emellan nollställena:

$$
x_s = \dfrac{x_1 + x_2}{2}
$$

$$
x_s = \dfrac{0 + 16}{2} = 8
$$

Multiplicerar vi in $x$ i parentesen får vi $32x - 2x^2$. Talet framför $x^2$ är negativt, så parabeln har en maximipunkt. Arean är alltså störst när $x = 8$. Vi sätter in $x = 8$ i $A(x) = x(32 - 2x)$:

$$
A(8) = 8 \cdot (32 - 2 \cdot 8) = 8 \cdot 16 = 128
$$

Kontroll: $x = 7$ ger arean $7 \cdot 18 = 126$ och $x = 9$ ger $9 \cdot 14 = 126$. Båda är mindre än 128.

**Svar:** Högst 128 m². Då är sidorna 8 m och 16 m.
:::
:::

::: variant vvs
**Vid ett dräneringsjobb ska ett arbetsområde spärras av mot husgrunden. Grunden är den ena sidan. De tre andra sidorna görs av 40 m stängsel. Låt $x$ m vara längden på de två sidor som går ut från grunden, se figuren.**

::: figur
<svg viewBox="18 -8 214 130" width="250" height="152" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Området sett uppifrån. Husgrund är den ena sidan. Två sidor med längden x går ut från den."><rect x="20" y="16" width="210" height="14" fill="#d9c9b4" stroke="#1f2530" stroke-width="1.4"/><line x1="34" y1="29" x2="42" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="48" y1="29" x2="56" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="62" y1="29" x2="70" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="76" y1="29" x2="84" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="90" y1="29" x2="98" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="104" y1="29" x2="112" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="118" y1="29" x2="126" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="132" y1="29" x2="140" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="146" y1="29" x2="154" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="160" y1="29" x2="168" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="174" y1="29" x2="182" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="188" y1="29" x2="196" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="202" y1="29" x2="210" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="216" y1="29" x2="224" y2="17" stroke="#a58f74" stroke-width="1"/><rect x="50" y="30" width="150" height="84" fill="#e4efdc"/><path d="M50 30 V114 H200 V30" fill="none" stroke="#1f5fa8" stroke-width="3"/><text x="115" y="8" font-size="15" text-anchor="middle" fill="#1f2530">Husgrund</text><text x="40" y="77" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="210" y="77" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>
:::

**a) Skriv en funktion $A(x)$ för områdets area.**
**b) Hur stor kan arean högst bli?**

::: handskrift
typ: ma2a-maxhage
variant: vvs
:::

::: textlosning
**a)** Två sidor är $x$ m var. Den tredje sidan får resten av stängslet, alltså $40 - 2x$ meter. Arean är längden gånger bredden:

$$
A(x) = x(40 - 2x)
$$

**Svar:** $A(x) = x(40 - 2x)$

**b)** Vi bestämmer först funktionens nollställen:

$$
x(40 - 2x) = 0
$$

Nollproduktmetoden ger

$$
x = 0 \quad \text{eller} \quad 40 - 2x = 0
$$

Vi löser den andra ekvationen. Vi adderar $2x$ i båda led:

$$
40 - 2x \mathbin{\mathbf{+}} \boldsymbol{2x} = 0 \mathbin{\mathbf{+}} \boldsymbol{2x}
$$

$$
40 = 2x
$$

Vi dividerar båda led med 2:

$$
\dfrac{40}{\mathbf{2}} = \dfrac{2x}{\mathbf{2}}
$$

$$
20 = x
$$

Nollställena är $x_1 = 0$ och $x_2 = 20$. Symmetrilinjen ligger mitt emellan nollställena:

$$
x_s = \dfrac{x_1 + x_2}{2}
$$

$$
x_s = \dfrac{0 + 20}{2} = 10
$$

Multiplicerar vi in $x$ i parentesen får vi $40x - 2x^2$. Talet framför $x^2$ är negativt, så parabeln har en maximipunkt. Arean är alltså störst när $x = 10$. Vi sätter in $x = 10$ i $A(x) = x(40 - 2x)$:

$$
A(10) = 10 \cdot (40 - 2 \cdot 10) = 10 \cdot 20 = 200
$$

Kontroll: $x = 9$ ger arean $9 \cdot 22 = 198$ och $x = 11$ ger $11 \cdot 18 = 198$. Båda är mindre än 200.

**Svar:** Högst 200 m². Då är sidorna 10 m och 20 m.
:::
:::

::: variant vard
**Ett äldreboende ska anlägga en trädgård mot husväggen. Väggen är den ena sidan. De tre andra sidorna görs av 36 m staket. Låt $x$ m vara längden på de två sidor som går ut från väggen, se figuren.**

::: figur
<svg viewBox="18 -8 214 130" width="250" height="152" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Området sett uppifrån. Husvägg är den ena sidan. Två sidor med längden x går ut från den."><rect x="20" y="16" width="210" height="14" fill="#d9c9b4" stroke="#1f2530" stroke-width="1.4"/><line x1="34" y1="29" x2="42" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="48" y1="29" x2="56" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="62" y1="29" x2="70" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="76" y1="29" x2="84" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="90" y1="29" x2="98" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="104" y1="29" x2="112" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="118" y1="29" x2="126" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="132" y1="29" x2="140" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="146" y1="29" x2="154" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="160" y1="29" x2="168" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="174" y1="29" x2="182" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="188" y1="29" x2="196" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="202" y1="29" x2="210" y2="17" stroke="#a58f74" stroke-width="1"/><line x1="216" y1="29" x2="224" y2="17" stroke="#a58f74" stroke-width="1"/><rect x="50" y="30" width="150" height="84" fill="#e4efdc"/><path d="M50 30 V114 H200 V30" fill="none" stroke="#1f5fa8" stroke-width="3"/><text x="115" y="8" font-size="15" text-anchor="middle" fill="#1f2530">Husvägg</text><text x="40" y="77" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="210" y="77" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>
:::

**a) Skriv en funktion $A(x)$ för områdets area.**
**b) Hur stor kan arean högst bli?**

::: handskrift
typ: ma2a-maxhage
variant: vard
:::

::: textlosning
**a)** Två sidor är $x$ m var. Den tredje sidan får resten av staketet, alltså $36 - 2x$ meter. Arean är längden gånger bredden:

$$
A(x) = x(36 - 2x)
$$

**Svar:** $A(x) = x(36 - 2x)$

**b)** Vi bestämmer först funktionens nollställen:

$$
x(36 - 2x) = 0
$$

Nollproduktmetoden ger

$$
x = 0 \quad \text{eller} \quad 36 - 2x = 0
$$

Vi löser den andra ekvationen. Vi adderar $2x$ i båda led:

$$
36 - 2x \mathbin{\mathbf{+}} \boldsymbol{2x} = 0 \mathbin{\mathbf{+}} \boldsymbol{2x}
$$

$$
36 = 2x
$$

Vi dividerar båda led med 2:

$$
\dfrac{36}{\mathbf{2}} = \dfrac{2x}{\mathbf{2}}
$$

$$
18 = x
$$

Nollställena är $x_1 = 0$ och $x_2 = 18$. Symmetrilinjen ligger mitt emellan nollställena:

$$
x_s = \dfrac{x_1 + x_2}{2}
$$

$$
x_s = \dfrac{0 + 18}{2} = 9
$$

Multiplicerar vi in $x$ i parentesen får vi $36x - 2x^2$. Talet framför $x^2$ är negativt, så parabeln har en maximipunkt. Arean är alltså störst när $x = 9$. Vi sätter in $x = 9$ i $A(x) = x(36 - 2x)$:

$$
A(9) = 9 \cdot (36 - 2 \cdot 9) = 9 \cdot 18 = 162
$$

Kontroll: $x = 8$ ger arean $8 \cdot 20 = 160$ och $x = 10$ ger $10 \cdot 16 = 160$. Båda är mindre än 162.

**Svar:** Högst 162 m². Då är sidorna 9 m och 18 m.
:::
:::
:::

## Två punkter på samma höjd

Alla parablar skär inte $x$-axeln. Då finns det inga nollställen att utgå från. Men två punkter på
samma höjd är varandras spegelpunkter, som i avsnitt 3.2. Symmetrilinjen ligger mitt emellan dem.

Funktionen $f(x) = x^2 - 4x + 5$ saknar nollställen. Där grafen skär $y$-axeln är $f(0) = 5$. Vi
söker det andra $x$ där funktionsvärdet är 5:

$$
x^2 - 4x + 5 = 5
$$

När vi subtraherar 5 i båda led försvinner talet 5, och vi kan använda nollproduktmetoden:

$$
x^2 - 4x = 0
$$

$$
x(x - 4) = 0
$$

$$
x = 0 \quad \text{eller} \quad x = 4
$$

::: figur
<svg viewBox="-28 -236 258 258" width="318" height="318" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till f(x) = x² − 4x + 5. Punkterna (0, 5) och (4, 5) ligger på samma höjd. Symmetrilinjen x = 2 är streckad, och minimipunkten är (2, 1)."><line x1="0" y1="0" x2="0" y2="-210" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="40" y1="0" x2="40" y2="-210" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="80" y1="0" x2="80" y2="-210" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="120" y1="0" x2="120" y2="-210" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="160" y1="0" x2="160" y2="-210" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="200" y1="0" x2="200" y2="-210" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="200" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-30" x2="200" y2="-30" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-60" x2="200" y2="-60" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-90" x2="200" y2="-90" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-120" x2="200" y2="-120" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-150" x2="200" y2="-150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-180" x2="200" y2="-180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-210" x2="200" y2="-210" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="218" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="227,0 217,-4.5 217,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-222" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-231 -4.5,-221 4.5,-221" fill="#1f2530"/><text x="226" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-220" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="40" y="17" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="80" y="17" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="120" y="17" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="160" y="17" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="200" y="17" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="-6" y="-25" font-size="14" text-anchor="end" fill="#1f2530">1</text><text x="-6" y="-55" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="-6" y="-85" font-size="14" text-anchor="end" fill="#1f2530">3</text><text x="-6" y="-115" font-size="14" text-anchor="end" fill="#1f2530">4</text><text x="-6" y="-145" font-size="14" text-anchor="end" fill="#1f2530">5</text><text x="-6" y="-175" font-size="14" text-anchor="end" fill="#1f2530">6</text><text x="-6" y="-205" font-size="14" text-anchor="end" fill="#1f2530">7</text><line x1="80" y1="0" x2="80" y2="-204" stroke="#b8480f" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="0" y1="-150" x2="160" y2="-150" stroke="#1f5fa8" stroke-width="1.4" stroke-dasharray="3 4"/><path d="M0.0 -150.0L2.2 -143.5L4.4 -137.2L6.6 -131.0L8.8 -125.0L11.0 -119.3L13.2 -113.7L15.4 -108.3L17.6 -103.0L19.8 -98.0L22.0 -93.1L24.2 -88.4L26.4 -83.9L28.6 -79.5L30.8 -75.4L33.0 -71.4L35.2 -67.6L37.4 -64.0L39.6 -60.6L41.8 -57.4L44.0 -54.3L46.2 -51.4L48.4 -48.7L50.6 -46.2L52.8 -43.9L55.0 -41.7L57.2 -39.8L59.4 -38.0L61.6 -36.4L63.8 -34.9L66.0 -33.7L68.2 -32.6L70.4 -31.7L72.6 -31.0L74.8 -30.5L77.0 -30.2L79.2 -30.0L81.4 -30.0L83.6 -30.2L85.8 -30.6L88.0 -31.2L90.2 -31.9L92.4 -32.9L94.6 -34.0L96.8 -35.3L99.0 -36.8L101.2 -38.4L103.4 -40.3L105.6 -42.3L107.8 -44.5L110.0 -46.9L112.2 -49.4L114.4 -52.2L116.6 -55.1L118.8 -58.2L121.0 -61.5L123.2 -65.0L125.4 -68.7L127.6 -72.5L129.8 -76.5L132.0 -80.7L134.2 -85.1L136.4 -89.6L138.6 -94.4L140.8 -99.3L143.0 -104.4L145.2 -109.7L147.4 -115.2L149.6 -120.8L151.8 -126.7L154.0 -132.7L156.2 -138.9L158.4 -145.3L160.6 -151.8L162.8 -158.6L165.0 -165.5L167.2 -172.6L169.4 -179.9L171.6 -187.3L173.8 -195.0L176.0 -202.8" fill="none" stroke="#1f5fa8" stroke-width="2.6" stroke-linejoin="round"/><circle cx="0" cy="-150" r="4.5" fill="#1f5fa8"/><circle cx="160" cy="-150" r="4.5" fill="#1f5fa8"/><circle cx="80" cy="-30" r="4.5" fill="#b8480f"/></svg>
:::

Symmetrilinjen ligger mitt emellan 0 och 4, alltså vid $x = 2$. Talet framför $x^2$ är positivt, så det
minsta värdet är $f(2) = 2^2 - 4 \cdot 2 + 5 = 1$.

::: exempel "Exempel 2 — Kallast på natten (Mellan)"
hjälpmedel: utan
**En natt är temperaturen utomhus $T(t) = 0{,}5t^2 - 4t + 10$ grader Celsius, där $t$ är antalet timmar efter midnatt. Modellen gäller fram till klockan 8.**

**a) Hur varmt är det vid midnatt, och när är det lika varmt igen?**
**b) När är det som kallast, och hur kallt är det då?**

::: handskrift
typ: ma2a-mintemp
:::

::: textlosning
**a)** Vid midnatt är $t = 0$:

$$
T(0) = 0{,}5 \cdot 0^2 - 4 \cdot 0 + 10 = 10
$$

Vi söker det andra $t$ där temperaturen är 10 grader:

$$
0{,}5t^2 - 4t + 10 = 10
$$

Vi subtraherar 10 i båda led:

$$
0{,}5t^2 - 4t + 10 \mathbin{\mathbf{-}} \mathbf{10} = 10 \mathbin{\mathbf{-}} \mathbf{10}
$$

$$
0{,}5t^2 - 4t = 0
$$

Vi bryter ut $t$ och använder nollproduktmetoden:

$$
t(0{,}5t - 4) = 0
$$

$$
t = 0 \quad \text{eller} \quad 0{,}5t - 4 = 0
$$

I den andra ekvationen adderar vi 4 i båda led:

$$
0{,}5t - 4 \mathbin{\mathbf{+}} \mathbf{4} = 0 \mathbin{\mathbf{+}} \mathbf{4}
$$

$$
0{,}5t = 4
$$

Vi dividerar båda led med 0,5:

$$
\dfrac{0{,}5t}{\mathbf{0{,}5}} = \dfrac{4}{\mathbf{0{,}5}}
$$

$$
t = 8
$$

**Svar:** Det är 10 °C vid midnatt och 10 °C igen klockan 8.

**b)** Vid $t = 0$ och $t = 8$ är temperaturen lika hög. Symmetrilinjen ligger därför mitt emellan:

$$
t_s = \dfrac{t_1 + t_2}{2}
$$

$$
t_s = \dfrac{0 + 8}{2} = 4
$$

::: figur
<svg viewBox="-28 -188 218 228" width="268" height="281" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till T(t) = 0,5t² − 4t + 10 från t = 0 till t = 8. Temperaturen är 10 grader både när t = 0 och när t = 8, och lägst, 2 grader, när t = 4."><line x1="0" y1="0" x2="0" y2="-150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="40" y1="0" x2="40" y2="-150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="80" y1="0" x2="80" y2="-150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="120" y1="0" x2="120" y2="-150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="160" y1="0" x2="160" y2="-150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="160" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-25" x2="160" y2="-25" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-50" x2="160" y2="-50" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-75" x2="160" y2="-75" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-100" x2="160" y2="-100" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-125" x2="160" y2="-125" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-150" x2="160" y2="-150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="178" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="187,0 177,-4.5 177,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-174" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-183 -4.5,-173 4.5,-173" fill="#1f2530"/><text x="186" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">t</tspan></text><text x="9" y="-172" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">T</tspan></text><text x="186" y="34" font-size="14" text-anchor="end" fill="#1f2530">h</text><text x="-9" y="-172" font-size="14" text-anchor="end" fill="#1f2530">°C</text><text x="40" y="17" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="80" y="17" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="120" y="17" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="160" y="17" font-size="14" text-anchor="middle" fill="#1f2530">8</text><text x="-6" y="-20" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="-6" y="-45" font-size="14" text-anchor="end" fill="#1f2530">4</text><text x="-6" y="-70" font-size="14" text-anchor="end" fill="#1f2530">6</text><text x="-6" y="-95" font-size="14" text-anchor="end" fill="#1f2530">8</text><text x="-6" y="-120" font-size="14" text-anchor="end" fill="#1f2530">10</text><text x="-6" y="-145" font-size="14" text-anchor="end" fill="#1f2530">12</text><line x1="80" y1="0" x2="80" y2="-145" stroke="#b8480f" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="0" y1="-125" x2="160" y2="-125" stroke="#1f5fa8" stroke-width="1.4" stroke-dasharray="3 4"/><path d="M0.0 -125.0L2.0 -120.1L4.0 -115.3L6.0 -110.6L8.0 -106.0L10.0 -101.6L12.0 -97.3L14.0 -93.1L16.0 -89.0L18.0 -85.1L20.0 -81.3L22.0 -77.6L24.0 -74.0L26.0 -70.6L28.0 -67.3L30.0 -64.1L32.0 -61.0L34.0 -58.1L36.0 -55.3L38.0 -52.6L40.0 -50.0L42.0 -47.6L44.0 -45.3L46.0 -43.1L48.0 -41.0L50.0 -39.1L52.0 -37.3L54.0 -35.6L56.0 -34.0L58.0 -32.6L60.0 -31.3L62.0 -30.1L64.0 -29.0L66.0 -28.1L68.0 -27.3L70.0 -26.6L72.0 -26.0L74.0 -25.6L76.0 -25.3L78.0 -25.1L80.0 -25.0L82.0 -25.1L84.0 -25.3L86.0 -25.6L88.0 -26.0L90.0 -26.6L92.0 -27.3L94.0 -28.1L96.0 -29.0L98.0 -30.1L100.0 -31.3L102.0 -32.6L104.0 -34.0L106.0 -35.6L108.0 -37.3L110.0 -39.1L112.0 -41.0L114.0 -43.1L116.0 -45.3L118.0 -47.6L120.0 -50.0L122.0 -52.6L124.0 -55.3L126.0 -58.1L128.0 -61.0L130.0 -64.1L132.0 -67.3L134.0 -70.6L136.0 -74.0L138.0 -77.6L140.0 -81.3L142.0 -85.1L144.0 -89.0L146.0 -93.1L148.0 -97.3L150.0 -101.6L152.0 -106.0L154.0 -110.6L156.0 -115.3L158.0 -120.1L160.0 -125.0" fill="none" stroke="#1f5fa8" stroke-width="2.6" stroke-linejoin="round"/><circle cx="0" cy="-125" r="4.5" fill="#1f5fa8"/><circle cx="160" cy="-125" r="4.5" fill="#1f5fa8"/><circle cx="80" cy="-25" r="4.5" fill="#b8480f"/></svg>
:::

Talet framför $t^2$ är positivt, så parabeln har en minimipunkt. Vi sätter in $t = 4$ i $T(t) = 0{,}5t^2 - 4t + 10$:

$$
T(4) = 0{,}5 \cdot 4^2 - 4 \cdot 4 + 10 = 8 - 16 + 10 = 2
$$

**Svar:** Klockan 4 är det kallast, 2 °C.
:::
:::

::: exempel "Exempel 3 — Priset som ger störst intäkt (Mellan)"
hjälpmedel: utan
**Ett kafé säljer 200 bullar om dagen för 20 kr styck. Ägaren räknar med att sälja 5 bullar färre om dagen för varje krona som priset höjs.**

**a) Skriv en funktion $I(x)$ för intäkten per dag när priset höjs med $x$ kr.**
**b) Vilket pris ger störst intäkt, och hur stor är den?**

::: handskrift
typ: ma2a-maxintakt
:::

::: textlosning
**a)** Intäkten är de pengar som kunderna betalar, alltså priset gånger antalet sålda bullar. Höjs priset med $x$ kr blir

- priset $20 + x$ kronor
- antalet sålda bullar $200 - 5x$.

$$
I(x) = (20 + x)(200 - 5x)
$$

**Svar:** $I(x) = (20 + x)(200 - 5x)$

**b)** Vi bestämmer först funktionens nollställen:

$$
(20 + x)(200 - 5x) = 0
$$

Nollproduktmetoden ger

$$
20 + x = 0 \quad \text{eller} \quad 200 - 5x = 0
$$

I den första ekvationen subtraherar vi 20 i båda led:

$$
20 + x \mathbin{\mathbf{-}} \mathbf{20} = 0 \mathbin{\mathbf{-}} \mathbf{20}
$$

$$
x = -20
$$

Vi löser den andra ekvationen. Vi adderar $5x$ i båda led:

$$
200 - 5x \mathbin{\mathbf{+}} \boldsymbol{5x} = 0 \mathbin{\mathbf{+}} \boldsymbol{5x}
$$

$$
200 = 5x
$$

Vi dividerar båda led med 5:

$$
\dfrac{200}{\mathbf{5}} = \dfrac{5x}{\mathbf{5}}
$$

$$
40 = x
$$

Nollställena är $x_1 = -20$ och $x_2 = 40$. Det första betyder att priset sänks med 20 kr, så att bullarna blir gratis. Det är inget rimligt pris, men vi behöver båda nollställena för att hitta symmetrilinjen:

$$
x_s = \dfrac{x_1 + x_2}{2}
$$

$$
x_s = \dfrac{-20 + 40}{2} = 10
$$

Multiplicerar vi ihop parenteserna blir termen med $x^2$ lika med $x \cdot (-5x) = -5x^2$. Talet framför $x^2$ är negativt, så parabeln har en maximipunkt. Vi sätter in $x = 10$ i $I(x) = (20 + x)(200 - 5x)$:

$$
I(10) = (20 + 10)(200 - 5 \cdot 10) = 30 \cdot 150 = 4\,500
$$

Priset är då $20 + 10 = 30$ kr.

Kontroll: priset 29 kr ger $29 \cdot 155 = 4\,495$ och priset 31 kr ger $31 \cdot 145 = 4\,495$. Båda är mindre än 4 500.

**Svar:** Priset 30 kr ger störst intäkt, 4 500 kr per dag.
:::
:::

## En parabel ur bredd och höjd

Bågar, portaler och tunnlar har ofta ungefär formen av en parabel. Vet du bredden och höjden kan
du själv ta fram funktionen.

En tunnel är 4 m bred vid marken och 2 m hög på mitten. Vi lägger origo vid den vänstra foten och
$x$-axeln längs marken:

::: figur
<svg viewBox="-28 -188 308 228" width="379" height="281" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tunnelns öppning som en parabel från (0, 0) till (4, 0) med högsta punkten (2, 2)."><line x1="0" y1="0" x2="0" y2="-150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="50" y1="0" x2="50" y2="-150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="100" y1="0" x2="100" y2="-150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="150" y1="0" x2="150" y2="-150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="200" y1="0" x2="200" y2="-150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="250" y1="0" x2="250" y2="-150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="250" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-50" x2="250" y2="-50" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-100" x2="250" y2="-100" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-150" x2="250" y2="-150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="268" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="277,0 267,-4.5 267,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-174" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-183 -4.5,-173 4.5,-173" fill="#1f2530"/><text x="276" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-172" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="276" y="34" font-size="14" text-anchor="end" fill="#1f2530">m</text><text x="-9" y="-172" font-size="14" text-anchor="end" fill="#1f2530">m</text><text x="50" y="17" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="100" y="17" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="150" y="17" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="200" y="17" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="-6" y="-45" font-size="14" text-anchor="end" fill="#1f2530">1</text><text x="-6" y="-95" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="-6" y="-145" font-size="14" text-anchor="end" fill="#1f2530">3</text><path d="M0.0 0.0L2.5 -4.9L5.0 -9.8L7.5 -14.4L10.0 -19.0L12.5 -23.4L15.0 -27.8L17.5 -31.9L20.0 -36.0L22.5 -39.9L25.0 -43.8L27.5 -47.4L30.0 -51.0L32.5 -54.4L35.0 -57.8L37.5 -60.9L40.0 -64.0L42.5 -66.9L45.0 -69.8L47.5 -72.4L50.0 -75.0L52.5 -77.4L55.0 -79.8L57.5 -81.9L60.0 -84.0L62.5 -85.9L65.0 -87.8L67.5 -89.4L70.0 -91.0L72.5 -92.4L75.0 -93.8L77.5 -94.9L80.0 -96.0L82.5 -96.9L85.0 -97.8L87.5 -98.4L90.0 -99.0L92.5 -99.4L95.0 -99.8L97.5 -99.9L100.0 -100.0L102.5 -99.9L105.0 -99.8L107.5 -99.4L110.0 -99.0L112.5 -98.4L115.0 -97.8L117.5 -96.9L120.0 -96.0L122.5 -94.9L125.0 -93.8L127.5 -92.4L130.0 -91.0L132.5 -89.4L135.0 -87.8L137.5 -85.9L140.0 -84.0L142.5 -81.9L145.0 -79.8L147.5 -77.4L150.0 -75.0L152.5 -72.4L155.0 -69.8L157.5 -66.9L160.0 -64.0L162.5 -60.9L165.0 -57.8L167.5 -54.4L170.0 -51.0L172.5 -47.4L175.0 -43.8L177.5 -39.9L180.0 -36.0L182.5 -31.9L185.0 -27.8L187.5 -23.4L190.0 -19.0L192.5 -14.4L195.0 -9.8L197.5 -4.9L200.0 0.0" fill="none" stroke="#1f5fa8" stroke-width="2.6" stroke-linejoin="round"/><circle cx="0" cy="0" r="4.5" fill="#1f5fa8"/><circle cx="200" cy="0" r="4.5" fill="#1f5fa8"/><circle cx="100" cy="-100" r="4.5" fill="#b8480f"/><text x="108" y="-109" font-size="15" text-anchor="start" fill="#1f2530">(2, 2)</text></svg>
:::

Nollställena är $x_1 = 0$ och $x_2 = 4$. Då kan funktionen skrivas $y = k \cdot x(x - 4)$, eftersom
produkten är noll precis när $x = 0$ eller $x = 4$. Talet $k$ är samma tal som $a$ i
$f(x) = ax^2 + bx + c$, för multiplicerar vi in $k \cdot x$ i parentesen blir den första termen $kx^2$. Det
bestämmer hur hög bågen blir. Mitt på är
$x = 2$ och $y = 2$:

$$
2 = k \cdot 2 \cdot (2 - 4)
$$

$$
2 = -4k
$$

$$
-0{,}5 = k
$$

Tunnelns form beskrivs av $y = -0{,}5x(x - 4)$. Talet $k$ är negativt, eftersom bågen har en högsta
punkt.

::: formel "Parabel ur bredd och höjd"
**1.** Lägg origo vid den ena foten och $x$-axeln längs marken.

**2.** Med bredden $b$ är nollställena 0 och $b$. Skriv

$$
y = k \cdot x(x - b)
$$

**3.** Sätt in $x$ och $y$ för punkten mitt på bågen och lös ut $k$.
:::

::: exempel "Exempel 4 — Portalen (Avancerad)"
hjälpmedel: utan
**En portal till en idrottshall har formen av en parabel. Den är 10 m bred vid marken och 5 m hög på mitten.**

::: figur
<svg viewBox="-36 -126 272 172" width="340" height="215" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En portal med formen av en parabel. Den är 10 meter bred vid marken och 5 meter hög på mitten."><path d="M-16 0 L-16 -122.0 L216 -122.0 L216 0 L200 0L197.5 -4.9L195.0 -9.8L192.5 -14.4L190.0 -19.0L187.5 -23.4L185.0 -27.8L182.5 -31.9L180.0 -36.0L177.5 -39.9L175.0 -43.8L172.5 -47.4L170.0 -51.0L167.5 -54.4L165.0 -57.8L162.5 -60.9L160.0 -64.0L157.5 -66.9L155.0 -69.8L152.5 -72.4L150.0 -75.0L147.5 -77.4L145.0 -79.8L142.5 -81.9L140.0 -84.0L137.5 -85.9L135.0 -87.8L132.5 -89.4L130.0 -91.0L127.5 -92.4L125.0 -93.8L122.5 -94.9L120.0 -96.0L117.5 -96.9L115.0 -97.8L112.5 -98.4L110.0 -99.0L107.5 -99.4L105.0 -99.8L102.5 -99.9L100.0 -100.0L97.5 -99.9L95.0 -99.8L92.5 -99.4L90.0 -99.0L87.5 -98.4L85.0 -97.8L82.5 -96.9L80.0 -96.0L77.5 -94.9L75.0 -93.8L72.5 -92.4L70.0 -91.0L67.5 -89.4L65.0 -87.8L62.5 -85.9L60.0 -84.0L57.5 -81.9L55.0 -79.8L52.5 -77.4L50.0 -75.0L47.5 -72.4L45.0 -69.8L42.5 -66.9L40.0 -64.0L37.5 -60.9L35.0 -57.8L32.5 -54.4L30.0 -51.0L27.5 -47.4L25.0 -43.8L22.5 -39.9L20.0 -36.0L17.5 -31.9L15.0 -27.8L12.5 -23.4L10.0 -19.0L7.5 -14.4L5.0 -9.8L2.5 -4.9L0.0 0.0 Z" fill="#e6d8c6" stroke="#1f2530" stroke-width="1.2"/><path d="M0 0L2.5 -4.9L5.0 -9.8L7.5 -14.4L10.0 -19.0L12.5 -23.4L15.0 -27.8L17.5 -31.9L20.0 -36.0L22.5 -39.9L25.0 -43.8L27.5 -47.4L30.0 -51.0L32.5 -54.4L35.0 -57.8L37.5 -60.9L40.0 -64.0L42.5 -66.9L45.0 -69.8L47.5 -72.4L50.0 -75.0L52.5 -77.4L55.0 -79.8L57.5 -81.9L60.0 -84.0L62.5 -85.9L65.0 -87.8L67.5 -89.4L70.0 -91.0L72.5 -92.4L75.0 -93.8L77.5 -94.9L80.0 -96.0L82.5 -96.9L85.0 -97.8L87.5 -98.4L90.0 -99.0L92.5 -99.4L95.0 -99.8L97.5 -99.9L100.0 -100.0L102.5 -99.9L105.0 -99.8L107.5 -99.4L110.0 -99.0L112.5 -98.4L115.0 -97.8L117.5 -96.9L120.0 -96.0L122.5 -94.9L125.0 -93.8L127.5 -92.4L130.0 -91.0L132.5 -89.4L135.0 -87.8L137.5 -85.9L140.0 -84.0L142.5 -81.9L145.0 -79.8L147.5 -77.4L150.0 -75.0L152.5 -72.4L155.0 -69.8L157.5 -66.9L160.0 -64.0L162.5 -60.9L165.0 -57.8L167.5 -54.4L170.0 -51.0L172.5 -47.4L175.0 -43.8L177.5 -39.9L180.0 -36.0L182.5 -31.9L185.0 -27.8L187.5 -23.4L190.0 -19.0L192.5 -14.4L195.0 -9.8L197.5 -4.9L200.0 0.0 Z" fill="#f4f7fb"/><path d="M0 0L2.5 -4.9L5.0 -9.8L7.5 -14.4L10.0 -19.0L12.5 -23.4L15.0 -27.8L17.5 -31.9L20.0 -36.0L22.5 -39.9L25.0 -43.8L27.5 -47.4L30.0 -51.0L32.5 -54.4L35.0 -57.8L37.5 -60.9L40.0 -64.0L42.5 -66.9L45.0 -69.8L47.5 -72.4L50.0 -75.0L52.5 -77.4L55.0 -79.8L57.5 -81.9L60.0 -84.0L62.5 -85.9L65.0 -87.8L67.5 -89.4L70.0 -91.0L72.5 -92.4L75.0 -93.8L77.5 -94.9L80.0 -96.0L82.5 -96.9L85.0 -97.8L87.5 -98.4L90.0 -99.0L92.5 -99.4L95.0 -99.8L97.5 -99.9L100.0 -100.0L102.5 -99.9L105.0 -99.8L107.5 -99.4L110.0 -99.0L112.5 -98.4L115.0 -97.8L117.5 -96.9L120.0 -96.0L122.5 -94.9L125.0 -93.8L127.5 -92.4L130.0 -91.0L132.5 -89.4L135.0 -87.8L137.5 -85.9L140.0 -84.0L142.5 -81.9L145.0 -79.8L147.5 -77.4L150.0 -75.0L152.5 -72.4L155.0 -69.8L157.5 -66.9L160.0 -64.0L162.5 -60.9L165.0 -57.8L167.5 -54.4L170.0 -51.0L172.5 -47.4L175.0 -43.8L177.5 -39.9L180.0 -36.0L182.5 -31.9L185.0 -27.8L187.5 -23.4L190.0 -19.0L192.5 -14.4L195.0 -9.8L197.5 -4.9L200.0 0.0" fill="none" stroke="#1f5fa8" stroke-width="3"/><line x1="-34" y1="0" x2="234" y2="0" stroke="#1f2530" stroke-width="2"/><line x1="100" y1="-9" x2="100" y2="-91" stroke="#0f766e" stroke-width="1.6"/><line x1="100" y1="-9" x2="100" y2="-90" stroke="#0f766e" stroke-width="1.6"/><polygon points="100,-1 104.0,-10.0 96.0,-10.0" fill="#0f766e"/><polygon points="100,-98 104.0,-89.0 96.0,-89.0" fill="#0f766e"/><text x="109" y="-45" font-size="16" text-anchor="start" fill="#1f2530">5 m</text><line x1="8" y1="18" x2="192" y2="18" stroke="#0f766e" stroke-width="1.6"/><polygon points="0,18 9.0,22.0 9.0,14.0" fill="#0f766e"/><polygon points="200,18 191.0,22.0 191.0,14.0" fill="#0f766e"/><text x="100" y="38" font-size="16" text-anchor="middle" fill="#1f2530">10 m</text></svg>
:::

**a) Lägg in ett koordinatsystem och bestäm en funktion som beskriver portalens form.**
**b) Hur hög är portalen 2 m från vänstra kanten?**
**c) Hur bred är portalen på den höjden?**

::: handskrift
typ: ma2a-portal
:::

::: textlosning
**a)** Vi lägger origo vid portalens vänstra fot och $x$-axeln längs marken. Nollställena är då $x_1 = 0$ och $x_2 = 10$, och funktionen kan skrivas

$$
y = k \cdot x(x - 10)
$$

Mitt på portalen är $x = 5$, och där är höjden 5 m. Vi sätter in $x = 5$ och $y = 5$ i $y = k \cdot x(x - 10)$:

$$
5 = k \cdot 5 \cdot (5 - 10)
$$

$$
5 = -25k
$$

Vi dividerar båda led med $-25$:

$$
\dfrac{5}{\mathbf{-25}} = \dfrac{-25k}{\mathbf{-25}}
$$

$$
-0{,}2 = k
$$

**Svar:** $y = -0{,}2x(x - 10)$, med origo vid portalens vänstra fot

::: figur
<svg viewBox="-28 -134 218 174" width="268" height="214" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Portalen i ett koordinatsystem. Parabeln går från (0, 0) till (10, 0) och är som högst i (5, 5). Punkterna med x = 2 och x = 8 ligger lika högt."><line x1="0" y1="0" x2="0" y2="-96" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="32" y1="0" x2="32" y2="-96" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="64" y1="0" x2="64" y2="-96" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="96" y1="0" x2="96" y2="-96" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="128" y1="0" x2="128" y2="-96" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="160" y1="0" x2="160" y2="-96" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="160" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-32" x2="160" y2="-32" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-64" x2="160" y2="-64" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-96" x2="160" y2="-96" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="178" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="187,0 177,-4.5 177,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-120" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-129 -4.5,-119 4.5,-119" fill="#1f2530"/><text x="186" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-118" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="186" y="34" font-size="15" text-anchor="end" fill="#1f2530">m</text><text x="-9" y="-118" font-size="15" text-anchor="end" fill="#1f2530">m</text><text x="32" y="17" font-size="15" text-anchor="middle" fill="#1f2530">2</text><text x="64" y="17" font-size="15" text-anchor="middle" fill="#1f2530">4</text><text x="96" y="17" font-size="15" text-anchor="middle" fill="#1f2530">6</text><text x="128" y="17" font-size="15" text-anchor="middle" fill="#1f2530">8</text><text x="160" y="17" font-size="15" text-anchor="middle" fill="#1f2530">10</text><text x="-6" y="-27" font-size="15" text-anchor="end" fill="#1f2530">2</text><text x="-6" y="-59" font-size="15" text-anchor="end" fill="#1f2530">4</text><text x="-6" y="-91" font-size="15" text-anchor="end" fill="#1f2530">6</text><line x1="80" y1="0" x2="80" y2="-92.8" stroke="#b8480f" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="32" y1="-51.2" x2="128" y2="-51.2" stroke="#1f5fa8" stroke-width="1.4" stroke-dasharray="3 4"/><path d="M0.0 0.0L2.0 -4.0L4.0 -7.8L6.0 -11.6L8.0 -15.2L10.0 -18.8L12.0 -22.2L14.0 -25.6L16.0 -28.8L18.0 -31.9L20.0 -35.0L22.0 -38.0L24.0 -40.8L26.0 -43.5L28.0 -46.2L30.0 -48.8L32.0 -51.2L34.0 -53.5L36.0 -55.8L38.0 -58.0L40.0 -60.0L42.0 -62.0L44.0 -63.8L46.0 -65.5L48.0 -67.2L50.0 -68.8L52.0 -70.2L54.0 -71.5L56.0 -72.8L58.0 -74.0L60.0 -75.0L62.0 -76.0L64.0 -76.8L66.0 -77.5L68.0 -78.2L70.0 -78.8L72.0 -79.2L74.0 -79.5L76.0 -79.8L78.0 -80.0L80.0 -80.0L82.0 -80.0L84.0 -79.8L86.0 -79.5L88.0 -79.2L90.0 -78.8L92.0 -78.2L94.0 -77.5L96.0 -76.8L98.0 -76.0L100.0 -75.0L102.0 -74.0L104.0 -72.8L106.0 -71.5L108.0 -70.2L110.0 -68.8L112.0 -67.2L114.0 -65.5L116.0 -63.8L118.0 -62.0L120.0 -60.0L122.0 -58.0L124.0 -55.8L126.0 -53.5L128.0 -51.2L130.0 -48.8L132.0 -46.2L134.0 -43.5L136.0 -40.8L138.0 -38.0L140.0 -35.0L142.0 -31.9L144.0 -28.8L146.0 -25.6L148.0 -22.2L150.0 -18.8L152.0 -15.2L154.0 -11.6L156.0 -7.8L158.0 -4.0L160.0 0.0" fill="none" stroke="#1f5fa8" stroke-width="2.6" stroke-linejoin="round"/><circle cx="32" cy="-51.2" r="4.5" fill="#1f5fa8"/><circle cx="128" cy="-51.2" r="4.5" fill="#1f5fa8"/><circle cx="80" cy="-80" r="4.5" fill="#b8480f"/></svg>
:::

**b)** Vi sätter in $x = 2$ i $y = -0{,}2x(x - 10)$:

$$
y = -0{,}2 \cdot 2 \cdot (2 - 10) = -0{,}4 \cdot (-8) = 3{,}2
$$

**Svar:** 3,2 m

**c)** Portalen är symmetrisk. Höjden är därför 3,2 m också 2 m från den högra kanten, där $x = 10 - 2 = 8$. Bredden mellan de två punkterna är

$$
8 - 2 = 6
$$

**Svar:** 6 m
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Största eller minsta värde"
- Skriv en funktion och bestäm nollställena.
- Symmetrilinjen: $x_s = \dfrac{x_1 + x_2}{2}$
- Sätt in $x_s$ i funktionen.
- Negativt tal framför $x^2$ ger ett största värde, positivt ger ett minsta.
:::

::: sampunkt "Inga nollställen"
- Symmetrilinjen ligger mitt emellan två spegelpunkter (samma höjd).
- $f(0)$ är talet utan $x$. Sök det andra $x$ som ger samma värde.
- Exempel: $x^2 - 4x + 5 = 5$ ger $x = 0$ och $x = 4$, så $x_s = 2$.
:::

::: sampunkt "Area och intäkt"
- Mot en vägg: två sidor $x$ och en sida $L - 2x$. Arean är $x(L - 2x)$.
- Intäkt = priset gånger antalet sålda.
- Ett nollställe får vara orimligt. Det behövs för symmetrilinjen.
:::

::: sampunkt "Parabel ur bredd och höjd"
- Origo vid ena foten, bredden $b$.
- $y = k \cdot x(x - b)$, där $k$ är talet framför $x^2$.
- Punkten mitt på bågen ger $k$.
:::
:::
