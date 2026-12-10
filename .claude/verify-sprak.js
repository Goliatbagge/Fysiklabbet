#!/usr/bin/env node
/*
 * verify-sprak.js — letar efter språkliga fadäser i den text besökaren
 * faktiskt läser: anglicismer, felböjda verb, personifierade döda ting och
 * ord projektet bestämt sig för att inte använda. Kör:
 *
 *   node .claude/verify-sprak.js                 (hela sajten)
 *   node .claude/verify-sprak.js <fil> [<fil>…]  (bara vissa filer)
 *
 * Skriptet finns för att sådant här ALDRIG ser trasigt ut. "Vågen räknar
 * aldrig med facit" och "luftpartiklarna svepar ner" gick igenom varenda
 * annan kontroll och hamnade i både en simulering, på startsidan och i ett
 * nyhetsbrev innan användaren läste dem (påpekat 2026-08-29).
 *
 * Reglerna är avsiktligt FÅ och HÖGPRECISA — ett skript som skriker om
 * varannan mening slutar man läsa. Vill du fånga sådant som kräver omdöme
 * (klichéer, tunga satser, ordval som är rätt men trist): använd
 * korrekturläsar-agenten i .claude/agents/korrekturlasare.md.
 *
 * Lägga till en regel: ett objekt i REGLER nedan. `undantag` är mönster som
 * gör en träff laglig; `niva` är 'fel' (blockerar) eller 'varning'.
 */
const fs = require('fs');
const path = require('path');

const ROT = path.join(__dirname, '..');

