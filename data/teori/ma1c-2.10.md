---
id: ma1c-2.10
title: Potensekvationer
course: Matematik nivå 1c
chapter: Algebra och ekvationer
chapterNumber: 2
section: '2.10'
---

# Potensekvationer

I förra avsnittet löste vi ekvationer med $x^2$ och $x^3$. Samma metod
fungerar för andra exponenter. En ekvation där variabeln är **basen** i en
potens, till exempel $x^{14} = 80\,000$, kallas **potensekvation**. Den kan
lösas på två sätt: med potenslagar eller med rottecken.

::: formel "Lösa potensekvationer med potenslagar"
Ekvationen $x^n = a$ löses genom att båda led upphöjs till $\dfrac{1}{n}$:

$$
x = a^{1/n}
$$

Är $n$ ett jämnt heltal och $a > 0$ finns också en negativ lösning:

$$
x = \pm a^{1/n}
$$

::: härledning "Härledning — Lösa potensekvationer med potenslagar"
Vi utgår från ekvationen

$$
x^n = a
$$

Vi upphöjer båda led till exponentens invers, i detta fall $\dfrac{1}{n}$:

$$
\left(x^n\right)^{1/n} = a^{1/n}
$$

$$
x^{n/n} = a^{1/n}
$$

$$
x^1 = a^{1/n}
$$

$$
x = a^{1/n}
$$

Vilket skulle visas.

Räkningen gäller när $x$ är positivt. Är $n$ ett jämnt heltal har $x$ och
$-x$ samma potens, $(-x)^n = x^n$. Därför är också $x = -a^{1/n}$ en lösning.
:::
:::

::: formel "Lösa potensekvationer med rottecken"
Ekvationen $x^n = a$ löses genom att vi drar $n$:te roten ur båda led:

$$
x = \sqrt[n]{a}
$$

Är $n$ ett jämnt heltal och $a > 0$ finns också en negativ lösning:

$$
x = \pm\sqrt[n]{a}
$$
:::

De två metoderna ger samma svar, eftersom $a^{1/n} = \sqrt[n]{a}$.

Står det redan ett bråk i exponenten behöver vi ofta **kvadrera** båda led.
Att kvadrera betyder att upphöja till 2. Kvadrerar vi $x$ får vi alltså $x^2$.

## När ska ± skrivas ut?

- Exponenten är ett **jämnt heltal**: skriv alltid $\pm$, så att du inte
  missar den negativa lösningen.
- Exponenten är ett **udda heltal**: skriv inte $\pm$.
- Exponenten är ett **bråk eller ett decimaltal**: skriv inte $\pm$. Sådana
  potenser beräknar vi bara för positiva $x$, så en negativ lösning är inte
  möjlig.

::: formel "Antal lösningar till en potensekvation"
En potensekvation $x^n = a$ där exponenten $n$ är ett **jämnt** heltal har

- **två** lösningar om $a > 0$
- **en** lösning om $a = 0$, nämligen $x = 0$
- **ingen** reell lösning om $a < 0$, eftersom en jämn potens aldrig kan bli
  negativ.

Är $n$ ett **udda** heltal har ekvationen alltid **en** reell lösning,
oavsett vilket tecken $a$ har.
:::

::: exempel "Exempel 1 — Olika sorters exponenter (Mellan)"
hjälpmedel: räknare
**Lös ekvationerna och avrunda svaret till två decimaler.<br>a)&nbsp;$x^{14} = 80\,000$&emsp;&emsp;b)&nbsp;$3x^5 - 21 = 0$&emsp;&emsp;c)&nbsp;$x^{3{,}4} = 98$&emsp;&emsp;d)&nbsp;$x^{1/2} = 4$&emsp;&emsp;e)&nbsp;$x^{2/5} = 10$**

::: handskrift
typ: potensekvlos
:::

::: textlosning
**a)** **Med potenslagar:**

$$
x^{14} = 80\,000
$$

Vi upphöjer båda led till exponentens invers $\dfrac{1}{14}$:

$$
\left(x^{14}\right)^{1/14} = 80\,000^{1/14}
$$

Exponenten 14 är jämn, så det finns både en positiv och en negativ lösning.
Därför skriver vi $\pm$:

$$
x = \pm 80\,000^{1/14}
$$

$$
x = \pm 2{,}239\ldots \approx \pm 2{,}24
$$

**Med rottecken:** Vi drar fjortonderoten ur båda led:

$$
x = \pm\sqrt[14]{80\,000}
$$

$$
x = \pm 2{,}239\ldots \approx \pm 2{,}24
$$

**Svar:** $x \approx \pm 2{,}24$

**b)** Vi börjar med att lösa ut $x^5$:

$$
3x^5 - 21 = 0
$$

Adderar 21 till båda led:

$$
3x^5 - 21 + 21 = 0 + 21
$$

$$
3x^5 = 21
$$

Dividerar med 3 i båda led:

$$
\frac{3x^5}{3} = \frac{21}{3}
$$

$$
x^5 = 7
$$

Därefter löser vi ekvationen med potenslagar eller med rottecken.
Exponenten 5 är udda, så vi skriver inget $\pm$:

