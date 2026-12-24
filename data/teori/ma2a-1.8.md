---
id: ma2a-1.8
title: Problemlösning med andragradsekvationer
course: Matematik nivå 2a
chapter: Algebra och andragradsekvationer
chapterNumber: 1
section: '1.8'
---

# Problemlösning med andragradsekvationer

Hur bred blir en odlingslott som ska ha en viss area? När är en boll 15 m upp i
luften? Hur bred kan en gång runt en bassäng vara när plattorna räcker till
en viss yta? Sådana frågor leder ofta till en andragradsekvation. Du har
redan lärt dig att lösa ekvationen. Här övar du på att ställa upp den, och
på att välja rätt bland lösningarna.

::: formel "Lösa ett problem med en andragradsekvation"
1. **Bestäm vad $x$ står för** och skriv ut enheten: ”Låt $x$ vara bredden i meter.” Rita gärna en figur.
2. **Teckna uttryck** med $x$ för det andra som står i texten.
3. **Ställ upp ekvationen.** Leta efter två saker som ska vara lika mycket.
4. **Lös ekvationen.** Använder du *pq*-formeln skriver du först ekvationen på normalform, $x^2 + px + q = 0$.
5. **Jämför lösningarna med texten.** Ibland passar bara den ena, ibland passar båda.
6. **Kontrollera** och svara med ord och enhet.
:::

En andragradsekvation har ofta två lösningar. En längd kan inte vara negativ,
så i många problem är det bara den ena som passar. Skriv ändå ut båda, och
förklara varför du väljer bort den ena.

::: exempel "Exempel 1 — En rektangel med given area (Grund)"
hjälpmedel: utan
**En rektangel är 4 cm längre än den är bred. Arean är 60 cm². Hur bred och hur lång är rektangeln?**

::: handskrift
typ: ma2a-rektangelarea
:::

::: textlosning
Låt $x$ vara bredden i centimeter. Då är längden $x + 4$ centimeter.

::: figur
<svg viewBox="26 5 194 137" width="223" height="158" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med bredden x centimeter, längden x + 4 centimeter och arean 60 kvadratcentimeter."><rect x="46" y="8" width="170" height="102" fill="#dce9f7" stroke="#1f2933" stroke-width="2"/><text x="38" y="65" font-size="17" text-anchor="end" fill="#1f2933"><tspan font-style="italic">x</tspan></text><text x="131" y="132" font-size="17" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">x</tspan> + 4</text><text x="131" y="65" font-size="17" text-anchor="middle" fill="#1f2933">60 cm²</text></svg>
:::

Arean är bredden gånger längden:

$$
x(x + 4) = 60
$$

Vi multiplicerar in $x$ i parentesen:

$$
x^2 + 4x = 60
$$

Vi subtraherar 60 i båda led, så att högerledet blir 0:

$$
x^2 + 4x \mathbin{\mathbf{-}} \mathbf{60} = 60 \mathbin{\mathbf{-}} \mathbf{60}
$$

$$
x^2 + 4x - 60 = 0
$$

Här är $p = 4$ och $q = -60$. Vi sätter in dem i *pq*-formeln:

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

$$
x = -\dfrac{4}{2} \pm \sqrt{\left(\frac{4}{2}\right)^2 - (-60)}
$$

$$
x = -2 \pm \sqrt{4 + 60}
$$

$$
x = -2 \pm \sqrt{64}
$$

$$
x = -2 \pm 8
$$

$$
x_1 = -2 + 8 = 6
$$

$$
x_2 = -2 - 8 = -10
$$

En bredd kan inte vara negativ, så $x = -10$ passar inte. Bredden är 6 cm, och längden är $6 + 4 = 10$ cm.

Kontroll: arean är $6 \cdot 10 = 60$. Det stämmer med texten.

**Svar:** Rektangeln är 6 cm bred och 10 cm lång.
:::
:::

## När du vet omkretsen

I nästa exempel vet vi hur långt det är runt hela rektangeln. Då är en bredd
och en längd tillsammans **hälften** av omkretsen. Är hälften 10 m och bredden
$x$ m, så är längden det som är kvar: $10 - x$ meter.

::: exempel "Exempel 2 — Omkretsen och arean är givna (Mellan)"
hjälpmedel: utan
::: variant standard
**En rektangulär odlingslott har en häck längs alla fyra sidorna. Häcken är 20 m lång, och lottens area är 24 m². Hur bred och hur lång är lotten?**

::: handskrift
typ: ma2a-omkrets
variant: standard
:::

::: textlosning
Låt $x$ vara bredden i meter. Häcken går längs två bredder och två längder. En bredd och en längd är tillsammans hälften:

$$
\dfrac{20}{2} = 10\ \mathrm{m}
$$

Då är längden $10 - x$ meter.

::: figur
<svg viewBox="26 5 194 137" width="223" height="158" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med bredden x meter, längden 10 minus x meter och arean 24 kvadratmeter."><rect x="46" y="8" width="170" height="102" fill="#dce9f7" stroke="#1f2933" stroke-width="2"/><text x="38" y="65" font-size="17" text-anchor="end" fill="#1f2933"><tspan font-style="italic">x</tspan></text><text x="131" y="132" font-size="17" text-anchor="middle" fill="#1f2933">10 − <tspan font-style="italic">x</tspan></text><text x="131" y="65" font-size="17" text-anchor="middle" fill="#1f2933">24 m²</text></svg>
:::

Arean är bredden gånger längden:

$$
x(10 - x) = 24
$$

Vi multiplicerar in $x$ i parentesen:

$$
10x - x^2 = 24
$$

Framför $x^2$ står ett minustecken. Vi samlar därför allt i högerledet, där $x^2$ blir positivt. Vi adderar $x^2$ i båda led:

$$
10x - x^2 \mathbin{\mathbf{+}} \boldsymbol{x^2} = 24 \mathbin{\mathbf{+}} \boldsymbol{x^2}
$$

$$
10x = x^2 + 24
$$

Vi subtraherar $10x$ i båda led:

$$
10x \mathbin{\mathbf{-}} \boldsymbol{10x} = x^2 + 24 \mathbin{\mathbf{-}} \boldsymbol{10x}
$$

$$
0 = x^2 - 10x + 24
$$

Vi byter plats på leden:

$$
x^2 - 10x + 24 = 0
$$

Här är $p = -10$ och $q = 24$. Vi sätter in dem i *pq*-formeln:

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

$$
x = -\dfrac{-10}{2} \pm \sqrt{\left(\frac{-10}{2}\right)^2 - 24}
$$

$$
x = 5 \pm \sqrt{25 - 24}
$$

$$
x = 5 \pm \sqrt{1}
$$

$$
x = 5 \pm 1
$$

$$
x_1 = 5 + 1 = 6
$$

$$
x_2 = 5 - 1 = 4
$$

Båda lösningarna är positiva. Är bredden 4 m blir längden $10 - 4 = 6$ m. Är bredden 6 m blir längden $10 - 6 = 4$ m. Det är samma rektangel, och bredden är den kortare sidan.

Kontroll: arean är $4 \cdot 6 = 24$ och omkretsen $2 \cdot 4 + 2 \cdot 6 = 20$. Båda stämmer med texten.

**Svar:** Lotten är 4 m bred och 6 m lång.
:::
:::

::: variant barn
**En förskola har en rektangulär cykelbana med en målad linje längs alla fyra sidorna. Linjen är 36 m lång, och banans area är 80 m². Hur bred och hur lång är banan?**

::: handskrift
typ: ma2a-omkrets
variant: barn
:::

::: textlosning
Låt $x$ vara bredden i meter. Den målade linjen går längs två bredder och två längder. En bredd och en längd är tillsammans hälften:

