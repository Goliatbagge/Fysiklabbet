---
id: ma3c-3.3
title: Mer om derivatan av potensfunktioner
course: Matematik fortsättning nivå 1c
chapter: Deriveringsregler
chapterNumber: 3
section: '3.3'
---

# Mer om derivatan av potensfunktioner

Hittills har vi deriverat $f(x) = x^n$ när exponenten $n$ är ett positivt
heltal. Men också $\sqrt{x}$ och $\dfrac{1}{x}$ kan skrivas som potenser:

$$
\sqrt{x} = x^{\frac{1}{2}} \qquad\qquad \frac{1}{x} = x^{-1}
$$

Här är exponenten ett bråk i det ena fallet och ett negativt tal i det andra.
Kan vi derivera även dem genom att multiplicera ned exponenten och minska den
med 1?

## Potensregeln för alla exponenter

Om regeln gäller ska vi få

$$
f(x) = x^{\frac{1}{2}} \quad\Rightarrow\quad f'(x) = \frac{1}{2}x^{-\frac{1}{2}} = \frac{1}{2\sqrt{x}}
$$

$$
f(x) = x^{-1} \quad\Rightarrow\quad f'(x) = -1 \cdot x^{-2} = -\frac{1}{x^2}
$$

Derivatans definition ger precis samma svar. Uträkningarna finns i formelrutan
nedan. De visar att regeln stämmer för exponenterna $\dfrac{1}{2}$ och $-1$. Det
går att bevisa att den gäller för alla reella exponenter, men det beviset kräver
mer än vi har gått igenom.

::: formel "Derivatan av potensfunktioner"
Om

$$
f(x) = x^a
$$

är

$$
f'(x) = ax^{a-1}
$$

för alla reella tal $a$ och alla $x > 0$.

- $a$ = exponent (ett reellt tal)

::: härledning "Härledning — Derivatan av $\sqrt{x}$ med derivatans definition"
Vi börjar med ändringskvoten för $f(x) = \sqrt{x}$.

$$
\frac{f(x+h) - f(x)}{h} = \frac{\sqrt{x+h} - \sqrt{x}}{h}
$$

Vi kan inte låta $h$ gå mot 0 ännu, eftersom nämnaren då blir 0. Vi förlänger
därför med $\sqrt{x+h} + \sqrt{x}$, så att konjugatregeln tar bort rottecknen i
täljaren.

$$
\begin{aligned}
&\frac{\sqrt{x+h} - \sqrt{x}}{h} \\
&= \frac{(\sqrt{x+h} - \sqrt{x})(\sqrt{x+h} + \sqrt{x})}{h(\sqrt{x+h} + \sqrt{x})} \\
&= \frac{x + h - x}{h(\sqrt{x+h} + \sqrt{x})} \\
&= \frac{h}{h(\sqrt{x+h} + \sqrt{x})} \\
&= \frac{1}{\sqrt{x+h} + \sqrt{x}}
\end{aligned}
$$

Nu är $h$ i nämnaren förkortat, och vi kan låta $h$ gå mot 0.

$$
f'(x) = \lim_{h \to 0} \frac{1}{\sqrt{x+h} + \sqrt{x}} = \frac{1}{\sqrt{x} + \sqrt{x}} = \frac{1}{2\sqrt{x}}
$$

Det är samma svar som regeln gav.
:::

::: härledning "Härledning — Derivatan av $\dfrac{1}{x}$ med derivatans definition"
Vi börjar med ändringskvoten för $f(x) = \dfrac{1}{x}$.

$$
\frac{f(x+h) - f(x)}{h} = \frac{\dfrac{1}{x+h} - \dfrac{1}{x}}{h}
$$

Vi skriver först de två bråken i täljaren med gemensam nämnare.

$$
\begin{aligned}
&\frac{1}{x+h} - \frac{1}{x} \\
&= \frac{x}{x(x+h)} - \frac{x+h}{x(x+h)} \\
&= \frac{x - (x+h)}{x(x+h)} \\
&= \frac{-h}{x(x+h)}
\end{aligned}
$$

Detta ska divideras med $h$. Då kan $h$ förkortas.

$$
\frac{f(x+h) - f(x)}{h} = \frac{-h}{h \cdot x(x+h)} = \frac{-1}{x(x+h)}
$$

Till sist låter vi $h$ gå mot 0.

$$
f'(x) = \lim_{h \to 0} \frac{-1}{x(x+h)} = \frac{-1}{x \cdot x} = -\frac{1}{x^2}
$$