const REGLER = [
    {
        namn: 'facit-anglicism',
        niva: 'fel',
        monster: /\bmed facit\b/gi,
        undantag: [/\bmed facit i hand\b/i],
        rattelse: 'Anglicism. "Räknar med facit" är inte svenska. Skriv ' +
                  '"får aldrig veta svaret på förhand", "har inget svar att luta sig mot". ' +
                  '(Idiomet "med facit i hand" är korrekt och undantaget.)',
    },
    {
        namn: 'svepar',
        niva: 'fel',
        monster: /\bsvepar\b/gi,
        rattelse: 'Fel böjning. Verbet heter sveper (svepa, sveper, svepte, svept).',
    },
    {
        namn: 'förråda',
        niva: 'fel',
        monster: /\bförråd(er|de|a|s|tt)\b/gi,
        rattelse: 'Ger ett dött ting ett uppsåt. Skriv avslöjar, visar, röjer, ' +
                  'pekar ut eller vittnar om. Se "Ordval i nyhetsartiklar" i CLAUDE.md. ' +
                  '(Substantivet förråd berörs inte.)',
    },
    {
        namn: 'grafen-mäter',
        niva: 'fel',
        monster: /\b(grafen|graferna|diagrammet|kurvan|figuren|tabellen)\s+(mäter|mätte|räknar|beräknar)\b/gi,
        rattelse: 'En graf mäter ingenting, den visar. Skriv "grafen visar …", ' +
                  'eller låt simuleringen/eleven vara den som mäter (påpekat 2026-10-16).',
    },
    {
        namn: 'vem-om-föremål',
        niva: 'fel',
        monster: /\bvem\b(?=(?:\s+som)?(?:\s+av)?\s+(?:stjärn|planet|månar|kropp|kul(?:a|an|or)|boll|vagn|kloss|lådor|bil(?:en|ar)|partikl|elektron|proton|atom|molekyl|komet|asteroid|magnet|pendl|föremål|slungas|kastas))/gi,
        rattelse: '"Vem" används bara om människor (och djur man ser som personer). ' +
                  'Om stjärnor, kroppar, kulor och andra föremål heter det vilken/vilket/vilka: ' +
                  '"Vilken kastas ut?", "se vilken stjärna som slungas ut" (påpekat 2026-11-20).',
    },
    {
        namn: 'rymdtid',
        niva: 'fel',
        monster: /\brymdtid(en|ens|er)?\b/gi,
        rattelse: 'Svenska ordet för spacetime är rumtid, inte rymdtid. ' +
                  '(Publicerade artikel-id:n rättas dock aldrig.)',
    },
    {
        namn: 'i-ro-anglicism',
        niva: 'fel',
        // "i lugn och ro" och "i ro och mak" är riktig svenska och undantas.
        monster: /(?<!lugn och )\bi ro\b(?! och mak)/gi,
        rattelse: '"I ro" om ett föremål är en anglicism (at rest). På svenska ' +
                  'heter det "i vila": "kuben hänger i vila", "bilen står still" ' +
                  '(påpekat 2026-12-02, fy1-5.5). "I lugn och ro" och "i ro och mak" går bra.',
    },
    {
        namn: 'uppgift-hanvisar-bakat',
        niva: 'fel',
        // En frågestam som börjar "En annan stege …" syftar på en uppgift
        // eller ett exempel som eleven kanske aldrig sett (Slumpa uppgifter,
        // programvarianter, en enskild övning). Varje uppgift står på egna ben.
        monster: /question: `(?:En annan|Ett annat|De andra|Den andra|Det andra) /g,
        rattelse: 'En uppgift får inte syfta på en annan uppgift eller ett exempel ' +
                  '("En annan slinga …"). Beskriv situationen från början, och rita en ' +
                  'figur när den inte är självklar (påpekat 2026-12-10, ma1a-7.5).',
    },
    {
        namn: 'uppgift-hanvisar-bakat-i-texten',
        niva: 'fel',
        // Samma regel, mitt i frågestammen: "Badmintonbollen i förra uppgiften",
        // "För samma läkemedel som ovan". Slumpa uppgifter visar uppgifterna
        // en och en i slumpad ordning, så det finns inget "ovan".
        monster: /question: `[^`]{0,400}?(?:i förra uppgiften|i föregående uppgift|som ovan|uppgiften ovan|som i exemplet|i exemplet ovan)/g,
        rattelse: 'En uppgift får inte syfta på en annan uppgift eller ett exempel. ' +
                  'Skriv ut de givna värdena i uppgiften själv, eftersom den kan visas ensam ' +
                  'i Slumpa uppgifter (påpekat 2026-12-10).',
    },
    {
        namn: 'reflexion',
        niva: 'fel',
        monster: /(?<!['"])\b(?:[Tt]otalreflektion\w*|[Rr]eflektionslag\w*|[Rr]eflektionsvink\w*|partiell reflektion)\b/g,
        rattelse: 'Fysikens term skrivs med x: reflexion, totalreflexion, reflexionslagen, ' +
                  'reflexionsvinkel (påpekat av en besökare 2026-11-23). Reflektion med kt ' +
                  'betyder eftertanke. Ordlistans id totalreflektion behålls för länkarnas skull.',
    },
    {
        namn: 'över-ända',
        niva: 'fel',
        monster: /\böver ända\b/gi,
        rattelse: 'Adverbet skrivs i ett ord: överända (falla överända, vrida överända).',
    },
    {
        namn: 'djupt-ned-i',
        niva: 'fel',
        monster: /\bdjupt ned i\b/gi,
        rattelse: 'Läge, inte riktning: djupt nere i. ("ned" anger rörelse: gräva ned i marken.)',
    },
    {
        namn: 'vattnet-frusen',
        niva: 'fel',
        monster: /\bvattnet (är |var |finns |ligger )?frusen\b/gi,
        rattelse: 'Fel genus: vattnet är ett neutrum, alltså fruset.',
    },
    {
        namn: 'varken-inte-vare-sig',
        niva: 'fel',
        // "vare sig … eller" kräver en negation före sig ("kan inte vare sig …").
        // Utan negation är "varken … eller" rätt form. Felet har uppstått i
        // energiprincipens formelruta två gånger (fy1-4.4, fy2-1.6, upptäckt
        // 2026-08-31), så mönstret fångar hjälpverb + "vare sig" utan "inte".
        monster: /\b(kan|får|ska|skall|bör|kunde|borde|vill)\s+vare\s+sig\b/gi,
        undantag: [/\b(inte|aldrig|inget|ingen)\s+(kan|får|ska|skall|bör|kunde|borde|vill)\s+vare\s+sig\b/i],
        rattelse: 'Grammatikfel: "vare sig … eller" kräver en negation före sig. ' +
                  'Utan negation: skriv "varken … eller" ("kan varken skapas eller förstöras").',
    },
    {
        namn: 'ganger-mindre',
        niva: 'fel',
        // "Gånger" multiplicerar: tre gånger större är 3·x, men "tre gånger
        // mindre" går inte att räkna ut, och läsaren får gissa att det
        // betyder en tredjedel. Samma sak med varje komparativ som pekar
        // nedåt (tunnare, svagare, kortare, närmare …). Språkvården avråder.
        // Hela sajten sveptes 2026-09-28 (drygt 40 ställen, påpekat i
        // dagens nyhet: "femhundra miljarder miljarder gånger tunnare än
        // luften"), så en ny träff är ett nytt fel. Komparativ som pekar
        // uppåt (större, starkare, tätare, trögare, varmare) är rätt.
        monster: /\bgånger\s+(?:mindre|färre|lägre|kortare|svagare|ljussvagare|långsammare|tunnare|glesare|smalare|lättare|kallare|närmare|sämre|billigare|mörkare|grundare|yngre|snävare|mjukare|ovanligare|sällsyntare|kortlivade?)\b/gi,
        rattelse: 'Ologisk jämförelse: "X gånger mindre/tunnare/svagare" går inte ' +
                  'att räkna ut. Vänd på den ("luften är X gånger tätare", ' +
                  '"solen står 400 gånger längre bort") eller skriv delen ' +
                  '("en tusendel av ett hårstrås tjocklek", "en fjärdedel så stor").',
    },
    {
        namn: 'skarpare',
        niva: 'fel',
        // Komparativ av skarp är skarpare; "skärpare" finns inte (nyhetsbrevet
        // 2026-09-27, påpekat av användaren).
        monster: /\bskärpare\b/gi,
        rattelse: 'Ordet finns inte: komparativen av skarp är "skarpare". Gäller ' +
                  'det ett mätrekord, skriv hellre om osäkerheten: "osäkerheten ' +
                  'är en femtedel av det förra rekordets".',
    },
    {
        namn: 'tankstreck',
        niva: 'varning',
        // Tankstreck som pausmarkör i löptext (förbjudet i nyskriven text
        // sedan 2026-08-26). Blocktitlar ("Härledning — …"), title:-fält
        // och intervall fångas inte: mönstret kräver mellanslag runt
        // strecket och hoppar över rader som ser ut som :::-titlar.
        monster: /(?<!:::.{0,80}) — /g,
        undantag: [/^\s*:::/, /title:/i, /"title"/, /aria-label/],
        rattelse: 'Tankstreck som pausmarkör i löptext. Skriv om med punkt, ' +
                  'kolon, komma eller parentes. Se "Tankstreck ska inte användas" ' +
                  'i CLAUDE.md. (Äldre text saneras inte retroaktivt — varningen ' +
                  'gäller nyskrivet.)',
    },
    {
        namn: 'funktionsnamn-i-rubrik',
        niva: 'fel',
        // Blocktitlar (:::-rutor och sammanfattningskort) sätts med
        // text-transform: uppercase, så ett funktionsnamn som står som
        // VANLIG TEXT i titeln blir F(X) — den primitiva funktionen, alltså
        // något helt annat än f(x). KaTeX undantas numera från versaliseringen
        // (regeln .katex { text-transform: none } i styles-laborans.css), så
        // lösningen är att sätta beteckningen som matte: "$f(x)$".
        // Mönstret hoppar över kompletta $…$-spann och slår alltså bara på
        // funktionsnamn som ligger utanför matte. (Påpekat 2026-08-29.)
        monster: /^:::.*?"(?:[^"$]|\$[^$]*\$)*?\b[A-Za-z]\s*[′'″]?\s*\(\s*[a-zA-Z]\s*\)/g,
        rattelse: 'Funktionsnamn som vanlig text i en blocktitel versaliseras ' +
                  'till F(X) och läses som den primitiva funktionen. Sätt ' +
                  'beteckningen som matte i stället: "Derivatan av $f(x) = a^x$". ' +
                  'Se "Funktionsnamn och variabler i rubriker" i CLAUDE.md.',
    },
    {
        namn: 'rullar-utan-friktion',
        niva: 'fel',
        // Rullande hjul KRÄVER statisk friktion — "vagnen rullar utan
        // friktion" är den missuppfattning en fysiker reagerar på (påpekat
        // av en besökare 2026-08-31: lutande planets vagn och berg- och
        // dalbanan). Rätt idealisering heter "utan energiförluster".
        // Undantag: citerade missuppfattningar (”…”), texter som förklarar
        // att rullning kräver friktion, och trissor (friktionsfri axel är
        // en korrekt standardidealisering).
        monster: /\b(?:rullar|rullande|hjulen|vagn(?:en)?)\b[^.!?]{0,60}\butan friktion\b|\butan friktion\b[^.!?]{0,60}\b(?:rullar|rullande|hjulen|vagn(?:en)?)\b/gi,
        undantag: [/”/, /trissa/i, /inte ens rulla/i, /kräver/i],
        rattelse: 'Rullande hjul kräver statisk friktion — skriv "utan ' +
                  'energiförluster" i stället för "utan friktion" om vagnar, ' +
                  'hjul och berg- och dalbanor. (Besökarpåpekande 2026-08-31.)',
    },
    {
        namn: 'addera-bada-led',
        niva: 'fel',
        // "Addera båda led" betyder att leden läggs ihop, vilket är fel
        // matematik i ord. Rätt är "addera till båda led" och "subtrahera från
        // båda led" (fångat i Formelverkstaden 2026-10-29). "Multiplicera
        // båda led" och "dividera båda led" är rätt och berörs inte.
        monster: /\b(?:addera|subtrahera)r?\s+båda\s+led(?:en)?\b/gi,
        undantag: [],
        rattelse: 'Skriv "addera till båda led" eller "subtrahera från båda led".',
    },
    {
        namn: 'nordpol-pa-magnet',
        niva: 'fel',
        // Magnetens ändar heter nordända och sydända; nordpol och sydpol är
        // jordens geografiska poler. Blandas orden kolliderar de just där det
        // är som farligast: jordens magnetiska pol i norr är en sydända.
        // (Besökarpåpekande 2026-09-02.) Mönstret fångar en pol som hängs på
        // en magnet/kompass/spole samt formen "magnetisk nordpol/sydpol".
        // Geografin ("geografiska nordpolen", "norra magnetiska polen") och
        // sökordslistorna i data/simuleringar.js berörs inte.
        monster: /\b(?:magnet(?:en|ens|s)?|stavmagnet(?:en|ens|s)?|kompass(?:en|ens)?|kompassnål(?:en|ens|s)?|spole(?:n|ns)?|slinga(?:n|ns)?|elektromagnet(?:en|ens)?)\s+(?:nord|syd)pol|\bmagnetisk(?:a|t)?\s+(?:nord|syd)pol|\b(?:nord|syd)pol(?:en)?\s+(?:röd|vit)\b|\bensam(?:ma)?\s+(?:nord|syd)pol|\b[NS]-pol(?:en|er|erna)?\b/gi,
        undantag: [/kw:/, /keywords:/],
        rattelse: 'Magnetens ändar heter nordända och sydända. Orden nordpol och ' +
                  'sydpol är geografi (jordens poler). Se "Magnetens ändar heter ' +
                  'nordända och sydända" i CLAUDE.md.',
    },
    {
        namn: 'nordande-sidoform',
        niva: 'fel',
        // Sajtens form är nordända/sydända (nordändan, nordändar). Sidoformen
        // nordände och stavningarna norrända/söderända bryter konventionen.
        monster: /(?:nord|syd)änd(?:e|en)|(?:norr|söder)änd(?:a|an|e|en|ar)?/gi,
        rattelse: 'Skriv nordända/sydända (nordändan, nordändar), inte nordände ' +
                  'eller norrända. Se "Magnetens ändar heter nordända och sydända" i CLAUDE.md.',
    },
    {
        namn: 'korta-deluppgifter-staplade',
        niva: 'fel',
        // Korta deluppgifter (ett uttryck, en enhet, ett par ord) ska stå
        // BREDVID varandra med &emsp;&emsp; emellan, inte staplade med <br>
        // — staplade lämnar hela ytan till höger tom. Hela sajten sveptes
        // 2026-09-03 (drygt hundra frågestammar), så en ny träff är ett
        // nytt fel. Mönstret slår på ett a)-led som är ett ensamt
        // math-block eller högst ~32 tecken utan frågetecken, direkt
        // följt av ett lika kort b)-led. Deluppgifter som är hela meningar
        // (imperativ eller fråga) får fortsatt egen rad — de undantas på
        // sitt första ord. Svarsalternativ i ovningar.js (`a) …<br>b) …`)
        // är inte frågestammar och undantas. Se "Deluppgifter" i CLAUDE.md.
        monster: /(?:<br>|\*\*)a\)(?:&nbsp;|\s)*(?:\$[^$]{1,60}\$[^<$*`]{0,8}|(?:[^<$?!*`]|\$[^$]{1,60}\$){1,32}?)<br>b\)(?:&nbsp;|\s)*(?:\$[^$]{1,60}\$[^<$*`]{0,8}|(?:[^<$?!*`]|\$[^$]{1,60}\$){1,32}?)(?=<br>|\*\*|`|\s*$)/g,
        undantag: [/a\)\s*(?:Bestäm|Beräkna|Lös|Rita|Ange|Skriv|Visa|Tolka|Förklara|Avgör|Teckna|Använd|Uppskatta|Skapa|Derivera|Motivera|Bevisa|Undersök|Hur|Vilken|Vilket|Vad|Om|I|Efter|Är|Anta|Vi)\b/, /\\(?:dfrac|displaystyle|int)\b/],
        rattelse: 'Korta deluppgifter skrivs bredvid varandra: "<br>a) …&emsp;&emsp;b) …" ' +
                  '(a)&nbsp;$…$ när ledet är matte). Bara deluppgifter som är hela ' +
                  'meningar får egen rad. Se "Deluppgifter" i CLAUDE.md.',
    },
    {
        namn: 'förkortningar',
        niva: 'varning',
        monster: /(?:^|[\s(])(?:t\.ex\.|bl\.a\.|m\.m\.|d\.v\.s\.|dvs\.|o\.s\.v\.|osv\.|etc\.|fr\.o\.m\.|t\.o\.m\.|s\.k\.|sk\.?(?=\s))/gi,
        rattelse: 'Skriv ut förkortningen i klartext (till exempel, bland annat, ' +
                  'med mera, det vill säga, och så vidare, från och med, så kallad). ' +
                  'Se "Förkortningar skrivs ut i klartext" i CLAUDE.md.',
    },
];