$$
\dfrac{36}{2} = 18\ \mathrm{m}
$$

Då är längden $18 - x$ meter.

::: figur
<svg viewBox="26 5 194 137" width="223" height="158" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med bredden x meter, längden 18 minus x meter och arean 80 kvadratmeter."><rect x="46" y="8" width="170" height="102" fill="#dce9f7" stroke="#1f2933" stroke-width="2"/><text x="38" y="65" font-size="17" text-anchor="end" fill="#1f2933"><tspan font-style="italic">x</tspan></text><text x="131" y="132" font-size="17" text-anchor="middle" fill="#1f2933">18 − <tspan font-style="italic">x</tspan></text><text x="131" y="65" font-size="17" text-anchor="middle" fill="#1f2933">80 m²</text></svg>
:::

Arean är bredden gånger längden:

$$
x(18 - x) = 80
$$

Vi multiplicerar in $x$ i parentesen:

$$
18x - x^2 = 80
$$

Framför $x^2$ står ett minustecken. Vi samlar därför allt i högerledet, där $x^2$ blir positivt. Vi adderar $x^2$ i båda led:

$$
18x - x^2 \mathbin{\mathbf{+}} \boldsymbol{x^2} = 80 \mathbin{\mathbf{+}} \boldsymbol{x^2}
$$

$$
18x = x^2 + 80
$$

Vi subtraherar $18x$ i båda led:

$$
18x \mathbin{\mathbf{-}} \boldsymbol{18x} = x^2 + 80 \mathbin{\mathbf{-}} \boldsymbol{18x}
$$

$$
0 = x^2 - 18x + 80
$$

Vi byter plats på leden:

$$
x^2 - 18x + 80 = 0
$$

Här är $p = -18$ och $q = 80$. Vi sätter in dem i *pq*-formeln:

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

$$
x = -\dfrac{-18}{2} \pm \sqrt{\left(\frac{-18}{2}\right)^2 - 80}
$$

$$
x = 9 \pm \sqrt{81 - 80}
$$

$$
x = 9 \pm \sqrt{1}
$$

$$
x = 9 \pm 1
$$

$$
x_1 = 9 + 1 = 10
$$

$$
x_2 = 9 - 1 = 8
$$

Båda lösningarna är positiva. Är bredden 8 m blir längden $18 - 8 = 10$ m. Är bredden 10 m blir längden $18 - 10 = 8$ m. Det är samma rektangel, och bredden är den kortare sidan.

Kontroll: arean är $8 \cdot 10 = 80$ och omkretsen $2 \cdot 8 + 2 \cdot 10 = 36$. Båda stämmer med texten.

**Svar:** Banan är 8 m bred och 10 m lång.
:::
:::

::: variant bygg
**Du ska gjuta en rektangulär betongplatta. Formen går längs alla fyra sidorna och är 28 m lång. Plattans area är 48 m². Hur bred och hur lång är plattan?**

::: handskrift
typ: ma2a-omkrets
variant: bygg
:::

::: textlosning
Låt $x$ vara bredden i meter. Formen går längs två bredder och två längder. En bredd och en längd är tillsammans hälften:

$$
\dfrac{28}{2} = 14\ \mathrm{m}
$$

Då är längden $14 - x$ meter.

::: figur
<svg viewBox="26 5 194 137" width="223" height="158" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med bredden x meter, längden 14 minus x meter och arean 48 kvadratmeter."><rect x="46" y="8" width="170" height="102" fill="#dce9f7" stroke="#1f2933" stroke-width="2"/><text x="38" y="65" font-size="17" text-anchor="end" fill="#1f2933"><tspan font-style="italic">x</tspan></text><text x="131" y="132" font-size="17" text-anchor="middle" fill="#1f2933">14 − <tspan font-style="italic">x</tspan></text><text x="131" y="65" font-size="17" text-anchor="middle" fill="#1f2933">48 m²</text></svg>
:::

Arean är bredden gånger längden:

$$
x(14 - x) = 48
$$

Vi multiplicerar in $x$ i parentesen:

$$
14x - x^2 = 48
$$

Framför $x^2$ står ett minustecken. Vi samlar därför allt i högerledet, där $x^2$ blir positivt. Vi adderar $x^2$ i båda led:

$$
14x - x^2 \mathbin{\mathbf{+}} \boldsymbol{x^2} = 48 \mathbin{\mathbf{+}} \boldsymbol{x^2}
$$

$$
14x = x^2 + 48
$$

Vi subtraherar $14x$ i båda led:

$$
14x \mathbin{\mathbf{-}} \boldsymbol{14x} = x^2 + 48 \mathbin{\mathbf{-}} \boldsymbol{14x}
$$

$$
0 = x^2 - 14x + 48
$$

Vi byter plats på leden:

$$
x^2 - 14x + 48 = 0
$$

Här är $p = -14$ och $q = 48$. Vi sätter in dem i *pq*-formeln:

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

$$
x = -\dfrac{-14}{2} \pm \sqrt{\left(\frac{-14}{2}\right)^2 - 48}
$$

$$
x = 7 \pm \sqrt{49 - 48}
$$

$$
x = 7 \pm \sqrt{1}
$$

$$
x = 7 \pm 1
$$

$$
x_1 = 7 + 1 = 8
$$

$$
x_2 = 7 - 1 = 6
$$

Båda lösningarna är positiva. Är bredden 6 m blir längden $14 - 6 = 8$ m. Är bredden 8 m blir längden $14 - 8 = 6$ m. Det är samma rektangel, och bredden är den kortare sidan.

Kontroll: arean är $6 \cdot 8 = 48$ och omkretsen $2 \cdot 6 + 2 \cdot 8 = 28$. Båda stämmer med texten.

**Svar:** Plattan är 6 m bred och 8 m lång.
:::
:::

::: variant el
**Du ska montera en ledlist i ett rektangulärt rum. Listen sitter i taket längs alla fyra väggarna och är 16 m lång. Takets area är 15 m². Hur brett och hur långt är rummet?**

::: handskrift
typ: ma2a-omkrets
variant: el
:::

::: textlosning
Låt $x$ vara bredden i meter. Ledlisten går längs två bredder och två längder. En bredd och en längd är tillsammans hälften:

$$
\dfrac{16}{2} = 8\ \mathrm{m}
$$

Då är längden $8 - x$ meter.

::: figur
<svg viewBox="26 5 194 137" width="223" height="158" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med bredden x meter, längden 8 minus x meter och arean 15 kvadratmeter."><rect x="46" y="8" width="170" height="102" fill="#dce9f7" stroke="#1f2933" stroke-width="2"/><text x="38" y="65" font-size="17" text-anchor="end" fill="#1f2933"><tspan font-style="italic">x</tspan></text><text x="131" y="132" font-size="17" text-anchor="middle" fill="#1f2933">8 − <tspan font-style="italic">x</tspan></text><text x="131" y="65" font-size="17" text-anchor="middle" fill="#1f2933">15 m²</text></svg>
:::

Arean är bredden gånger längden:

$$
x(8 - x) = 15
$$

Vi multiplicerar in $x$ i parentesen:

$$
8x - x^2 = 15
$$

Framför $x^2$ står ett minustecken. Vi samlar därför allt i högerledet, där $x^2$ blir positivt. Vi adderar $x^2$ i båda led:

$$
8x - x^2 \mathbin{\mathbf{+}} \boldsymbol{x^2} = 15 \mathbin{\mathbf{+}} \boldsymbol{x^2}
$$

$$
8x = x^2 + 15
$$

Vi subtraherar $8x$ i båda led:

$$
8x \mathbin{\mathbf{-}} \boldsymbol{8x} = x^2 + 15 \mathbin{\mathbf{-}} \boldsymbol{8x}
$$