Det är samma svar som regeln gav.
:::
:::

Villkoret $x > 0$ behövs eftersom en potens med ett bråk i exponenten,
till exempel $x^{\frac{1}{2}}$, inte är definierad för negativa $x$. Är
exponenten ett negativt heltal gäller regeln också för $x < 0$, men aldrig för
$x = 0$, eftersom vi då skulle dividera med 0.

I figuren är två tangenter till kurvan $y = \sqrt{x}$ ritade.

::: figur
<svg viewBox="0 0 345.2 237" width="397" height="273" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y = roten ur x med tangenten i punkten (1, 1), som har lutningen 0,5, och tangenten i punkten (4, 2), som har lutningen 0,25."><line x1="23.6" y1="22" x2="23.6" y2="225" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="119.6" y1="22" x2="119.6" y2="225" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="167.6" y1="22" x2="167.6" y2="225" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="215.6" y1="22" x2="215.6" y2="225" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="263.6" y1="22" x2="263.6" y2="225" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="311.6" y1="22" x2="311.6" y2="225" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="138" x2="321.2" y2="138" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="80" x2="321.2" y2="80" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="22" x2="321.2" y2="22" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="196" x2="325.2" y2="196" stroke="#1f2530" stroke-width="1.6"/><polygon points="331.2,196 322.2,191.5 322.2,200.5" fill="#1f2530"/><line x1="71.6" y1="225" x2="71.6" y2="18" stroke="#1f2530" stroke-width="1.6"/><polygon points="71.6,12 67.1,21 76.1,21" fill="#1f2530"/><text x="330.2" y="187" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="81.6" y="23" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="119.6" y="215" font-size="17" text-anchor="middle" fill="#1f2530">1</text><text x="167.6" y="215" font-size="17" text-anchor="middle" fill="#1f2530">2</text><text x="215.6" y="215" font-size="17" text-anchor="middle" fill="#1f2530">3</text><text x="263.6" y="215" font-size="17" text-anchor="middle" fill="#1f2530">4</text><text x="311.6" y="215" font-size="17" text-anchor="middle" fill="#1f2530">5</text><text x="65.6" y="144" font-size="17" text-anchor="end" fill="#1f2530">1</text><text x="65.6" y="86" font-size="17" text-anchor="end" fill="#1f2530">2</text><polyline points="71.6,196 72.6,187.8" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><polyline points="72.6,187.8 75,180.5 77.5,175.6 80,171.7 82.5,168.4 85,165.4 87.5,162.6 90,160.1 92.5,157.8 94.9,155.6 97.4,153.5 99.9,151.5 102.4,149.5 104.9,147.7 107.4,145.9 109.9,144.2 112.3,142.6 114.8,141 117.3,139.4 119.8,137.9 122.3,136.4 124.8,135 127.3,133.5 129.7,132.2 132.2,130.8 134.7,129.5 137.2,128.2 139.7,126.9 142.2,125.7 144.7,124.4 147.2,123.2 149.6,122 152.1,120.9 154.6,119.7 157.1,118.6 159.6,117.5 162.1,116.4 164.6,115.3 167,114.2 169.5,113.2 172,112.1 174.5,111.1 177,110.1 179.5,109.1 182,108.1 184.4,107.1 186.9,106.1 189.4,105.1 191.9,104.2 194.4,103.2 196.9,102.3 199.4,101.4 201.9,100.5 204.3,99.5 206.8,98.6 209.3,97.8 211.8,96.9 214.3,96 216.8,95.1 219.3,94.3 221.7,93.4 224.2,92.6 226.7,91.7 229.2,90.9 231.7,90.1 234.2,89.3 236.7,88.4 239.1,87.6 241.6,86.8 244.1,86 246.6,85.3 249.1,84.5 251.6,83.7 254.1,82.9 256.6,82.1 259,81.4 261.5,80.6 264,79.9 266.5,79.1 269,78.4 271.5,77.6 274,76.9 276.4,76.2 278.9,75.5 281.4,74.7 283.9,74 286.4,73.3 288.9,72.6 291.4,71.9 293.8,71.2 296.3,70.5 298.8,69.8 301.3,69.1 303.8,68.4 306.3,67.8 308.8,67.1 311.3,66.4 313.7,65.7 316.2,65.1 318.7,64.4 321.2,63.7" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><line x1="23.6" y1="196" x2="244.4" y2="62.6" stroke="#c8324a" stroke-width="2"/><line x1="129.2" y1="120.6" x2="321.2" y2="62.6" stroke="#4a7d3a" stroke-width="2"/><circle cx="119.6" cy="138" r="3.6" fill="#c8324a"/><circle cx="263.6" cy="80" r="3.6" fill="#4a7d3a"/><text x="143.6" y="71.5" font-size="17" text-anchor="middle" fill="#c8324a"><tspan font-style="italic">k</tspan> = 0,5</text><text x="263.6" y="108" font-size="17" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">k</tspan> = 0,25</text></svg>
:::

