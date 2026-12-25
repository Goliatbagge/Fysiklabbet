// Repetitionsspel för Fysik nivå 1, kapitel 2: Rörelse.
// Format och regler: .claude/repetition-brief.md
window.REPETITION = window.REPETITION || {};
window.REPETITION['fy1-2'] = {
    course: 'Fysik nivå 1',
    courseCode: 'fy1',
    chapter: 'Rörelse',
    chapterNumber: 2,
    intro: 'Här repeterar du sträcka och förflyttning, fart och hastighet, rörelsediagrammen och formlerna för konstant acceleration.',
    stations: [
        {
            type: 'sortera',
            title: 'Vektor eller skalär?',
            instruktion: 'Sortera storheterna i rätt låda. Dra en bricka till en låda, eller klicka på brickan och sedan på lådan.',
            bins: [
                { name: 'Vektor: storlek och riktning', items: ['hastighet', 'acceleration', 'förflyttning', 'kraft'] },
                { name: 'Skalär: bara storlek', items: ['fart', 'sträcka', 'tid', 'massa'] },
            ],
        },
        {
            type: 'par',
            title: 'Para ihop formel och betydelse',
            instruktion: 'Dra rätt beskrivning till varje formel.',
            pairs: [
                { a: '$v_\\mathrm{m} = \\dfrac{s}{t}$', b: 'Medelfart' },
                { a: '$v_\\mathrm{m} = \\dfrac{\\Delta s}{\\Delta t}$', b: 'Medelhastighet' },
                { a: '$a_\\mathrm{m} = \\dfrac{\\Delta v}{\\Delta t}$', b: 'Medelacceleration' },
                { a: '$v = v_0 + a \\cdot t$', b: 'Hastighet vid konstant acceleration' },
                { a: '$s = v_0 \\cdot t + \\dfrac{a \\cdot t^2}{2}$', b: 'Förflyttning vid konstant acceleration' },
                { a: '$v_\\mathrm{m} = \\dfrac{v_0 + v}{2}$', b: 'Medelhastighet vid konstant acceleration' },
                { a: '$v^2 - v_0^2 = 2 \\cdot a \\cdot s$', b: 'Torricellis ekvation' },
            ],
        },
        {
            type: 'lucka',
            title: 'Vad visar diagrammet?',
            instruktion: 'Dra rätt storhet till varje lucka.',
            formler: [
                { fore: 'Sekantens lutning i ett $s\\text{-}t$-diagram är', efter: '.', svar: 'medelhastigheten' },
                { fore: 'Tangentens lutning i ett $s\\text{-}t$-diagram är', efter: '.', svar: 'momentanhastigheten' },
                { fore: 'Linjens lutning i ett $v\\text{-}t$-diagram är', efter: '.', svar: 'accelerationen' },
                { fore: 'Arean i ett $v\\text{-}t$-diagram, räknad med tecken, är', efter: '.', svar: 'förflyttningen' },
                { fore: 'Arean i ett $a\\text{-}t$-diagram är', efter: '.', svar: 'hastighetsändringen' },
            ],
            distraktorer: ['tiden', 'medelfarten'],
        },
        {
            type: 'ordna',
            title: 'Ordna efter fart',
            instruktion: 'Ordna farterna från långsammast till snabbast. Dra brickorna till rätt plats (eller klicka på två för att byta plats) och tryck sedan på Kontrollera.',
            etikettStart: 'långsammast',
            etikettSlut: 'snabbast',
            items: ['18 km/h', '10 m/s', '54 km/h', '20 m/s', '90 km/h'],
        },
        {
            type: 'sortera',
            title: 'Ökar eller minskar farten?',
            instruktion: 'Sortera rörelserna i rätt låda. Jämför riktningen på hastigheten och accelerationen.',
            bins: [
                { name: 'Farten ökar', items: ['$v$ positiv, $a$ positiv', '$v$ negativ, $a$ negativ', 'en sten som faller'] },
                { name: 'Farten minskar', items: ['$v$ positiv, $a$ negativ', '$v$ negativ, $a$ positiv', 'en boll på väg uppåt efter ett kast'] },
            ],
        },
        {
            type: 'par',
            title: 'Välj rätt formel',
            instruktion: 'Accelerationen är konstant. Dra den formel som passar till varje uppgift.',
            pairs: [
                { a: 'Du vet $v_0$, $a$ och $t$. Sök $v$.', b: '$v = v_0 + a \\cdot t$' },
                { a: 'Du vet $v_0$, $a$ och $t$. Sök $s$.', b: '$s = v_0 \\cdot t + \\dfrac{a \\cdot t^2}{2}$' },
                { a: 'Du vet $v_0$, $v$ och $t$. Sök $s$.', b: '$s = \\dfrac{v_0 + v}{2} \\cdot t$' },
                { a: 'Du vet $v_0$, $v$ och $a$. Sök $s$.', b: '$v^2 - v_0^2 = 2 \\cdot a \\cdot s$' },
            ],
        },
        {
            type: 'blixt',
            title: 'Sant eller falskt?',
            instruktion: 'Avgör om påståendet stämmer.',
            pastaenden: [
                { text: 'En löpare springer ett helt varv och slutar där hen började. Medelhastigheten är då noll, men inte medelfarten.',
                  sant: true, varfor: 'Förflyttningen är noll, men sträckan är ett helt varv.' },
                { text: 'Kör man halva vägen i 40 km/h och halva i 60 km/h är medelfarten 50 km/h.',
                  sant: false, varfor: 'Den långsamma halvan tar längre tid. Medelfarten blir 48 km/h.' },
                { text: 'En negativ acceleration betyder alltid att farten minskar.',
                  sant: false, varfor: 'Är hastigheten också negativ ökar farten. Så är det för en fallande sten när uppåt är positiv riktning.' },
                { text: 'Vid fritt fall faller alla föremål lika fort, oavsett massa.',
                  sant: true, varfor: 'Utan luftmotstånd får alla föremål samma acceleration, $9{,}82\\ \\mathrm{m/s^2}$ nedåt i Sverige.' },
                { text: 'En boll som kastas rakt uppåt har accelerationen noll i den högsta punkten.',
                  sant: false, varfor: 'Hastigheten är noll där, men accelerationen är hela tiden $9{,}82\\ \\mathrm{m/s^2}$ nedåt.' },
                { text: 'Lutar grafen nedåt i ett $v\\text{-}t$-diagram rör sig föremålet alltid bakåt.',
                  sant: false, varfor: 'Så länge grafen ligger ovanför $t$-axeln är hastigheten positiv. Föremålet rör sig framåt, fast allt långsammare.' },
                { text: 'Är accelerationen noll måste föremålet stå still.',
                  sant: false, varfor: 'Accelerationen noll betyder att hastigheten är konstant, till exempel $20\\ \\mathrm{m/s}$ hela tiden.' },
                { text: 'Kör en bil dubbelt så fort blir bromssträckan fyra gånger så lång, om den bromsar lika hårt.',
                  sant: true, varfor: 'Bromssträckan är proportionell mot kvadraten på hastigheten, och $2^2 = 4$.' },
            ],
        },
    ],
};