$$
0 = x^2 - 8x + 15
$$

Vi byter plats på leden:

$$
x^2 - 8x + 15 = 0
$$

Här är $p = -8$ och $q = 15$. Vi sätter in dem i *pq*-formeln:

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

$$
x = -\dfrac{-8}{2} \pm \sqrt{\left(\frac{-8}{2}\right)^2 - 15}
$$

$$
x = 4 \pm \sqrt{16 - 15}
$$

$$
x = 4 \pm \sqrt{1}
$$

$$
x = 4 \pm 1
$$

$$
x_1 = 4 + 1 = 5
$$

$$
x_2 = 4 - 1 = 3
$$

Båda lösningarna är positiva. Är bredden 3 m blir längden $8 - 3 = 5$ m. Är bredden 5 m blir längden $8 - 5 = 3$ m. Det är samma rektangel, och bredden är den kortare sidan.

Kontroll: arean är $3 \cdot 5 = 15$ och omkretsen $2 \cdot 3 + 2 \cdot 5 = 16$. Båda stämmer med texten.

**Svar:** Rummet är 3 m brett och 5 m långt.
:::
:::

::: variant fordon
**En trafikskola har en rektangulär övningsplan med stängsel längs alla fyra sidorna. Stängslet är 100 m långt, och planens area är 600 m². Hur bred och hur lång är planen?**

::: handskrift
typ: ma2a-omkrets
variant: fordon
:::

::: textlosning
Låt $x$ vara bredden i meter. Stängslet går längs två bredder och två längder. En bredd och en längd är tillsammans hälften:

$$
\dfrac{100}{2} = 50\ \mathrm{m}
$$

Då är längden $50 - x$ meter.

::: figur
<svg viewBox="26 5 194 137" width="223" height="158" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med bredden x meter, längden 50 minus x meter och arean 600 kvadratmeter."><rect x="46" y="8" width="170" height="102" fill="#dce9f7" stroke="#1f2933" stroke-width="2"/><text x="38" y="65" font-size="17" text-anchor="end" fill="#1f2933"><tspan font-style="italic">x</tspan></text><text x="131" y="132" font-size="17" text-anchor="middle" fill="#1f2933">50 − <tspan font-style="italic">x</tspan></text><text x="131" y="65" font-size="17" text-anchor="middle" fill="#1f2933">600 m²</text></svg>
:::

Arean är bredden gånger längden:

$$
x(50 - x) = 600
$$

Vi multiplicerar in $x$ i parentesen:

$$
50x - x^2 = 600
$$

Framför $x^2$ står ett minustecken. Vi samlar därför allt i högerledet, där $x^2$ blir positivt. Vi adderar $x^2$ i båda led:

$$
50x - x^2 \mathbin{\mathbf{+}} \boldsymbol{x^2} = 600 \mathbin{\mathbf{+}} \boldsymbol{x^2}
$$

$$
50x = x^2 + 600
$$

Vi subtraherar $50x$ i båda led:

$$
50x \mathbin{\mathbf{-}} \boldsymbol{50x} = x^2 + 600 \mathbin{\mathbf{-}} \boldsymbol{50x}
$$

$$
0 = x^2 - 50x + 600
$$

Vi byter plats på leden:

$$
x^2 - 50x + 600 = 0
$$

Här är $p = -50$ och $q = 600$. Vi sätter in dem i *pq*-formeln:

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

$$
x = -\dfrac{-50}{2} \pm \sqrt{\left(\frac{-50}{2}\right)^2 - 600}
$$

$$
x = 25 \pm \sqrt{625 - 600}
$$

$$
x = 25 \pm \sqrt{25}
$$

$$
x = 25 \pm 5
$$

$$
x_1 = 25 + 5 = 30
$$

$$
x_2 = 25 - 5 = 20
$$

Båda lösningarna är positiva. Är bredden 20 m blir längden $50 - 20 = 30$ m. Är bredden 30 m blir längden $50 - 30 = 20$ m. Det är samma rektangel, och bredden är den kortare sidan.

Kontroll: arean är $20 \cdot 30 = 600$ och omkretsen $2 \cdot 20 + 2 \cdot 30 = 100$. Båda stämmer med texten.

**Svar:** Planen är 20 m bred och 30 m lång.
:::
:::

::: variant frisor
**En rektangulär salong har en taklist längs alla fyra väggarna. Taklisten är 24 m lång, och takets area är 35 m². Hur bred och hur lång är salongen?**

::: handskrift
typ: ma2a-omkrets
variant: frisor
:::

::: textlosning
Låt $x$ vara bredden i meter. Taklisten går längs två bredder och två längder. En bredd och en längd är tillsammans hälften:

$$
\dfrac{24}{2} = 12\ \mathrm{m}
$$

Då är längden $12 - x$ meter.

::: figur
<svg viewBox="26 5 194 137" width="223" height="158" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med bredden x meter, längden 12 minus x meter och arean 35 kvadratmeter."><rect x="46" y="8" width="170" height="102" fill="#dce9f7" stroke="#1f2933" stroke-width="2"/><text x="38" y="65" font-size="17" text-anchor="end" fill="#1f2933"><tspan font-style="italic">x</tspan></text><text x="131" y="132" font-size="17" text-anchor="middle" fill="#1f2933">12 − <tspan font-style="italic">x</tspan></text><text x="131" y="65" font-size="17" text-anchor="middle" fill="#1f2933">35 m²</text></svg>
:::

Arean är bredden gånger längden:

$$
x(12 - x) = 35
$$

Vi multiplicerar in $x$ i parentesen:

$$
12x - x^2 = 35
$$

Framför $x^2$ står ett minustecken. Vi samlar därför allt i högerledet, där $x^2$ blir positivt. Vi adderar $x^2$ i båda led:

$$
12x - x^2 \mathbin{\mathbf{+}} \boldsymbol{x^2} = 35 \mathbin{\mathbf{+}} \boldsymbol{x^2}
$$

$$
12x = x^2 + 35
$$

Vi subtraherar $12x$ i båda led:

$$
12x \mathbin{\mathbf{-}} \boldsymbol{12x} = x^2 + 35 \mathbin{\mathbf{-}} \boldsymbol{12x}
$$

$$
0 = x^2 - 12x + 35
$$

Vi byter plats på leden:

$$
x^2 - 12x + 35 = 0
$$

Här är $p = -12$ och $q = 35$. Vi sätter in dem i *pq*-formeln:

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

$$
x = -\dfrac{-12}{2} \pm \sqrt{\left(\frac{-12}{2}\right)^2 - 35}
$$

$$
x = 6 \pm \sqrt{36 - 35}
$$

$$
x = 6 \pm \sqrt{1}
$$

$$
x = 6 \pm 1
$$

$$
x_1 = 6 + 1 = 7
$$

$$
x_2 = 6 - 1 = 5
$$

Båda lösningarna är positiva. Är bredden 5 m blir längden $12 - 5 = 7$ m. Är bredden 7 m blir längden $12 - 7 = 5$ m. Det är samma rektangel, och bredden är den kortare sidan.

Kontroll: arean är $5 \cdot 7 = 35$ och omkretsen $2 \cdot 5 + 2 \cdot 7 = 24$. Båda stämmer med texten.

**Svar:** Salongen är 5 m bred och 7 m lång.
:::
:::

::: variant handel
**En butik märker ut en rektangulär kampanjyta med golvtejp längs alla fyra sidorna. Tejpen är 20 m lång, och kampanjytans area är 21 m². Hur bred och hur lång är kampanjytan?**

::: handskrift
typ: ma2a-omkrets
variant: handel
:::

