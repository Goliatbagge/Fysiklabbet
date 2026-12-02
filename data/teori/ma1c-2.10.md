---
id: ma1c-2.10
title: Potensekvationer
course: Matematik nivå 1c
chapter: Algebra och ekvationer
chapterNumber: 2
section: '2.10'
---

# Potensekvationer

En ekvation där variabeln, till exempel $x$, är en potens ("upphöjt till något")
kallas för **potensekvation**. Dessa kan lösas med två algebraiska metoder:
med potenslagar eller med rottecken.

::: formel "Lösa potensekvationer med potenslagar"
$$
x^n = a \text{ har lösningen}
$$

$$
x = a^{1/n}
$$

::: härledning "Härledning — Lösa potensekvationer med potenslagar"
Vi utgår från den generella ekvationen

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

vsv.
:::
:::

::: formel "Lösa potensekvationer med rottecken"
$$
x^n = a \text{ har lösningen}
$$

$$
x = \sqrt[n]{a}
$$
:::

Att upphöja något till 2 kallas att **kvadrera**. Kvadrerar man $x$ får
man alltså $x^2$, och kvadrerar man båda led i en ekvation upphöjer man
båda leden till 2.

**OBS!** Om exponenten är ett <u>jämnt</u> heltal, så skriv alltid ut
$\pm$ framför rottecknet/potensen för att inte missa dubbla lösningar. Om
exponenten är ett <u>udda</u> heltal ska däremot $\pm$ inte skrivas ut.
Regeln om $\pm$ gäller bara när exponenten är ett heltal. Är exponenten
ett bråk eller ett decimaltal måste $x$ vara positivt, och då ska $\pm$
inte skrivas ut.

::: formel "Antal lösningar till en potensekvation"
En potensekvation $x^n = a$ där exponenten $n$ är ett **jämnt** heltal har

- **två** lösningar om värdet under rottecknet är positivt, $a > 0$
- **en** lösning om värdet under rottecknet är 0, $a = 0$
- **ingen** lösning om värdet under rottecknet är negativt, $a < 0$.

Är $n$ ett **udda** heltal har ekvationen alltid **en** lösning, oavsett
vilket tecken $a$ har.
:::

::: exempel "Exempel 1 — Lös potensekvationerna (Mellan)"
hjälpmedel: räknare
**Lös ekvationerna och avrunda svaret till två decimaler.<br>a)&nbsp;$x^{14} = 80\,000$&emsp;&emsp;b)&nbsp;$3x^5 - 21 = 0$&emsp;&emsp;c)&nbsp;$x^{3,4} = 98$&emsp;&emsp;d)&nbsp;$x^{1/2} = 4$&emsp;&emsp;e)&nbsp;$x^{2/5} = 10$**

::: handskrift
typ: potensekvlos
:::

::: textlosning
**a)** **Med potenslagar:**

$$
x^{14} = 80\,000
$$

$$
\left(x^{14}\right)^{1/14} = 80\,000^{1/14}
$$

$$
x = \pm 2{,}239\ldots \approx \pm 2{,}24
$$

**Med rottecken:**

$$
x = \pm\sqrt[14]{80\,000} = \pm 2{,}239\ldots \approx \pm 2{,}24
$$

(± eftersom exponenten 14 är jämn.)

**Svar:** $x \approx \pm 2{,}24$

**b)** Vi börjar med att lösa ut $x^5$:

$$
3x^5 - 21 = 0
$$

$$
3x^5 = 21
$$

$$
x^5 = 7
$$

Därefter löser vi ekvationen med potenslagar eller med rottecken:

$$
x = 7^{1/5} = \sqrt[5]{7} = 1{,}475\ldots \approx 1{,}48
$$

(Inget ± eftersom exponenten är udda.)

**Svar:** $x \approx 1{,}48$

**c)** Vi löser ekvationer med decimaltal i exponenten på motsvarande
sätt:

$$
x = \sqrt[3,4]{98} = 98^{1/3,4} = 3{,}851\ldots \approx 3{,}85
$$

**Svar:** $x \approx 3{,}85$

**d)** När vi har bråk i exponenten börjar vi med att få bort *nämnaren* i
exponenten genom att upphöja båda led till den. Här är nämnaren 2, så vi
kvadrerar båda led:

$$
\left(x^{1/2}\right)^2 = 4^2
$$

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
x = \pm\sqrt{100\,000} = \pm 316{,}227\ldots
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
**Bestäm antal lösningar till ekvationen<br>a)&nbsp;$x^{12} = 154$&emsp;&emsp;b)&nbsp;$x^4 = 0$&emsp;&emsp;c)&nbsp;$x^{100} = -50$&emsp;&emsp;d)&nbsp;$x^{99} = -5$**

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

Jämn rot och negativt värde under rottecknet ⟹ saknar lösning.

**Svar:** Saknar lösningar

**d)** Udda exponent:

$$
x = \sqrt[99]{-5}
$$

Udda rot ⟹ alltid en lösning, vilket tecken talet under rottecknet än har.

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