Tangenternas lutning får vi ur derivatan $y' = \dfrac{1}{2\sqrt{x}}$:

$$
y'(1) = \frac{1}{2\sqrt{1}} = 0{,}5 \qquad\qquad y'(4) = \frac{1}{2\sqrt{4}} = 0{,}25
$$

Ju större $x$ är, desto större är nämnaren och desto mindre blir lutningen.
Kurvan stiger alltså hela tiden, men allt långsammare.

## Skriv om till potenser först

Regeln gäller potenser av formen $x^a$. Står variabeln under ett rottecken eller
i en nämnare måste uttrycket därför skrivas om innan vi deriverar.

| Uttryck | Som potens | Varför |
|---|---|---|
| $\sqrt{x}$ | $x^{\frac{1}{2}}$ | kvadratroten motsvarar exponenten $\dfrac{1}{2}$ |
| $\sqrt[3]{x}$ | $x^{\frac{1}{3}}$ | tredjeroten motsvarar exponenten $\dfrac{1}{3}$ |
| $\dfrac{1}{x^2}$ | $x^{-2}$ | exponenten byter tecken när potensen flyttas från nämnaren |
| $\dfrac{1}{\sqrt{x}}$ | $x^{-\frac{1}{2}}$ | först roten, sedan nämnaren |
| $x\sqrt{x}$ | $x^{\frac{3}{2}}$ | exponenterna adderas: $1 + \dfrac{1}{2} = \dfrac{3}{2}$ |

::: tips "Så deriverar du rötter och bråk"
1. Skriv om varje term som en konstant gånger en potens av $x$.
2. Derivera term för term.
3. Skriv svaret utan negativa exponenter eller bråkexponenter, om uppgiften är
   skriven så.
:::

::: tips "Variabeln i både täljare och nämnare"
Dela upp bråket i flera termer och förkorta varje term innan du deriverar:

$$
\frac{4x - 7}{x} = \frac{4x}{x} - \frac{7}{x} = 4 - 7x^{-1}
$$

Täljaren och nämnaren får inte deriveras var för sig. Här skulle det ge
$\dfrac{4}{1} = 4$, men i exempel 1 ser vi att derivatan är något annat.
:::

::: exempel "Exempel 1 — Variabeln i nämnaren (Mellan)"
hjälpmedel: utan
**Derivera<br>a)&nbsp;$f(x) = \dfrac{3}{x}$&emsp;&emsp;b)&nbsp;$f(x) = \dfrac{1}{5x}$&emsp;&emsp;c)&nbsp;$f(x) = \dfrac{4x - 7}{x}$**

::: handskrift
typ: derivnamnare
:::

::: textlosning
**a)** Variabeln står i nämnaren. Vi skriver först om uttrycket som en potens.

$$
f(x) = \frac{3}{x} = 3x^{-1}
$$

Nu kan vi derivera. Exponenten är $-1$, och den nya exponenten blir
$-1 - 1 = -2$.

$$
f'(x) = -1 \cdot 3x^{-2} = -3x^{-2} = -\frac{3}{x^2}
$$

**Svar:** $f'(x) = -\dfrac{3}{x^2}$

**b)** Det är bara $x$ som är upphöjt till något. Femman är en konstant och
stannar kvar i nämnaren.

$$
f(x) = \frac{1}{5x} = \frac{x^{-1}}{5}
$$

$$
f'(x) = \frac{-1 \cdot x^{-2}}{5} = -\frac{x^{-2}}{5} = -\frac{1}{5x^2}
$$

**Svar:** $f'(x) = -\dfrac{1}{5x^2}$

**c)** Här finns $x$ i både täljaren och nämnaren. Vi delar upp bråket i två
termer och förenklar dem.

$$
f(x) = \frac{4x - 7}{x} = \frac{4x}{x} - \frac{7}{x} = 4 - 7x^{-1}
$$

Konstanten 4 har derivatan 0.

$$
f'(x) = -(-1) \cdot 7x^{-2} = 7x^{-2} = \frac{7}{x^2}
$$

**Svar:** $f'(x) = \dfrac{7}{x^2}$
:::
:::