$$
x = 7^{1/5} = \sqrt[5]{7}
$$

$$
x = 1{,}475\ldots \approx 1{,}48
$$

**Svar:** $x \approx 1{,}48$

**c)** Metoden är densamma när exponenten är ett decimaltal. Vi upphöjer
båda led till exponentens invers $\dfrac{1}{3{,}4}$:

$$
\left(x^{3{,}4}\right)^{1/3{,}4} = 98^{1/3{,}4}
$$

$$
x = 98^{1/3{,}4}
$$

$$
x = 3{,}851\ldots \approx 3{,}85
$$

Med ett decimaltal i exponenten är $x$ positivt, så vi skriver inget $\pm$.

**Svar:** $x \approx 3{,}85$

**d)** Exponenten är ett bråk. Vi får bort nämnaren i exponenten genom att
upphöja båda led till den. Här är nämnaren 2, så vi kvadrerar båda led:

$$
\left(x^{1/2}\right)^2 = 4^2
$$

Exponenten i vänsterledet blir $\dfrac{1}{2} \cdot 2 = 1$:

$$
x = 16
$$

**Svar:** $x = 16$

**e)** Vi har återigen ett bråk i exponenten. Vi upphöjer båda led
direkt till exponentens invers $\dfrac{5}{2}$:

$$
\left(x^{2/5}\right)^{5/2} = 10^{5/2}
$$

Exponenten i vänsterledet blir $\dfrac{2}{5} \cdot \dfrac{5}{2} = 1$:

$$
x = 10^{5/2} = 316{,}227\ldots \approx 316{,}23
$$

(Inget ± eftersom en potens med bråk i exponenten bara går att beräkna
för positiva $x$.)

**Alternativ lösning:** Vi upphöjer först båda led till exponentens
nämnare 5:

$$
\left(x^{2/5}\right)^5 = 10^5
$$

$$
x^2 = 100\,000
$$

Den här ekvationen har två lösningar:

$$
x = \pm\sqrt{100\,000}
$$

$$
x = \pm 316{,}227\ldots
$$

Men i den ursprungliga ekvationen står $x$ upphöjt till ett bråk, och då
måste $x$ vara positivt. Den negativa lösningen stryks därför:

$$
x \approx 316{,}23
$$

**Svar:** $x \approx 316{,}23$
:::
:::

::: exempel "Exempel 2 — Bestäm antalet lösningar (Mellan)"
hjälpmedel: utan
**Bestäm antalet reella lösningar till ekvationen<br>a)&nbsp;$x^{12} = 154$&emsp;&emsp;b)&nbsp;$x^4 = 0$&emsp;&emsp;c)&nbsp;$x^{100} = -50$&emsp;&emsp;d)&nbsp;$x^{99} = -5$**

::: handskrift
typ: antallosningar
:::

::: textlosning
**a)** Jämn exponent och positivt högerled:

$$
x = \pm\sqrt[12]{154}
$$

**Svar:** Två lösningar

**b)** Jämn exponent men högerledet är 0:

$$
x = \pm\sqrt[4]{0} = 0
$$

(± skrivs ut eftersom exponenten är jämn, men $+0$ och $-0$ är samma tal.)

**Svar:** En lösning

**c)** Jämn exponent och negativt högerled:

$$
x = \pm\sqrt[100]{-50}
$$

En jämn potens kan aldrig bli negativ. Jämn rot och negativt värde under
rottecknet betyder därför att reella lösningar saknas.

**Svar:** Saknar reella lösningar

**d)** Udda exponent:

$$
x = \sqrt[99]{-5}
$$

En udda potens behåller tecknet. Därför finns det alltid en lösning, vilket
tecken talet under rottecknet än har. Här är lösningen negativ.

**Svar:** En lösning
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Potensekvation"
- En ekvation där **variabeln är basen** och står upphöjd till något,
  som $x^n = a$.
- Förväxla den inte med en exponentialekvation, där variabeln står i
  exponenten.
- Att **kvadrera** är att upphöja till 2.
:::

::: sampunkt "Två sätt att lösa"
- **Med potenslagar**: upphöj båda led till $\dfrac{1}{n}$, vilket ger
  $x = a^{1/n}$.
- **Med rottecken**: $x = \sqrt[n]{a}$.
- Det är samma sak, eftersom $a^{1/n} = \sqrt[n]{a}$.
:::

::: sampunkt "Antal lösningar"
- **Jämn** exponent: två, en eller noll lösningar. Sätt $\pm$ framför.
- **Udda** exponent: alltid **exakt en** lösning, och inget $\pm$.
- $x^{12} = 154$ ger två, $x^4 = 0$ ger en,
  $x^{100} = -50$ ger ingen, $x^{99} = -5$ ger en.
:::

::: sampunkt "Arbetsgång"
1. Få potensen **ensam** i ena ledet.
2. Upphöj båda led till exponentens invers.
3. Sätt $\pm$ om exponenten är ett jämnt heltal.
- Bråkexponent: $x^{2/5} = 10$ löses genom att upphöja båda led till
  $\dfrac{5}{2}$. Med bråk eller decimaltal i exponenten måste $x$ vara
  positivt, så svaret får inget $\pm$.
:::
:::