// ── Vilka filer läses ─────────────────────────────────────────────────
// Bara källor med text som besökaren ser. Verifierare, byggskript och
// agentinstruktioner hålls utanför — där är förkortningar helt i sin ordning.
// (Kodkommentarer INUTI sidorna kommer med och kan ge en och annan falsk
// varning; det är billigare än att tolka JS.)
function standardfiler() {
    const ut = [];
    const lagg = (dir, filter) => {
        if (!fs.existsSync(dir)) return;
        for (const f of fs.readdirSync(dir)) {
            const p = path.join(dir, f);
            if (fs.statSync(p).isFile() && filter(f)) ut.push(p);
        }
    };
    lagg(path.join(ROT, 'data', 'teori'), f => f.endsWith('.md'));
    lagg(path.join(ROT, 'data'), f => ['nyheter.js', 'begrepp.js', 'ovningar.js',
        'exittickets.js', 'katalog.js', 'simuleringar.js'].includes(f));
    lagg(path.join(ROT, 'data', 'np'), f => f.endsWith('.js'));
    lagg(path.join(ROT, '.claude', 'nyhetsbrev', 'utkast'), f => f.endsWith('.html'));
    lagg(ROT, f => f.endsWith('.html') || f === 'handskrift.js');
    return ut;
}

