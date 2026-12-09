// Fysiklabbet — Nationellt prov Matematik 1a, våren 2022.
// Uppgifter med fullständiga lösningar steg för steg.
//
// ⚠️ PROVET ÄR TILL STOR DEL HÄRLETT UR MA 1C OCH MA 1B VT 2022.
// Proven i Ma 1a, 1b och 1c från våren 2022 delar många uppgifter. De
// delade uppgifterna lagras bara EN gång, i källprovets fil, och hämtas hit
// enligt KARTA nedan. Det gäller text, figurer, lösningssteg och
// pennlösning: en rättelse i källfilen slår alltså igenom här av sig själv.
// Ändra ALDRIG en delad uppgift "för 1a", gör ändringen i källfilen.
//
// Två delade uppgifter är kortare i 1a-provet: Koch-snöflingan (17) saknar
// 1c-provets e), och Alis odling (20) saknar 1c-provets b). KARTA tar då
// bort de deluppgifterna (bortDel) och sätter 1a-provets poäng och
// bedömning. Pennlösningarna är samma scener med en flagga, registrerade som
// ma1a-vt2022-u17 och ma1a-vt2022-u20 sist i ma1c-vt2022-penna.js.
//
// Bara 1a-provets EGNA uppgifter står i den här filen, i EGNA. Två av dem
// (18 och 23) har en egen a) och en b) som är en delad uppgift: b)-stegen
// lånas in med stegLan. Pennlösningarna till de egna uppgifterna finns i
// ma1a-vt2022-penna.js och figurerna i ma1a-vt2022-figurer.js (nycklar
// 'a<nr>…', så att de aldrig krockar med de lånade 'u<nr>…'-nycklarna).
//
// Teorilänkarna pekar på Ma 1a-avsnitten. Kursen är dold tills den lanseras
// (etapp 16 i .claude/ma1a/PLAN.md), och så länge visar np.html inga länkar
// till den. Provet har därför också dold: true i data/np/index.js.
//
// Dataformat: se data/np/RIKTLINJER.md och huvudet i ma1c-vt2022.js.
// Källa: Skolverket/PRIM-gruppen. Provet återanvänds inte enligt beslut
// Dnr 6.2.1-2023:233 och får därför användas som övningsmaterial.