::: textlosning
Låt $x$ vara bredden i meter. Tejpen går längs två bredder och två längder. En bredd och en längd är tillsammans hälften:

$$
\dfrac{20}{2} = 10\ \mathrm{m}
$$

Då är längden $10 - x$ meter.

::: figur
<svg viewBox="26 5 194 137" width="223" height="158" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med bredden x meter, längden 10 minus x meter och arean 21 kvadratmeter."><rect x="46" y="8" width="170" height="102" fill="#dce9f7" stroke="#1f2933" stroke-width="2"/><text x="38" y="65" font-size="17" text-anchor="end" fill="#1f2933"><tspan font-style="italic">x</tspan></text><text x="131" y="132" font-size="17" text-anchor="middle" fill="#1f2933">10 − <tspan font-style="italic">x</tspan></text><text x="131" y="65" font-size="17" text-anchor="middle" fill="#1f2933">21 m²</text></svg>
:::

Arean är bredden gånger längden:

$$
x(10 - x) = 21
$$

Vi multiplicerar in $x$ i parentesen:

$$
10x - x^2 = 21
$$

Framför $x^2$ står ett minustecken. Vi samlar därför allt i högerledet, där $x^2$ blir positivt. Vi adderar $x^2$ i båda led:

$$
10x - x^2 \mathbin{\mathbf{+}} \boldsymbol{x^2} = 21 \mathbin{\mathbf{+}} \boldsymbol{x^2}
$$

$$
10x = x^2 + 21
$$

Vi subtraherar $10x$ i båda led:

$$
10x \mathbin{\mathbf{-}} \boldsymbol{10x} = x^2 + 21 \mathbin{\mathbf{-}} \boldsymbol{10x}
$$

$$
0 = x^2 - 10x + 21
$$

Vi byter plats på leden:

$$
x^2 - 10x + 21 = 0
$$

Här är $p = -10$ och $q = 21$. Vi sätter in dem i *pq*-formeln:

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

$$
x = -\dfrac{-10}{2} \pm \sqrt{\left(\frac{-10}{2}\right)^2 - 21}
$$

$$
x = 5 \pm \sqrt{25 - 21}
$$

$$
x = 5 \pm \sqrt{4}
$$

$$
x = 5 \pm 2
$$

$$
x_1 = 5 + 2 = 7
$$

$$
x_2 = 5 - 2 = 3
$$

Båda lösningarna är positiva. Är bredden 3 m blir längden $10 - 3 = 7$ m. Är bredden 7 m blir längden $10 - 7 = 3$ m. Det är samma rektangel, och bredden är den kortare sidan.

Kontroll: arean är $3 \cdot 7 = 21$ och omkretsen $2 \cdot 3 + 2 \cdot 7 = 20$. Båda stämmer med texten.

**Svar:** Kampanjytan är 3 m bred och 7 m lång.
:::
:::

::: variant hotell
**En rektangulär matta till hotellets konferensrum har ett kantband längs alla fyra sidorna. Kantbandet är 28 m långt, och mattans area är 45 m². Hur bred och hur lång är mattan?**

::: handskrift
typ: ma2a-omkrets
variant: hotell
:::

::: textlosning
Låt $x$ vara bredden i meter. Kantbandet går längs två bredder och två längder. En bredd och en längd är tillsammans hälften:

$$
\dfrac{28}{2} = 14\ \mathrm{m}
$$

Då är längden $14 - x$ meter.

::: figur
<svg viewBox="26 5 194 137" width="223" height="158" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med bredden x meter, längden 14 minus x meter och arean 45 kvadratmeter."><rect x="46" y="8" width="170" height="102" fill="#dce9f7" stroke="#1f2933" stroke-width="2"/><text x="38" y="65" font-size="17" text-anchor="end" fill="#1f2933"><tspan font-style="italic">x</tspan></text><text x="131" y="132" font-size="17" text-anchor="middle" fill="#1f2933">14 − <tspan font-style="italic">x</tspan></text><text x="131" y="65" font-size="17" text-anchor="middle" fill="#1f2933">45 m²</text></svg>
:::

Arean är bredden gånger längden:

$$
x(14 - x) = 45
$$

Vi multiplicerar in $x$ i parentesen:

$$
14x - x^2 = 45
$$

Framför $x^2$ står ett minustecken. Vi samlar därför allt i högerledet, där $x^2$ blir positivt. Vi adderar $x^2$ i båda led:

$$
14x - x^2 \mathbin{\mathbf{+}} \boldsymbol{x^2} = 45 \mathbin{\mathbf{+}} \boldsymbol{x^2}
$$

$$
14x = x^2 + 45
$$

Vi subtraherar $14x$ i båda led:

$$
14x \mathbin{\mathbf{-}} \boldsymbol{14x} = x^2 + 45 \mathbin{\mathbf{-}} \boldsymbol{14x}
$$

$$
0 = x^2 - 14x + 45
$$

Vi byter plats på leden:

$$
x^2 - 14x + 45 = 0
$$

Här är $p = -14$ och $q = 45$. Vi sätter in dem i *pq*-formeln:

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

$$
x = -\dfrac{-14}{2} \pm \sqrt{\left(\frac{-14}{2}\right)^2 - 45}
$$

$$
x = 7 \pm \sqrt{49 - 45}
$$

$$
x = 7 \pm \sqrt{4}
$$

$$
x = 7 \pm 2
$$

$$
x_1 = 7 + 2 = 9
$$

$$
x_2 = 7 - 2 = 5
$$

Båda lösningarna är positiva. Är bredden 5 m blir längden $14 - 5 = 9$ m. Är bredden 9 m blir längden $14 - 9 = 5$ m. Det är samma rektangel, och bredden är den kortare sidan.

Kontroll: arean är $5 \cdot 9 = 45$ och omkretsen $2 \cdot 5 + 2 \cdot 9 = 28$. Båda stämmer med texten.

**Svar:** Mattan är 5 m bred och 9 m lång.
:::
:::

::: variant industri
**Runt en robot står ett skyddsstaket längs alla fyra sidorna av ett rektangulärt område. Staketet är 24 m långt, och områdets area är 32 m². Hur brett och hur långt är området?**

::: handskrift
typ: ma2a-omkrets
variant: industri
:::

::: textlosning
Låt $x$ vara bredden i meter. Staketet går längs två bredder och två längder. En bredd och en längd är tillsammans hälften:

$$
\dfrac{24}{2} = 12\ \mathrm{m}
$$

Då är längden $12 - x$ meter.

::: figur
<svg viewBox="26 5 194 137" width="223" height="158" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med bredden x meter, längden 12 minus x meter och arean 32 kvadratmeter."><rect x="46" y="8" width="170" height="102" fill="#dce9f7" stroke="#1f2933" stroke-width="2"/><text x="38" y="65" font-size="17" text-anchor="end" fill="#1f2933"><tspan font-style="italic">x</tspan></text><text x="131" y="132" font-size="17" text-anchor="middle" fill="#1f2933">12 − <tspan font-style="italic">x</tspan></text><text x="131" y="65" font-size="17" text-anchor="middle" fill="#1f2933">32 m²</text></svg>
:::

Arean är bredden gånger längden:

$$
x(12 - x) = 32
$$

Vi multiplicerar in $x$ i parentesen:

$$
12x - x^2 = 32
$$

Framför $x^2$ står ett minustecken. Vi samlar därför allt i högerledet, där $x^2$ blir positivt. Vi adderar $x^2$ i båda led:

$$
12x - x^2 \mathbin{\mathbf{+}} \boldsymbol{x^2} = 32 \mathbin{\mathbf{+}} \boldsymbol{x^2}
$$

$$
12x = x^2 + 32
$$

Vi subtraherar $12x$ i båda led:

$$
12x \mathbin{\mathbf{-}} \boldsymbol{12x} = x^2 + 32 \mathbin{\mathbf{-}} \boldsymbol{12x}
$$

$$
0 = x^2 - 12x + 32
$$

Vi byter plats på leden:

$$
x^2 - 12x + 32 = 0
$$

Här är $p = -12$ och $q = 32$. Vi sätter in dem i *pq*-formeln:

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

$$
x = -\dfrac{-12}{2} \pm \sqrt{\left(\frac{-12}{2}\right)^2 - 32}
$$

$$
x = 6 \pm \sqrt{36 - 32}
$$

$$
x = 6 \pm \sqrt{4}
$$

$$
x = 6 \pm 2
$$

$$
x_1 = 6 + 2 = 8
$$

$$
x_2 = 6 - 2 = 4
$$

Båda lösningarna är positiva. Är bredden 4 m blir längden $12 - 4 = 8$ m. Är bredden 8 m blir längden $12 - 8 = 4$ m. Det är samma rektangel, och bredden är den kortare sidan.

Kontroll: arean är $4 \cdot 8 = 32$ och omkretsen $2 \cdot 4 + 2 \cdot 8 = 24$. Båda stämmer med texten.

**Svar:** Området är 4 m brett och 8 m långt.
:::
:::

::: variant natur
**En rektangulär skogsplantering har viltstängsel längs alla fyra sidorna. Stängslet är 200 m långt, och planteringens area är 2 400 m². Hur bred och hur lång är planteringen?**

::: handskrift
typ: ma2a-omkrets
variant: natur
:::

::: textlosning
Låt $x$ vara bredden i meter. Stängslet går längs två bredder och två längder. En bredd och en längd är tillsammans hälften:

$$
\dfrac{200}{2} = 100\ \mathrm{m}
$$

Då är längden $100 - x$ meter.

::: figur
<svg viewBox="26 5 194 137" width="223" height="158" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med bredden x meter, längden 100 minus x meter och arean 2 400 kvadratmeter."><rect x="46" y="8" width="170" height="102" fill="#dce9f7" stroke="#1f2933" stroke-width="2"/><text x="38" y="65" font-size="17" text-anchor="end" fill="#1f2933"><tspan font-style="italic">x</tspan></text><text x="131" y="132" font-size="17" text-anchor="middle" fill="#1f2933">100 − <tspan font-style="italic">x</tspan></text><text x="131" y="65" font-size="17" text-anchor="middle" fill="#1f2933">2 400 m²</text></svg>
:::

Arean är bredden gånger längden:

$$
x(100 - x) = 2\,400
$$

Vi multiplicerar in $x$ i parentesen:

$$
100x - x^2 = 2\,400
$$

Framför $x^2$ står ett minustecken. Vi samlar därför allt i högerledet, där $x^2$ blir positivt. Vi adderar $x^2$ i båda led:

$$
100x - x^2 \mathbin{\mathbf{+}} \boldsymbol{x^2} = 2\,400 \mathbin{\mathbf{+}} \boldsymbol{x^2}
$$

$$
100x = x^2 + 2\,400
$$

Vi subtraherar $100x$ i båda led:

$$
100x \mathbin{\mathbf{-}} \boldsymbol{100x} = x^2 + 2\,400 \mathbin{\mathbf{-}} \boldsymbol{100x}
$$

$$
0 = x^2 - 100x + 2\,400
$$

Vi byter plats på leden:

$$
x^2 - 100x + 2\,400 = 0
$$

Här är $p = -100$ och $q = 2\,400$. Vi sätter in dem i *pq*-formeln:

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

$$
x = -\dfrac{-100}{2} \pm \sqrt{\left(\frac{-100}{2}\right)^2 - 2\,400}
$$

$$
x = 50 \pm \sqrt{2\,500 - 2\,400}
$$

$$
x = 50 \pm \sqrt{100}
$$

$$
x = 50 \pm 10
$$

$$
x_1 = 50 + 10 = 60
$$

$$
x_2 = 50 - 10 = 40
$$

Båda lösningarna är positiva. Är bredden 40 m blir längden $100 - 40 = 60$ m. Är bredden 60 m blir längden $100 - 60 = 40$ m. Det är samma rektangel, och bredden är den kortare sidan.

Kontroll: arean är $40 \cdot 60 = 2\,400$ och omkretsen $2 \cdot 40 + 2 \cdot 60 = 200$. Båda stämmer med texten.

**Svar:** Planteringen är 40 m bred och 60 m lång.
:::
:::

::: variant restaurang
**En restaurang odlar egna örter i en rektangulär kryddträdgård med staket längs alla fyra sidorna. Staketet är 32 m långt, och kryddträdgårdens area är 63 m². Hur bred och hur lång är kryddträdgården?**

::: handskrift
typ: ma2a-omkrets
variant: restaurang
:::

::: textlosning
Låt $x$ vara bredden i meter. Staketet går längs två bredder och två längder. En bredd och en längd är tillsammans hälften:

$$
\dfrac{32}{2} = 16\ \mathrm{m}
$$

Då är längden $16 - x$ meter.

::: figur
<svg viewBox="26 5 194 137" width="223" height="158" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med bredden x meter, längden 16 minus x meter och arean 63 kvadratmeter."><rect x="46" y="8" width="170" height="102" fill="#dce9f7" stroke="#1f2933" stroke-width="2"/><text x="38" y="65" font-size="17" text-anchor="end" fill="#1f2933"><tspan font-style="italic">x</tspan></text><text x="131" y="132" font-size="17" text-anchor="middle" fill="#1f2933">16 − <tspan font-style="italic">x</tspan></text><text x="131" y="65" font-size="17" text-anchor="middle" fill="#1f2933">63 m²</text></svg>
:::

Arean är bredden gånger längden:

$$
x(16 - x) = 63
$$

Vi multiplicerar in $x$ i parentesen:

$$
16x - x^2 = 63
$$

Framför $x^2$ står ett minustecken. Vi samlar därför allt i högerledet, där $x^2$ blir positivt. Vi adderar $x^2$ i båda led:

$$
16x - x^2 \mathbin{\mathbf{+}} \boldsymbol{x^2} = 63 \mathbin{\mathbf{+}} \boldsymbol{x^2}
$$

$$
16x = x^2 + 63
$$

Vi subtraherar $16x$ i båda led:

$$
16x \mathbin{\mathbf{-}} \boldsymbol{16x} = x^2 + 63 \mathbin{\mathbf{-}} \boldsymbol{16x}
$$

$$
0 = x^2 - 16x + 63
$$

Vi byter plats på leden:

$$
x^2 - 16x + 63 = 0
$$

Här är $p = -16$ och $q = 63$. Vi sätter in dem i *pq*-formeln:

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

$$
x = -\dfrac{-16}{2} \pm \sqrt{\left(\frac{-16}{2}\right)^2 - 63}
$$

$$
x = 8 \pm \sqrt{64 - 63}
$$

$$
x = 8 \pm \sqrt{1}
$$

$$
x = 8 \pm 1
$$

$$
x_1 = 8 + 1 = 9
$$

$$
x_2 = 8 - 1 = 7
$$

Båda lösningarna är positiva. Är bredden 7 m blir längden $16 - 7 = 9$ m. Är bredden 9 m blir längden $16 - 9 = 7$ m. Det är samma rektangel, och bredden är den kortare sidan.

Kontroll: arean är $7 \cdot 9 = 63$ och omkretsen $2 \cdot 7 + 2 \cdot 9 = 32$. Båda stämmer med texten.

**Svar:** Kryddträdgården är 7 m bred och 9 m lång.
:::
:::

