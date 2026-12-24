---
id: ma1a-5.S
title: Sammanfattning
course: Matematik nivå 1a
chapter: Privatekonomi
chapterNumber: 5
section: '5.S'
---

# Sammanfattning: Privatekonomi

Kapitlet handlade om att få pengarna att räcka. Du har räknat ut lönen före och
efter skatt och gjort en budget. Du har räknat på ett sparande som växer med ränta
på ränta och på vad ett lån kostar varje månad. Med formler i ett kalkylprogram har
du följt ett sparande och ett lån. Du har också räknat ut vad en avbetalning och
ett sms-lån kostar när alla avgifter är med.

## Begrepp att kunna

**Lön och budget**

- **bruttolön**: lönen före skatt.
- **nettolön**: det som blir kvar efter skatten och betalas ut.
- **OB-tillägg**: extra lön för arbete på kvällar, nätter och helger.
- **provision**: en summa för varje sak man säljer eller en viss procent av
  försäljningen.
- **budget**: en plan för hur pengarna ska räcka.
- **fasta utgifter**: ungefär lika stora varje månad, till exempel hyran.
- **rörliga utgifter**: varierar från månad till månad, till exempel mat och kläder.

**Sparande**

- **ränta på sparande**: det banken betalar till den som sparar, i procent per år.
- **ränta på ränta**: räntan läggs till sparandet och ger själv ränta.
- **fond**: pengarna är placerade i till exempel aktier. Värdet kan både öka och
  minska.

**Lån**

- **skuld**: det du är skyldig banken.
- **ränta på lån**: det lånet kostar, i procent per år av skulden.
- **amortering**: den del av lånet som betalas tillbaka.
- **månadskostnad**: amorteringen plus räntan.
- **rak amortering**: lika stor amortering varje månad.
- **annuitetslån**: lika stor månadskostnad varje månad.
- **bunden ränta**: densamma under en bestämd tid. **Rörlig ränta** kan ändras.
- **säkerhet**: något som banken får sälja om lånet inte betalas, till exempel
  bostaden.
- **ränteavdrag**: skatten blir lägre med 30 % av räntan. Det gäller bara lån med
  säkerhet.

**Köpa och låna med avgifter**

- **avbetalning**: varan betalas lite i taget. Det är ett lån.
- **uppläggningsavgift**: betalas en gång. **Aviavgift** betalas för varje faktura.
- **kreditkostnad**: det lånet kostar, med ränta och alla avgifter.
- **nominell ränta**: räntan utan avgifter.
- **effektiv ränta**: vad lånet kostar per år, i procent av lånet, med alla avgifter.
- **sms-lån**: ett litet lån utan säkerhet, med kort lånetid och hög avgift.

## Regler och metoder

::: formel "Från bruttolön till nettolön"
Är skatten 20 % blir $100\ \% - 20\ \% = 80\ \% = 0{,}80$ av bruttolönen kvar.

- **Bruttolön:** 160 kr i timmen i 150 timmar är
  $160\ \mathrm{kr} \cdot 150 = 24\,000\ \mathrm{kr}$. Tillägg läggs till före skatten.
- **Nettolön:** $0{,}80 \cdot 24\,000\ \mathrm{kr} = 19\,200\ \mathrm{kr}$
- **Baklänges:** ska nettolönen vara 20 000 kr måste bruttolönen vara
  $\dfrac{20\,000\ \mathrm{kr}}{0{,}80} = 25\,000\ \mathrm{kr}$.

På ett extrajobb vid sidan av det vanliga arbetet är skatten 30 %.
:::

::: formel "Budget"
**kvar varje månad = nettolönen − utgifterna**

Räcker pengarna inte? Minska först de rörliga utgifterna.
:::

::: formel "Ränta på ränta"
10 000 kr sparas med räntan 4 % per år. Förändringsfaktorn är 1,04.

- **Efter 3 år:** $1{,}04^3 \cdot 10\,000\ \mathrm{kr} \approx 11\,249\ \mathrm{kr}$
- **Baklänges:** för att ha 20 000 kr om 3 år behöver du sätta in
  $\dfrac{20\,000\ \mathrm{kr}}{1{,}04^3} \approx 17\,780\ \mathrm{kr}$.
