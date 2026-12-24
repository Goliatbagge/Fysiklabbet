// Fysiklabbet — Nationellt prov Matematik 2a, våren 2022.
// Uppgifter med fullständiga lösningar steg för steg.
//
// ⚠️ PROVET ÄR TILL STOR DEL HÄRLETT UR MA 2C VT 2022 (data/np/ma2c-vt2022.js).
// Proven i Ma 2a, 2b och 2c från våren 2022 delar många uppgifter. De delade
// uppgifterna lagras bara EN gång, i källprovets fil, och hämtas hit enligt
// KARTA nedan. Det gäller text, figurer, lösningssteg och pennlösning: en
// rättelse i källfilen slår alltså igenom här av sig själv. Ändra ALDRIG en
// delad uppgift "för 2a", gör ändringen i källfilen.
//
// ⚠️ UPPGIFT 19 OCH 23 STÅR OCKSÅ I 2B- RESPEKTIVE 2C-PROVET, men är ändå egna
// här: där löses de med logaritmer, som inte ingår i Ma 2a. Här löses
// exponentialekvationerna grafiskt med digitalt verktyg. Uppgift 3 och 6
// liknar 2c-provets 1 och 6 men har andra deluppgifter.
//
// Bara 2a-provets EGNA uppgifter står i den här filen, i EGNA. Deras
// pennlösningar finns i ma2a-vt2022-penna.js och figurerna i
// ma2a-vt2022-figurer.js (nycklar 'a<nr>…', så att de aldrig krockar med de
// lånade 'u<nr>…'-nycklarna).
//
// Teorilänkarna pekar på Ma 2a-avsnitten.
//
// Dataformat: se data/np/RIKTLINJER.md och huvudet i ma1c-vt2022.js.
// Källa: Skolverket/Umeå universitet. Provet är frisläppt och återanvänds inte.