::: variant vvs
**Du ska lägga golvvärme i ett rektangulärt badrum. Först sätter du en kantlist på golvet längs alla fyra väggarna. Listen är 12 m lång, och golvets area är 8 m². Hur brett och hur långt är badrummet?**

::: handskrift
typ: ma2a-omkrets
variant: vvs
:::

::: textlosning
Låt $x$ vara bredden i meter. Listen går längs två bredder och två längder. En bredd och en längd är tillsammans hälften:

$$
\dfrac{12}{2} = 6\ \mathrm{m}
$$

Då är längden $6 - x$ meter.

::: figur
<svg viewBox="26 5 194 137" width="223" height="158" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med bredden x meter, längden 6 minus x meter och arean 8 kvadratmeter."><rect x="46" y="8" width="170" height="102" fill="#dce9f7" stroke="#1f2933" stroke-width="2"/><text x="38" y="65" font-size="17" text-anchor="end" fill="#1f2933"><tspan font-style="italic">x</tspan></text><text x="131" y="132" font-size="17" text-anchor="middle" fill="#1f2933">6 − <tspan font-style="italic">x</tspan></text><text x="131" y="65" font-size="17" text-anchor="middle" fill="#1f2933">8 m²</text></svg>
:::

Arean är bredden gånger längden:

$$
x(6 - x) = 8
$$

Vi multiplicerar in $x$ i parentesen:

$$
6x - x^2 = 8
$$

Framför $x^2$ står ett minustecken. Vi samlar därför allt i högerledet, där $x^2$ blir positivt. Vi adderar $x^2$ i båda led:

$$
6x - x^2 \mathbin{\mathbf{+}} \boldsymbol{x^2} = 8 \mathbin{\mathbf{+}} \boldsymbol{x^2}
$$

$$
6x = x^2 + 8
$$

Vi subtraherar $6x$ i båda led:

$$
6x \mathbin{\mathbf{-}} \boldsymbol{6x} = x^2 + 8 \mathbin{\mathbf{-}} \boldsymbol{6x}
$$

$$
0 = x^2 - 6x + 8
$$

Vi byter plats på leden:

$$
x^2 - 6x + 8 = 0
$$

Här är $p = -6$ och $q = 8$. Vi sätter in dem i *pq*-formeln:

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

$$
x = -\dfrac{-6}{2} \pm \sqrt{\left(\frac{-6}{2}\right)^2 - 8}
$$

$$
x = 3 \pm \sqrt{9 - 8}
$$

$$
x = 3 \pm \sqrt{1}
$$

$$
x = 3 \pm 1
$$

$$
x_1 = 3 + 1 = 4
$$

$$
x_2 = 3 - 1 = 2
$$

Båda lösningarna är positiva. Är bredden 2 m blir längden $6 - 2 = 4$ m. Är bredden 4 m blir längden $6 - 4 = 2$ m. Det är samma rektangel, och bredden är den kortare sidan.

Kontroll: arean är $2 \cdot 4 = 8$ och omkretsen $2 \cdot 2 + 2 \cdot 4 = 12$. Båda stämmer med texten.

**Svar:** Badrummet är 2 m brett och 4 m långt.
:::
:::

::: variant vard
**Ett vårdboende har en rektangulär sinnesträdgård med staket längs alla fyra sidorna. Staketet är 40 m långt, och trädgårdens area är 96 m². Hur bred och hur lång är trädgården?**

::: handskrift
typ: ma2a-omkrets
variant: vard
:::

::: textlosning
Låt $x$ vara bredden i meter. Staketet går längs två bredder och två längder. En bredd och en längd är tillsammans hälften:

$$
\dfrac{40}{2} = 20\ \mathrm{m}
$$

Då är längden $20 - x$ meter.

::: figur
<svg viewBox="26 5 194 137" width="223" height="158" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med bredden x meter, längden 20 minus x meter och arean 96 kvadratmeter."><rect x="46" y="8" width="170" height="102" fill="#dce9f7" stroke="#1f2933" stroke-width="2"/><text x="38" y="65" font-size="17" text-anchor="end" fill="#1f2933"><tspan font-style="italic">x</tspan></text><text x="131" y="132" font-size="17" text-anchor="middle" fill="#1f2933">20 − <tspan font-style="italic">x</tspan></text><text x="131" y="65" font-size="17" text-anchor="middle" fill="#1f2933">96 m²</text></svg>
:::

Arean är bredden gånger längden:

$$
x(20 - x) = 96
$$

Vi multiplicerar in $x$ i parentesen:

$$
20x - x^2 = 96
$$

Framför $x^2$ står ett minustecken. Vi samlar därför allt i högerledet, där $x^2$ blir positivt. Vi adderar $x^2$ i båda led:

$$
20x - x^2 \mathbin{\mathbf{+}} \boldsymbol{x^2} = 96 \mathbin{\mathbf{+}} \boldsymbol{x^2}
$$

$$
20x = x^2 + 96
$$

Vi subtraherar $20x$ i båda led:

$$
20x \mathbin{\mathbf{-}} \boldsymbol{20x} = x^2 + 96 \mathbin{\mathbf{-}} \boldsymbol{20x}
$$

$$
0 = x^2 - 20x + 96
$$

Vi byter plats på leden:

$$
x^2 - 20x + 96 = 0
$$

Här är $p = -20$ och $q = 96$. Vi sätter in dem i *pq*-formeln:

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

$$
x = -\dfrac{-20}{2} \pm \sqrt{\left(\frac{-20}{2}\right)^2 - 96}
$$

$$
x = 10 \pm \sqrt{100 - 96}
$$

$$
x = 10 \pm \sqrt{4}
$$

$$
x = 10 \pm 2
$$

$$
x_1 = 10 + 2 = 12
$$

$$
x_2 = 10 - 2 = 8
$$

Båda lösningarna är positiva. Är bredden 8 m blir längden $20 - 8 = 12$ m. Är bredden 12 m blir längden $20 - 12 = 8$ m. Det är samma rektangel, och bredden är den kortare sidan.

Kontroll: arean är $8 \cdot 12 = 96$ och omkretsen $2 \cdot 8 + 2 \cdot 12 = 40$. Båda stämmer med texten.

**Svar:** Trädgården är 8 m bred och 12 m lång.
:::
:::
:::

## När en formel är given

Ibland står formeln redan i uppgiften. Då sätter du in det värde du vet och
löser ekvationen. Här heter den okända tiden $t$ i stället för $x$, men
metoden är densamma.

::: exempel "Exempel 3 — En boll i luften (Mellan)"
hjälpmedel: utan
**En tennisboll slås rakt upp i luften. Efter $t$ sekunder är bollen ungefär $h$ meter över racketen, där $h = 20t - 5t^2$. När är bollen 15 m över racketen?**

::: handskrift
typ: ma2a-bollhojd
:::

::: textlosning
Höjden ska vara 15 m. Vi sätter in $h = 15$ i formeln $h = 20t - 5t^2$:

$$
15 = 20t - 5t^2
$$

Framför $t^2$ står ett negativt tal. Vi samlar därför allt i vänsterledet, där det blir positivt. Vi adderar $5t^2$ i båda led:

$$
15 \mathbin{\mathbf{+}} \boldsymbol{5t^2} = 20t - 5t^2 \mathbin{\mathbf{+}} \boldsymbol{5t^2}
$$

$$
5t^2 + 15 = 20t
$$

Vi subtraherar $20t$ i båda led:

$$
5t^2 + 15 \mathbin{\mathbf{-}} \boldsymbol{20t} = 20t \mathbin{\mathbf{-}} \boldsymbol{20t}
$$

$$
5t^2 - 20t + 15 = 0
$$