- **Antal år:** pröva dig fram med räknaren. En fördubbling tar ungefär 72 delat
  med antalet procent. Med 4 % är det $\dfrac{72}{4} = 18$ år.
:::

::: formel "Månadskostnaden för ett lån"
Lånet är 24 000 kr på 2 år med räntan 6 % per år och rak amortering.

**Den första månaden**

1. Amorteringen: $\dfrac{24\,000\ \mathrm{kr}}{24} = 1\,000\ \mathrm{kr}$
2. Räntan för ett år: $0{,}06 \cdot 24\,000\ \mathrm{kr} = 1\,440\ \mathrm{kr}$
3. Räntan för en månad: $\dfrac{1\,440\ \mathrm{kr}}{12} = 120\ \mathrm{kr}$
4. Månadskostnaden: $1\,000\ \mathrm{kr} + 120\ \mathrm{kr} = 1\,120\ \mathrm{kr}$

**När 8 månader har gått**

1. Skulden: $24\,000\ \mathrm{kr} - 8\,000\ \mathrm{kr} = 16\,000\ \mathrm{kr}$
2. Räntan för en månad:
   $\dfrac{0{,}06 \cdot 16\,000\ \mathrm{kr}}{12} = 80\ \mathrm{kr}$
3. Månadskostnaden: $1\,000\ \mathrm{kr} + 80\ \mathrm{kr} = 1\,080\ \mathrm{kr}$
:::

::: formel "Formler i ett kalkylprogram"
En formel börjar med ett likhetstecken. När den kopieras nedåt går cellreferensen
en rad nedåt för varje rad. Räntesatsen skrivs i decimalform: 6 % är 0,06.

- **Sparplan** med räntan 3 % och 6 000 kr till varje år, i B3: `=B2*1,03+6000`
- **Skulden** nästa månad, i B3: `=B2-1000`
- **Räntan** för en månad, i C2: `=B2*0,06/12`
- **Månadskostnaden**, i D2: `=C2+1000`
- **Summan** av D2 till och med D25: `=SUMMA(D2:D25)`. I Google Kalkylark heter
  funktionen SUM.
- **Låst cell:** `$D$2` är alltid cell D2, även när formeln kopieras.
:::

::: formel "Kreditkostnad"
**kreditkostnaden = det man betalar totalt − kontantpriset**

En säng kostar 6 000 kr kontant. Med avbetalning betalar man totalt 6 900 kr.

- **I kronor:** $6\,900\ \mathrm{kr} - 6\,000\ \mathrm{kr} = 900\ \mathrm{kr}$
- **I procent:** $\dfrac{900\ \mathrm{kr}}{6\,000\ \mathrm{kr}} = 0{,}15 = 15\ \%$
:::

::: formel "Effektiv ränta"
**Allt betalas efter ett år:** dela hela kostnaden med lånet. Ett lån på 20 000 kr
har räntan 5 %, alltså 1 000 kr, och avgifterna är 600 kr:

$$
\dfrac{1\,600\ \mathrm{kr}}{20\,000\ \mathrm{kr}} = 0{,}08 = 8\ \%
$$

**Lån på en månad:** räkna som om skulden växte lika mycket varje månad i ett år.
Kostar lånet 15 % på en månad blir det
$1{,}15^{12} \approx 5{,}35 = 535\ \%$. Ökningen är
$535\ \% - 100\ \% = 435\ \%$, och det är den effektiva räntan.
:::

## Lätt att göra fel

- **Lägga till 20 % på nettolönen:** skatten räknas på bruttolönen. Dela nettolönen
  med 0,80 i stället.
- **Glömma att dela med 12:** räntan anges per år men betalas varje månad.
- **Räkna räntan på hela lånet:** den räknas på skulden som är kvar.
- **Procent och procentenheter:** höjs räntan från 4 % till 5 % är det en
  procentenhet, men räntekostnaden ökar med $\dfrac{1}{4} = 25\ \%$.
- **Skriva 6 i stället för 0,06** i en formel i kalkylprogrammet.
- **Glömma avgifterna:** lägst nominell ränta behöver inte vara billigast. Jämför
  den effektiva räntan.