::: exempel "Exempel 2 — Variabeln under ett rottecken (Mellan)"
hjälpmedel: utan
**Derivera<br>a)&nbsp;$f(x) = \sqrt{x} + \sqrt[3]{x}$&emsp;&emsp;b)&nbsp;$f(x) = x\sqrt{x}$&emsp;&emsp;c)&nbsp;$f(x) = \dfrac{8}{\sqrt{x}}$**

::: handskrift
typ: derivrotter
:::

::: textlosning
**a)** Vi skriver om rötterna som potenser.

$$
f(x) = \sqrt{x} + \sqrt[3]{x} = x^{\frac{1}{2}} + x^{\frac{1}{3}}
$$

De nya exponenterna blir $\dfrac{1}{2} - 1 = -\dfrac{1}{2}$ och
$\dfrac{1}{3} - 1 = -\dfrac{2}{3}$.

$$
\begin{aligned}
f'(x) &= \frac{1}{2}x^{-\frac{1}{2}} + \frac{1}{3}x^{-\frac{2}{3}} \\
&= \frac{1}{2x^{\frac{1}{2}}} + \frac{1}{3x^{\frac{2}{3}}} \\
&= \frac{1}{2\sqrt{x}} + \frac{1}{3\sqrt[3]{x^2}}
\end{aligned}
$$

**Svar:** $f'(x) = \dfrac{1}{2\sqrt{x}} + \dfrac{1}{3\sqrt[3]{x^2}}$

**b)** Vi skriver om roten som en potens och adderar exponenterna.

$$
f(x) = x\sqrt{x} = x^1 \cdot x^{\frac{1}{2}} = x^{\frac{3}{2}}
$$

Den nya exponenten blir $\dfrac{3}{2} - 1 = \dfrac{1}{2}$.

$$
f'(x) = \frac{3}{2}x^{\frac{1}{2}} = \frac{3\sqrt{x}}{2}
$$

**Svar:** $f'(x) = \dfrac{3\sqrt{x}}{2}$

**c)** Vi skriver först om roten som en potens. När potensen sedan flyttas från
nämnaren byter exponenten tecken.

$$
f(x) = \frac{8}{\sqrt{x}} = \frac{8}{x^{\frac{1}{2}}} = 8x^{-\frac{1}{2}}
$$

Den nya exponenten blir $-\dfrac{1}{2} - 1 = -\dfrac{3}{2}$.

$$
f'(x) = -\frac{1}{2} \cdot 8x^{-\frac{3}{2}} = -4x^{-\frac{3}{2}} = -\frac{4}{x^{\frac{3}{2}}}
$$

I b) såg vi att $x^{\frac{3}{2}} = x\sqrt{x}$.

$$
f'(x) = -\frac{4}{x\sqrt{x}}
$$

**Svar:** $f'(x) = -\dfrac{4}{x\sqrt{x}}$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Regeln gäller alla exponenter"
- $f(x) = x^a$ ger $f'(x) = ax^{a-1}$ för alla reella tal $a$, när $x > 0$.
- $f(x) = \sqrt{x}$ ger $f'(x) = \dfrac{1}{2\sqrt{x}}$.
- $f(x) = \dfrac{1}{x}$ ger $f'(x) = -\dfrac{1}{x^2}$.
:::

::: sampunkt "Skriv om till potens först"
- $\sqrt{x} = x^{\frac{1}{2}}$ och $\sqrt[3]{x} = x^{\frac{1}{3}}$
- $\dfrac{1}{x^2} = x^{-2}$. Exponenten byter tecken när potensen flyttas från nämnaren.
- En konstant i nämnaren stannar kvar: $\dfrac{1}{5x} = \dfrac{x^{-1}}{5}$
:::

::: sampunkt "Variabeln i både täljare och nämnare"
- Dela upp bråket i termer: $\dfrac{4x - 7}{x} = 4 - 7x^{-1}$
- Derivera sedan term för term: $f'(x) = 7x^{-2} = \dfrac{7}{x^2}$
- Derivera aldrig täljaren och nämnaren var för sig.
:::

::: sampunkt "Förenkla med potenslagarna"
- $x\sqrt{x} = x^{\frac{3}{2}}$ ger $f'(x) = \dfrac{3\sqrt{x}}{2}$.
- $\dfrac{8}{\sqrt{x}} = 8x^{-\frac{1}{2}}$ ger $f'(x) = -4x^{-\frac{3}{2}} = -\dfrac{4}{x\sqrt{x}}$.
:::

:::
