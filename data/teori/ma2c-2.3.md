---
id: ma2c-2.3
title: Nollproduktmetoden
course: Matematik nivå 2c
chapter: Algebra och andragradsekvationer
chapterNumber: 2
section: '2.3'
---

# Nollproduktmetoden

Ekvationen $x^2 = 9$ löser vi genom att dra roten ur båda led. Det går inte med
$x^2 - 12x = 0$, eftersom $x$ finns både i en $x^2$-term och i en $x$-term. Den
ekvationen löser vi i stället genom att faktorisera.

Metoden bygger på att en produkt bara kan bli 0 om någon av faktorerna är 0.
Multiplicerar vi två tal som inte är 0 blir svaret aldrig 0.

::: formel "Nollproduktmetoden"
Om $a \cdot b = 0$ så är $a = 0$ eller $b = 0$.

1. Samla alla termer i ena ledet, så att det andra ledet blir 0.
2. Faktorisera.
3. Sätt varje faktor lika med 0 och lös ekvationerna var för sig.
:::

En lösning till en ekvation kallas också för en **rot**.

::: exempel "Exempel 1 — Lös ekvationerna (Grund)"
hjälpmedel: utan
**Lös ekvationerna<br>a)&nbsp;$x^2 - 12x = 0$&emsp;&emsp;b)&nbsp;$(x - 7)(x + 3) = 0$&emsp;&emsp;c)&nbsp;$14x^2 = 21x$**

::: handskrift
typ: nollprodukt2c
:::

::: textlosning
**a)** Högerledet är redan 0. Båda termerna i vänsterledet innehåller $x$, så vi
bryter ut $x$:

$$
x(x - 12) = 0
$$

Nu är vänsterledet en produkt av faktorerna $x$ och $x - 12$. Någon av dem måste
vara 0:

$$
{x = 0 \quad \text{eller} \quad x - 12 = 0}
$$

I den andra ekvationen adderar vi 12 till båda led och får $x = 12$.

**Svar:** $x_1 = 0$ och $x_2 = 12$

**b)** Vänsterledet är redan faktoriserat och högerledet är 0. Vi sätter varje
faktor lika med 0:

$$
{x - 7 = 0 \quad \text{eller} \quad x + 3 = 0}
$$

I den första ekvationen adderar vi 7 till båda led och får $x = 7$. I den andra
subtraherar vi 3 från båda led och får $x = -3$.

**Svar:** $x_1 = 7$ och $x_2 = -3$

**c)** Först samlar vi termerna i vänsterledet genom att subtrahera $21x$ från
båda led:

$$
14x^2 - 21x = 0
$$

Den största faktorn som går att bryta ut är $7x$:

$$
7x(2x - 3) = 0
$$

Någon av faktorerna måste vara 0:

$$
{7x = 0 \quad \text{eller} \quad 2x - 3 = 0}
$$

Den första ekvationen ger $x = 0$. I den andra adderar vi 3 till båda led och
dividerar sedan med 2:

$$
2x = 3
$$

$$
x = \frac{3}{2}
$$

**Svar:** $x_1 = 0$ och $x_2 = \dfrac{3}{2}$
:::
:::

::: härledning "OBS! Dividera inte med x"
Det är frestande att dividera båda led i $14x^2 = 21x$ med $x$. Då blir det
$14x = 21$, som bara har lösningen $x = \dfrac{3}{2}$. Lösningen $x = 0$ har
försvunnit. Man får inte dividera med 0, så den som dividerar med $x$ har
förutsatt att $x$ inte är 0.
:::

Metoden fungerar också när ekvationen har högre grad än två, så länge
vänsterledet går att faktorisera.

::: exempel "Exempel 2 — En tredjegradsekvation (Mellan)"
hjälpmedel: utan
**Lös ekvationen $x^3 + 36x = 12x^2$.**

::: handskrift
typ: nollprodukttredje
:::

::: textlosning
Vi subtraherar $12x^2$ från båda led, så att högerledet blir 0, och skriver
termerna i ordning:

$$
x^3 - 12x^2 + 36x = 0
$$

Alla termer innehåller $x$, så vi bryter ut $x$:

$$
x(x^2 - 12x + 36) = 0
$$

I parentesen är $x^2$ och $36 = 6^2$ kvadrater, och mittentermen är den dubbla
produkten, $2 \cdot x \cdot 6 = 12x$. Andra kvadreringsregeln baklänges ger

$$
x(x - 6)^2 = 0
$$

Någon av faktorerna måste vara 0:

$$
{x = 0 \quad \text{eller} \quad (x - 6)^2 = 0}
$$

En kvadrat är 0 bara när det som kvadreras är 0. Den andra ekvationen ger alltså
$x - 6 = 0$. Vi adderar 6 till båda led och får $x = 6$.

**Svar:** $x_1 = 0$ och $x_2 = 6$
:::
:::

## Från rötter till ekvation

Nollproduktmetoden går att använda baklänges. Vet vi vilka rötter en ekvation ska
ha, kan vi skriva en faktor för varje rot. Faktorn ska bli 0 just när $x$ är lika
med roten.

::: exempel "Exempel 3 — Konstruera en ekvation med givna rötter (Mellan)"
hjälpmedel: utan
**Ange en ekvation med rötterna $x_1 = 3$ och $x_2 = -10$.**

::: handskrift
typ: konstrueraekvation
:::

::: textlosning
Vi skriver om varje lösning så att ena ledet blir 0. I $x = 3$ subtraherar vi 3
från båda led, och i $x = -10$ adderar vi 10 till båda led:

$$
{x - 3 = 0 \quad \text{och} \quad x + 10 = 0}
$$

De två vänsterleden blir faktorer i en produkt som är 0:

$$
(x - 3)(x + 10) = 0
$$

Kontroll: $x = 3$ gör den första faktorn till 0, och $x = -10$ gör den andra
faktorn till 0.

**Svar:** $(x - 3)(x + 10) = 0$

Det finns fler rätta svar, till exempel $5(x - 3)(x + 10) = 0$, som har samma
rötter.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Principen"
- Är en produkt lika med 0 måste **minst en faktor vara 0**.
- Det gäller bara när ena ledet är 0, inte för till exempel $x(x - 4) = 12$.
- En lösning till en ekvation kallas också för en **rot**.
:::

::: sampunkt "Metoden"
1. Samla allt i ena ledet, så att det andra **blir 0**.
2. **Faktorisera**.
3. Sätt **varje faktor** lika med 0.
- $x(x - 12) = 0$ ger $x_1 = 0$ och $x_2 = 12$.
:::

::: sampunkt "Vanliga misstag"
- **Dividera inte med $x$.** Då försvinner lösningen $x = 0$.
- Glöm inte faktorn framför parentesen: $7x = 0$ ger $x = 0$.
- $(x + 3)$ är 0 när $x = -3$, inte när $x = 3$.
:::

::: sampunkt "Från rötter till ekvation"
- Skriv en faktor för varje rot, så att faktorn blir 0 när $x$ är roten.
- Rötterna $3$ och $-10$ ger
  $(x - 3)(x + 10) = 0$.
:::
:::