const valda = process.argv.length > 2;
const filer = valda
    ? process.argv.slice(2).map(f => path.resolve(f))
    : standardfiler();

// Vid en svepning över HELA sajten körs bara de blockerande reglerna.
// Stilvarningarna (förkortningar m.fl.) har en stor arvsskuld i äldre text
// som inte saneras retroaktivt, och 800 rader varning gör att man slutar
// läsa utskriften. Peka ut filerna du rört, så granskas allt.
const aktiva = valda ? REGLER : REGLER.filter(r => r.niva === 'fel');

// ── Granska ───────────────────────────────────────────────────────────
const fel = [];
const varn = [];

for (const fil of filer) {
    let text;
    try { text = fs.readFileSync(fil, 'utf8'); } catch (e) { continue; }
    const rader = text.split(/\r?\n/);

    for (const regel of aktiva) {
        rader.forEach((rad, i) => {
            regel.monster.lastIndex = 0;
            let m;
            while ((m = regel.monster.exec(rad)) !== null) {
                const runt = rad.slice(Math.max(0, m.index - 60), m.index + m[0].length + 60);
                if ((regel.undantag || []).some(u => u.test(runt))) continue;
                const post = {
                    fil: path.relative(ROT, fil).replace(/\\/g, '/'),
                    rad: i + 1,
                    regel: regel.namn,
                    traff: m[0].trim(),
                    utdrag: runt.trim().replace(/\s+/g, ' '),
                    rattelse: regel.rattelse,
                };
                (regel.niva === 'fel' ? fel : varn).push(post);
            }
        });
    }
}

