---
id: ma1c-5.2
title: Felmarginal och signifikans
course: Matematik nivå 1c
chapter: Statistik och sannolikhetslära
chapterNumber: 5
section: '5.2'
---

# Felmarginal och signifikans

Hur osäkert ett resultat är kallas **felmarginal**. Den anger hur mycket
resultaten från en statistisk undersökning kan förväntas variera om
undersökningen skulle upprepas under liknande förhållanden och anges i
procentenheter. Ett vanligt sätt att ange felmarginal är att ett resultat i
95 % av fallen ska ligga inom felmarginalen.

Det intervall som resultatet med felmarginal ger kallas
**konfidensintervall**.

::: formel "Felmarginal"
Om vi med 95 % säkerhet vill veta att ett resultat ligger i ett visst
intervall kan felmarginalen $f$ beräknas

$$
f = 1{,}96 \cdot \sqrt{\frac{p(100 - p)}{n}}
$$

där

- $f$ = felmarginal i procentenheter
- $p$ = andelen i procent som gett ett visst svar
- $n$ = stickprovets storlek
:::

En förändring mellan två undersökningar kallas **signifikant** eller
"statistiskt säkerställd" om den är så stor att den knappast kan förklaras
av slumpen i vilka som råkade väljas ut. Som tumregel gäller: är
förändringen större än felmarginalen kan vi med 95 % säkerhet säga att det
har skett en verklig förändring.

::: exempel "Exempel 1 — Favoritämnet (Mellan)"
hjälpmedel: räknare
**En stickprovsundersökning gjordes bland Sveriges gymnasieelever för att
ta reda på hur många procent av naturelever som har matematik som
favoritämne. Av 100 tillfrågade svarade 60 att de har matematik som
favoritämne.<br>
a) Beräkna felmarginalen.<br>
b) Beräkna konfidensintervallet.<br>
c) Undersökningen upprepades efter tre år. Av 100 tillfrågade svarade då
52 att de har matematik som favoritämne. Är förändringen statistiskt
säkerställd, det vill säga kan vi med 95 % säkerhet säga att andelen som har
matematik som favoritämne har minskat?**

::: handskrift
typ: felmarginal
:::

::: textlosning
**a)** Vi ställer upp formeln för felmarginal:

$$
f = 1{,}96 \cdot \sqrt{\frac{p(100 - p)}{n}}
$$

$$
\left[\begin{array}{l}
p = \dfrac{60}{100} = 0{,}6 = 60\ \% \\
n = 100
\end{array}\right.
$$

Insättning av värdena ovan i formeln för felmarginal ger

$$
f = 1{,}96 \cdot \sqrt{\frac{60(100 - 60)}{100}} = 9{,}601\ldots \approx 9{,}6
$$

Felmarginalen räknas i procentenheter, eftersom $p$ sattes in i procent.

**Svar:** 9,6 procentenheter

**b)** Konfidensintervallet fås genom att ta resultatet ± felmarginalen,
det vill säga 60 % plus och minus 9,6 procentenheter:

$$
\left[\begin{array}{l}
\text{Undre gräns} = 60 - 9{,}6 = 50{,}4\ \% \\
\text{Övre gräns} = 60 + 9{,}6 = 69{,}6\ \%
\end{array}\right.
$$

**Svar:** Mellan 50,4 % och 69,6 %. (Intervallet är beräknat med en metod
som fångar den verkliga andelen i 95 % av alla undersökningar. Därför säger
vi att andelen med 95 % säkerhet ligger mellan dessa värden.)

**c)** Den nya andelen som har matematik som favoritämne är

$$
\frac{52}{100} = 0{,}52 = 52\ \%
$$

Detta ligger inom felmarginalen från föregående undersökning (52 % ligger
mellan 50,4 % och 69,6 %). Minskningen kan alltså bero på slumpen i
urvalet.

**Svar:** Nej, förändringen är inte statistiskt säkerställd.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Felmarginal"
- Hur mycket resultatet kan förväntas **variera** om undersökningen
  upprepades under liknande förhållanden.
- Anges i **procentenheter** och gäller normalt med 95 % säkerhet.
:::

::: sampunkt "Formeln"
- $f = 1{,}96 \sqrt{\dfrac{p(100 - p)}{n}}$
- $p$ är andelen i **procent** som gett ett visst svar, $n$ är
  stickprovets storlek.
- **Större stickprov ger mindre felmarginal**, eftersom $n$ står i
  nämnaren.
:::

::: sampunkt "Konfidensintervall"
- Resultatet **plus och minus** felmarginalen.
- 60 % med felmarginalen 9,6 procentenheter ger intervallet 50,4 % till 69,6 %.

::: figur
<svg viewBox="10 16 268 56" width="339" height="71" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En tallinje dar intervallet fran 50,4 procent till 69,6 procent ar markerat, med resultatet 60 procent i mitten och felmarginalen 9,6 procentenheter at vardera hallet."><line x1="14" y1="40" x2="263" y2="40" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="272,40 263,44 263,36" fill="#1f2530"/><line x1="63.2" y1="40" x2="216.8" y2="40" stroke="#2563c9" stroke-width="4"/><line x1="63.2" y1="31" x2="63.2" y2="49" stroke="#2563c9" stroke-width="2.2"/><line x1="216.8" y1="31" x2="216.8" y2="49" stroke="#2563c9" stroke-width="2.2"/><circle cx="140" cy="40" r="4.2" fill="#2563c9"/><text x="63.2" y="66" font-size="15" text-anchor="middle" fill="#1f2530">50,4 %</text><text x="140" y="66" font-size="15" text-anchor="middle" fill="#1f2530">60 %</text><text x="216.8" y="66" font-size="15" text-anchor="middle" fill="#1f2530">69,6 %</text><text x="101.6" y="30" font-size="15" text-anchor="middle" fill="#2563c9">−9,6</text><text x="178.4" y="30" font-size="15" text-anchor="middle" fill="#2563c9">+9,6</text></svg>
:::
:::

::: sampunkt "Signifikans"
- En förändring är **signifikant** om den är för stor för att förklaras av slumpen i urvalet.
- Är förändringen **större än felmarginalen** är den **statistiskt
  säkerställd**, alltså signifikant.
- Ligger den nya andelen **inom** det gamla konfidensintervallet går det
  inte att säga att någon förändring skett.
:::
:::