Framför $t^2$ står 5. Vi dividerar båda led med 5, och då delas varje term:

$$
\dfrac{5t^2 - 20t + 15}{\mathbf{5}} = \dfrac{0}{\mathbf{5}}
$$

$$
t^2 - 4t + 3 = 0
$$

Här är $p = -4$ och $q = 3$. Vi sätter in dem i *pq*-formeln:

$$
t = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

$$
t = -\dfrac{-4}{2} \pm \sqrt{\left(\frac{-4}{2}\right)^2 - 3}
$$

$$
t = 2 \pm \sqrt{4 - 3}
$$

$$
t = 2 \pm \sqrt{1}
$$

$$
t = 2 \pm 1
$$

$$
t_1 = 2 + 1 = 3
$$

$$
t_2 = 2 - 1 = 1
$$

Båda tiderna passar. Bollen är 15 m över racketen två gånger: först på väg upp och sedan på väg ned.

::: figur
<svg viewBox="6 14 232 186" width="267" height="214" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En tennisboll slås rakt upp av en racket. Den passerar höjden 15 m på väg upp efter 1 sekund och på väg ned efter 3 sekunder."><line x1="56" y1="66" x2="234" y2="66" stroke="#1f2933" stroke-width="1.3" stroke-dasharray="6 4"/><text x="50" y="72" font-size="17" text-anchor="end" fill="#1f2933">15 m</text><line x1="56" y1="186" x2="234" y2="186" stroke="#1f2933" stroke-width="1.3"/><text x="50" y="192" font-size="17" text-anchor="end" fill="#1f2933">0 m</text><path d="M130 176V56Q130 26 156 26Q182 26 182 56V176" fill="none" stroke="#7a8796" stroke-width="1.6" stroke-dasharray="3 5"/><circle cx="130" cy="66" r="8" fill="#d9e84a" stroke="#5b6b1c" stroke-width="1.3"/><path d="M124 61q5 5 0 10M136 61q-5 5 0 10" stroke="#f7f9e6" stroke-width="1.4" fill="none"/><circle cx="182" cy="66" r="8" fill="#d9e84a" stroke="#5b6b1c" stroke-width="1.3"/><path d="M176 61q5 5 0 10M188 61q-5 5 0 10" stroke="#f7f9e6" stroke-width="1.4" fill="none"/><line x1="130" y1="110" x2="130" y2="88" stroke="#1f5fa8" stroke-width="2.6"/><polygon points="130,79 125,88 135,88" fill="#1f5fa8"/><line x1="182" y1="79" x2="182" y2="101" stroke="#1f5fa8" stroke-width="2.6"/><polygon points="182,110 177,101 187,101" fill="#1f5fa8"/><text x="118" y="96" font-size="17" text-anchor="end" fill="#1f5fa8">upp</text><text x="118" y="118" font-size="17" text-anchor="end" fill="#1f2933">1 s</text><text x="194" y="96" font-size="17" text-anchor="start" fill="#1f5fa8">ned</text><text x="194" y="118" font-size="17" text-anchor="start" fill="#1f2933">3 s</text><ellipse cx="130" cy="190" rx="24" ry="6" fill="#f3eee4" stroke="#8a4b1f" stroke-width="3"/><path d="M114 190h32M118 187h24M118 193h24" stroke="#b9a98d" stroke-width="0.8"/><line x1="154" y1="190" x2="188" y2="190" stroke="#8a4b1f" stroke-width="5" stroke-linecap="round"/></svg>
:::

Kontroll: $t = 1$ ger $20 \cdot 1 - 5 \cdot 1^2 = 20 - 5 = 15$, och $t = 3$ ger $20 \cdot 3 - 5 \cdot 3^2 = 60 - 45 = 15$.

**Svar:** Efter 1 s (på väg upp) och efter 3 s (på väg ned)
:::
:::

## En lika bred kant runt om

En gång, en ram eller ett dike runt en yta finns på **båda** sidor om ytan.
Är gången $x$ meter bred blir hela ytan $2x$ meter bredare, inte $x$ meter.
Den blir också $2x$ meter längre.

::: exempel "Exempel 4 — En gång runt en bassäng (Avancerad)"
hjälpmedel: utan
**En rektangulär bassäng är 12 m lång och 8 m bred. Runt bassängen läggs en gång som är lika bred överallt. Bassängen och gången har tillsammans arean 192 m². Hur bred är gången?**

::: figur
<svg viewBox="4 4 216 164" width="248" height="189" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En bassäng som är 12 m lång och 8 m bred, sedd uppifrån. Runt bassängen går en gång som är x meter bred på alla fyra sidor."><rect x="8" y="8" width="208" height="156" fill="#eadfc9" stroke="#1f2933" stroke-width="1.8"/><path d="M21 8V164M34 8V164M47 8V164M60 8V164M73 8V164M86 8V164M99 8V164M112 8V164M125 8V164M138 8V164M151 8V164M164 8V164M177 8V164M190 8V164M203 8V164M8 21H216M8 34H216M8 47H216M8 60H216M8 73H216M8 86H216M8 99H216M8 112H216M8 125H216M8 138H216M8 151H216" stroke="#d3c3a4" stroke-width="0.7" fill="none"/><rect x="34" y="34" width="156" height="104" fill="#bfdcf0" stroke="#1f2933" stroke-width="1.8"/><path d="M146 50q5 -4 10 0t10 0M160 78q5 -4 10 0t10 0M126 106q5 -4 10 0t10 0M156 122q5 -4 10 0t10 0" stroke="#7fb2d6" stroke-width="1.6" fill="none" stroke-linecap="round"/><line x1="41" y1="126" x2="183" y2="126" stroke="#1f2933" stroke-width="1.4"/><polygon points="34,126 41,122.6 41,129.4" fill="#1f2933"/><polygon points="190,126 183,122.6 183,129.4" fill="#1f2933"/><text x="112" y="120" font-size="17" text-anchor="middle" fill="#1f2933">12 m</text><line x1="45" y1="41" x2="45" y2="131" stroke="#1f2933" stroke-width="1.4"/><polygon points="45,34 41.6,41 48.4,41" fill="#1f2933"/><polygon points="45,138 41.6,131 48.4,131" fill="#1f2933"/><text x="53" y="84" font-size="17" text-anchor="start" fill="#1f2933">8 m</text><text x="122" y="68" font-size="17" text-anchor="middle" fill="#1f2933">Bassäng</text><line x1="112" y1="15" x2="112" y2="27" stroke="#b8480f" stroke-width="1.4"/><polygon points="112,8 108.6,15 115.4,15" fill="#b8480f"/><polygon points="112,34 108.6,27 115.4,27" fill="#b8480f"/><text x="118" y="27" font-size="17" text-anchor="start" fill="#b8480f"><tspan font-style="italic">x</tspan></text><line x1="112" y1="145" x2="112" y2="157" stroke="#b8480f" stroke-width="1.4"/><polygon points="112,138 108.6,145 115.4,145" fill="#b8480f"/><polygon points="112,164 108.6,157 115.4,157" fill="#b8480f"/><text x="118" y="157" font-size="17" text-anchor="start" fill="#b8480f"><tspan font-style="italic">x</tspan></text><line x1="15" y1="86" x2="27" y2="86" stroke="#b8480f" stroke-width="1.4"/><polygon points="8,86 15,82.6 15,89.4" fill="#b8480f"/><polygon points="34,86 27,82.6 27,89.4" fill="#b8480f"/><text x="21" y="80" font-size="17" text-anchor="middle" fill="#b8480f"><tspan font-style="italic">x</tspan></text><line x1="197" y1="86" x2="209" y2="86" stroke="#b8480f" stroke-width="1.4"/><polygon points="190,86 197,82.6 197,89.4" fill="#b8480f"/><polygon points="216,86 209,82.6 209,89.4" fill="#b8480f"/><text x="203" y="80" font-size="17" text-anchor="middle" fill="#b8480f"><tspan font-style="italic">x</tspan></text></svg>
:::