## Figurer värda att minnas

Så delas en lön när skatten är 20 %:

::: figur
<svg viewBox="0 0 300 152" width="335" height="170" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En stapel som visar bruttolönen 25 000 kronor, 100 procent. Den orange delen är skatten, 5 000 kronor och 20 procent. Den blå delen är nettolönen, 20 000 kronor och 80 procent."><text x="14" y="18" font-size="16" font-weight="600" fill="#1f2933">bruttolön: 25 000 kr (100 %)</text><line x1="14" y1="30" x2="286" y2="30" stroke="#1f2933" stroke-width="1.3"/><line x1="14" y1="25" x2="14" y2="35" stroke="#1f2933" stroke-width="1.3"/><line x1="286" y1="25" x2="286" y2="35" stroke="#1f2933" stroke-width="1.3"/><rect x="14" y="44" width="217.6" height="42" fill="#8fb8e3"/><rect x="231.6" y="44" width="54.4" height="42" fill="#f2b48a"/><line x1="231.6" y1="44" x2="231.6" y2="86" stroke="#1f2933" stroke-width="1.6"/><rect x="14" y="44" width="272" height="42" fill="none" stroke="#1f2933" stroke-width="1.8"/><text x="122.8" y="71" font-size="17" text-anchor="middle" font-weight="600" fill="#1f2933">80 %</text><text x="258.8" y="71" font-size="17" text-anchor="middle" font-weight="600" fill="#1f2933">20 %</text><text x="122.8" y="110" font-size="16" text-anchor="middle" font-weight="600" fill="#1f5fa8">nettolön</text><text x="122.8" y="131" font-size="16" text-anchor="middle" fill="#1f5fa8">20 000 kr</text><text x="256" y="110" font-size="16" text-anchor="middle" font-weight="600" fill="#b8480f">skatt</text><text x="256" y="131" font-size="16" text-anchor="middle" fill="#b8480f">5 000 kr</text></svg>

Bruttolönen delas i två delar: skatten och nettolönen.
:::

Ett lån på 100 000 kr på 5 år med räntan 6 %, på två sätt:

::: figur
<svg class="dia-bred" viewBox="0 0 508 242" width="640" height="305" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Två stapeldiagram över vad som betalas varje år i fem år, uppdelat i ränta och amortering. Rak amortering: staplarna minskar från 26 000 till 21 200 kronor, amorteringen är 20 000 kronor varje år och räntan minskar. Annuitetslån: alla staplar är 23 740 kronor, räntan minskar och amorteringen ökar."><rect x="162" y="3" width="14" height="14" fill="#f2b48a" stroke="#1f2933" stroke-width="1"/><text x="182" y="15" font-size="15" font-weight="600" fill="#b8480f">ränta</text><rect x="238" y="3" width="14" height="14" fill="#8fb8e3" stroke="#1f2933" stroke-width="1"/><text x="258" y="15" font-size="15" font-weight="600" fill="#1f5fa8">amortering</text><text x="116" y="43" font-size="15" font-weight="600" text-anchor="middle" fill="#1f2933">Rak amortering</text><rect x="10" y="102" width="36" height="112" fill="#8fb8e3"/><rect x="10" y="68.4" width="36" height="33.6" fill="#f2b48a"/><rect x="10" y="68.4" width="36" height="145.6" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="10" y1="102" x2="46" y2="102" stroke="#1f2933" stroke-width="1.1"/><text x="28" y="62.4" font-size="12.5" text-anchor="middle" fill="#1f2933">26 000</text><text x="28" y="231" font-size="13" text-anchor="middle" fill="#1f2933">år 1</text><rect x="54" y="102" width="36" height="112" fill="#8fb8e3"/><rect x="54" y="75.1" width="36" height="26.9" fill="#f2b48a"/><rect x="54" y="75.1" width="36" height="138.9" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="54" y1="102" x2="90" y2="102" stroke="#1f2933" stroke-width="1.1"/><text x="72" y="69.1" font-size="12.5" text-anchor="middle" fill="#1f2933">24 800</text><text x="72" y="231" font-size="13" text-anchor="middle" fill="#1f2933">år 2</text><rect x="98" y="102" width="36" height="112" fill="#8fb8e3"/><rect x="98" y="81.8" width="36" height="20.2" fill="#f2b48a"/><rect x="98" y="81.8" width="36" height="132.2" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="98" y1="102" x2="134" y2="102" stroke="#1f2933" stroke-width="1.1"/><text x="116" y="75.8" font-size="12.5" text-anchor="middle" fill="#1f2933">23 600</text><text x="116" y="231" font-size="13" text-anchor="middle" fill="#1f2933">år 3</text><rect x="142" y="102" width="36" height="112" fill="#8fb8e3"/><rect x="142" y="88.6" width="36" height="13.4" fill="#f2b48a"/><rect x="142" y="88.6" width="36" height="125.4" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="142" y1="102" x2="178" y2="102" stroke="#1f2933" stroke-width="1.1"/><text x="160" y="82.6" font-size="12.5" text-anchor="middle" fill="#1f2933">22 400</text><text x="160" y="231" font-size="13" text-anchor="middle" fill="#1f2933">år 4</text><rect x="186" y="102" width="36" height="112" fill="#8fb8e3"/><rect x="186" y="95.3" width="36" height="6.7" fill="#f2b48a"/><rect x="186" y="95.3" width="36" height="118.7" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="186" y1="102" x2="222" y2="102" stroke="#1f2933" stroke-width="1.1"/><text x="204" y="89.3" font-size="12.5" text-anchor="middle" fill="#1f2933">21 200</text><text x="204" y="231" font-size="13" text-anchor="middle" fill="#1f2933">år 5</text><line x1="4" y1="214" x2="228" y2="214" stroke="#1f2933" stroke-width="1.8"/><text x="392" y="43" font-size="15" font-weight="600" text-anchor="middle" fill="#1f2933">Annuitetslån</text><rect x="286" y="114.7" width="36" height="99.3" fill="#8fb8e3"/><rect x="286" y="81.1" width="36" height="33.6" fill="#f2b48a"/><rect x="286" y="81.1" width="36" height="132.9" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="286" y1="114.7" x2="322" y2="114.7" stroke="#1f2933" stroke-width="1.1"/><text x="304" y="75.1" font-size="12.5" text-anchor="middle" fill="#1f2933">23 740</text><text x="304" y="231" font-size="13" text-anchor="middle" fill="#1f2933">år 1</text><rect x="330" y="108.7" width="36" height="105.3" fill="#8fb8e3"/><rect x="330" y="81.1" width="36" height="27.6" fill="#f2b48a"/><rect x="330" y="81.1" width="36" height="132.9" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="330" y1="108.7" x2="366" y2="108.7" stroke="#1f2933" stroke-width="1.1"/><text x="348" y="75.1" font-size="12.5" text-anchor="middle" fill="#1f2933">23 740</text><text x="348" y="231" font-size="13" text-anchor="middle" fill="#1f2933">år 2</text><rect x="374" y="102.4" width="36" height="111.6" fill="#8fb8e3"/><rect x="374" y="81.1" width="36" height="21.3" fill="#f2b48a"/><rect x="374" y="81.1" width="36" height="132.9" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="374" y1="102.4" x2="410" y2="102.4" stroke="#1f2933" stroke-width="1.1"/><text x="392" y="75.1" font-size="12.5" text-anchor="middle" fill="#1f2933">23 740</text><text x="392" y="231" font-size="13" text-anchor="middle" fill="#1f2933">år 3</text><rect x="418" y="95.7" width="36" height="118.3" fill="#8fb8e3"/><rect x="418" y="81.1" width="36" height="14.6" fill="#f2b48a"/><rect x="418" y="81.1" width="36" height="132.9" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="418" y1="95.7" x2="454" y2="95.7" stroke="#1f2933" stroke-width="1.1"/><text x="436" y="75.1" font-size="12.5" text-anchor="middle" fill="#1f2933">23 740</text><text x="436" y="231" font-size="13" text-anchor="middle" fill="#1f2933">år 4</text><rect x="462" y="88.6" width="36" height="125.4" fill="#8fb8e3"/><rect x="462" y="81.1" width="36" height="7.5" fill="#f2b48a"/><rect x="462" y="81.1" width="36" height="132.9" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="462" y1="88.6" x2="498" y2="88.6" stroke="#1f2933" stroke-width="1.1"/><text x="480" y="75.1" font-size="12.5" text-anchor="middle" fill="#1f2933">23 740</text><text x="480" y="231" font-size="13" text-anchor="middle" fill="#1f2933">år 5</text><line x1="280" y1="214" x2="504" y2="214" stroke="#1f2933" stroke-width="1.8"/></svg><svg class="dia-smal" viewBox="0 0 232 458" width="255" height="504" style="display:none" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Två stapeldiagram över vad som betalas varje år i fem år, uppdelat i ränta och amortering. Rak amortering: staplarna minskar från 26 000 till 21 200 kronor, amorteringen är 20 000 kronor varje år och räntan minskar. Annuitetslån: alla staplar är 23 740 kronor, räntan minskar och amorteringen ökar."><rect x="24" y="3" width="14" height="14" fill="#f2b48a" stroke="#1f2933" stroke-width="1"/><text x="44" y="15" font-size="15" font-weight="600" fill="#b8480f">ränta</text><rect x="100" y="3" width="14" height="14" fill="#8fb8e3" stroke="#1f2933" stroke-width="1"/><text x="120" y="15" font-size="15" font-weight="600" fill="#1f5fa8">amortering</text><text x="116" y="45" font-size="15" font-weight="600" text-anchor="middle" fill="#1f2933">Rak amortering</text><rect x="10" y="104" width="36" height="112" fill="#8fb8e3"/><rect x="10" y="70.4" width="36" height="33.6" fill="#f2b48a"/><rect x="10" y="70.4" width="36" height="145.6" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="10" y1="104" x2="46" y2="104" stroke="#1f2933" stroke-width="1.1"/><text x="28" y="64.4" font-size="12.5" text-anchor="middle" fill="#1f2933">26 000</text><text x="28" y="233" font-size="13" text-anchor="middle" fill="#1f2933">år 1</text><rect x="54" y="104" width="36" height="112" fill="#8fb8e3"/><rect x="54" y="77.1" width="36" height="26.9" fill="#f2b48a"/><rect x="54" y="77.1" width="36" height="138.9" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="54" y1="104" x2="90" y2="104" stroke="#1f2933" stroke-width="1.1"/><text x="72" y="71.1" font-size="12.5" text-anchor="middle" fill="#1f2933">24 800</text><text x="72" y="233" font-size="13" text-anchor="middle" fill="#1f2933">år 2</text><rect x="98" y="104" width="36" height="112" fill="#8fb8e3"/><rect x="98" y="83.8" width="36" height="20.2" fill="#f2b48a"/><rect x="98" y="83.8" width="36" height="132.2" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="98" y1="104" x2="134" y2="104" stroke="#1f2933" stroke-width="1.1"/><text x="116" y="77.8" font-size="12.5" text-anchor="middle" fill="#1f2933">23 600</text><text x="116" y="233" font-size="13" text-anchor="middle" fill="#1f2933">år 3</text><rect x="142" y="104" width="36" height="112" fill="#8fb8e3"/><rect x="142" y="90.6" width="36" height="13.4" fill="#f2b48a"/><rect x="142" y="90.6" width="36" height="125.4" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="142" y1="104" x2="178" y2="104" stroke="#1f2933" stroke-width="1.1"/><text x="160" y="84.6" font-size="12.5" text-anchor="middle" fill="#1f2933">22 400</text><text x="160" y="233" font-size="13" text-anchor="middle" fill="#1f2933">år 4</text><rect x="186" y="104" width="36" height="112" fill="#8fb8e3"/><rect x="186" y="97.3" width="36" height="6.7" fill="#f2b48a"/><rect x="186" y="97.3" width="36" height="118.7" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="186" y1="104" x2="222" y2="104" stroke="#1f2933" stroke-width="1.1"/><text x="204" y="91.3" font-size="12.5" text-anchor="middle" fill="#1f2933">21 200</text><text x="204" y="233" font-size="13" text-anchor="middle" fill="#1f2933">år 5</text><line x1="4" y1="216" x2="228" y2="216" stroke="#1f2933" stroke-width="1.8"/><text x="116" y="263" font-size="15" font-weight="600" text-anchor="middle" fill="#1f2933">Annuitetslån</text><rect x="10" y="334.7" width="36" height="99.3" fill="#8fb8e3"/><rect x="10" y="301.1" width="36" height="33.6" fill="#f2b48a"/><rect x="10" y="301.1" width="36" height="132.9" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="10" y1="334.7" x2="46" y2="334.7" stroke="#1f2933" stroke-width="1.1"/><text x="28" y="295.1" font-size="12.5" text-anchor="middle" fill="#1f2933">23 740</text><text x="28" y="451" font-size="13" text-anchor="middle" fill="#1f2933">år 1</text><rect x="54" y="328.7" width="36" height="105.3" fill="#8fb8e3"/><rect x="54" y="301.1" width="36" height="27.6" fill="#f2b48a"/><rect x="54" y="301.1" width="36" height="132.9" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="54" y1="328.7" x2="90" y2="328.7" stroke="#1f2933" stroke-width="1.1"/><text x="72" y="295.1" font-size="12.5" text-anchor="middle" fill="#1f2933">23 740</text><text x="72" y="451" font-size="13" text-anchor="middle" fill="#1f2933">år 2</text><rect x="98" y="322.4" width="36" height="111.6" fill="#8fb8e3"/><rect x="98" y="301.1" width="36" height="21.3" fill="#f2b48a"/><rect x="98" y="301.1" width="36" height="132.9" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="98" y1="322.4" x2="134" y2="322.4" stroke="#1f2933" stroke-width="1.1"/><text x="116" y="295.1" font-size="12.5" text-anchor="middle" fill="#1f2933">23 740</text><text x="116" y="451" font-size="13" text-anchor="middle" fill="#1f2933">år 3</text><rect x="142" y="315.7" width="36" height="118.3" fill="#8fb8e3"/><rect x="142" y="301.1" width="36" height="14.6" fill="#f2b48a"/><rect x="142" y="301.1" width="36" height="132.9" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="142" y1="315.7" x2="178" y2="315.7" stroke="#1f2933" stroke-width="1.1"/><text x="160" y="295.1" font-size="12.5" text-anchor="middle" fill="#1f2933">23 740</text><text x="160" y="451" font-size="13" text-anchor="middle" fill="#1f2933">år 4</text><rect x="186" y="308.6" width="36" height="125.4" fill="#8fb8e3"/><rect x="186" y="301.1" width="36" height="7.5" fill="#f2b48a"/><rect x="186" y="301.1" width="36" height="132.9" fill="none" stroke="#1f2933" stroke-width="1.3"/><line x1="186" y1="308.6" x2="222" y2="308.6" stroke="#1f2933" stroke-width="1.1"/><text x="204" y="295.1" font-size="12.5" text-anchor="middle" fill="#1f2933">23 740</text><text x="204" y="451" font-size="13" text-anchor="middle" fill="#1f2933">år 5</text><line x1="4" y1="434" x2="228" y2="434" stroke="#1f2933" stroke-width="1.8"/></svg>

Så mycket betalas varje år, i kronor.
:::

## Inför provet

- Kan du räkna ut bruttolönen med timlön och tillägg, och nettolönen efter skatt?
- Kan du räkna baklänges från nettolön till bruttolön?
- Kan du göra en budget och avgöra om pengarna räcker?
- Kan du räkna ut vad ett sparande är värt efter några år med ränta på ränta?
- Kan du räkna ut hur mycket som måste sättas in i dag för att nå ett mål?
- Kan du pröva dig fram till hur många år det tar?
- Kan du räkna ut amortering, ränta och månadskostnad, även några år in i lånet?
- Kan du förklara skillnaden mellan rak amortering och annuitetslån?
- Kan du skriva formlerna i en sparplan och en lånetabell och låsa en cell?
- Kan du räkna ut kreditkostnaden, i kronor och i procent?
- Kan du räkna ut den effektiva räntan och välja det billigaste av två lån?