window.NP_PROV = window.NP_PROV || {};
(function () {
    var ID = 'ma1a-vt2022';
    var C = 'ma1c-vt2022', B = 'ma1b-vt2022';

    // [1a-nummer, källprov, källnummer, ändringar]. Saknas källprovet är
    // uppgiften provets egen (står i EGNA). Ändringarna skriver över fält i
    // den lånade uppgiften; bortDel tar bort deluppgifter ur frågan och
    // stegen, och en uppgift som då bara har en del kvar blir odelad.
    var KARTA = [
        [1], [2],
        [3, C, 1, { genomgangar: ['ma1a-3.3'] }],
        [4],
        [5, C, 3, { genomgangar: ['ma1a-8.2'] }],
        [6, B, 3, { genomgangar: ['ma1a-6.6', 'ma1a-4.3'] }],
        [7, C, 5, { genomgangar: ['ma1a-8.6'] }],
        [8, C, 6, { genomgangar: ['ma1a-6.3'] }],
        [9], [10],
        [11, C, 10, { genomgangar: ['ma1a-3.3'] }],
        [12], [13],
        [14, C, 12, { genomgangar: ['ma1a-3.2', 'ma1a-3.7'] }],
        [15],
        [16, C, 13, { genomgangar: ['ma1a-6.3'] }],
        [17, C, 17, {
            poang: [3, 2, 2],
            genomgangar: ['ma1a-3.8', 'ma1a-6.6', 'ma1a-4.3'],
            bortDel: ['e'],
            penna: 'ma1a-vt2022-u17',
            svar: '**a)** $O_1 = 12$ **b)** $O_2 = 16$ **c)** $\\dfrac{4}{3}$ ' +
                '**d)** $O = 9 \\cdot \\left(\\dfrac{4}{3}\\right)^n$',
            bedomning: [
                ['Anger någon figurs omkrets', '+E'],
                ['Påbörjar bestämning av omkrets för figur 2, till exempel genom att ange en sidas ' +
                    'längd eller antalet sidor i figur 2', '+E'],
                ['Motiverar någon figurs omkrets, till exempel i bild eller med beräkning', '+E'],
                ['Bestämmer omkretsen för någon figur $n > 1$ med beräkning eller motivering', '+C'],
                ['Anger förändringsfaktorn, även om den inte anges exakt', '+C'],
                ['Anger ett uttryck för omkretsen i figur $n$, även om förändringsfaktorn inte ' +
                    'anges exakt eller saknar parenteser', '+A'],
                ['Redovisningen är lätt att följa och innehåller en exakt formel för omkretsen i ' +
                    'figur $n$', '+A'],
            ],
        }],
        [18], [19],
        [20, C, 21, {
            poang: [0, 1, 0],
            genomgangar: ['ma1a-3.7', 'ma1a-7.1'],
            bortDel: ['b'],
            penna: 'ma1a-vt2022-u20',
            svar: '$b = \\dfrac{40}{h}$',
            bedomning: [['Lösning med korrekt svar', '+C']],
        }],
        [21],
        [22, C, 22, { genomgangar: ['ma1a-6.6', 'ma1a-5.2'] }],
        [23], [24],
        [25, C, 24, { genomgangar: ['ma1a-5.4', 'ma1a-5.3'] }],
        [26, C, 25, { genomgangar: ['ma1a-4.3', 'ma1a-3.6', 'ma1a-7.3'] }],
        [27],
        [28, C, 29, { genomgangar: ['ma1a-8.2', 'ma1a-8.3'] }],
        [29, C, 30, { genomgangar: ['ma1a-3.1', 'ma1a-3.6'] }],
        [30],
        [31, C, 31, { genomgangar: ['ma1a-4.3', 'ma1a-3.6'] }],
    ];

    var EGNA = [

        // ================= DELPROV B =================
        {
            nr: 1, del: 'B', poang: [1, 0, 0], omrade: 'Enheter: milliliter och deciliter',
            genomgangar: ['ma1a-2.2', 'ma1a-2.1'],
            endastSvar: true,
            fraga: 'Volymen för ett kaffemått är lika stor som en matsked och en tesked tillsammans. ' +
                'Hur många deciliter motsvarar $8$ kaffemått?\n\n' +
                '| Mått | Volym |\n| :--- | ---: |\n| Matsked | $15$ ml |\n| Tesked | $5$ ml |\n| Kryddmått | $1$ ml |',
            figur: null,
            steg: [
                {
                    rubrik: 'Beräkna volymen för ett kaffemått',
                    varfor: 'Ett kaffemått är en matsked och en tesked tillsammans, så volymerna läggs ihop. ' +
                        'Kryddmåttet behövs inte.',
                    text: '$$15 + 5 = 20\\ \\text{ml}$$',
                },
                {
                    rubrik: 'Beräkna volymen för 8 kaffemått',
                    text: '$$8 \\cdot 20 = 160\\ \\text{ml}$$',
                },
                {
                    rubrik: 'Byt enhet till deciliter',
                    varfor: 'En deciliter är $100$ milliliter. Därför delar vi antalet milliliter med $100$.',
                    text: '$$160\\ \\text{ml} = \\dfrac{160}{100}\\ \\text{dl} = 1{,}6\\ \\text{dl}$$\n\n' +
                        'Rimligt: ett kaffemått är $0{,}2$ dl, så $8$ mått blir knappt $2$ dl.',
                },
            ],
            svar: '$1{,}6$ dl',
            bedomning: [['Korrekt svar ($1{,}6$ dl)', '+E']],
        },

        {
            nr: 2, del: 'B', poang: [1, 0, 0], omrade: 'Algebra: förenkla uttryck',
            genomgangar: ['ma1a-3.3', 'ma1a-3.2'],
            endastSvar: true,
            fraga: 'Förenkla uttrycket $x + 3 + 2(3x + 4)$ så långt som möjligt.',
            figur: null,
            steg: [
                {
                    rubrik: 'Multiplicera in tvåan i parentesen',
                    varfor: 'Talet framför parentesen multipliceras med **varje** term inne i parentesen.',
                    text: '$$x + 3 + 2(3x + 4) = x + 3 + 6x + 8$$',
                },
                {
                    rubrik: 'Lägg ihop termer av samma slag',
                    varfor: '$x$-termerna läggs ihop för sig och talen för sig.',
                    text: '$$x + 6x + 3 + 8 = 7x + 11$$',
                },
            ],
            svar: '$7x + 11$',
            bedomning: [['Korrekt svar ($7x + 11$)', '+E']],
        },

        {
            nr: 4, del: 'B', poang: [1, 0, 0], omrade: 'Linjär modell: fast och rörlig kostnad',
            genomgangar: ['ma1a-6.5', 'ma1a-3.1'],
            endastSvar: true,
            fraga: 'Charlie ska hyra en bil. Startavgiften är $500$ kr. Dessutom kostar det $35$ kr ' +
                'för varje mil hon kör. Vilken formel beskriver den totala kostnaden $y$ kr för $x$ mil ' +
                'som Charlie kör? Ringa in ditt svar.\n\n' +
                '$y = 35 + x + 500 \\qquad y = 500x + 35 \\qquad y = 35x$\n\n' +
                '$y = 500 + 35x \\qquad y = 35x + 500x$',
            figur: null,
            steg: [
                {
                    rubrik: 'Dela upp kostnaden i en fast och en rörlig del',
                    varfor: 'Startavgiften betalas en gång, hur långt hon än kör. Den är den fasta delen. ' +
                        'Kostnaden per mil växer med antalet mil. Den är den rörliga delen.',
                    text: 'Fast del: $500$ kr\n\nRörlig del: $35$ kr per mil, alltså $35 \\cdot x$ kr för $x$ mil',
                },
                {
                    rubrik: 'Lägg ihop delarna',
                    text: '$$y = 500 + 35x$$',
                },
                {
                    rubrik: 'Kontrollera med ett värde',
                    varfor: 'Ett enkelt test avslöjar en felaktig formel. Kör hon $10$ mil kostar milen ' +
                        '$10 \\cdot 35 = 350$ kr, och till det kommer startavgiften.',
                    text: '$$y = 500 + 35 \\cdot 10 = 500 + 350 = 850\\ \\text{kr}$$\n\n' +
                        'Stämmer. Formeln $y = 500x + 35$ skulle i stället ge $5\\,035$ kr, ' +
                        'eftersom den tar startavgiften en gång per mil.',
                },
            ],
            svar: '$y = 500 + 35x$',
            bedomning: [['Korrekt svar ($y = 500 + 35x$)', '+E']],
        },

        {
            nr: 9, del: 'B', poang: [0, 1, 0], omrade: 'Mönster: formel för ett staket',
            genomgangar: ['ma1a-3.8', 'ma1a-6.5'],
            endastSvar: true,
            fraga: 'Andreas bygger ett staket enligt en viss modell, se bild. Staketet består av stående ' +
                'och liggande brädor som alla har längden $1$ m. Bilden visar ett staket som är $3$ m ' +
                'långt och byggt enligt modellen.\n\n' +
                'Ange en formel för antalet brädor $y$ stycken som behövs för att bygga ett $x$ meter ' +
                'långt staket enligt modellen.',
            figur: 'a9',
            steg: [
                {
                    rubrik: 'Räkna brädorna i bilden',
                    varfor: 'Börja med det staket som syns, så att du ser hur brädorna sitter.',
                    text: 'Staketet på $3$ m har $4$ stående och $3$ liggande brädor, alltså $7$ brädor.',
                    figur: 'a9-rakna',
                },
                {
                    rubrik: 'Se vad varje ny meter kräver',
                    varfor: 'Görs staketet en meter längre behövs en ny liggande bräda och en ny stående ' +
                        'bräda i slutet. Varje meter kostar alltså $2$ brädor.',
                    text: 'Längst till vänster står en bräda som inte hör till någon meter. ' +
                        'Varje meter har sedan $1$ liggande och $1$ stående bräda.',
                    figur: 'a9-meter',
                },
                {
                    rubrik: 'Skriv formeln',
                    varfor: 'Två brädor per meter blir $2x$ brädor för $x$ meter. Till det kommer den ' +
                        'första stående brädan.',
                    text: '$$y = 2x + 1$$\n\n' +
                        'Kontroll: $x = 3$ ger $y = 2 \\cdot 3 + 1 = 7$. Det stämmer med bilden.',
                },
            ],
            svar: '$y = 2x + 1$',
            bedomning: [['Korrekt formel ($y = 2x + 1$)', '+C']],
        },

        {
            nr: 10, del: 'B', poang: [0, 2, 0], omrade: 'Linjär eller exponentiell modell',
            genomgangar: ['ma1a-6.7', 'ma1a-6.6'],
            endastSvar: true,
            fraga: 'Nedan presenteras fyra olika situationer. Ange med ett kryss för varje situation om ' +
                'den kan beskrivas med en linjär modell eller en exponentiell modell.\n\n' +
                '1. Antalet bakterier i en odling ökar beroende på tiden, när antalet bakterier dubbleras ' +
                'varje timme.\n' +
                '2. Totalvikten på en lastbil ökar beroende på mängden sand som lastas på flaket.\n' +
                '3. Volymen vatten i en hink minskar beroende på tiden, när vattnet rinner ut med ' +
                '$2$ cl per minut.\n' +
                '4. Volymen på en deg ökar beroende på tiden, när degens volym ökar med $5\\ \\%$ var ' +
                'tionde minut.',
            figur: null,
            steg: [
                {
                    rubrik: 'Skillnaden mellan modellerna',
                    varfor: 'En **linjär** modell ändras med lika många enheter varje gång (lika många ' +
                        'kilo, lika många centiliter). En **exponentiell** modell ändras med samma ' +
                        '**procent** eller samma **faktor** varje gång.',
                    text: 'Lika mycket varje gång: linjär. Samma procent eller faktor varje gång: exponentiell.',
                },
                {
                    rubrik: 'Bakterierna och lastbilen',
                    varfor: 'Att dubbleras betyder att antalet multipliceras med $2$ varje timme, en faktor. ' +
                        'Varje skopa sand lägger till lika många kilo, oavsett hur mycket som redan ligger på flaket.',
                    text: '1. Bakterierna: **exponentiell** modell\n\n2. Lastbilen: **linjär** modell',
                },
                {
                    rubrik: 'Hinken och degen',
                    varfor: 'Hinken tappar lika mycket, $2$ cl, varje minut. Degen växer med $5\\ \\%$, ' +
                        'och $5\\ \\%$ av en större deg är mer än $5\\ \\%$ av en mindre.',
                    text: '3. Hinken: **linjär** modell\n\n4. Degen: **exponentiell** modell',
                },
            ],
            svar: '1. Exponentiell · 2. Linjär · 3. Linjär · 4. Exponentiell',
            bedomning: [
                ['Minst tre korrekta alternativ markerade', '+C'],
                ['Samtliga alternativ korrekt markerade', '+C'],
            ],
        },

        {
            nr: 12, del: 'B', poang: [0, 0, 0], omrade: '',
            sekretess: true,
            fraga: 'Borttagen på grund av sekretess.',
            figur: null, steg: [], svar: '', bedomning: [],
        },

        {
            nr: 13, del: 'B', poang: [0, 1, 1], omrade: 'Procent: uttryck med förändringsfaktor',
            genomgangar: ['ma1a-4.3', 'ma1a-3.2'],
            endastSvar: true,
            fraga: 'Nilo väger $n$ kg och Robin väger $r$ kg. Vilket eller vilka av alternativen nedan ' +
                'stämmer alltid om du vet att $n + 0{,}2n = r$? Ringa in ditt/dina svar.\n\n' +
                'A: Nilo väger $20\\ \\%$ mer än Robin\n\n' +
                'B: Nilo väger $0{,}2$ kg mer än Robin\n\n' +
                'C: Nilos vikt är $1{,}2$ gånger Robins vikt\n\n' +
                'D: Robin väger $20\\ \\%$ mer än Nilo\n\n' +
                'E: Robin väger $0{,}2$ kg mer än Nilo\n\n' +
                'F: Robins vikt är $1{,}2$ gånger Nilos vikt',
            figur: null,
            steg: [
                {
                    rubrik: 'Förenkla vänsterledet',
                    varfor: '$n$ är detsamma som $1 \\cdot n$. Då kan $n$-termerna läggas ihop.',
                    text: '$$n + 0{,}2n = 1n + 0{,}2n = 1{,}2n$$\n\n$$r = 1{,}2n$$',
                },
                {
                    rubrik: 'Tolka likheten',
                    varfor: 'Robins vikt är Nilos vikt multiplicerad med $1{,}2$. Förändringsfaktorn ' +
                        '$1{,}2$ betyder en ökning med $20\\ \\%$, räknat från Nilos vikt.',
                    text: 'Robins vikt är $1{,}2$ gånger Nilos vikt: **F** stämmer.\n\n' +
                        'Robin väger $20\\ \\%$ mer än Nilo: **D** stämmer.',
                },
                {
                    rubrik: 'Pröva de andra alternativen',
                    varfor: 'Skillnaden i kilo är $0{,}2n$. Den beror på hur mycket Nilo väger, så den ' +
                        'är inte alltid $0{,}2$ kg.',
                    text: 'A och C säger att Nilo är den tyngre. Det är fel, Robin är tyngst.\n\n' +
                        'B och E gäller bara om $0{,}2n = 0{,}2$, alltså om Nilo väger $1$ kg.',
                },
            ],
            svar: 'D och F',
            bedomning: [
                ['Minst ett korrekt svar markerat och inget felaktigt', '+C'],
                ['Två korrekta svar markerade och inget felaktigt', '+A'],
            ],
        },

        {
            nr: 15, del: 'B', poang: [0, 0, 1], omrade: 'Promille och ppm: halt i procent',
            genomgangar: ['ma1a-4.2', 'ma1a-1.7'],
            endastSvar: true,
            fraga: 'I en tidningsartikel finns följande information:\n\n' +
                '> **Gränsvärdet**\n>\n> Glutenhalten får inte överstiga $20$ mg gluten/kg i produkter ' +
                'som är märkta "glutenfritt".\n>\n> *Källa: Galore mars 2019*\n\n' +
                'Bestäm andelen gluten som det högst får finnas i glutenfritt mjöl. Svara i procent.',
            figur: null,
            steg: [
                {
                    rubrik: 'Skriv delen och det hela i samma enhet',
                    varfor: 'En andel är delen delat med det hela, och då måste båda stå i samma enhet. ' +
                        'Ett kilo är $1\\,000$ gram, och ett gram är $1\\,000$ milligram.',
                    text: '$$1\\ \\text{kg} = 1\\,000\\ \\text{g} = 1\\,000\\,000\\ \\text{mg}$$',
                },
                {
                    rubrik: 'Beräkna andelen',
                    text: '$$\\dfrac{20}{1\\,000\\,000} = 0{,}000\\,02$$',
                },
                {
                    rubrik: 'Skriv andelen i procent',
                    varfor: 'Procent betyder hundradelar. Andelen i decimalform multipliceras med $100$, ' +
                        'och då flyttas decimaltecknet två steg åt höger.',
                    text: '$$0{,}000\\,02 = 0{,}002\\ \\%$$\n\n' +
                        'Det är $20$ miljondelar, alltså $20$ ppm.',
                },
            ],
            svar: '$0{,}002\\ \\%$',
            bedomning: [['Korrekt svar ($0{,}002\\ \\%$)', '+A']],
        },

        // ================= DELPROV C =================
        {
            nr: 18, del: 'C', poang: [2, 2, 0], omrade: 'Ekvationer med parenteser',
            genomgangar: ['ma1a-3.5', 'ma1a-3.3'],
            endastSvar: false,
            fraga: '**a)** Lös ekvationen $15 - 4(x + 2) = 10x$\n\n' +
                '**b)** Lös ekvationen $(2x - 5)(x + 3) = 2x^2 - 9$',
            figur: null,
            steg: [
                {
                    del: 'a', rubrik: 'Multiplicera in i parentesen',
                    varfor: 'Minustecknet hör till fyran. Både $x$ och $2$ multipliceras med $-4$, ' +
                        'så parentesen ger två negativa termer.',
                    text: '$$15 - 4(x + 2) = 10x$$\n\n$$15 - 4x - 8 = 10x$$',
                },
                {
                    del: 'a', rubrik: 'Förenkla vänsterledet',
                    text: '$$7 - 4x = 10x$$',
                },
                {
                    del: 'a', rubrik: 'Samla x-termerna i ett led',
                    varfor: 'Vi adderar $4x$ till båda leden. Då försvinner $x$ ur vänsterledet.',
                    text: '$$7 - 4x \\mathbin{\\boldsymbol{+}} \\boldsymbol{4x} = 10x \\mathbin{\\boldsymbol{+}} \\boldsymbol{4x}$$\n\n' +
                        '$$7 = 14x$$',
                },
                {
                    del: 'a', rubrik: 'Dividera båda leden med 14',
                    text: '$$\\dfrac{7}{\\boldsymbol{14}} = \\dfrac{14x}{\\boldsymbol{14}}$$\n\n$$x = 0{,}5$$\n\n' +
                        'Kontroll: $15 - 4(0{,}5 + 2) = 15 - 10 = 5$ och $10 \\cdot 0{,}5 = 5$. Stämmer.',
                    delsvar: { del: 'a', text: '$x = 0{,}5$' },
                },
            ],
            // b) är samma ekvation som uppgift 20 i Ma 1c VT 2022
            stegLan: { prov: C, nr: 20, del: 'b', delsvar: '$x = 6$' },
            svar: '**a)** $x = 0{,}5$ **b)** $x = 6$',
            bedomning: [
                ['a) Skriver vänsterledet utan parentes', '+E'],
                ['a) Lösning med korrekt svar ($x = 0{,}5$)', '+E'],
                ['b) Förenklar vänsterledet genom att multiplicera parenteserna', '+C'],
                ['b) Lösning med korrekt svar ($x = 6$)', '+C'],
            ],
        },

        {
            nr: 19, del: 'C', poang: [0, 1, 0], omrade: 'Tolka en beräkning: pris per gång',
            genomgangar: ['ma1a-2.3', 'ma1a-1.2'],
            endastSvar: false,
            fraga: 'I simhallen ser Louise följande skylt:\n\n' +
                '| Priser | |\n| :--- | ---: |\n| Engångsentré | $59$ kr |\n| Rabattkort $10$ gånger | $399$ kr |\n\n' +
                'Louise beräknar $\\dfrac{10 \\cdot 59 - 399}{10}$ med sin mobil.\n\n' +
                'Hon får det korrekta svaret $19{,}1$\n\n' +
                'Förklara vad hon har beräknat när hon får svaret $19{,}1$',
            figur: null,
            steg: [
                {
                    rubrik: 'Tolka täljaren steg för steg',
                    varfor: 'Läs uttrycket inifrån och fråga vad varje tal betyder på skylten.',
                    text: '$10 \\cdot 59 = 590$ kr är vad tio engångsentréer kostar.\n\n' +
                        '$590 - 399 = 191$ kr är hur mycket billigare tio bad blir med rabattkortet.',
                },
                {
                    rubrik: 'Tolka divisionen med 10',
                    varfor: 'Besparingen gäller tio bad. Delas den med $10$ får vi besparingen för ett bad.',
                    text: '$$\\dfrac{191}{10} = 19{,}1\\ \\text{kr}$$\n\n' +
                        'Samma svar får man genom att jämföra priset per gång: ett bad med rabattkortet ' +
                        'kostar $\\dfrac{399}{10} = 39{,}90$ kr, och $59 - 39{,}90 = 19{,}10$ kr.',
                },
            ],
            svar: 'Hon har beräknat hur mycket billigare det är per gång med rabattkortet jämfört ' +
                'med att köpa engångsentré: $19{,}10$ kr per bad.',
            bedomning: [['Resonemang som beskriver skillnaden i pris per gång', '+C']],
        },

        {
            nr: 21, del: 'C', poang: [0, 0, 2], omrade: 'Förhållande: A4 och A5',
            genomgangar: ['ma1a-1.5', 'ma1a-7.5', 'ma1a-7.4'],
            endastSvar: false,
            fraga: 'Förhållandet mellan bredd och höjd på ett A4-papper är $1 : \\sqrt{2}$\n\n' +
                'För att få ett papper i format A5 kan man dela ett A4-papper på mitten.\n\n' +
                'Visa att förhållandet mellan bredd och höjd även på ett A5-papper är $1 : \\sqrt{2}$',
            figur: null,
            steg: [
                {
                    rubrik: 'Välj mått som har rätt förhållande',
                    varfor: 'Förhållandet säger bara hur måtten förhåller sig till varandra. Vi kan därför ' +
                        'låta A4-papperets bredd vara $1$. Då är höjden $\\sqrt{2}$.',
                    text: 'A4: bredd $1$, höjd $\\sqrt{2}$',
                    figur: 'a21-a4',
                },
                {
                    rubrik: 'Dela A4-papperet på mitten',
                    varfor: 'Snittet går tvärs över papperets höjd, så höjden delas i två lika delar. ' +
                        'A5-papperet vrids sedan så att den kortare sidan blir bredd.',
                    text: 'A5-papperets sidor är $\\dfrac{\\sqrt{2}}{2}$ och $1$.\n\n' +
                        'Den kortare sidan $\\dfrac{\\sqrt{2}}{2} \\approx 0{,}71$ är bredd och den längre sidan $1$ är höjd.',
                    figur: 'a21-a5',
                },
                {
                    rubrik: 'Skriv förhållandet för A5',
                    text: '$$\\text{bredd} : \\text{höjd} = \\dfrac{\\sqrt{2}}{2} : 1$$',
                },
                {
                    rubrik: 'Multiplicera båda delarna med roten ur 2',
                    varfor: 'Ett förhållande ändras inte om båda delarna multipliceras med samma tal. ' +
                        'Vi väljer $\\sqrt{2}$, eftersom $\\sqrt{2} \\cdot \\sqrt{2} = 2$, och då blir ' +
                        'den första delen $1$.',
                    text: '$$\\dfrac{\\sqrt{2}}{2} : 1 = \\dfrac{\\sqrt{2} \\cdot \\sqrt{2}}{2} : \\sqrt{2} = ' +
                        '\\dfrac{2}{2} : \\sqrt{2} = 1 : \\sqrt{2}$$\n\n' +
                        'A5-papperet har alltså samma förhållande mellan bredd och höjd som A4-papperet.',
                },
            ],
            svar: 'A5-papperets bredd och höjd är $\\dfrac{\\sqrt{2}}{2}$ och $1$, och ' +
                '$\\dfrac{\\sqrt{2}}{2} : 1 = 1 : \\sqrt{2}$',
            bedomning: [
                ['Bestämmer att förhållandet mellan bredd och höjd är $\\dfrac{\\sqrt{2}}{2} : 1$', '+A'],
                ['Lösning som visar att $\\dfrac{\\sqrt{2}}{2} : 1 = 1 : \\sqrt{2}$', '+A'],
            ],
        },

        // ================= DELPROV D =================
        {
            nr: 23, del: 'D', poang: [2, 1, 0], omrade: 'Tolka en tabell: linjärt samband',
            genomgangar: ['ma1a-6.7', 'ma1a-8.4'],
            endastSvar: false,
            fraga: 'När det blåser känns det kallare än vad termometern visar. SMHI har gett ut en ' +
                'tabell över hur temperaturen upplevs beroende på faktisk temperatur och vindhastighet. ' +
                'Tabellens värden är upplevd temperatur i °C.\n\n' +
                '| Vindhastighet | $-15$ °C | $-10$ °C | $-5$ °C | $0$ °C | $5$ °C | $10$ °C |\n' +
                '| :--- | :---: | :---: | :---: | :---: | :---: | :---: |\n' +
                '| $2$ m/s | $-20$ | $-14$ | $-8$ | $-2$ | $3$ | $9$ |\n' +
                '| $5$ m/s | $-24$ | $-17$ | $-11$ | $-5$ | $1$ | $8$ |\n' +
                '| $10$ m/s | $-27$ | $-20$ | $-14$ | $-7$ | $0$ | $6$ |\n' +
                '| $15$ m/s | $-29$ | $-22$ | $-15$ | $-8$ | $-2$ | $5$ |\n' +
                '| $20$ m/s | $-31$ | $-23$ | $-16$ | $-9$ | $-2$ | $5$ |\n\n' +
                'Kolumnrubrikerna är den faktiska temperaturen (vid $0$ m/s).\n\n' +
                '**a)** Hur många grader kallare upplevs en temperatur på $-15$ °C om vindhastigheten ' +
                'ökar från $5$ m/s till $15$ m/s enligt tabellen? *Endast svar krävs.*\n\n' +
                '**b)** Är sambandet mellan vindhastighet och upplevd temperatur linjärt för den ' +
                'faktiska temperaturen $0$ °C? Motivera.',
            figur: null,
            steg: [
                {
                    del: 'a', rubrik: 'Läs av kolumnen för −15 °C',
                    varfor: 'Den faktiska temperaturen står i kolumnrubriken. Vi går ned i den kolumnen ' +
                        'till raderna för $5$ m/s och $15$ m/s.',
                    text: 'Vid $5$ m/s: $-24$ °C\n\nVid $15$ m/s: $-29$ °C',
                },
                {
                    del: 'a', rubrik: 'Beräkna skillnaden',
                    varfor: 'Från $-24$ till $-29$ sjunker temperaturen. Skillnaden är det största värdet ' +
                        'minus det minsta.',
                    text: '$$-24 - (-29) = -24 + 29 = 5\\ \\text{°C}$$',
                    delsvar: { del: 'a', text: '$5$ grader kallare' },
                },
            ],
            // b) är samma uppgift som uppgift 24 i Ma 1b VT 2022
            stegLan: { prov: B, nr: 24, del: 'b',
                delsvar: 'Nej. Samma ökning av vinden ger olika stor sänkning av den upplevda temperaturen.' },
            svar: '**a)** $5$ °C kallare **b)** Nej. När vinden ökar från $5$ till $10$ m/s sjunker den ' +
                'upplevda temperaturen $2$ °C, men från $10$ till $15$ m/s bara $1$ °C. Ett linjärt ' +
                'samband skulle ge lika stor ändring för lika stora steg.',
            bedomning: [
                ['a) Korrekt svar ($5$ °C)', '+E'],
                ['b) Korrekt slutsats med hänvisning till att värdena i tabellen förändras ickelinjärt, ' +
                    'utan specifika värden (eller felaktig slutsats utifrån specifika värden som ' +
                    'förändras linjärt)', '+E'],
                ['b) Korrekt slutsats med hänvisning till hur värdena förändras ickelinjärt utifrån ' +
                    'specifika värden i tabellen', '+C'],
            ],
        },

        {
            nr: 24, del: 'D', poang: [4, 1, 0], omrade: 'Linjära modeller: två löner',
            genomgangar: ['ma1a-6.5', 'ma1a-3.6', 'ma1a-5.1'],
            endastSvar: false,
            fraga: 'Eskil har erbjudits anställning på två olika företag. Han erbjuds en grundlön varje ' +
                'månad under hela året. Dessutom får han ett extra tillägg för varje månad som han är ute ' +
                'på uppdrag.\n\n' +
                '| Arbetsgivare | Grundlön (kr/månad) | Extra tillägg vid uppdrag (kr/månad) |\n' +
                '| :--- | ---: | ---: |\n' +
                '| Företag A | $35\\,000$ | $10\\,000$ |\n' +
                '| Företag B | $40\\,000$ | $3\\,000$ |\n\n' +
                '**a)** Beräkna vad *årslönen med extra tillägg* blir för Eskil i Företag A respektive ' +
                'Företag B om han är ute på uppdrag i $5$ månader under ett år.\n\n' +
                '**b)** Utgå från att Eskil är ute på uppdrag lika många månader på Företag A som på ' +
                'Företag B. Hur många *hela* månader måste Eskil *minst* vara ute på uppdrag under ett år ' +
                'för att totala *årslönen* ska vara högre hos Företag A?',
            figur: null,
            steg: [
                {
                    del: 'a', rubrik: 'Årslönen hos Företag A',
                    varfor: 'Grundlönen betalas alla $12$ månader. Tillägget betalas bara de $5$ månader ' +
                        'han är på uppdrag.',
                    text: '$$12 \\cdot 35\\,000 + 5 \\cdot 10\\,000 = 420\\,000 + 50\\,000 = 470\\,000\\ \\text{kr}$$',
                },
                {
                    del: 'a', rubrik: 'Årslönen hos Företag B',
                    text: '$$12 \\cdot 40\\,000 + 5 \\cdot 3\\,000 = 480\\,000 + 15\\,000 = 495\\,000\\ \\text{kr}$$',
                    delsvar: { del: 'a', text: 'Företag A: $470\\,000$ kr, Företag B: $495\\,000$ kr' },
                },
                {
                    del: 'b', rubrik: 'Hur mycket mer tjänar B utan uppdrag?',
                    varfor: 'Utan uppdrag får han bara grundlönen i $12$ månader. Den är högre hos B.',
                    text: '$$12 \\cdot 40\\,000 - 12 \\cdot 35\\,000 = 480\\,000 - 420\\,000 = 60\\,000\\ \\text{kr}$$',
                },
                {
                    del: 'b', rubrik: 'Hur mycket knappar A in per månad på uppdrag?',
                    varfor: 'För varje månad på uppdrag får han $10\\,000$ kr extra hos A men bara ' +
                        '$3\\,000$ kr hos B. Skillnaden minskar B:s försprång.',
                    text: '$$10\\,000 - 3\\,000 = 7\\,000\\ \\text{kr per månad}$$',
                },
                {
                    del: 'b', rubrik: 'Bestäm när A har knappat in försprånget',
                    varfor: 'A har knappat in hela försprånget när $7\\,000$ kr per månad har blivit ' +
                        '$60\\,000$ kr. Antalet månader får vi genom division.',
                    text: '$$\\dfrac{60\\,000}{7\\,000} \\approx 8{,}6\\ \\text{månader}$$',
                },
                {
                    del: 'b', rubrik: 'Pröva hela månader kring brytpunkten',
                    varfor: 'Antalet månader måste vara ett heltal. Lönerna är lika vid ungefär $8{,}6$ ' +
                        'månader, så vi prövar $8$ och $9$.',
                    text: '$8$ månader: A ger $420\\,000 + 80\\,000 = 500\\,000$ kr och B ger ' +
                        '$480\\,000 + 24\\,000 = 504\\,000$ kr. B är högre.\n\n' +
                        '$9$ månader: A ger $420\\,000 + 90\\,000 = 510\\,000$ kr och B ger ' +
                        '$480\\,000 + 27\\,000 = 507\\,000$ kr. A är högre.',
                    delsvar: { del: 'b', text: 'Minst $9$ månader' },
                },
            ],
            svar: '**a)** Företag A: $470\\,000$ kr, Företag B: $495\\,000$ kr **b)** Minst $9$ månader',
            bedomning: [
                ['a) Tecknar eller beräknar årslönen för ett företag', '+E'],
                ['a) Beräknar årslönen för båda företagen', '+E'],
                ['b) Påbörjad lösning, till exempel tecknar ekvation eller påbörjar prövning', '+E'],
                ['b) Visar brytpunkt i intervallet $8$–$9$ månader', '+E'],
                ['b) Lösning med korrekt svar ($9$ månader)', '+C'],
            ],
        },

        {
            nr: 27, del: 'D', poang: [0, 2, 0], omrade: 'Procent: tillbaka till ursprunget',
            genomgangar: ['ma1a-4.5', 'ma1a-4.4'],
            endastSvar: false,
            fraga: 'Samuel och Vera har ätit middag på en restaurang. De betalar totalt $800$ kr och då är ' +
                'serviceavgiften på $12\\ \\%$ inräknad. Hur mycket kostade middagen utan serviceavgift?',
            figur: null,
            steg: [
                {
                    rubrik: 'Bestäm förändringsfaktorn',
                    varfor: 'Serviceavgiften läggs på priset utan avgift. Med $12\\ \\%$ extra betalar de ' +
                        '$112\\ \\%$ av det priset, alltså priset gånger $1{,}12$.',
                    text: '$$100\\ \\% + 12\\ \\% = 112\\ \\% = 1{,}12$$',
                },
                {
                    rubrik: 'Ställ upp en ekvation',
                    varfor: 'Kalla priset utan serviceavgift för $x$ kr. Med avgiften blev det $800$ kr.',
                    text: '$$1{,}12x = 800$$',
                },
                {
                    rubrik: 'Lös ekvationen',
                    varfor: 'Att gå tillbaka till ursprunget görs med division. Vanligt fel: att dra av ' +
                        '$12\\ \\%$ av $800$ kr. De $12\\ \\%$ räknades på det lägre priset, inte på $800$ kr.',
                    text: '$$x = \\dfrac{800}{1{,}12} = 714{,}28\\ldots \\approx 714\\ \\text{kr}$$\n\n' +
                        'Kontroll: $714{,}28 \\cdot 1{,}12 \\approx 800$ kr. Stämmer.',
                },
            ],
            svar: 'Cirka $714$ kr',
            bedomning: [
                ['Ställer upp ekvation eller kvot för att beräkna priset utan serviceavgift', '+C'],
                ['Lösning med godtagbart svar ($714$ kr)', '+C'],
            ],
        },

        {
            nr: 30, del: 'D', poang: [0, 0, 2], omrade: 'Procent: blandning och halt',
            genomgangar: ['ma1a-4.1', 'ma1a-1.5'],
            endastSvar: false,
            fraga: 'I en saltvattenlösning med vikten $300$ g är $12\\ \\%$ av vikten salt. Hur många gram ' +
                'vatten ska tillsättas för att lösningen istället ska innehålla $8\\ \\%$ salt?',
            figur: null,
            steg: [
                {
                    rubrik: 'Beräkna mängden salt',
                    varfor: 'När vatten tillsätts ändras inte mängden salt, bara lösningens vikt. ' +
                        'Saltet är därför nyckeln.',
                    text: '$$0{,}12 \\cdot 300 = 36\\ \\text{g salt}$$',
                },
                {
                    rubrik: 'Beräkna den nya lösningens vikt',
                    varfor: 'De $36$ g salt ska nu vara $8\\ \\%$ av hela lösningen. Kalla den nya vikten ' +
                        'för $x$ gram.',
                    text: '$$0{,}08x = 36$$\n\n$$x = \\dfrac{36}{0{,}08} = 450\\ \\text{g}$$',
                },
                {
                    rubrik: 'Beräkna hur mycket vatten som tillsätts',
                    text: '$$450 - 300 = 150\\ \\text{g}$$\n\n' +
                        'Kontroll: $\\dfrac{36}{450} = 0{,}08 = 8\\ \\%$. Stämmer.',
                },
            ],
            svar: '$150$ g vatten',
            bedomning: [
                ['Tecknar aritmetiskt uttryck eller ekvation för den totala mängden vatten eller den ' +
                    'tillsatta mängden vatten', '+A'],
                ['Lösning med korrekt svar ($150$ g)', '+A'],
            ],
        },
    ];

    var prov = window.NP_PROV[ID] = {
        id: ID,
        kurs: 'Matematik nivå 1a',
        termin: 'VT 2022',
        namn: 'Nationellt prov Ma 1a, våren 2022',
        kort: 'NP Ma 1a VT 2022',
        harlettFran: C,
        intro: 'Det här är det riktiga nationella provet i Matematik 1a från våren 2022. ' +
            'Provet är frisläppt och återanvänds inte. Välj en uppgift, lös den själv, och ' +
            'klicka sedan fram lösningen ett steg i taget. Varje steg förklarar både vad som ' +
            'görs och varför, och varje uppgift kan också följas som en pennlösning.',
        kravgranser: 'Provet (delprov B–D) ger totalt högst 66 poäng. Poängen skrivs (E/C/A). ' +
            'Till exempel betyder (1/0/1) att uppgiften kan ge 1 E-poäng och 1 A-poäng. ' +
            'Gräns för provbetyget: E minst 14 poäng · D minst 26 poäng varav 9 på lägst C-nivå · ' +
            'C minst 34 poäng varav 14 på lägst C-nivå · B minst 44 poäng varav 4 på A-nivå · ' +
            'A minst 51 poäng varav 8 på A-nivå.',
        delprov: {
            B: {
                tid: '60 minuter',
                hjalpmedel: 'Formelblad och linjal. Inga digitala verktyg',
                hjalpmedelKort: 'Utan digitala verktyg',
                beskrivning: 'Till uppgifterna behöver du endast ange svar.',
            },
            C: {
                tid: '60 minuter',
                hjalpmedel: 'Formelblad och linjal. Inga digitala verktyg',
                hjalpmedelKort: 'Utan digitala verktyg',
                beskrivning: 'Lösningarna ska redovisas.',
            },
            D: {
                tid: '120 minuter',
                hjalpmedel: 'Digitala verktyg, formelblad och linjal',
                hjalpmedelKort: 'Digitala verktyg tillåtna',
                beskrivning: 'Lösningarna ska redovisas, om inte uppgiften anger att endast svar krävs.',
            },
        },
    };

    /* ---- Härledningen ----
     * Samma idé som i ma1b-vt2022.js, men med två källprov. */
    function hamta(provId, nr) {
        var p = window.NP_PROV[provId];
        var lista = p && p.uppgifter;
        if (!lista) return null;
        return lista.filter(function (x) { return x.nr === nr; })[0] || null;
    }

    // Tar bort deluppgifter ur frågetexten ("**e)** …" till nästa stycke).
    function utanDelar(fraga, delar) {
        return fraga.split('\n\n').filter(function (st) {
            return !delar.some(function (d) { return st.indexOf('**' + d + ')**') === 0; });
        }).join('\n\n');
    }

    function lanad(k) {
        var u = hamta(k[1], k[2]);
        if (!u) return null;
        var andr = Object.assign({}, k[3] || {});
        var bort = andr.bortDel || [];
        delete andr.bortDel;
        var kopia = Object.assign({}, u, andr, {
            nr: k[0],
            penna: andr.penna || u.penna || (k[1] + '-u' + k[2]),
            lanadFran: { prov: k[1], nr: k[2] },
        });
        if (bort.length) {
            kopia.fraga = utanDelar(u.fraga, bort);
            var steg = u.steg.filter(function (s) { return bort.indexOf(s.del) < 0; });
            var kvar = {};
            steg.forEach(function (s) { if (s.del) kvar[s.del] = 1; });
            if (Object.keys(kvar).length <= 1) {
                // Bara en del kvar: uppgiften är inte längre uppdelad.
                kopia.fraga = kopia.fraga.replace(/^\*\*[a-z]\)\*\* /m, '');
                steg = steg.map(function (s) {
                    var t = Object.assign({}, s);
                    delete t.del; delete t.delsvar;
                    return t;
                });
            }
            kopia.steg = steg;
        }
        return kopia;
    }

    function egen(u) {
        if (!u.stegLan) return u;
        var l = u.stegLan, kalla = hamta(l.prov, l.nr);
        if (!kalla) return null;
        var lanade = kalla.steg.map(function (s, i, a) {
            var t = Object.assign({}, s, { del: l.del });
            delete t.delsvar;
            if (i === a.length - 1) t.delsvar = { del: l.del, text: l.delsvar };
            return t;
        });
        var kopia = Object.assign({}, u, { steg: u.steg.concat(lanade) });
        delete kopia.stegLan;
        return kopia;
    }

    var klar = null;
    function bygg() {
        var fig = window.NP_FIGURER = window.NP_FIGURER || {};
        var af = fig[ID] = fig[ID] || {};
        [C, B].forEach(function (p) {
            var cf = fig[p] || {};
            Object.keys(cf).forEach(function (k) { if (!(k in af)) af[k] = cf[k]; });
        });
        var egna = {};
        EGNA.forEach(function (u) { egna[u.nr] = u; });
        var ut = KARTA.map(function (k) { return k[1] ? lanad(k) : egen(egna[k[0]]); });
        return ut.some(function (u) { return !u; }) ? null : ut;
    }
    Object.defineProperty(prov, 'uppgifter', {
        enumerable: true, configurable: true,
        get: function () {
            if (klar) return klar;
            var u = bygg();
            if (u) klar = u;
            return u || EGNA;
        },
    });
})();