::: handskrift
typ: ma2a-gang
:::

::: textlosning
Låt $x$ vara gångens bredd i meter. Gången finns på båda sidor om bassängen. Hela ytan är därför $8 + 2x$ meter bred och $12 + 2x$ meter lång.

::: figur
<svg viewBox="0 2 276 194" width="317" height="223" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Bassängen och gången uppifrån. Hela ytan är 12 + 2x meter lång och 8 + 2x meter bred."><rect x="64" y="36" width="208" height="156" fill="#eadfc9" stroke="#1f2933" stroke-width="1.8"/><path d="M77 36V192M90 36V192M103 36V192M116 36V192M129 36V192M142 36V192M155 36V192M168 36V192M181 36V192M194 36V192M207 36V192M220 36V192M233 36V192M246 36V192M259 36V192M64 49H272M64 62H272M64 75H272M64 88H272M64 101H272M64 114H272M64 127H272M64 140H272M64 153H272M64 166H272M64 179H272" stroke="#d3c3a4" stroke-width="0.7" fill="none"/><rect x="90" y="62" width="156" height="104" fill="#bfdcf0" stroke="#1f2933" stroke-width="1.8"/><path d="M202 78q5 -4 10 0t10 0M216 106q5 -4 10 0t10 0M182 134q5 -4 10 0t10 0M212 150q5 -4 10 0t10 0" stroke="#7fb2d6" stroke-width="1.6" fill="none" stroke-linecap="round"/><line x1="97" y1="154" x2="239" y2="154" stroke="#1f2933" stroke-width="1.4"/><polygon points="90,154 97,150.6 97,157.4" fill="#1f2933"/><polygon points="246,154 239,150.6 239,157.4" fill="#1f2933"/><text x="168" y="148" font-size="17" text-anchor="middle" fill="#1f2933">12 m</text><line x1="101" y1="69" x2="101" y2="159" stroke="#1f2933" stroke-width="1.4"/><polygon points="101,62 97.6,69 104.4,69" fill="#1f2933"/><polygon points="101,166 97.6,159 104.4,159" fill="#1f2933"/><text x="109" y="112" font-size="17" text-anchor="start" fill="#1f2933">8 m</text><text x="178" y="96" font-size="17" text-anchor="middle" fill="#1f2933">Bassäng</text><line x1="168" y1="43" x2="168" y2="55" stroke="#b8480f" stroke-width="1.4"/><polygon points="168,36 164.6,43 171.4,43" fill="#b8480f"/><polygon points="168,62 164.6,55 171.4,55" fill="#b8480f"/><text x="174" y="55" font-size="17" text-anchor="start" fill="#b8480f"><tspan font-style="italic">x</tspan></text><line x1="168" y1="173" x2="168" y2="185" stroke="#b8480f" stroke-width="1.4"/><polygon points="168,166 164.6,173 171.4,173" fill="#b8480f"/><polygon points="168,192 164.6,185 171.4,185" fill="#b8480f"/><text x="174" y="185" font-size="17" text-anchor="start" fill="#b8480f"><tspan font-style="italic">x</tspan></text><line x1="71" y1="114" x2="83" y2="114" stroke="#b8480f" stroke-width="1.4"/><polygon points="64,114 71,110.6 71,117.4" fill="#b8480f"/><polygon points="90,114 83,110.6 83,117.4" fill="#b8480f"/><text x="77" y="108" font-size="17" text-anchor="middle" fill="#b8480f"><tspan font-style="italic">x</tspan></text><line x1="253" y1="114" x2="265" y2="114" stroke="#b8480f" stroke-width="1.4"/><polygon points="246,114 253,110.6 253,117.4" fill="#b8480f"/><polygon points="272,114 265,110.6 265,117.4" fill="#b8480f"/><text x="259" y="108" font-size="17" text-anchor="middle" fill="#b8480f"><tspan font-style="italic">x</tspan></text><line x1="71" y1="26" x2="265" y2="26" stroke="#1f2933" stroke-width="1.4"/><polygon points="64,26 71,22.6 71,29.4" fill="#1f2933"/><polygon points="272,26 265,22.6 265,29.4" fill="#1f2933"/><text x="168" y="19" font-size="17" text-anchor="middle" fill="#1f2933">12 + 2<tspan font-style="italic">x</tspan></text><line x1="54" y1="43" x2="54" y2="185" stroke="#1f2933" stroke-width="1.4"/><polygon points="54,36 50.6,43 57.4,43" fill="#1f2933"/><polygon points="54,192 50.6,185 57.4,185" fill="#1f2933"/><text x="47" y="120" font-size="17" text-anchor="end" fill="#1f2933">8 + 2<tspan font-style="italic">x</tspan></text></svg>
:::

Arean av hela ytan är bredden gånger längden:

$$
(8 + 2x)(12 + 2x) = 192
$$

Vi multiplicerar varje term i den första parentesen med varje term i den andra:

$$
96 + 16x + 24x + 4x^2 = 192
$$

Vi slår ihop $x$-termerna och skriver termen med $x^2$ först:

$$
4x^2 + 40x + 96 = 192
$$

Vi subtraherar 192 i båda led:

$$
4x^2 + 40x + 96 \mathbin{\mathbf{-}} \mathbf{192} = 192 \mathbin{\mathbf{-}} \mathbf{192}
$$

$$
4x^2 + 40x - 96 = 0
$$

Framför $x^2$ står 4. Vi dividerar båda led med 4:

$$
\dfrac{4x^2 + 40x - 96}{\mathbf{4}} = \dfrac{0}{\mathbf{4}}
$$

$$
x^2 + 10x - 24 = 0
$$

Här är $p = 10$ och $q = -24$. Vi sätter in dem i *pq*-formeln:

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

$$
x = -\dfrac{10}{2} \pm \sqrt{\left(\frac{10}{2}\right)^2 - (-24)}
$$

$$
x = -5 \pm \sqrt{25 + 24}
$$

$$
x = -5 \pm \sqrt{49}
$$

$$
x = -5 \pm 7
$$

$$
x_1 = -5 + 7 = 2
$$

$$
x_2 = -5 - 7 = -12
$$

En bredd kan inte vara negativ, så $x = -12$ passar inte. Gången är 2 m bred.

Kontroll: hela ytan är $8 + 2 \cdot 2 = 12$ m bred och $12 + 2 \cdot 2 = 16$ m lång. Arean är $12 \cdot 16 = 192$. Det stämmer med texten.

**Svar:** Gången är 2 m bred.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Arbetsgång"
- Bestäm vad $x$ står för, med enhet.
- Teckna uttryck och ställ upp ekvationen.
- Gör ena ledet till 0 och dividera bort talet framför $x^2$.
- Lös, jämför med texten och kontrollera.
:::

::: sampunkt "Rektanglar"
- Arean är bredden gånger längden.
- 4 cm längre än bred: $x(x + 4)$
- Bredd och längd är halva omkretsen. Är den 10 m blir arean $x(10 - x)$.
:::

::: sampunkt "Gång, ram eller dike"
- Kanten finns på båda sidor.
- Bredden 8 m blir $8 + 2x$.
- Längden 12 m blir $12 + 2x$.
- Multiplicera ihop parenteserna.
:::

::: sampunkt "Välj bland lösningarna"
- Skriv alltid ut båda.
- En längd kan inte vara negativ.
- Ibland passar båda: bollen är 15 m upp både på väg upp och på väg ned.
:::
:::