window.NP_PROV = window.NP_PROV || {};
(function () {
    var ID = 'ma2a-vt2022';
    var C = 'ma2c-vt2022', B = 'ma2b-vt2022';

    // [2a-nummer, källprov, källnummer, ändringar]. Saknas källprovet är
    // uppgiften provets egen (står i EGNA).
    var KARTA = [
        [1],
        [2, C, 2, { genomgangar: ['ma2a-3.2', 'ma2a-3.1'] }],
        [3],
        [4, C, 4, { genomgangar: ['ma2a-5.4', 'ma2a-5.3'] }],
        [5, C, 5, { genomgangar: ['ma2a-6.2'] }],
        [6],
        [7, C, 7, { genomgangar: ['ma2a-3.3'] }],
        [8, B, 8, { genomgangar: ['ma2a-3.2'] }],
        [9], [10], [11],
        [12, C, 9, { genomgangar: ['ma2a-1.7'] }],
        [13, C, 10, { genomgangar: ['ma2a-2.4', 'ma2a-2.5'] }],
        [14, C, 12, { genomgangar: ['ma2a-2.5', 'ma2a-2.6'] }],
        [15, C, 13, { genomgangar: ['ma2a-1.9', 'ma2a-1.2'] }],
        [16],
        [17, C, 14, { genomgangar: ['ma2a-4.5', 'ma2a-4.1'] }],
        [18], [19],
        [20, C, 18, { genomgangar: ['ma2a-3.2', 'ma2a-3.1'] }],
        [21, C, 21, { genomgangar: ['ma2a-3.3', 'ma2a-3.4'] }],
        [22], [23],
        [24, C, 24, { genomgangar: ['ma2a-2.7'] }],
        [25, C, 25, { genomgangar: ['ma2a-5.1', 'ma2a-5.2'] }],
        [26], [27],
        [28, C, 27, { genomgangar: ['ma2a-6.2', 'ma2a-3.1'] }],
    ];

    var EGNA = [
        // ================= DELPROV B =================
        {
            nr: 1, del: 'B', poang: [3, 0, 0], omrade: 'Räta linjen: skärning och parallella linjer',
            genomgangar: ['ma2a-2.2'],
            endastSvar: true,
            fraga: 'En rät linje med ekvationen $y = -2x + 6$ är ritad i ett koordinatsystem.\n\n' +
                '**a)** Vilket värde har $y$ då linjen skär $y$-axeln?\n\n' +
                '**b)** Vilket värde har $x$ då linjen skär $x$-axeln?\n\n' +
                '**c)** Ge ett exempel på en linje som är parallell med linjen $y = -2x + 6$.',
            figur: null,
            steg: [
                {
                    del: 'a', rubrik: 'Sätt in x = 0',
                    varfor: 'Alla punkter på $y$-axeln har $x$-koordinaten $0$. Det är också därför ' +
                        'man kan läsa av svaret direkt: i $y = kx + m$ är $m$ värdet där linjen skär ' +
                        '$y$-axeln.',
                    text: '$$y = -2 \\cdot 0 + 6 = 6$$',
                    delsvar: { del: 'a', text: '$y = 6$' },
                },
                {
                    del: 'b', rubrik: 'Sätt in y = 0',
                    varfor: 'Alla punkter på $x$-axeln har $y$-koordinaten $0$. Det ger en ekvation ' +
                        'för $x$.',
                    text: '$$0 = -2x + 6$$',
                },
                {
                    del: 'b', rubrik: 'Lös ekvationen',
                    varfor: 'Vi adderar $2x$ till båda leden, så att $x$-termen blir positiv, och ' +
                        'dividerar sedan båda leden med $2$.',
                    text: '$$0 \\mathbin{\\boldsymbol{+}} \\boldsymbol{2x} = -2x + 6 \\mathbin{\\boldsymbol{+}} \\boldsymbol{2x}$$\n\n' +
                        '$$2x = 6$$\n\n$$\\dfrac{2x}{\\boldsymbol{2}} = \\dfrac{6}{\\boldsymbol{2}}$$\n\n$$x = 3$$',
                    figur: 'a1-skar',
                    delsvar: { del: 'b', text: '$x = 3$' },
                },
                {
                    del: 'c', rubrik: 'Behåll k och välj ett annat m',
                    varfor: 'Parallella linjer lutar lika mycket. De har alltså samma ' +
                        'riktningskoefficient, $k = -2$, men olika $m$-värden. Vi väljer $m = 0$.',
                    text: '$$y = -2x$$\n\nAlla linjer $y = -2x + m$ duger, till exempel också ' +
                        '$y = -2x + 1$.',
                    figur: 'a1-parallell',
                    delsvar: { del: 'c', text: 'Till exempel $y = -2x$' },
                },
            ],
            svar: '**a)** $y = 6$&emsp;&emsp;**b)** $x = 3$&emsp;&emsp;**c)** Till exempel $y = -2x$',
            bedomning: [
                ['a) Korrekt svar ($6$)', '+E'],
                ['b) Korrekt svar ($3$)', '+E'],
                ['c) Korrekt svar (till exempel $y = -2x$)', '+E'],
            ],
        },

        {
            nr: 3, del: 'B', poang: [3, 0, 0], omrade: 'Algebra: förenkla uttryck',
            genomgangar: ['ma2a-1.2', 'ma2a-1.3', 'ma2a-4.1'],
            endastSvar: true,
            fraga: 'Förenkla uttrycken så långt som möjligt.<br>**a)**&nbsp;$(x + 5)^2 - 10x$&emsp;&emsp;' +
                '**b)**&nbsp;$(x + 3)(x - 3) + 9$&emsp;&emsp;**c)**&nbsp;$x^5 \\cdot x^4$',
            figur: null,
            steg: [
                {
                    del: 'a', rubrik: 'Utveckla kvadraten',
                    varfor: 'Första kvadreringsregeln: $(a + b)^2 = a^2 + 2ab + b^2$. Här är $a = x$ och ' +
                        '$b = 5$, så den dubbla produkten blir $2 \\cdot x \\cdot 5 = 10x$.',
                    text: '$$(x + 5)^2 - 10x = x^2 + 10x + 25 - 10x$$',
                },
                {
                    del: 'a', rubrik: 'Slå ihop x-termerna',
                    varfor: '$10x$ och $-10x$ tar ut varandra.',
                    text: '$$x^2 + 25$$',
                    delsvar: { del: 'a', text: '$x^2 + 25$' },
                },
                {
                    del: 'b', rubrik: 'Multiplicera ihop parenteserna',
                    varfor: 'Konjugatregeln: $(a + b)(a - b) = a^2 - b^2$. Parenteserna innehåller samma ' +
                        'termer men olika tecken, så vi kan skriva svaret direkt.',
                    text: '$$(x + 3)(x - 3) + 9 = x^2 - 9 + 9$$',
                },
                {
                    del: 'b', rubrik: 'Slå ihop talen',
                    text: '$$x^2$$',
                    delsvar: { del: 'b', text: '$x^2$' },
                },
                {
                    del: 'c', rubrik: 'Addera exponenterna',
                    varfor: 'När potenser med samma bas multipliceras adderas exponenterna: ' +
                        '$a^x \\cdot a^y = a^{x + y}$. Fem $x$ gånger fyra $x$ är nio $x$ multiplicerade med varandra.',
                    text: '$$x^5 \\cdot x^4 = x^{5 + 4} = x^9$$',
                    delsvar: { del: 'c', text: '$x^9$' },
                },
            ],
            svar: '**a)** $x^2 + 25$&emsp;&emsp;**b)** $x^2$&emsp;&emsp;**c)** $x^9$',
            bedomning: [
                ['a) Korrekt svar ($x^2 + 25$)', '+E'],
                ['b) Korrekt svar ($x^2$)', '+E'],
                ['c) Korrekt svar ($x^9$)', '+E'],
            ],
        },

        {
            nr: 6, del: 'B', poang: [1, 2, 1], omrade: 'Potensekvationer och nollproduktmetoden',
            genomgangar: ['ma2a-4.4', 'ma2a-4.2', 'ma2a-1.6'],
            endastSvar: true,
            fraga: 'Lös ekvationerna och svara exakt.<br>**a)**&nbsp;$x^5 = 21$<br>' +
                '**b)**&nbsp;$\\dfrac{x^3 \\cdot x^5}{x^{-3}} = 2$<br>' +
                '**c)**&nbsp;$(2x + 6)^{\\frac{1}{2}} = 2$<br>' +
                '**d)**&nbsp;$(5987 - x)^2 - 2(5987 - x) = 0$',
            figur: null,
            steg: [
                {
                    del: 'a', rubrik: 'Dra femteroten ur båda leden',
                    varfor: 'Dra femteroten ur båda leden. Exponenten $5$ är udda, så det finns bara en lösning. ' +
                        'Svaret ska vara exakt. Därför får roten stå kvar. Den kan också skrivas som en potens med exponenten $1/5$.',
                    text: '$$x^5 = 21$$\n\n$$x = \\sqrt[\\scriptstyle 5]{21}$$\n\n$$x = 21^{1/5}$$',
                    delsvar: { del: 'a', text: '$x = 21^{1/5}$' },
                },
                {
                    del: 'b', rubrik: 'Förenkla täljaren',
                    varfor: 'När potenser med samma bas multipliceras adderas exponenterna: $3 + 5 = 8$.',
                    text: '$$\\dfrac{x^3 \\cdot x^5}{x^{-3}} = 2$$\n\n$$\\dfrac{x^8}{x^{-3}} = 2$$',
                },
                {
                    del: 'b', rubrik: 'Förenkla kvoten',
                    varfor: 'När potenser med samma bas divideras subtraheras exponenterna. Att subtrahera ' +
                        '$-3$ är samma sak som att addera $3$.',
                    text: '$$x^{8 - (-3)} = 2$$\n\n$$x^{11} = 2$$',
                },
                {
                    del: 'b', rubrik: 'Dra elfteroten ur båda leden',
                    varfor: 'Dra elfteroten ur båda leden. Exponenten $11$ är udda, så det finns bara en lösning. Vi skriver roten som en ' +
                        'potens, precis som i a).',
                    text: '$$x = \\sqrt[\\scriptstyle 11]{2}$$\n\n$$x = 2^{1/11}$$',
                    delsvar: { del: 'b', text: '$x = 2^{1/11}$' },
                },
                {
                    del: 'c', rubrik: 'Kvadrera båda leden',
                    varfor: 'Hela parentesen är upphöjd till $1/2$. Upphöjs båda leden till $2$ ' +
                        'blir exponenten $\\dfrac{1}{2} \\cdot 2 = 1$, och parentesen står ensam kvar.',
                    text: '$$\\left((2x + 6)^{1/2}\\right)^2 = 2^2$$\n\n$$2x + 6 = 4$$',
                },
                {
                    del: 'c', rubrik: 'Lös den linjära ekvationen',
                    varfor: 'Subtrahera $6$ från båda leden och dividera sedan båda leden med $2$.',
                    text: '$$2x + 6 \\mathbin{\\boldsymbol{-}} \\boldsymbol{6} = 4 \\mathbin{\\boldsymbol{-}} \\boldsymbol{6}$$\n\n' +
                        '$$2x = -2$$\n\n$$\\dfrac{2x}{\\boldsymbol{2}} = \\dfrac{-2}{\\boldsymbol{2}}$$\n\n$$x = -1$$\n\n' +
                        'Kontroll: $(2 \\cdot (-1) + 6)^{1/2} = 4^{1/2} = 2$. Stämmer.',
                    delsvar: { del: 'c', text: '$x = -1$' },
                },
            ],
            // d) är samma ekvation som uppgift 6 e) i Ma 2c VT 2022
            stegLan: { prov: C, nr: 6, franDel: 'e', del: 'd', delsvar: '$x_1 = 5987$ och $x_2 = 5985$' },
            svar: '**a)** $x = 21^{1/5}$&emsp;&emsp;**b)** $x = 2^{1/11}$&emsp;&emsp;' +
                '**c)** $x = -1$&emsp;&emsp;**d)** $x_1 = 5987$ och $x_2 = 5985$',
            bedomning: [
                ['a) Korrekt svar ($x = 21^{1/5}$)', '+E'],
                ['b) Korrekt svar ($x = 2^{1/11}$)', '+C'],
                ['c) Korrekt svar ($x = -1$)', '+C'],
                ['d) Korrekt svar ($x_1 = 5987$ och $x_2 = 5985$)', '+A'],
            ],
        },

        {
            nr: 9, del: 'B', poang: [0, 0, 1], omrade: 'Andragradsfunktioner: symmetri',
            genomgangar: ['ma2a-3.2'],
            endastSvar: true,
            fraga: 'Grafen till en andragradsfunktion går genom punkterna $(-4,\\ 6)$ och $(7,\\ 6)$ och ' +
                'funktionen har endast ett nollställe.\n\nAnge funktionens nollställe.',
            figur: null,
            steg: [
                {
                    rubrik: 'Tolka att det bara finns ett nollställe',
                    varfor: 'En andragradskurva som skär $x$-axeln gör det på två ställen. Finns det bara ett ' +
                        'nollställe nuddar kurvan $x$-axeln med sin lägsta eller högsta punkt.',
                    text: 'Nollstället ligger där grafen vänder, alltså på symmetrilinjen.',
                },
                {
                    rubrik: 'Hitta symmetrilinjen',
                    varfor: 'Punkterna $(-4,\\ 6)$ och $(7,\\ 6)$ ligger på samma höjd. Grafen är symmetrisk, så ' +
                        'symmetrilinjen går mitt emellan dem. Mitten är medelvärdet av $x$-koordinaterna.',
                    text: '$$x = \\dfrac{-4 + 7}{2} = \\dfrac{3}{2} = 1{,}5$$',
                    figur: 'a9-symmetri',
                },
            ],
            svar: '$x = 1{,}5$',
            bedomning: [['Korrekt svar ($x = 1{,}5$)', '+A']],
        },

        {
            nr: 10, del: 'B', poang: [0, 0, 1], omrade: 'Funktionsbegreppet: lös en ekvation grafiskt',
            genomgangar: ['ma2a-3.1'],
            endastSvar: true,
            fraga: 'Figuren visar grafen till en funktion $f$.\n\n' +
                'Lös ekvationen $\\dfrac{f(a - 3)}{2} = 1{,}5$ med hjälp av grafen.',
            figur: 'a10',
            steg: [
                {
                    rubrik: 'Gör funktionsvärdet ensamt',
                    varfor: 'I grafen kan vi läsa av funktionsvärden, inte halva funktionsvärden. Vi ' +
                        'multiplicerar därför båda leden med $2$.',
                    text: '$$\\dfrac{f(a - 3)}{2} \\mathbin{\\boldsymbol{\\cdot}} \\boldsymbol{2} = 1{,}5 \\mathbin{\\boldsymbol{\\cdot}} \\boldsymbol{2}$$\n\n' +
                        '$$f(a - 3) = 3$$',
                },
                {
                    rubrik: 'Läs av var funktionsvärdet är 3',
                    varfor: 'Funktionsvärdet läses av på $y$-axeln. Gå vågrätt från $y = 3$ till grafen och ' +
                        'sedan lodrätt ned till $x$-axeln.',
                    text: '$$f(6{,}5) = 3$$',
                    figur: 'a10-avlas',
                },
                {
                    rubrik: 'Jämför det som står i parenteserna',
                    varfor: '$f(a - 3)$ och $f(6{,}5)$ är båda $3$, och grafen når höjden $3$ bara en gång. ' +
                        'Då måste det som står i parenteserna vara lika.',
                    text: '$$a - 3 = 6{,}5$$\n\n' +
                        '$$a - 3 \\mathbin{\\boldsymbol{+}} \\boldsymbol{3} = 6{,}5 \\mathbin{\\boldsymbol{+}} \\boldsymbol{3}$$\n\n' +
                        '$$a = 9{,}5$$',
                },
            ],
            svar: '$a = 9{,}5$',
            bedomning: [['Korrekt svar utifrån godtagbar avläsning ($a = 9{,}5$). Svar i intervallet ' +
                '$9{,}4 \\leq a \\leq 9{,}6$ ger poäng', '+A']],
        },

        {
            nr: 11, del: 'B', poang: [0, 0, 1], omrade: 'Statistik: resonera med lådagram',
            genomgangar: ['ma2a-5.2'],
            endastSvar: true,
            fraga: 'På ett matematikprov var det möjligt att få $0$ till $35$ poäng. Elevernas resultat på ' +
                'provet sammanställdes i ett lådagram. Se figur.\n\n' +
                'De elever som var frånvarande vid provtillfället fick göra samma prov veckan efter. ' +
                'Medianen för dessa elevers provresultat blev $20$ poäng. Den elev som nu lyckades bäst ' +
                'fick $34$ poäng. Alla resultat från båda provtillfällena sammanställs i ett nytt lådagram.\n\n' +
                'Något eller några av påståendena A–D är sanna. Vilket eller vilka?\n\n' +
                'Det finns tillräcklig information för att med säkerhet dra slutsatsen att\n\n' +
                '**A.** det minsta värdet är oförändrat i det nya lådagrammet.\n\n' +
                '**B.** det största värdet förändras i det nya lådagrammet.\n\n' +
                '**C.** medianen förändras i det nya lådagrammet.\n\n' +
                '**D.** andelen elever som fick $9$ poäng eller mer på provet förändras i det nya lådagrammet.',
            figur: 'a11',
            steg: [
                {
                    rubrik: 'Pröva A: det minsta värdet',
                    varfor: 'Det minsta värdet i lådagrammet är $0$ poäng, och det går inte att få färre än ' +
                        '$0$ poäng på provet.',
                    text: 'Ingen av de nya eleverna kan ha ett lägre resultat. Det minsta värdet är fortfarande $0$. ' +
                        'A är sant.',
                },
                {
                    rubrik: 'Pröva B: det största värdet',
                    varfor: 'Det största värdet var $33$ poäng. En av de nya eleverna fick $34$ poäng.',
                    text: '$$34 > 33$$\n\nDet största värdet ändras från $33$ till $34$. B är sant.',
                    figur: 'a11-storsta',
                },
                {
                    rubrik: 'Pröva C: medianen',
                    varfor: 'De nya elevernas median är högre, så medianen kan öka. Men det är inte säkert att den ' +
                        'gör det. Flera elever kan ha fått just $18$ poäng, och då räcker det inte att några få ' +
                        'resultat tillkommer för att flytta mitten.',
                    text: 'Ett exempel: om resultaten i mitten var $18$, $18$, $18$, $18$, $18$ och två nya ' +
                        'elever tillkommer är det mittersta värdet fortfarande $18$. Vi kan alltså inte vara säkra. C ' +
                        'är inte säkert sant.',
                },
                {
                    rubrik: 'Pröva D: andelen med minst 9 poäng',
                    varfor: 'Den nedre kvartilen är $9$ poäng, så ungefär $75\\ \\%$ av de första eleverna fick ' +
                        '$9$ poäng eller mer. Om lika stor andel av de nya eleverna fick det ändras inte andelen.',
                    text: 'Vi vet inte hur många av de nya eleverna som fick minst $9$ poäng, bara att deras median är ' +
                        '$20$. Andelen kan vara oförändrad. D är inte säkert sant.',
                },
            ],
            svar: 'A och B',
            bedomning: [['Korrekt svar (A och B)', '+A']],
        },

        // ================= DELPROV C =================
        {
            nr: 16, del: 'C', poang: [0, 3, 0], omrade: 'Räta linjen: area i koordinatsystem',
            genomgangar: ['ma2a-2.2', 'ma2a-6.3'],
            endastSvar: false,
            fraga: 'Triangeln $ABC$ har hörnet $A$ i origo, hörnet $B$ på den positiva $x$-axeln och hörnet $C$ i ' +
                'den första kvadranten. Hörnen $B$ och $C$ ligger på den räta linjen $y = -1{,}5x + 12$. Se figur.\n\n' +
                'Bestäm koordinaterna för punkten $C$ om arean för triangeln $ABC$ är $36$ areaenheter.',
            figur: 'a16',
            steg: [
                {
                    rubrik: 'Bestäm punkten B',
                    varfor: 'Punkten $B$ ligger både på linjen och på $x$-axeln, där $y = 0$. Vi sätter in $y = 0$ i ' +
                        'linjens ekvation, adderar $1{,}5x$ till båda leden och dividerar med $1{,}5$.',
                    text: '$$0 = -1{,}5x + 12$$\n\n' +
                        '$$0 \\mathbin{\\boldsymbol{+}} \\boldsymbol{1{,}5x} = -1{,}5x + 12 \\mathbin{\\boldsymbol{+}} \\boldsymbol{1{,}5x}$$\n\n' +
                        '$$1{,}5x = 12$$\n\n$$\\dfrac{1{,}5x}{\\boldsymbol{1{,}5}} = \\dfrac{12}{\\boldsymbol{1{,}5}}$$\n\n$$x = 8$$\n\n' +
                        'Punkten $B$ är $(8,\\ 0)$.',
                },
                {
                    rubrik: 'Bestäm triangelns bas',
                    varfor: 'Sidan $AB$ ligger på $x$-axeln och går från origo till $B$. Den passar bra som bas, ' +
                        'eftersom höjden mot den är lodrät.',
                    text: '$$b = 8 - 0 = 8$$',
                    figur: 'a16-bas',
                },
                {
                    rubrik: 'Beräkna höjden ur arean',
                    varfor: 'Triangelns area är $A = \\dfrac{b \\cdot h}{2}$. Vi sätter in $A = 36$ och $b = 8$ och ' +
                        'dividerar till sist båda leden med $4$.',
                    text: '$$\\dfrac{8 \\cdot h}{2} = 36$$\n\n$$4h = 36$$\n\n' +
                        '$$\\dfrac{4h}{\\boldsymbol{4}} = \\dfrac{36}{\\boldsymbol{4}}$$\n\n$$h = 9$$',
                    figur: 'a16-hojd',
                },
                {
                    rubrik: 'Sätt in höjden som C:s y-koordinat',
                    varfor: 'Höjden är det lodräta avståndet från $x$-axeln upp till $C$, alltså $C$:s ' +
                        '$y$-koordinat. Punkten $C$ ligger på linjen, så $y = 9$ kan sättas in i $y = -1{,}5x + 12$.',
                    text: '$$9 = -1{,}5x + 12$$\n\n' +
                        '$$9 \\mathbin{\\boldsymbol{+}} \\boldsymbol{1{,}5x} = -1{,}5x + 12 \\mathbin{\\boldsymbol{+}} \\boldsymbol{1{,}5x}$$\n\n' +
                        '$$1{,}5x + 9 = 12$$\n\n' +
                        '$$1{,}5x + 9 \\mathbin{\\boldsymbol{-}} \\boldsymbol{9} = 12 \\mathbin{\\boldsymbol{-}} \\boldsymbol{9}$$\n\n' +
                        '$$1{,}5x = 3$$\n\n$$\\dfrac{1{,}5x}{\\boldsymbol{1{,}5}} = \\dfrac{3}{\\boldsymbol{1{,}5}}$$\n\n$$x = 2$$',
                },
                {
                    rubrik: 'Kontrollera och svara',
                    varfor: 'Punkten ska ligga på linjen och ge rätt area.',
                    text: '$$-1{,}5 \\cdot 2 + 12 = 9 \\qquad\\qquad \\dfrac{8 \\cdot 9}{2} = 36$$\n\n' +
                        'Båda stämmer. Punkten $C$ har koordinaterna $(2,\\ 9)$.',
                },
            ],
            svar: '$C$ har koordinaterna $(2,\\ 9)$.',
            bedomning: [
                ['Godtagbar ansats: beräknar längden på triangelns bas till $8$, eller ställer upp en ekvation ' +
                    'för arean där höjden uttrycks som till exempel $-1{,}5a + 12$', '+C'],
                ['med i övrigt godtagbar lösning med korrekt svar ($(2,\\ 9)$)', '+C'],
                ['Lösningen kommuniceras på C-nivå', '+C'],
            ],
        },

        // ================= DELPROV D =================
        {
            nr: 18, del: 'D', poang: [1, 0, 0], omrade: 'Räta linjen: riktningskoefficient',
            genomgangar: ['ma2a-2.3'],
            endastSvar: false,
            fraga: 'En rät linje med ekvationen $y = kx + m$ går genom punkterna $(21,\\ 45)$ och $(74,\\ 157)$.\n\n' +
                'Bestäm $k$. Svara med minst en decimal.',
            figur: null,
            steg: [
                {
                    rubrik: 'Skriv upp formeln och punkterna',
                    varfor: 'Riktningskoefficienten är skillnaden i $y$-led delat med skillnaden i $x$-led mellan ' +
                        'två punkter på linjen.',
                    text: '$$k = \\dfrac{y_2 - y_1}{x_2 - x_1}$$\n\n' +
                        '$$(x_1,\\ y_1) = (21,\\ 45) \\qquad\\qquad (x_2,\\ y_2) = (74,\\ 157)$$',
                },
                {
                    rubrik: 'Sätt in och beräkna',
                    text: '$$k = \\dfrac{157 - 45}{74 - 21} = \\dfrac{112}{53} = 2{,}11\\ldots \\approx 2{,}1$$',
                },
            ],
            svar: '$k \\approx 2{,}1$',
            bedomning: [['Godtagbar lösning med korrekt svar ($2{,}1$)', '+E']],
        },

        {
            nr: 19, del: 'D', poang: [1, 0, 0], omrade: 'Exponentialekvationer med digitala verktyg',
            genomgangar: ['ma2a-4.6'],
            endastSvar: true,
            fraga: 'Lös ekvationen $7^{\\frac{x}{5}} = 1{,}3$ och svara med minst två decimaler.',
            figur: null,
            steg: [
                {
                    rubrik: 'Skriv in båda leden som funktioner',
                    varfor: 'Det obekanta står i exponenten. Då löser vi ekvationen grafiskt: vänsterledet blir en ' +
                        'kurva och högerledet en vågrät linje. I GeoGebra skriver vi exponenten inom parentes, ' +
                        '7^(x/5).',
                    text: '$$f(x) = 7^{x/5} \\qquad\\qquad g(x) = 1{,}3$$',
                },
                {
                    rubrik: 'Låt verktyget hitta skärningspunkten',
                    varfor: 'Där graferna skär varandra är leden lika stora. Kommandot Skärning(f, g) ger ' +
                        'punktens koordinater, och $x$-koordinaten är ekvationens lösning.',
                    text: '$$x = 0{,}674\\ldots \\approx 0{,}67$$',
                    figur: 'a19-skarning',
                },
                {
                    rubrik: 'Kontrollera lösningen',
                    varfor: 'Sätt in värdet i vänsterledet och se att det blir $1{,}3$.',
                    text: '$$7^{0{,}674/5} \\approx 1{,}30$$\n\nStämmer.',
                },
            ],
            svar: '$x \\approx 0{,}67$',
            bedomning: [['Korrekt svar ($x = 0{,}67$)', '+E']],
        },

        {
            nr: 22, del: 'D', poang: [2, 0, 0], omrade: 'Potensekvationer: Beaufortskalan',
            genomgangar: ['ma2a-4.4', 'ma2a-4.3'],
            endastSvar: false,
            fraga: 'I början av 1800-talet skapade Sir Francis Beaufort en skala för att ange vindens styrka till havs. ' +
                'Vindens styrka anges med Beauforttalet $B$ som är ett heltalsvärde.\n\n' +
                'I januari år $2019$ drabbade stormen Alfrida stora delar av Sverige. Den högsta vindhastigheten ' +
                'uppmättes till $35{,}2$ m/s.\n\n' +
                'Sambandet mellan vindhastigheten $v$ m/s och Beauforttalet $B$ ges av formeln\n\n' +
                '$$v = 0{,}8365 \\cdot B^{1{,}5}$$\n\n' +
                'Beräkna Beauforttalet $B$ för vindhastigheten $35{,}2$ m/s och avrunda svaret till ett heltal.',
            figur: null,
            steg: [
                {
                    rubrik: 'Sätt in vindhastigheten i formeln',
                    varfor: 'Formeln ger $v$ när $B$ är känt. Här är det tvärtom: vi känner $v$ och söker $B$. Vi får ' +
                        'en potensekvation.',
                    text: '$$0{,}8365 \\cdot B^{1{,}5} = 35{,}2$$',
                },
                {
                    rubrik: 'Gör potensen ensam',
                    varfor: 'Dividera båda leden med $0{,}8365$. Behåll alla decimaler i räknaren.',
                    text: '$$\\dfrac{0{,}8365 \\cdot B^{1{,}5}}{\\boldsymbol{0{,}8365}} = \\dfrac{35{,}2}{\\boldsymbol{0{,}8365}}$$\n\n' +
                        '$$B^{1{,}5} = 42{,}080\\ldots$$',
                },
                {
                    rubrik: 'Upphöj båda leden till 1/1,5',
                    varfor: 'Upphöj båda leden till $1/1{,}5$. Då blir exponenten $1{,}5 \\cdot \\dfrac{1}{1{,}5} = 1$, och $B$ står ensamt. ' +
                        'Beauforttalet är aldrig negativt, så det finns bara en lösning. På räknaren sätter vi ' +
                        'exponenten inom parentes, (1/1.5).',
                    text: '$$B = (42{,}080\\ldots)^{1/1{,}5}$$\n\n$$B = 12{,}09\\ldots \\approx 12$$',
                },
                {
                    rubrik: 'Kontrollera',
                    varfor: 'Sätt in $B = 12$ i formeln. Vindhastigheten ska hamna nära $35{,}2$ m/s.',
                    text: '$$0{,}8365 \\cdot 12^{1{,}5} \\approx 34{,}8\\ \\text{m/s}$$\n\n' +
                        'Det är rimligt, eftersom vi avrundade $B$ nedåt.',
                },
            ],
            svar: '$B = 12$',
            bedomning: [
                ['Godtagbar ansats, visar insikt i att det är ekvationen $35{,}2 = 0{,}8365 \\cdot B^{1{,}5}$ som ' +
                    'ska lösas', '+E'],
                ['med i övrigt godtagbar lösning med korrekt svar ($12$)', '+E'],
            ],
        },

        {
            nr: 23, del: 'D', poang: [0, 3, 0], omrade: 'Exponentiell modell: tigrar i Indien',
            genomgangar: ['ma2a-4.5', 'ma2a-4.6', 'ma2a-4.4'],
            endastSvar: false,
            fraga: 'Tidningen Times of India släppte år $2018$ nyheten att antalet tigrar i Indien mer än ' +
                'fördubblats sedan år $2006$.\n\n' +
                'Tidningen uppgav att det fanns $1411$ tigrar i Indien år $2006$ och att det fanns $2967$ tigrar år ' +
                '$2018$. Anta att tigrarna räknades i början av år $2006$ och i början av år $2018$. Anta även att den ' +
                'årliga procentuella förändringen av antalet tigrar var lika stor under tidsperioden och att ' +
                'förändringen fortsätter i samma takt även efter år $2018$.\n\n' +
                'Bestäm vilket år som tigrarnas antal förväntas vara $5000$.',
            figur: null,
            steg: [
                {
                    rubrik: 'Ställ upp en ekvation för den årliga förändringsfaktorn',
                    varfor: 'Samma procentuella ökning varje år betyder att antalet multipliceras med samma ' +
                        'förändringsfaktor $a$ varje år. Från början av $2006$ till början av $2018$ är det $12$ år, ' +
                        'alltså $12$ multiplikationer med $a$.',
                    text: '$$1411 \\cdot a^{12} = 2967$$',
                },
                {
                    rubrik: 'Lös ut förändringsfaktorn',
                    varfor: 'Dividera båda leden med $1411$ och dra sedan tolfteroten ur båda leden. Exponenten är ' +
                        'jämn, men förändringsfaktorn är alltid positiv, så $\\pm$ behövs inte. Vi skriver roten ' +
                        'som en potens för att kunna räkna ut den på räknaren. Behåll många decimaler, annars kan ' +
                        'årtalet bli fel.',
                    text: '$$\\dfrac{1411 \\cdot a^{12}}{\\boldsymbol{1411}} = \\dfrac{2967}{\\boldsymbol{1411}}$$\n\n' +
                        '$$a^{12} = \\dfrac{2967}{1411}$$\n\n' +
                        '$$a = \\left(\\dfrac{2967}{1411}\\right)^{1/12} = 1{,}06389\\ldots$$\n\n' +
                        'Antalet ökar alltså med cirka $6{,}4\\ \\%$ per år.',
                },
                {
                    rubrik: 'Ställ upp ekvationen för 5000 tigrar',
                    varfor: 'Låt $x$ vara antalet år efter början av $2006$. Antalet tigrar är då ' +
                        '$1411 \\cdot a^x$, och vi söker det $x$ som ger $5000$.',
                    text: '$$1411 \\cdot 1{,}06389\\ldots^{\\,x} = 5000$$',
                },
                {
                    rubrik: 'Lös ekvationen med digitalt verktyg',
                    varfor: 'Det obekanta står i exponenten. Skriv in vänsterledet som $f(x)$ och högerledet som ' +
                        '$g(x)$ i GeoGebra. Kommandot Skärning(f, g) ger $x$ där graferna skär varandra.',
                    text: '$$x = 20{,}4\\ldots$$',
                    figur: 'a23-skarning',
                },
                {
                    rubrik: 'Tolka lösningen som ett årtal',
                    varfor: '$20{,}4$ år efter början av $2006$ är en bit in på år $2026$. ' +
                        'I början av $2026$ är antalet under $5000$ och i början av $2027$ är det över.',
                    text: 'Kontroll:\n\n$$1411 \\cdot 1{,}06389\\ldots^{\\,20} \\approx 4870$$\n\n' +
                        '$$1411 \\cdot 1{,}06389\\ldots^{\\,21} \\approx 5181$$\n\n' +
                        'Antalet tigrar förväntas vara $5000$ under år $2026$.',
                },
            ],
            svar: 'År $2026$.',
            bedomning: [
                ['Godtagbar ansats, till exempel ställer upp en korrekt ekvation för att bestämma ' +
                    'förändringsfaktorn, $2967 = 1411 \\cdot a^{12}$', '+C'],
                ['med i övrigt godtagbar lösning med korrekt svar (år $2026$)', '+C'],
                ['Lösningen kommuniceras på C-nivå', '+C'],
            ],
        },

        {
            nr: 26, del: 'D', poang: [0, 2, 0], omrade: 'Funktionsbegreppet: andragradsekvation',
            genomgangar: ['ma2a-3.1', 'ma2a-1.2', 'ma2a-1.5'],
            endastSvar: false,
            fraga: 'Funktionen $f$ ges av $f(x) = x^2 - 6x + 4$.\n\n' +
                'Lös ekvationen $f(x + 3) = -2$ och svara med minst två decimaler.',
            figur: null,
            steg: [
                {
                    rubrik: 'Teckna f(x + 3)',
                    varfor: '$f(x + 3)$ betyder att varje $x$ i funktionsuttrycket ersätts med hela $(x + 3)$. Sätt ' +
                        'parentes runt det som sätts in. Uttrycket ska vara lika med $-2$.',
                    text: '$$(x + 3)^2 - 6(x + 3) + 4 = -2$$',
                },
                {
                    rubrik: 'Utveckla parenteserna',
                    varfor: 'Första kvadreringsregeln ger $(x + 3)^2 = x^2 + 6x + 9$. I den andra parentesen ' +
                        'multipliceras båda termerna med $-6$.',
                    text: '$$x^2 + 6x + 9 - 6(x + 3) + 4 = -2$$\n\n$$x^2 + 6x + 9 - 6x - 18 + 4 = -2$$',
                },
                {
                    rubrik: 'Slå ihop termerna',
                    varfor: '$6x$ och $-6x$ tar ut varandra, och $9 - 18 + 4 = -5$. Kvar blir en ekvation utan ' +
                        '$x$-term.',
                    text: '$$x^2 - 5 = -2$$',
                },
                {
                    rubrik: 'Lös ut x',
                    varfor: 'Addera $5$ till båda leden och dra sedan roten ur båda leden. Både ett positivt och ett ' +
                        'negativt tal har kvadraten $3$.',
                    text: '$$x^2 - 5 \\mathbin{\\boldsymbol{+}} \\boldsymbol{5} = -2 \\mathbin{\\boldsymbol{+}} \\boldsymbol{5}$$\n\n' +
                        '$$x^2 = 3$$\n\n$$x = \\pm\\sqrt{3}$$\n\n$$x \\approx \\pm 1{,}73$$',
                },
            ],
            svar: '$x_1 \\approx -1{,}73$ och $x_2 \\approx 1{,}73$',
            bedomning: [
                ['Godtagbar ansats, till exempel ställer upp ekvationen $(x + 3)^2 - 6(x + 3) + 4 = -2$', '+C'],
                ['med i övrigt godtagbar lösning med godtagbart svar ($x_1 = -1{,}73$, $x_2 = 1{,}73$)', '+C'],
            ],
        },

        {
            nr: 27, del: 'D', poang: [0, 0, 2], omrade: 'Räta linjen: resonera om lutningen',
            genomgangar: ['ma2a-2.3', 'ma2a-2.2'],
            endastSvar: false,
            fraga: 'En rät linje går genom punkterna $P$, $Q$ och $R$.\n\n' +
                'För de tre punkternas koordinater gäller att:\n\n' +
                '- $P(6,\\ 11)$\n- $Q(x < 6,\\ y \\geq 11)$\n- $R(x > 6,\\ y \\leq 11)$\n\n' +
                'Utred vilka värden som är möjliga för linjens riktningskoefficient.',
            figur: null,
            steg: [
                {
                    rubrik: 'Rita var punkterna kan ligga',
                    varfor: 'En skiss gör villkoren lättare att tolka. $Q$ ligger till vänster om $P$, på samma höjd eller ' +
                        'högre. $R$ ligger till höger om $P$, på samma höjd eller lägre.',
                    text: 'Linjen kan alltså inte luta uppåt. Det visar vi nu med en beräkning.',
                    figur: 'a27-omraden',
                },
                {
                    rubrik: 'Teckna riktningskoefficienten från Q till P',
                    varfor: 'Kalla $Q$:s koordinater $(x_Q,\\ y_Q)$ och använd formeln för riktningskoefficienten.',
                    text: '$$k = \\dfrac{11 - y_Q}{6 - x_Q}$$',
                },
                {
                    rubrik: 'Undersök tecknen i täljaren och nämnaren',
                    varfor: 'Villkoren för $Q$ bestämmer vilka tecken som är möjliga.',
                    text: 'Nämnaren: $x_Q < 6$ ger $6 - x_Q > 0$, alltså ett positivt tal.\n\n' +
                        'Täljaren: $y_Q \\geq 11$ ger $11 - y_Q \\leq 0$, alltså noll eller ett negativt tal.\n\n' +
                        'Kvoten är därför noll eller negativ: $k \\leq 0$.',
                },
                {
                    rubrik: 'Visa att noll är möjligt',
                    varfor: 'Villkoren innehåller $\\geq$ och $\\leq$, så punkterna får ligga på samma höjd.',
                    text: 'Är alla tre $y$-koordinaterna $11$ går linjen vågrätt: $y = 11$. Då är $k = 0$.',
                },
                {
                    rubrik: 'Visa att alla negativa tal är möjliga',
                    varfor: 'Vi måste också veta att inget negativt tal är uteslutet. Dra en linje med vilken negativ ' +
                        'lutning som helst genom $P$.',
                    text: 'En sådan linje sjunker åt höger. Till vänster om $P$ ligger den högre än $11$, och där kan $Q$ ' +
                        'väljas. Till höger om $P$ ligger den lägre än $11$, och där kan $R$ väljas. Alla negativa ' +
                        'värden på $k$ fungerar alltså.',
                    figur: 'a27-linjer',
                },
            ],
            svar: 'Riktningskoefficienten kan vara noll eller vilket negativt tal som helst: $k \\leq 0$.',
            bedomning: [
                ['Godtagbar ansats, påbörjar ett resonemang med motivering till varför alla negativa tal är möjliga ' +
                    'värden på riktningskoefficienten, eller varför noll är ett möjligt värde', '+A'],
                ['med slutfört resonemang med motivering till varför alla negativa tal och noll är möjliga värden', '+A'],
            ],
        },
    ];

    var prov = window.NP_PROV[ID] = {
        id: ID,
        kurs: 'Matematik nivå 2a',
        termin: 'VT 2022',
        namn: 'Nationellt prov Ma 2a, våren 2022',
        kort: 'NP Ma 2a VT 2022',
        harlettFran: C,
        intro: 'Det här är det riktiga nationella provet i Matematik 2a från våren 2022. ' +
            'Provet är frisläppt och återanvänds inte. Välj en uppgift, lös den själv, och ' +
            'klicka sedan fram lösningen ett steg i taget. Varje steg förklarar både vad som ' +
            'görs och varför, och varje uppgift kan också följas som en pennlösning.',
        kravgranser: 'Provet (delprov B–D) ger totalt 55 poäng varav 23 E-, 20 C- och 12 A-poäng. ' +
            'Poängen skrivs (E/C/A). Till exempel betyder (3/2/1) att uppgiften kan ge 3 E-, 2 C- och ' +
            '1 A-poäng. Gräns för provbetyget: E minst 15 poäng · D minst 23 poäng varav 6 på ' +
            'minst C-nivå · C minst 30 poäng varav 11 på minst C-nivå · B minst 38 poäng varav ' +
            '4 på A-nivå · A minst 44 poäng varav 7 på A-nivå.',
        delprov: {
            B: {
                tid: '120 minuter för delprov B och C tillsammans',
                hjalpmedel: 'Formelblad och linjal. Inga digitala verktyg',
                hjalpmedelKort: 'Utan digitala verktyg',
                beskrivning: 'Uppgift 1–11. Endast svar krävs.',
            },
            C: {
                tid: '120 minuter för delprov B och C tillsammans',
                hjalpmedel: 'Formelblad och linjal. Inga digitala verktyg',
                hjalpmedelKort: 'Utan digitala verktyg',
                beskrivning: 'Uppgift 12–17. Fullständiga lösningar krävs.',
            },
            D: {
                tid: '120 minuter',
                hjalpmedel: 'Digitala verktyg, formelblad och linjal',
                hjalpmedelKort: 'Digitala verktyg tillåtna',
                beskrivning: 'Uppgift 18–28. Fullständiga lösningar krävs.',
            },
        },
    };

    /* ---- Härledningen ----
     * Samma idé som i ma1a-vt2022.js. */
    function hamta(provId, nr) {
        var p = window.NP_PROV[provId];
        var lista = p && p.uppgifter;
        if (!lista) return null;
        return lista.filter(function (x) { return x.nr === nr; })[0] || null;
    }

    function lanad(k) {
        var u = hamta(k[1], k[2]);
        if (!u) return null;
        return Object.assign({}, u, k[3] || {}, {
            nr: k[0],
            penna: u.penna || (k[1] + '-u' + k[2]),
            lanadFran: { prov: k[1], nr: k[2] },
        });
    }

    // stegLan: lånar en deluppgifts steg (franDel) och ger dem en ny bokstav.
    function egen(u) {
        if (!u.stegLan) return u;
        var l = u.stegLan, kalla = hamta(l.prov, l.nr);
        if (!kalla) return null;
        var lanade = kalla.steg.filter(function (s) { return s.del === l.franDel; }).map(function (s, i, a) {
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