// ── Tomrad mellan deluppgifter (teorins exempel) ──────────────────────
// Deluppgifterna i ett ::: exempel skrivs som KONSEKUTIVA rader
// (**a) …**, **b) …** utan tomrad emellan), så att katalogen samlar dem i
// sitt täta rutnät (.lab-deluppgifter). En tomrad gör varje deluppgift till
// ett eget stycke med full styckesluft, och uppgiften ser utspridd ut
// (påpekat 2026-10-05 i fy2-2.2). En deluppgift som bryts över flera
// källrader faller också ur rutnätet, så den ska stå på EN rad.
// Regeln är radöverskridande och körs därför här, inte i REGLER.
for (const fil of filer) {
    if (!/[\\/]data[\\/]teori[\\/][^\\/]+\.md$/.test(fil)) continue;
    let rader;
    try { rader = fs.readFileSync(fil, 'utf8').split(/\r?\n/); } catch (e) { continue; }
    const arDel = r => /^\*\*[a-h]\)\s/.test(r);
    let iFraga = false;
    rader.forEach((rad, i) => {
        if (/^::: exempel/.test(rad)) iFraga = true;
        else if (/^::: (handskrift|textlosning)/.test(rad)) iFraga = false;
        if (!iFraga || !arDel(rad)) return;
        const post = { fil: path.relative(ROT, fil).replace(/\\/g, '/'), rad: i + 1,
                       traff: rad.slice(0, 4), utdrag: rad.slice(0, 80) };
        if (i >= 2 && rader[i - 1].trim() === '' && arDel(rader[i - 2])) {
            fel.push({ ...post, regel: 'tomrad-mellan-deluppgifter',
                rattelse: 'Deluppgifter skrivs på rader direkt under varandra, utan ' +
                          'tomrad emellan. Se "Deluppgifter" i CLAUDE.md.' });
        }
        // Deluppgifterna åtskiljs av radbrytningen, aldrig av kommatecken
        // (påpekat 2026-10-14, fy2-2.3 exempel 1): "**a) amplituden,**".
        // Sista deluppgiften får sluta med punkt eller frågetecken.
        if (/,\*\*\s*$/.test(rad)) {
            fel.push({ ...post, regel: 'kommatecken-efter-deluppgift',
                rattelse: 'En deluppgift slutar inte med kommatecken; radbrytningen ' +
                          'skiljer deluppgifterna åt. Se "Deluppgifter" i CLAUDE.md.' });
        }
        if (!/\*\*\s*$/.test(rad.slice(2))) {
            fel.push({ ...post, regel: 'deluppgift-over-flera-rader',
                rattelse: 'En deluppgift ska stå på EN källrad (**a) …**), annars ' +
                          'hamnar den utanför deluppgiftsrutnätet. Se "Deluppgifter" i CLAUDE.md.' });
        }
    });
}

// ── Utfall ────────────────────────────────────────────────────────────
function skriv(lista, etikett) {
    const perRegel = {};
    lista.forEach(p => (perRegel[p.regel] = perRegel[p.regel] || []).push(p));
    for (const [regel, poster] of Object.entries(perRegel)) {
        console.log(`\n  ${etikett}  ${regel} (${poster.length} st)`);
        console.log(`           ${poster[0].rattelse}`);
        poster.slice(0, 12).forEach(p =>
            console.log(`           ${p.fil}:${p.rad}  …${p.utdrag}…`));
        if (poster.length > 12) console.log(`           … och ${poster.length - 12} till.`);
    }
}

console.log(`Granskar ${filer.length} filer med ${aktiva.length} regler` +
    (valda ? '.' : ' (stilvarningar körs bara på utpekade filer).'));
if (varn.length) skriv(varn, 'VARNING');
if (fel.length) {
    skriv(fel, 'FEL    ');
    console.log(`\n${fel.length} fel. Rätta dem före commit.`);
    process.exit(1);
}
console.log(varn.length ? '\nInga fel (varningarna ovan är att gå igenom).' : '\nInga fel.');
