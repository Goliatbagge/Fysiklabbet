# CLAUDE.md - Fysiklabbet

Interaktiva fysiksimuleringar för gymnasieelever (Fysik 1 & 2).

## Git: "pusha" betyder pusha till main

**När användaren skriver "pusha" (eller ber om en push utan att ange gren)
ska ändringarna alltid hamna på `main`** — det är `main` som deployas till
sajten, och användaren tittar direkt på den (ofta i mobilen). Arbetar
sessionen på en arbetsgren: committa där, merga (fast-forward om möjligt)
in i `main` och pusha `main`. Att bara pusha arbetsgrenen räcker inte —
då syns ingenting på sajten. (Stående önskemål 2026-08-03.)

## ⚠️ KRITISK: Engelska — varje ändring görs på båda språken

> **LÄGE 2026-10-22: engelska är PÅSLAGET för teorigenomgångarna**
> (`katalog.html` och `avsnitt.html`, listan `AKTIVA_SIDOR` i `i18n.js`).
> Alla 356 genomgångar, katalogtexterna och exit tickets är översatta, och
> för dem gäller regeln nedan FULLT UT: ändrar du en genomgång, en
> katalogtext eller en exit ticket, ändrar du den engelska i samma commit
> (`node .claude/verify-engelska.js teori katalog exittickets` ska vara grön).
> Övriga sidor (nyheter, ordlistan, prov, simuleringar, verktyg) visas bara
> på svenska: där är översättningen PAUSAD, och en sida läggs till i
> `AKTIVA_SIDOR` först när hela dess innehåll är översatt. Övningarna
> (`data/en/ovningar/`) och pennlösningarnas text är delvis översatta; det
> som saknas visas på svenska. Öppna punkter: `.claude/i18n/oppna-punkter.md`.

**Sajten finns på svenska (standard) och engelska** (beslut 2026-10-17:
hela sajten översätts, och ny eller ändrad text översätts I SAMMA
ARBETSPASS som den svenska ändringen). Besökaren byter språk med knappen
English/Svenska sist i huvudmenyn; engelska har adresser med `?lang=en`.
Svenska är källan; den engelska texten följer efter.

**Regeln: ändrar du svensk text som besökaren ser, ändrar du den engelska
motsvarigheten i samma commit.** Det gäller teori, övningar, exit tickets,
nyheter, ordlistan, prov, katalogtexter, gränssnitt, simuleringar och
pennlösningar. En ny svensk post utan engelska syns som svensk text på den
engelska sajten, och en ändrad svensk post med gammal engelska säger något
annat på de två språken, utan att något ser trasigt ut.

Var den engelska texten bor:

| Svenskt | Engelskt |
|---|---|
| `data/teori/<id>.md` | `data/teori/en/<id>.md` (byggs av `data/teori/build.js` till `data/en/teori/bundle.js`) |
| `data/ovningar.js`, `data/exittickets.js`, `data/nyheter.js`, `data/begrepp.js`, `data/np/<prov>.js`, `data/repetition/<id>.js` | `data/en/<samma namn>.js` — `I18N.innehall('<typ>', { id: { kalla, data } })` |
| `data/katalog.js` (titlar, beskrivningar, intron) | `data/en/katalog.js` — `I18N.katalog({...})` |
| `data/simuleringar.js` | `data/en/simuleringar.js` |
| Gränssnitt i en sida | `i18n/sidor/<sida>.js`; i delade skript `i18n/gemensamt/<skript>.js`; menyer, kursnamn och vanliga knappar `i18n/en.js` |
| Pennlösningarnas text (`handskrift.js`, `data/np/*-penna.js`, `data/ovningar-penna/`) | `data/en/handskrift*.js` (ordlista; nycklarna samlas med `node .claude/i18n/handskrift-strangar.js --saknas`) |

Så fungerar det (detaljer i filhuvudet i `i18n.js` och i
`.claude/i18n/RIKTLINJER.md`):

- **`i18n.js` laddas först i `<head>` på varje sida.** En ny sida ska ha
  `<script src="i18n.js"></script>` direkt efter `<meta charset>`
  (`node .claude/i18n/lagg-in-skript.js` lägger in den).
- **Varje svensk datafil slutar med `if (window.I18N) window.I18N.overlay('<namn>');`**
  som laddar den engelska filen ovanpå. Det som inte är översatt visas på
  svenska. En ny datafil får samma rad.
- **Gränssnittstext översätts av en ordlista** som byter textnoder vars
  hela text är en nyckel, och `I18N.addHtml` för stycken med inbäddad
  markup. Text som byggs ihop i koden (`'Visa ' + n`, canvas-etiketter,
  `alert`) skrivs `I18N.t('Visa {n} laddningar', {n})`. Klassen `no-i18n`
  stänger av ordlistan för ett område (redan översatt innehåll,
  användarens egen text), `i18n-ja` slår på den igen inuti.
- **Ny fil i `data/en/`, `i18n/sidor/` eller `i18n/gemensamt/`, eller en
  ändring i `i18n/gemensamt/`?** Kör `node .claude/i18n/bygg-manifest.js`
  (görs också av `data/teori/build.js`). Den skriver `i18n/manifest.js`
  (vilka filer som finns) och slår ihop `i18n/gemensamt/*.js` till
  `i18n/gemensamt.js`, som är den fil sidorna laddar.
- **Fingeravtryck:** varje engelsk innehållspost bär `kalla`, ett avtryck av
  den svenska posten den översattes från (`.claude/i18n/kalla.js`; teorin
  stämplas med `node .claude/i18n/stampla.js <id>`). Uppdatera avtrycket
  först när den engelska texten verkligen följer den nya svenska.
- **Tal på engelska har decimalpunkt** (5.0 m/s, `5.0` i KaTeX). `I18N.tal()`
  gör om decimalkomma i kod som skriver ut tal.
- **Stilen** (brittisk engelska, inga tankstreck som pausmarkör, fasta
  termer) står i `.claude/i18n/RIKTLINJER.md` och `.claude/i18n/termlista.md`.
  Teorins översättningsregler: `.claude/i18n/TEORI-OVERSATTNING.md`.

**Före commit:** `node .claude/verify-engelska.js` — fel på en engelsk post
vars svenska källa ändrats sedan översättningen (INAKTUELL), och på saknade
poster i de innehållstyper som redan är helt översatta. Kontrollera synlig
svenska på en engelsk sida med `node .claude/i18n/kvar.js "<sida>?…"`.

## Norska (bokmål) i simuleringarna

> ⛔ **AVSLUTAT 2026-11-07 (användarens beslut: "Du behöver inte hålla på
> på norska mer", det var ett tillfälligt projekt).** Den norska versionen
> ligger kvar på sajten som den är, men den underhålls inte längre:
> översätt inget, skriv inga nya nycklar i `i18n/nb/`, kör inte `kvar.js`
> eller `bygg-manifest.js` för norskan och anlita inte agenten
> `norsk-sprakgranskare`. En ändrad svensk sträng får visas på svenska på
> den norska sidan. Förbudet mot att nämna norskan i sociala medier gäller
> fortfarande. Texten nedan beskriver hur det fungerade.

**Alla fysiksimuleringar (`fysik1-*.html`, `fysik2-*.html`) finns på norska
via `?lang=nb`** (infört 2026-10-26, så att länkar kan skickas till norska
lärare och elever): `https://fysiklabbet.se/fysik1-densitet-app.html?lang=nb`.
Svenska är fortfarande standardspråket; jordgloben sist i huvudmenyn
visar vilka språk sidan finns på. På simuleringarna sitter den inte i
huvudmenyn utan som en ruta (SPRÅK + språkets namn) längst till höger i
avsnittsraden ovanför simuleringen, så att den syns och läses som ett val
för simuleringen (önskemål 2026-10-26). Teorisidorna har kvar sin glob
i menyn.
Övriga sidor (katalog, teori) har ingen norsk version. Motorn är `i18n.js` (samma som för
engelskan); ordlistorna är `i18n/nb.js` (gemensamt) och
`i18n/nb/sidor/<sida>.js` (en per simulering). Arbetsgången står i
`.claude/i18n/nb/SIMULERINGAR.md`, fackorden i `.claude/i18n/nb/termlista.md`.

- **⛔ Annat språk än svenska visas BARA när adressen har `?lang=nb`/`?lang=en`.**
  Språkvalet sparas aldrig mellan besök (beslut 2026-10-28: en besökare som
  en gång öppnat en norsk länk fick Facebook-länken till en svensk simulering
  på norska). `i18n.js` läser bara adressen och raderar gamla sparade val.
  Lägg aldrig tillbaka ett minne av språket i localStorage, en cookie eller
  efter webbläsarens språk.
- **Ändrar du svensk text i en simulering, ändra den norska nyckeln och
  översättningen i samma commit.** Nyckeln är den svenska texten exakt; en
  ändrad svensk sträng utan ny nyckel visas på svenska på den norska sidan.
- **Ny simulering:** skriv `i18n/nb/sidor/<sida>.js`, kör
  `node .claude/i18n/nb/bygg-manifest.js` och
  `node .claude/i18n/nb/kvar.js <sida>.html` (ska ge 0).
- **Text som byggs i kod** (mallsträngar, canvas `fillText`, sprites)
  skrivs `window.I18N ? I18N.t('…') : '…'`. Simuleringar i en iframe
  (`fysik1-tryck-pa/standalone.html`, `fysik2-magnetfalt/standalone.html`)
  läser förälderns `window.parent.I18N`.
- **Agenten `norsk-sprakgranskare`** granskar och godkänner all norsk text.
- **⛔ Den norska versionen ska INTE ut på sociala medier** (uttryckligt
  beslut 2026-10-26): inga lanseringsinlägg, inga nämningar i nyhetsbrevet
  eller i `UPDATES` på startsidan. Lanseringsjobben har regeln inskriven.
- Fel i svenskan som hittades vid översättningen: `.claude/i18n/nb/svenska-fel.md`.

## Tech Stack

- **Frontend**: Standalone HTML med React 18 (CDN), TailwindCSS (CDN)
- **Språk**: Svenska, kommatecken som decimalavskiljare (5,00 inte 5.00)
- **3D**: Three.js för vissa simuleringar
- **Styling**: `styles.css` (gemensam navigation/layout/tema), `styles-laborans.css` (papper-tema)
- **Teckensnitt**: Poppins (canvas + UI)

## Kommandon

```bash
# Verifiera navigation i alla filer (KÖR FÖRE COMMIT!)
node .claude/verify-navigation.js

# Verifiera att inga vita konturer/halor finns runt etiketter/pilar på
# ljusa scenbakgrunder (KÖR FÖRE COMMIT!)
node .claude/verify-no-white-outline.js

# Verifiera att teori-figurer (::: figur) har tät viewBox utan tom "luft"
# i kanterna — och att INGEN etikett klipps av viewBox-kanten, i höjdled
# eller i sidled (KÖR FÖRE COMMIT!). Sidledsmåttet använder den uppmätta
# teckentabellen i .claude/teckenbredd.js. Se "Etiketter får aldrig klippas
# av viewBox-kanten" nedan.
node .claude/verify-figur-bounds.js

# Verifiera vinkelbågar och likhetsstreck i teori-figurernas SVG (KÖR FÖRE
# COMMIT vid figurändringar!) — bågens medelpunkt i hörnet (rätt sweep-
# flagga), ändpunkter på vinkelbenen, likhetsstreck vinkelräta mot sidan.
# Se "Geometrifigurer" nedan för reglerna.
node .claude/verify-vinkelbagar.js

# Verifiera att KURVOR i teori-figurerna är mjuka och inte ritade som en grov
# polylinje med synliga facetter (KÖR FÖRE COMMIT vid figurändringar!) — en
# kurva ska samplas tätt ur sin funktion eller ritas med C/Q-kommandon.
# Se "Kurvor ska ritas ur sin funktion" nedan.
node .claude/verify-kurvor.js

# Språkgranska den text besökaren läser (KÖR FÖRE COMMIT när du skrivit
# eller skrivit om löptext!) — anglicismer ("räknar med facit"), felböjda
# verb ("svepar" i stället för sveper), personifierade döda ting ("förråder")
# och ord projektet valt bort ("rymdtid"). Utan filargument sveper den hela
# sajten med bara de blockerande reglerna; peka ut filerna du rört, så körs
# även stilvarningarna (förkortningar). Reglerna växer i REGLER-listan i
# skriptet. Det som kräver ett öra i stället för ett mönster granskas av
# agenten `korrekturlasare`. Se "Språkgranskning" nedan.
node .claude/verify-sprak.js [fil …]

# Verifiera HÅRT MELLANSLAG MELLAN TAL OCH ENHET (KÖR FÖRE COMMIT när du
# skrivit text med mått, belopp eller tider utanför teorins md-filer!) —
# "10 m", "10 meter", "2 500 kr" ska ha U+00A0, annars kan raden brytas
# mellan talet och enheten. --laga byter mellanslagen. Teorin sköts av
# build.js. Se "Hårt mellanslag (NBSP) i löptext", punkt 2.
node .claude/verify-nbsp-enhet.js [--laga] [fil …]

# Verifiera BRÅKENS TECKENSTORLEK i inline-matte (KÖR FÖRE COMMIT vid
# ändringar i teori, övningar, exit tickets eller nationella prov!) — ett
# bråk i löptext ska vara lika stort som texten runt omkring. Flaggar
# \tfrac överallt och bart \frac i löptext, men känner igen undantagen
# (blandad form, \displaystyle, exponent, nästlat bråk, under rottecken,
# parentes upphöjd till en exponent). Se "Bråk i löptext" nedan.
node .claude/verify-brak.js

# Verifiera att RADBRYTNINGARNA i matteblocken verkligen bryter (KÖR FÖRE
# COMMIT vid ändringar i teori, övningar, exit tickets eller prov!) — en
# mätvärdesklammer, aligned eller cases ska ha \\ i radslutet (\\\\ i
# JS-källan). Ett ensamt bakstreck ger ingen radbrytning, och värdena
# hamnar bredvid varandra på samma rad. Se "Mätvärdesklammern: ett värde
# per rad" nedan.
node .claude/verify-matte-radbrytning.js

# Verifiera att inga BLOCK-FORMLER klipps av sin egen ruta (KÖR FÖRE COMMIT
# vid ändringar i teorins formler, i .katex-display-CSS:en eller i
# nedskalningen av breda formler!) — laddar avsnitten på 390×844, fäller ut
# härledningarnas dropdowns och mäter att bläcket i varje $$-formel ryms
# innanför rutans klippkant. KaTeX ritar bråkens nämnare en bit nedanför
# sin egen ruta samtidigt som rutan klipper i höjdled, så nämnaren kan
# kapas rakt av. Utan argument granskas alla teoriavsnitt; np:<provid> och
# nyhet:<artikelid> granskar de sidorna. BRED=1 kör 1290×800 också. Se
# "Block-formler får aldrig klippas av sin egen ruta" nedan. Kräver
# dev-servern på port 8000 + playwright-core i %TEMP%\pptr-test.
node .claude/verify-formelklipp.js [avsnitts-id …]

# Verifiera att inga formler HUGGS AV TILL HÖGER på mobilen (KÖR FÖRE COMMIT
# vid ändringar i teori, övningar eller formelpassning.js!) — 390 px, i
# genomgången och övningarnas lösningar, fristående formler och formler i
# löptext. formelpassning.js bryter en för bred formel vid likhetstecknen.
# Kräver dev-servern på port 8000 + playwright-core i %TEMP%\pptr-test.
node .claude/verify-formler-mobil.js <avsnitts-id …>

# Verifiera att varje INBÄDDNING (::: minisim, ::: graf, ::: video) syns i
# presentationsläget (KÖR FÖRE COMMIT när du lagt in en ny inbäddning!) —
# stegar igenom avsnittet på 1290×730 och kräver att varje inbäddning i
# något steg ligger helt ovanför kontrollisten. Se punkt 7 under
# "Presentationsläget". Kräver dev-servern på port 8000 + playwright-core
# i %TEMP%\pptr-test.
node .claude/verify-pres-inbaddning.js [avsnitts-id …]

# Verifiera att de FASTNÅLADE UPPGIFTSRUTORNA aldrig skrollar i sig själva
# (KÖR FÖRE COMMIT vid ändringar i np.html:s frågekort, handskrift.js
# uppgiftspanel eller figurernas CSS!) — stegvyn, presentationsläget och
# pennlösningens helskärm, för varje provuppgift med figur, på 1290×730
# (MOBIL=1 lägger till 390×844). Fel på inre skroll och på en ruta som är
# nålad fast trots att den är högre än sin takhöjd. Argument: ma2c-vt2022:11
# eller np:ma2c-vt2022. Se "Fastnålade uppgiftsrutor" nedan. Kräver
# dev-servern på port 8000 + playwright-core i %TEMP%\pptr-test.
node .claude/verify-uppgiftsruta.js [uppgift …]

# Verifiera BALANSEN i kopplingsscheman (KÖR FÖRE COMMIT vid ändringar i
# kopplingsscheman!) — komponenterna ska ha lika stora mellanrum på sin
# ledarsträcka, batteriet sitta centrerat och parallellgrenarna ligga på
# lika avstånd (även ner till bottenledningen). Granskar både
# data/teori/*.md och schemana som makeCircuit/makeBridge genererar.
# Se "Kopplingsscheman: jämn fördelning och centrering" nedan.
node .claude/verify-kopplingsschema.js

# Verifiera BRÅKEN i simuleringarnas formelkort (KÖR FÖRE COMMIT när du
# rört ett formelkort!) — bråkstrecket får inte vara mer än 12 px bredare
# än symbolerna, och etiketterna får inte krocka med varandra eller med
# symbolerna. Se Formelpresentation punkt 9. Kräver dev-servern på port
# 8000 + playwright-core i %TEMP%\pptr-test.
node .claude/verify-formelkort-brak.js [fil.html …]

# Verifiera att föremål som ska ha KONTAKT i övningsbladens figurer
# verkligen nuddar varandra (KÖR FÖRE COMMIT vid nya eller ändrade
# övningsbladsfigurer!) — elementen som ska mötas märks med samma
# data-k-namn i byggskriptet, och skriptet mäter glipan i den renderade
# sidan. Felet har hänt: en hand som skulle skjuta en låda slutade 3 px
# före lådan. Se punkt 5 under "Kraftfigurer". Kräver dev-servern på
# port 8000 + puppeteer-core i %TEMP%\pptr-test.
node .claude/verify-ovningsblad-kontakt.js [ovningsblad/fil.html …]

# Verifiera att varje matematikövning och varje exempel i ma*-teorin har
# en HJÄLPMEDELSMARKERING (Utan räknare / Med räknare / Med GeoGebra) och
# att den inte säger emot frågan (KÖR FÖRE COMMIT vid nya eller ändrade
# matteuppgifter!). Saknas markeringar: node .claude/hjalpmedel/stampla.js.
# Se "Hjälpmedelsmarkering på varje matematikuppgift" nedan.
node .claude/verify-hjalpmedel.js

# Verifiera exit tickets efter ändringar i data/exittickets.js (KÖR FÖRE
# COMMIT!) — syntax, täckning mot katalogen, choices/why-längder, emoji,
# tappade KaTeX-backslash. Dataformatet dokumenteras i filens huvud;
# why[correct] = varför rätt, övriga = varför fel; förklaringar får inte
# börja med "Rätt!"/"Fel!" (UI:t sätter etiketterna). Rätt svar får ALDRIG
# systematiskt ligga först (correct: 0) — blanda alternativen så att
# rätt-index blir jämnt fördelat; verifieraren ger fel vid > 45 % på ett
# index inom en kurs (felet har hänt: hela ma2c/ma3c/ma4 hade alltid
# alternativ A rätt, påpekat av en besökare 2026-08-18). Ger också fel om
# alla frågor i ett avsnitt har rätt svar på samma bokstav.
node .claude/verify-exittickets.js

# Verifiera FLERVALSUPPGIFTERNA i data/ovningar.js (KÖR FÖRE COMMIT vid nya
# eller ändrade övningar!) — samma regel som för exit tickets: rätt svar får
# ALDRIG systematiskt ligga på samma plats. Fel vid > 45 % på ett index inom
# en kurs, när alla flervalsuppgifter i ett avsnitt har samma bokstav, när
# "**Svar:** Alternativ X" inte stämmer med correct och när lösningen
# hänvisar till ett alternativ via dess plats ("det sista alternativet").
# Felet har hänt: exit tickets rättades 2026-08-18 men övningarna granskades
# inte, och där hade 648 av 771 uppgifter rätt svar på A (påpekat av en
# lärare 2026-09-30). Gäller varje ny datamängd med flerval: lägg in samma
# balanskontroll i dess verifierare. Se OVNINGAR.md, "Flervalsfrågor".
node .claude/verify-ovningar-flerval.js

# Verifiera att SVARSFÄLTEN passar frågan i data/ovningar.js (KÖR FÖRE
# COMMIT vid nya eller ändrade övningar!) — eleven ska kunna skriva exakt
# det frågan ber om, och fälten får aldrig avslöja antalet lösningar.
# "Bestäm alla värden" → values, "Bestäm alla par" → tupler, "För vilka
# värden" med ett intervall → olikhet; aldrig x₁ och x₂ i var sin ruta.
# Felet har hänt: ma1c-1.6 Avancerad 5 frågade efter alla par av heltal
# a och b men hade en ruta för a och en för b (påpekat 2026-12-03), och
# ett trettiotal uppgifter till hade samma sorts fel. Se OVNINGAR.md,
# "Svarsfälten ska passa frågan". Ger också fel på en svarsmarginal över
# 5 %: tol är RELATIV (0.02 = 2 %), aldrig ett antal enheter. Felet har
# hänt: drygt 200 svar godkände helt fel värden (upptäckt 2026-12-22).
node .claude/verify-svarsfalt.js

# Verifiera RÄTTNINGEN av matematikens sifferfält (KÖR FÖRE COMMIT vid nya
# eller ändrade matteövningar och vid ändringar i exakta-svar.js eller i
# sidornas checkAnswer!) — exakta svar rättas utan marginal, avrundade med.
# Se OVNINGAR.md, "Svarsfälten ska passa frågan".
node .claude/verify-tolerans.js

# Verifiera att FRÅGAN BER OM DET SOM FACIT ANGER (KÖR FÖRE COMMIT vid nya
# eller ändrade övningar!) — "hur stor del/andel" kräver facit i % eller
# utan enhet, "hur många procent"/"i procent" kräver %, och "hur mycket
# energi" får inte ha en andel som facit. Felet har hänt: uppgift 2 i
# fy1-4.6 frågade "Hur stor del av energin blir ljus?" med facit 10 J, så
# en elev som svarade 40 % fick fel (påpekat 2026-11-13). Formulera
# frågan så att storheten och enheten framgår ("Hur mycket energi, i
# joule, …?"). Bara frågor utan deluppgifter granskas.
node .claude/verify-fraga-svar.js

# Verifiera RÄKNINGEN i lösningarna (KÖR FÖRE COMMIT vid nya eller ändrade
# övningar, exit tickets eller teoriexempel!) — räknar om varje led i
# formlerna som bara innehåller tal (insättningsled, mellanled, slutvärde)
# och larmar när ett likhetstecken inte stämmer, samt när övningens facit
# (answer.value) inte finns på svarsraden. Felet har hänt: stighöjden i
# fy2-1.8 stod som 324 · 0,25 / 19,64 = 8,2 m (rätt: 4,1 m), och när
# verifieraren först kördes 2026-10-02 hittade den sex fel till på sajten.
# Se "Räkningen ska räknas om, inte läsas" nedan. Valfritt: avsnitts-id.
node .claude/verify-rakning.js [avsnitts-id …]

# Verifiera att varje EXEMPEL i teorin har ett tydligt "Svar:" (KÖR FÖRE
# COMMIT vid nya eller ändrade exempel!) — varje deluppgift a), b), c) …
# ska få sitt svar, med egen **Svar:**-rad eller en gemensam svarsrad med
# alla bokstäverna. Bara bevis och ritningar ("Visa att", "Bevisa",
# "Härled", "Rita", "Konstruera") är undantagna. Se "Varje deluppgift
# avslutas med Svar:" nedan.
node .claude/verify-svar.js [avsnitts-id …]

# Verifiera pennlösningarna (::: handskrift-scenerna i handskrift.js) —
# KÖR FÖRE COMMIT vid nya eller ändrade scener! Bygger varje scens
# aktlista i Node (utan webbläsare, via HANDSKRIFT.scen) och mäter att
# allt bläck ligger innanför arket, att inget hamnar i inställningsrutans
# mobilzon (arkets övre högra hörn) eller i stega-pilarnas kantband
# (pilzonen: x > PAPER_W−34 — pilarna följer skrollen i höjdled, så hela
# högerremsan är förbjuden; "27 700" blev "27 70" bakom framåtknappen),
# att tankebubblorna inte skymmer något
# som redan skrivits — och att inget tecken saknar glyf i GLYPHS (en
# saknad bokstav ritas inte alls men tar plats: "FÖRSTÄRKS" blev
# "FÖRST RKS"). Utan argument granskas alla scener som teorin länkar.
# Reglerna står i handskrift.js filhuvud. Ersätter INTE skärmdumps-
# granskningen — etiketter som ligger på linjer syns bara där.
node .claude/verify-handskrift.js

# Täckningsrapport för de nationella provens pennlösningar — hur många
# uppgifter per prov som har en registrerad ::: handskrift-scen
# (data/np/<provid>-penna.js, scennamn <provid>-u<nr>). Sekretessbelagda
# uppgifter räknas inte. Se data/np/RIKTLINJER.md.
node .claude/np-penna-tacktning.js

# Fysiktester för simuleringen Flugan i bägaren (KÖR vid ändringar i
# fysikmotorn i fysik1-flugan-i-bagaren-app.html!) — driver motorn direkt
# i headless Chrome och kontrollerar gränsfallen: hovring/stigning/mynning/
# vakuum, acceleration, fritt fall, impulsbalansen över ett helt förlopp
# samt att masscentrumsatsen N − M·g = Δp/Δt uppfylls i varje tidssteg.
# Kräver dev-servern på port 8000 + puppeteer-core i %TEMP%\pptr-test.
node .claude/test-fluga-fysik.js

# Verifiera att avsnittets ANDRA simulering går att nå (KÖR FÖRE COMMIT
# när du lägger till en href2!) — katalogen länkar bara till `href`, så
# avsnittsraden (section-nav.js) är enda vägen till href2-simuleringen.
# Kontrollerar att båda filerna laddar data/katalog.js + section-nav.js och
# har eget namn och egna nyckelord i data/simuleringar.js.
node .claude/verify-sim-vaxlare.js

# Verifiera att BRICKORNA SOM SKA DRAS alltid syns i repetitionsspelen (KÖR
# FÖRE COMMIT vid ändringar i fysik-repetition.html eller data/repetition/!)
# — bläddrar fram varje mål i varje station på stående och liggande mobil
# och dator, och kräver att alla brickor och målet syns samtidigt. Se "Det
# som ska dras syns alltid" nedan. Kräver dev-servern på port 8000 +
# playwright-core i %TEMP%\pptr-test.
node .claude/verify-dra-brickor.js [paket-id …]

# Verifiera sökindexet efter nya simuleringar eller ändringar i
# data/simuleringar.js (KÖR FÖRE COMMIT!) — varje länkad simulering (även
# href2 och djuplänkar) ska finnas som egen rad i sökrutan, med eget namn
# och egna nyckelord. Se "Sökruta och nyckelord" nedan.
node .claude/verify-sok.js

# Verifiera begreppsordlistan efter ändringar i data/begrepp.js (KÖR FÖRE
# COMMIT!) — schema, unika id:n, att uppslagsordet finns bland `former`, att
# ingen böjningsform tillhör två begrepp, typografi och täckning mot
# nyhetsartiklarna. Se "Begreppsordlista" nedan.
node .claude/verify-begrepp.js

# Verifiera att fullskärmsknappen ligger ENSAM på sin yta (KÖR FÖRE
# COMMIT vid nya/ändrade scenknappar eller overlays!) — laddar varje
# simulering på bred skärm (1280×800), i normalläge OCH fullskärm, och
# mäter att inget annat interaktivt element (knapp, label, länk, reglage)
# överlappar .fs-btn:s ruta. Felet har hänt: en äldre sim lade sin egen
# Play-knapp på 24,24 — rakt bakom .fs-btn (40 px vid 14,14). Se "Inga
# överlappande objekt" nedan. Kräver dev-servern på port 8000 +
# puppeteer-core i %TEMP%\pptr-test.
node .claude/verify-fs-btn.js

# Verifiera att GLIDARNA i simuleringarna inte monteras om vid varje render
# (KÖR FÖRE COMMIT vid nya eller ändrade reglage!) — en komponent med <input>
# som definieras inuti App eller skickas som ny pilfunktion byts ut vid varje
# render, och draget dör. Se "Glidare får aldrig monteras om under ett drag".
node .claude/verify-glidare-remount.js

# Verifiera mobil-dispositionen i simuleringarna (KÖR FÖRE COMMIT vid
# ändringar i scener, verktygsrutor eller sektion 8 i
# styles-laborans-sim.css) — startar 390×744, går in i fullskärm i varje
# sim och mäter att ingen verktygsruta ligger ovanpå ritytan, klipps bort,
# kollapsar scenramen eller krockar med avläsningsrutan. Se "Mobil (≤600px)"
# nedan. Kräver dev-servern på port 8000 + puppeteer-core i %TEMP%\pptr-test.
node .claude/verify-mobil-scen.js

# Verifiera sammanfattnings-sliden (::: sammanfattning) i presentationsläget
# (KÖR FÖRE COMMIT vid nya eller ändrade sammanfattningar!) — laddar avsnittet
# på 1290×730, stegar till sista steget och mäter att sliden är sista steget,
# ryms ovanför kontrollisten, inte spiller i sidled, inte krympts under 12 px
# OCH fyller minst 80 % av den tillgängliga höjden. Utan argument granskas
# alla avsnitt som har en sammanfattning. Se "Ytan ska utnyttjas" nedan.
# Kräver dev-servern på port 8000 + playwright-core i %TEMP%\pptr-test.
node .claude/verify-sammanfattning.js [avsnitts-id …]

# Bygg avsnittsdelarna efter ändringar i data/ovningar.js eller
# data/exittickets.js (KÖR FÖRE COMMIT! teorins build.js gör det själv).
# Utan bygget visar katalogen den GAMLA texten. Se "Katalogen hämtar ett
# avsnitt i taget" nedan. --kolla kontrollerar utan att skriva.
node data/build-delar.js

# Bygg teori-bundle efter ändringar i data/teori/*.md (KÖR FÖRE COMMIT!)
node data/teori/build.js

# Bygg per-artikel-OG-sidor + RSS + sitemap + begreppsindex efter ändringar i
# data/nyheter.js ELLER data/begrepp.js (KÖR FÖRE COMMIT!) Genererar
# (1) nyheter/dela/<id>.html med rätt og:*-taggar för delningsförhandsvisning
# (Facebook/X/LinkedIn), (2) feed.xml — RSS-flödet med de 20 senaste
# publicerade artiklarna (datumgrindat). OBS: feed.xml är sedan 2026-08-22
# INSKICKAD SOM WEBBPLATSKARTA i Search Console (typ RSS), vid sidan av
# sitemap.xml. Det är den snabba kanalen för dagens nyhet: Google hämtar
# ett litet, färskt flöde betydligt oftare än en sitemap med 700+ adresser.
# Går flödet sönder eller slutar byggas märks det alltså inte bara i
# RSS-läsare — dagens artikel blir också långsammare att hitta på Google.
# (3) sitemap.xml — alla publika sidor,
# artiklarnas ?id=-URL:er, begreppens ?ord=-URL:er samt teoriavsnittens,
# de nationella provens och repetitionspaketens ?id=-URL:er (robots.txt pekar
# hit; se "Adresser till teoriavsnitt" nedan),
# (4) data/begrepp-sok.js — det lätta begreppsindexet (se "Begreppsordlista").
node data/build-nyheter-og.js

# Verifiera att feed.xml, sitemap.xml och delningssidorna är i takt med
# data/nyheter.js + data/begrepp.js (KÖR FÖRE COMMIT vid nyhets-/begreppsändringar!)
# Bygger om vad filerna BORDE innehålla och jämför med disk — fångar den tysta
# missen att byggskriptet ovan aldrig kördes (artikeln syns på sajten men
# saknas i RSS och sitemap, utan att något ser trasigt ut).
# Körs dessutom automatiskt av GitHub Actions — se
# .github/workflows/verifiera-sitemap.yml, som gör olika saker beroende på
# vem som är närvarande: vid PUSH till main bara kontroll (rött kryss om du
# glömt byggskriptet), medan den SCHEMALAGDA körningen (varje timme, :23) och
# manuell start från fliken Actions bygger om, committar och pushar själva.
# Den schemalagda körningen finns för datumgrindade artiklar som blir synliga
# vid midnatt utan att någon pushar — där finns ingen människa att säga till.
# Att den går varje timme och inte en gång om dygnet är ingen slump: fram
# till att den kört är feed.xml inaktuell av sig själv, och då blir VARJE
# push röd och mejlar ägaren fast författaren inte gjort något fel. GitHub
# sköt dessutom upp dygnskörningen 5–12 timmar i slutet av augusti 2026.
# Glesa inte ut schemat, och lägg det inte på :00 — skälen står utförligt i
# arbetsflödesfilen.
# Ägarverifieringsfiler (google<token>.html) hålls medvetet
# utanför sitemapen men MÅSTE ligga kvar i roten.
node .claude/verify-sitemap.js

# Verifiera att BESÖKSMÄTNINGEN finns på varje sida (KÖR FÖRE COMMIT när du
# lagt till en ny HTML-sida i roten!) — Cloudflares mättagg måste ligga före
# </body> i varje sida besökaren kan landa på, med rätt token. Saknas den
# ser ingenting trasigt ut: sidan fungerar, den bara försvinner ur
# statistiken. Se "Besöksstatistik" nedan.
node .claude/verify-analytics.js

# Verifiera att varje inbäddad genomgångsfilm har RÄTT miniatyr, titel och
# beskrivning på YouTube (KÖR FÖRE PUSH när en film laddats upp eller dess
# miniatyr bytts!) — jämför YouTube-miniatyren med den lokala miniatyren i
# .shots/genomgang-video/<id>/yt/ och med alla andra filmers. Se
# "Genomgångsfilmer läggs in i sitt avsnitt" punkt 5. Kräver nätverk + Pillow.
python .claude/verify-yt-miniatyr.py [avsnitts-id …]

# Uppläsning (talsyntes).
# ⛔ BORTTAGEN FRÅN SAJTEN (2026-10-05, uttrycklig begäran): spelaren i
# katalog.html, tts.js och prototyp-tts.html är borttagna, så inget ljud
# spelas upp någonstans. Lägg inte tillbaka någon uppläsningsspelare utan att
# användaren ber om det. Kedjan i data/tts/ ligger kvar orörd. Ljudfilerna
# (668 MB) togs bort ur repot 2026-11-10, eftersom sajten närmade sig GitHub
# Pages gräns på 1 GB; de ligger arkiverade i C:claudeFysiklabbet-arkivaudio
# och audio/ står i .gitignore. Lägg ALDRIG tillbaka ljud eller andra stora
# mediefiler i repot: de hör hemma på en lagringstjänst (till exempel
# Cloudflare R2).
# ⛔ PAUSAT (2026-08-03, tills vidare på uttrycklig begäran): generera INGET
# nytt ljud och committa inga ljudkedje-artefakter (audio/,
# data/tts/manus/teori.json) — ljudproduktionen löses på annat sätt framöver.
# Kodfixar i själva kedjan (t.ex. export-manus.html) är fortsatt OK.
# Kommandona nedan står kvar för när pausen hävs:
# (kräver dev-servern på port 8000 och Python 3.12 med edge-tts;
# inkrementellt — bara dokument vars manus ändrats genereras om.
# Nyhetsartiklar har INGEN uppläsning — borttaget 2026-07-18.)
node data/tts/build-manus.js
python data/tts/generate-audio.py

# Öppna simulering i webbläsare
start [filnamn].html

# Lokal utvecklingsserver (cache avstängd — använd ALLTID denna, inte
# `python -m http.server` som låter webbläsaren cacha gamla filer).
# NORMALT BEHÖVS DEN INTE STARTAS FÖR HAND — se avsnittet nedan; en
# schemalagd uppgift håller http://localhost:8000 igång dygnet runt.
python .claude/dev-server.py 8000            # bara denna dator
python .claude/dev-server.py 8000 0.0.0.0    # även hemmanätverket

# Status / stopp / omstart för den alltid-igång-servern
powershell -ExecutionPolicy Bypass -File .claude/server/dev-server-vakt.ps1 -Status
powershell -ExecutionPolicy Bypass -File .claude/server/dev-server-vakt.ps1 -Stoppa
powershell -ExecutionPolicy Bypass -File .claude/server/dev-server-vakt.ps1 -Starta_om
```

## Utvecklingsservern körs alltid i bakgrunden

`http://localhost:8000` ska **alltid** svara, så att ändringar kan provas i
webbläsaren utan att pushas — och så att `verify-mobil-scen.js`,
`build-manus.js` och skärmdumpsgranskningen alltid har en server att prata
med. Det sköts av en schemalagd Windows-uppgift, inte av ett terminalfönster
som råkar stå öppet:

| Fil | Roll |
|---|---|
| `.claude/dev-server.py` | Själva servern (no-store, lyssnar bara på 127.0.0.1). |
| `.claude/server/dev-server-vakt.ps1` | Vakten: startar servern **om den inte redan svarar**. Även `-Status`, `-Stoppa`, `-Starta_om`. |
| `.claude/server/installera-server-task.ps1` | Registrerar uppgiften. Kör en gång per maskin (`-Avinstallera` tar bort den). |
| `.claude/server/kor-dolt.vbs` | Startare som alla schemalagda uppgifter går via: `powershell.exe -WindowStyle Hidden` blinkar ändå till med ett svart konsolfönster vid varje körning, `wscript` gör det inte. |
| `.claude/server/oppna-brandvagg.ps1` | Öppnar port 8000 för hemmanätverket. Kräver administratör, körs en gång. |
| `.claude/server/logg/vakt.log` | Starter och fel. Serverns egen utskrift: `server-ut.log` / `server-fel.log`. |

Uppgiften **Fysiklabbet dev-server** har två triggrar: vid inloggning (+30 s)
och sedan var femte minut för alltid. Varje körning är en snabb hälsokoll —
svarar servern görs ingenting, så det finns aldrig två servrar. Dör servern
(krasch, `Stop-Process`, avbruten session) är den tillbaka inom fem minuter.

- Servern startas som en **fristående `pythonw`-process** — den lever vidare
  när uppgiften avslutas, och syns inte som något konsolfönster.
- Vakten tar **aldrig över port 8000 från ett annat program**. Är porten
  upptagen av något som inte är `dev-server.py` loggas det och vakten
  avstår, i stället för att döda främmande processer.
- **Starta inte servern för hand** i en långkörande terminal — kolla i
  stället `-Status`. En manuellt startad server på 8000 gör att vakten inte
  gör något (den ser bara att porten svarar), men den försvinner när
  sessionen tar slut.

### Nå sidan från telefon och surfplatta

Uppgiften registreras som standard med `-Natverk`, så servern binder
`0.0.0.0` och nås från alla enheter i hemmanätverket:

- `http://<datorns IPv4>:8000` (visas av `-Status`; adressen är DHCP och
  kan ändras vid omstart av routern)
- `http://<datornamn>:8000` — stabilare, fungerar där NetBIOS/mDNS slår
  igenom (iOS och Android brukar klara det; annars använd IP:t)

Två saker gäller när servern är öppen mot nätverket:

1. **Brandväggen måste släppa in porten.** Kör `oppna-brandvagg.ps1` en
   gång som administratör. Den lägger till en tillåt-regel begränsad till
   `-Profile Private -RemoteAddress LocalSubnet` (bara hemmanätverket) och
   tar bort de **blockera-regler för python** som Windows skapar när en
   brandväggsruta någon gång avfärdats med "Avbryt". En blockera-regel
   vinner alltid över en tillåt-regel — utan det steget svarar servern
   lokalt men aldrig utåt, och ingenting ser trasigt ut.
2. **Mappar som aldrig ska lämna datorn spärras.** `LOKALA_MAPPAR` i
   `dev-server.py` ger 404 på `Genomgångar/`, `Uppgifter/`,
   `Kursprovsuppgifter/`, `NP/`, `docs-vault/` och `.git/` så snart
   bindningen är något annat än `127.0.0.1` — annars hade hela
   projektmappen, inklusive upphovsrättsskyddade PDF:er, legat öppen på
   nätverket. Lägg till nya lokala mappar i den listan, inte bara i
   `.gitignore`.

Vill du stänga nätverkstillgången: kör om installationsskriptet med
`-Lokal` (vakten startar då om servern mot `127.0.0.1`) och
`oppna-brandvagg.ps1 -Stang` som administratör.

## ⚠️ KRITISK: Katalogen hämtar ett avsnitt i taget (`data/delar/`)

`katalog.html` laddar INTE `data/ovningar.js`, `data/exittickets.js` eller
`data/teori/bundle.js` (infört 2026-12-15: de hade vuxit till 28 MB och
gjorde varje sidladdning långsam). `avsnitt-laddare.js` hämtar i stället
`data/delar/<id>.js` för det avsnitt som öppnas.

- **Redigera källorna som förut, aldrig filerna i `data/delar/`.** Kör sedan
  `node data/build-delar.js` (ingår i `data/teori/build.js`) och committa
  `data/delar/` tillsammans med källan. Glöms det bygger
  `.github/workflows/bygg-delar.yml` om och committar någon minut efter pushen.
- **Mergekonflikt i `data/delar/`:** lös konflikten i källan och kör bygget
  om. Lös den aldrig för hand i delarna.
- **`TEORI[id]` i katalog.html finns bara för laddade avsnitt.** Behöver en vy
  ett annat avsnitts innehåll, lägg till det i `behov()`. Räcker en uppgift om
  det (finns det, har det en sammanfattning), lägg den i `data/delar/index.js`
  via byggskriptet. En rak uppslagning ger `undefined` utan felmeddelande.
- `sammanfattningar.html`, `slumpa-uppgifter.html`, `avsnitt.html` och den
  engelska katalogen laddar fortfarande de hela filerna.

## Versionsnummer på filerna (`window.__CB`)

Raden `window.__CB = …` i `<head>` ger `?v=` på sidans egna filer. Den är
tidpunkten då sajten senast publicerades (`document.lastModified`), samma på
alla sidor, så webbläsaren behåller filerna mellan sidorna tills något nytt
publicerats. **Skriv aldrig `Date.now()` där:** då hämtas allt om vid varje
sidladdning. Kopiera raden från `fysik1-densitet-app.html` till en ny sida.
Syns en ny ändring inte direkt efter en push: ladda om sidan (webbläsaren
får behålla själva HTML-filen i tio minuter).

## ⚠️ KRITISK: Bygg teori-bundle efter md-ändringar

`data/teori/*.md` läses INTE direkt — katalogen läser `data/teori/bundle.js`,
genererad av `data/teori/build.js`. **Efter varje ändring i en md-fil måste
du köra `node data/teori/build.js`** — annars ser sidan fortfarande gamla
texten. Vanlig fälla: man fixar en typografisk detalj, laddar om sidan,
ser fortfarande felet, och tror att fixet inte fungerade. Ingen
auto-reload; lägg det som rutin efter md-redigeringar.

## Tabeller i teorin: skriv dem som markdown, aldrig som rå HTML

En värdetabell eller ett teckenschema kan ha 6–8 kolumner, och KaTeX-celler
(`$x$`, `$f'(x)$`) bryter aldrig rad — på en telefon blir tabellen då bredare
än textspalten. Eftersom `.lab-article-body`/`.lab-block` har
`overflow-x: hidden` **klipptes de yttre kolumnerna bort helt** (partikel-
tabellen i `fy1-9.3` visade två av sju kolumner på en 390 px-skärm, och
resten gick inte att nå).

Därför lindar marked-renderarna i `katalog.html`, `avsnitt.html` och
`np.html` varje markdown-tabell i `<div class="lab-tabell">`, som scrollar i
sidled i sig själv i stället för att klippas (samma lösning som
`.katex-display` använder för breda displayformler). CSS:en ligger i
`styles-laborans.css` intill de övriga tabellreglerna: tätare celler under
560 px, och i en blockruta får scroll-rutan gå ända ut i rutans kant.

- **Skriv tabeller som markdown** (`| a | b |`), inte som rå `<table>` i
  md-filen — rå HTML går förbi renderaren och får ingen scroll-ruta.
- Lägger du in markdown-rendering på en NY sida: kopiera `marked.use({
  renderer: { table … } })` från `katalog.html`, annars klipps tabellerna
  där.
- Kontrollera breda tabeller i en skärmdump på 390 px: sista kolumnen ska
  gå att nå genom att dra i tabellen, och sidan får aldrig vågrät scroll.

## Härledningar i teorin: dropdown i formelrutan

**En härledning/ett bevis av en formel skrivs som ett `::: härledning`-block
NÄSTLAT INUTI formelns `::: formel`-block** — renderarna gör det då till en
hopfällbar dropdown (`<details>`) längst ned i formelrutan (mönstret infört
sajtbrett 2026-08-03, referens: `fy2-1.7.md`). Skapa ALDRIG en ny fristående
härledningsruta direkt före/efter en formelruta.

- Ordningen i md-filen: formelinnehåll (+ ev. `där`-lista och `::: figur`),
  blankrad, `::: härledning "Härledning — …"`, innehåll, `:::` (härledning),
  `:::` (formel) — två `:::` på raken.
- **Flera härledningar per formel är OK** (t.ex. serie- + parallellbevis) —
  de blir varsin dropdown-rad i källordning.
- Rubriken blir dropdownens etikett. Låt den inte ordagrant dubblera
  formelrubriken — skriv `"Härledning — <namn>"`/`"Bevis — <namn>"`.
- **Fristående `::: härledning` är fortsatt rätt** för rutor som inte härleder
  en formelruta: OBS/varningar, Kuriosa, Introduktion/Kom ihåg,
  GeoGebra-tips, resonemang utan formelruta (t.ex. `ma3c-3.4`, `ma3c-5.3`)
  — sådana ska INTE stoppas in i närmaste formelruta.
- Layoutkoden i `katalog.html` (`buildFormelLayouts`) flyttar alla
  `details.formel-harledning` sist i rutan — rör inte den ordningen.
- **Fristående dropdown utan formelruta: `::: förklaring "Förklaring —
  …"`** (infört 2026-09-17, referens: `fy2-1.2`). Samma `<details>`-
  dropdown som härledningen, men som egen persikafärgad ruta i flödet
  (`details.lab-forklaring`). Använd den för ett längre resonemang som
  fördjupar ett påstående utan att alla behöver läsa det (varför
  vridningspunkten får väljas fritt). Rubriken är dropdownens etikett;
  får ankare (`data-block`) som andra rutor, och en `&block=`-länk som
  pekar på den fäller ut den. I presentationsläget är den ett steg och
  visas hopfälld, precis som härledningen i formelrutan.
- **Kuriosa ligger alltid i en dropdown** (användarkrav 2026-12-10).
  Rutor av kuriosakaraktär (ordets ursprung, historia, roliga
  sidospår) tar annars för mycket plats i genomgången. Skriv dem som
  `::: kuriosa "Rubrik"`: renderarna gör dem till samma hopfällbara
  ruta som förklaringen (`details.lab-forklaring.lab-kuriosa`), med
  etiketten "Kuriosa: Rubrik". En fristående `::: härledning` vars
  rubrik börjar med "Kuriosa" fälls ihop på samma sätt. Ankarna
  (`kuriosa-N`, rubrikens slug) fungerar som förut, och en
  `&block=`-länk fäller ut rutan.

## ⚠️ KRITISK: En exempellösning i teorin ska ALLTID ha en pennlösning

**Varje `::: exempel` i `data/teori/*.md` som får en `::: textlosning` ska
också få en `::: handskrift`-scen — en animerad pennlösning.** Det räcker
alltså aldrig att skriva lösningen i text: eleven ska kunna se HUR den
skrivs, steg för steg, med penna på rutat papper (uttryckligt önskemål
2026-08-09). Gäller nya exempel såväl som gamla exempel som skrivs om, i
alla kurser.

Ordningen i md-filen är alltid:

```
::: exempel "Exempel — …"
hjälpmedel: utan   ← BARA matematik: utan | räknare | geogebra (se
                     .claude/hjalpmedel/KRITERIER.md), alltid direkt
                     efter öppningsraden
**frågestammen … a) …&emsp;&emsp;b) …**

::: figur          ← om uppgiften har en figur (frivilligt)
…
:::

::: handskrift
typ: <scennamn>
:::

::: textlosning
…
:::
:::
```

Så här bygger du scenen:

1. **Skriv layoutfunktionen i `handskrift.js`** (`layoutMittScennamn(cfg, F)`)
   och registrera namnet i `SCENES`-objektet längst ned i filen. Lägg
   funktionen bland scenerna för samma kurs/kapitel, i avsnittsordning.
2. **Följ reglerna i `handskrift.js` filhuvud** — de är många och
   uttryckliga (figur i grafit med värden och vektorer i blått, rubrik +
   formel, mätvärdesklammer DIREKT under formeln, insättning, aldrig
   avrundning i mellanled, rimlighetsbedömning i en bubbla före svarsraden,
   division med vågrätt streck, en tanke per led, blå båge från faktorn
   till varje term när en parentes utvecklas — produkttermen skrivs direkt
   efter sin båge; vid två parenteser ritas bågarna från den andra termen
   UNDERIFRÅN, `under: true` i `mkMultIn`, med målraden 3,1·F ned; och
   innan likadana termer slås ihop ringas de in i raden ovanför,
   `mkSamla`). **Bryts en faktor ut skrivs den öppnande parentesen
   först, `=9x(`, sedan termerna en i taget, och den stängande
   parentesen FÖRST med sista termen, `-2)`, aldrig i förväg med en
   tom lucka** (så gör man för hand, man vet inte hur lång parentesen
   blir; användarkrav 2026-09-10, REGEL "PARENTESEN STÄNGS SIST" i
   filhuvudet). **Läs filhuvudet innan
   du skriver en ny scen** — kopiera rytmen från en närliggande scen
   (`layoutParallax`, `layoutVinkeldiameter`, `layoutSchwarzschild`).
   **Kraftekvation i en cirkelrörelse?** Rita kraftsituationen intill
   ekvationen, med centripetalkraften FÖRST och STRECKAD (`T.dashArrow`)
   och bubblan som resonerar från dess riktning, se REGEL "KRAFTFIGUR
   VID VARJE KRAFTEKVATION I CIRKELRÖRELSE" i filhuvudet (referens:
   `layoutGungan`, `layoutVertikalcirkel`, `layoutHubble`).
3. **Saknas ett tecken i `GLYPHS`** ritas det inte alls men tar plats
   ("FÖRSTÄRKS" blev "FÖRST RKS"). Lägg då till glyfen som enstreckad
   handstil bland de andra (θ lades till 2026-08-09) — och granska den
   sida vid sida med den bokstav den kan förväxlas med.
3c. **Hela ekvationen skrivs om rad för rad.** Delar av en ekvation räknas
   inte ut i separata uträkningar som sedan sätts ihop ("(x+3ˣ)² = …" på
   en rad och "3ˣ(3ˣ+2x) = …" på en annan). Varje rad är hela ekvationen,
   omskriven ett steg: kvadraten utvecklas på plats, produkten
   multipliceras in på plats med bågar, minus framför parentesen tas bort
   med blått teckenbyte (användarkrav 2026-09-20, referens: NP Ma 2c VT
   2018 uppgift 4d). En regel som bara tillämpas i raden
   (kvadreringsregeln, konjugatregeln, logaritmlagen) poppar upp som blå
   not ovanför raden och försvinner när raden är klar (`regelNot` i
   `ma2c-vt2018-penna.js`). Noten skrivs med pennans egna glyfer, samma
   handstil som allt annat på arket, men tonar in på en gång i stället för
   att skrivas bokstav för bokstav (användarkrav 2026-09-20); exponenter
   med `^`-syntax, aldrig Unicode. Metodrubriker som ska stå kvar
   (pq-formeln, Pythagoras sats) skrivs som liten grå rubrik som förut.
3h. **Rubriker säger vad som görs och varför.** En grå rubrik över en rad
   skrivs så att en rättande lärare kan följa tankegången: "Löser ut y ur
   första ekvationen", "Samma linje kräver samma k", "Prövar Pythagoras
   sats", inte bara "Första ekvationen" eller "Samma k" (användarkrav
   2026-09-20). Rubriken är redovisning, inte etikett.
3i. **Minus före bråk.** Ett minustecken direkt före ett bråk smälte ihop med
   bråkstrecket (x = −p/2 lästes som x = p/2). Pennmotorn lägger nu
   automatiskt luft efter en sträng som slutar med minus; skriv `'x=−'`
   som egen sträng och bråket direkt efter (användarkrav 2026-09-20).
3g. **Potenser skrivs om ett steg i taget.** `x^(−1/2) = 1/3` →
   `1/x^(1/2) = 1/3` → `1/√x = 1/3` → `√x = 3`: en omskrivning per rad,
   aldrig direkt från negativ exponent till rottecken (användarkrav
   2026-09-20, referens: NP Ma 2c VT 2018 uppgift 7). Gäller pennlösning
   och textlösning.
3j. **En regelnot per klicksteg.** Tillämpas två regler på samma rad
   (konjugatregeln i ena ledet, kvadreringsregeln i det andra) blir det
   två klick: första regeln poppar upp och dess led skrivs, pennan
   stannar med noten kvar, och vid nästa klick tonar den ut, nästa regel
   tonar in och nästa led skrivs (användarkrav 2026-09-20, referens: NP
   Ma 2c VT 2018 uppgift 4b).
3v. **Den obekanta i nämnaren löses ut i två steg.** `sin 41° = 6,1/a`
   → (·a i båda led) → `a · sin 41° = 6,1` → (/sin 41° i båda led) →
   `a = 6,1/sin 41°`, aldrig direkt till `a = 6,1/sin 41°`
   (användarkrav 2026-12-18, referens `layoutHypotenusan`, `ma1c-6.2`
   exempel 2). En formel som skrivs om med ⟺ får samma mellanled:
   `E = h·c/λ ⟺ E·λ = h·c ⟺ λ = h·c/E`. Gäller pennlösning, textlösning,
   provens `steg` och övningarnas lösningar. `verify-handskrift.js` ger
   fel på hoppet; se REGEL "DEN OBEKANTA I NÄMNAREN" i filhuvudet.
3k. **Olikhetstecknet vänds: blå OBS-not.** Varje gång en olikhet
   multipliceras eller divideras med ett negativt tal poppar den blå
   regelnoten "OBS! Vänd olikhetstecknet!" upp till höger om raden där
   det vända tecknet skrivs, i båda redovisningslägena, och tonar ut vid
   nästa klick (användarkrav 2026-09-23, `regelNotT` +
   `OLIKHET_VAND_TEXT` i `handskrift.js`, referens: `ma1c-2.11`
   exempel 1b).
3l. **Koordinatsystemen följer papperets rutnät.** Origo och varje
   skalsteg ligger på en rutlinje (27 px), så att punkterna går att pricka
   in exakt. `mkAxes()` snäpper själv `ox`, `oy` och `u` till rutnätet
   (u blir ett helt antal rutor), så en scen behöver bara välja ett
   rimligt läge. Läser scenen sina egna `ox`/`oy`/`u` efter anropet ska
   den ta dem från `A.ox`/`A.oy`/`A.u` (användarkrav 2026-10-13,
   `ma1c-4.1` exempel 1c). Bygg aldrig ett eget axelkors bredvid.
3m. **Rita bara av det som behövs.** En graf eller figur som redan står i
   uppgiften ritas inte av i pennscenen när lösningen bara går ut på att
   avläsa eller bedöma den ("Vilken av graferna visar en
   proportionalitet?"). Avritningen tillför ingenting. Pennan ritar när
   ritandet är en del av lösningen: uppgiften ber om en graf, värden
   prickas in, hjälplinjer eller mått läggs till, eller figuren behövs för
   att resonemanget ska gå att följa (användarkrav 2026-10-14, referens:
   `layoutProportionalitet`, `ma1c-4.2` exempel 2).
3p. **Uppgiftens figur står färdig från början.** En graf, ett
   koordinatsystem eller en annan figur som redan är GIVEN i uppgiften
   ritas inte av pennan: den läggs i `forritad(T, function () { … })`
   (`HANDSKRIFT.verktyg.forritad` i prov- och övningsfilerna) och står på
   arket redan innan första klicket, utan något `T.stepEnd()` efter sig.
   Pennan ritar bara det lösningen själv tillför (ringar, trappsteg,
   hjälplinjer, kraftpilar, avläsningar, en graf som uppgiften ber om).
   Avläsningspunkter väljs bland dem som syns tydligt i uppgiftens figur,
   aldrig punkter som bara finns i en avritning (användarkrav 2026-10-16,
   referens `layoutLinjensekv` och `layoutRiktkoeff`, `ma1c-4.4`).
3q. **Insättning i formeln för k: ringa in, skriv, ett värde i taget.**
   Insättningen skrivs på samma rad som `k = (y₂ − y₁)/(x₂ − x₁)`, efter
   ett likhetstecken. Pennan ringar in *y*₂ i punktraden och skriver det
   värdet TILLSAMMANS med minustecknet efter (`3−`), ringar sedan in *y*₁
   och skriver det i stället för *y*₁ (`(−1)`), och gör likadant i
   nämnaren med *x*₂ och *x*₁ (användarkrav 2026-10-16, referens
   `layoutTvapunkter` och `layoutAvariabel`, `ma1c-4.5`). Punkterna står
   på en rad med *x*₁, *y*₁, *x*₂, *y*₂ i blått under koordinaterna.
3t. **⛔ Pennscenens graf är EXAKT uppgiftens graf.** En graf eller figur
   som återges i pennlösningen ska stämma punkt för punkt med uppgiftens
   figur: samma funktion, samma ändpunkter, samma tomma och ifyllda
   ringar, samma extrempunkter och axelskärningar. Räkna fram funktionen
   ur uppgiftens SVG (pathen i md- eller provfilen), skriv den i en
   kommentar i scenen och rita aldrig en kurva "som ser ungefär likadan
   ut". Granska pennscenens skärmdump SIDA VID SIDA med uppgiftens figur
   innan scenen räknas som klar, och läs om tankebubblorna mot den
   riktiga grafen (användarkrav 2026-11-09: i `ma1c-4.10` exempel 2
   ritade scenen en kulle från (−1, 0) med toppen i (0,5; 4), medan
   uppgiftens graf är y = 4 − x² med tom ring i (−1, 3)). Se REGEL
   "SAMMA GRAF SOM I UPPGIFTEN" i filhuvudet.
3v. **Fysik: varje deluppgift börjar med sin bokstav och sin formel.**
   Gäller fysikuppgifter. Har uppgiften deluppgifter skrivs "a)" ensam på en rad innan lösningen
   börjar, och "b)" likadant innan b). Sedan kommer formeln, sedan
   klammern, sedan insättningen. Formeln skrivs ut igen i varje
   deluppgift, även när den redan användes i a), så att eleven ser
   formeln i samma vy som värdena i klammern. En storhet som inte står
   direkt i uppgiften räknas ut i klammern med enheterna utskrivna
   (`n = 20 varv/cm · 25 cm = 500`), aldrig i en egen uträkning före
   formeln. En skiss som bara upprepar de givna värdena (en spole ritad
   som ringar med *n*, *l* och *I* utskrivna) ritas inte: värdena står
   redan i klammern (användarkrav 2026-12-07, referens
   `layoutSpolfalt`, `fy2-3.3` exempel 1). Se REGEL "DELUPPGIFTEN
   BÖRJAR MED SIN BOKSTAV OCH SIN FORMEL" i filhuvudet.
3u. **Integralgränserna står bredvid tecknet, aldrig på det.** Den övre
   gränsen står till höger om integraltecknets övre krok och den undre
   till höger om den nedre kroken (användarkrav 2026-11-17: "1" och "4"
   satt på krokarna i `ma4-3.2` exempel 1 och gjorde integralen
   svårläst). Skriv gränserna med `'∫_1^4'` eller `mkIntegral()`, som
   använder konstanterna `INT_SUP_X`/`INT_SUB_X` i `handskrift.js`. En
   egen hjälpare för bråk- eller flerteckensgränser räknar från
   tecknets BÖRJAN med samma tal. `verify-handskrift.js` ger fel när
   bläck nuddar integraltecknet. Se REGEL "INTEGRALGRÄNSERNA BREDVID
   TECKNET" i filhuvudet.
3v. **Understrykningen under svaret går aldrig igenom ett tecken.** Har
   svarsraden ett bråk, en undre gräns eller något annat som hänger under
   baslinjen (nämnaren i $-\dfrac{1}{3} \cdot e$, "x→2" under lim) läggs
   understrykningen under det: `T.underline(xe, y + 0.95 * F)`, och
   `lastBase` och nästa tankebubbla flyttas ned lika mycket (användarkrav
   2026-11-26: linjen gick genom trean i `fy1-9.6` exempel 4b, och samma
   fel fanns i `ma3c-3.5` och `ma3c-1.6`). `underlinePts()` märker
   understrykningen och `verify-handskrift.js` ger fel när bläck går
   igenom den. Se REGEL "UNDERSTRYKNINGEN UNDER BRÅKET" i filhuvudet.
3r. **En ekvation som skrivs om rad för rad börjar på samma x varje rad.**
   `−3 = 2 · 4 + m` och raden under, `−3 = 8 + m`, ska stå rakt under
   varandra. Tidigare stod kedjans första rad på `padL` och resten på
   `padL + 30` (som `mkEkvOp` använder som standard), så att raden under
   såg förskjuten ut (påpekat 2026-10-16, `ma1c-4.5` exempel 2, sedan
   rättat i alla scener). Lägg kedjans första rad på samma x som resten,
   oftast `padL + 30`. Indrag är bara rätt för en rad som FORTSÄTTER
   uttrycket ovanför och börjar med `=` eller `≈`. Rubriker och svarsrader
   står som förut på `padL`.
3n. **Skalvärdena står på sin plats och tonas bort när grafen ritas.** Ett
   tal på axeln flyttas aldrig i sidled eller nedåt för att gå fri från en
   graf som ritas senare: när koordinatsystemet ritas står varje tal där
   det ska stå. Går grafen sedan genom ett tal tonas talet bort just när
   grafen ritas (användarkrav 2026-10-14, referens: `layoutRitagraf`,
   `ma1c-4.3` exempel 1). Det sköts automatiskt av `tonaSkalvarden()` i
   `handskrift.js` för alla koordinatsystem som ritas med `mkAxes()`:
   streckade hjälplinjer och ringar tonar inte bort något, eftersom de
   pekar på talet. Se REGEL "SKALVÄRDEN PÅ SIN PLATS" i filhuvudet.
3o. **Grafen ritas i blått, axlarna i bläck.** `A.graphKM()` och
   `A.curve()` ritar blått som standard, och en kurva som byggs för hand
   får `color: BLUE` (användarkrav 2026-10-14). Undantag: när blått redan
   skiljer ut något på grafen (tangent, sekant, markerat intervall, en av
   två kurvor som jämförs) behåller grundkurvan bläcket. Se REGEL "GRAFEN
   RITAS I BLÅTT" i filhuvudet.
3m. **Räta linjer och axlar dras med linjal.** Koordinatsystemets axlar
   (`mkAxes().axes()` gör det själv; handritade axelkors använder
   `linjalStreck`/`linjalPil`, exporterade i `HANDSKRIFT.verktyg`) och
   varje rät linje eleven själv drar
   i lösningen (graf, hjälplinje, sekant, tangent) ritas så: linjalen läggs an mot
   punkterna, pennan drar linjen längs kanten och linjalen lyfts bort:
   `A.linjal(p0, p1, col)` / `A.linjalKM(k, m, col, x0, x1)` i
   `mkAxes()` (användarkrav 2026-10-14, referens `ma1c-4.1` exempel 1c).
   `rule()`/`graphKM()` utan linjal är bara för att rita av uppgiftens egen
   figur och för korta hjälpstreck (trappsteg, triangelsidor).
3d. **Roten ur båda led som egen rad.** `x² = 9` → `x = ±√9` → `x = ±3`,
   aldrig direkt till `±3` (användarkrav 2026-09-20). De svagaste eleverna
   ska kunna följa varje steg. Gäller pennlösning och textlösning;
   `verify-handskrift.js` ger fel på `'x=±3'` utan rotrad före.
3e. **Jämförelse med ringar.** När en likhet avläses genom att två delar
   jämförs (`(a − b)·lg 3 = 8·lg 3` ger `a − b = 8`) ringas de två
   delarna in med blåpennan innan slutsatsen skrivs, som vid en
   insättning (`substRings`/`fadeRings`, användarkrav 2026-09-20).
3f. **Svar inleds med stor bokstav.** `Svar: Till exempel a = 10 och b = 2`,
   `Svar: Nollställen`, `Svar: Cirka 1 760 personer` (användarkrav
   2026-09-20). En beteckning eller ett tal först i svaret behåller sitt
   skiftläge (`Svar: x = 9`). Gäller pennscener, provens `svar`/`delsvar`
   och teorins `::: textlosning`; `verify-handskrift.js` ger fel på
   `'Svar: '` följt av ett ord med liten bokstav.
3s. **Svarets andra rad börjar vid vänsterkanten.** Ryms svaret inte på
   en rad fortsätter det på nästa rad på `padL`, där "Svar:" börjar,
   aldrig indraget (`padL + 30`) och aldrig med ett hängande indrag
   under ordet efter "Svar:" (användarkrav 2026-10-17: "som kostar
   22 000 kr" stod indraget i `ma3b-2.2`, och sju svar till hade samma
   indrag). `verify-handskrift.js` ger fel på en indragen svarsrad.
3a. **Logaritmera båda led i två rader.** När en exponentialekvation
   löses med logaritmer skrivs först raden där båda led logaritmeras,
   `lg 8^x = lg 15`, som eget klicksteg, och först därefter raden där
   logaritmlagen flyttat ned exponenten, `x · lg 8 = lg 15` (användarkrav
   2026-09-20). Att hoppa direkt från `8^x = 15` till `x · lg 8 = lg 15`
   gömmer två steg i ett. Gäller pennlösningar OCH textlösningar
   (`::: textlosning`, provens `steg`); `verify-handskrift.js` ger fel
   på en pennrad `x·lg a = lg b` utan logaritmerad rad före.
3b. **Svarsraden till en deluppgift skrivs utan bokstav:** `Svar: nollställen`,
   aldrig `Svar a: nollställen` (användarkrav 2026-09-20). Raden står
   redan under sin deluppgift, så bokstaven är bara brus. Gäller alla
   pennscener, i teorin och i de nationella proven; `verify-handskrift.js`
   ger fel på `'Svar a:'` … `'Svar f:'`.
4. **Håll siffrorna identiska** i pennlösningen och `::: textlosning` —
   användaren växlar mellan dem med "Med penna"/"Som text", och olika
   avrundning i de två lägena läses som ett fel. Det är pennlösningens
   regler (inga avrundade mellanled, värdesiffror i sista steget) som
   gäller för BÅDA.
5. **Kör `node .claude/verify-handskrift.js <scennamn>`** — den mäter att
   allt bläck ligger på arket, att inget hamnar i inställningsrutans
   mobilzon, att tankebubblorna inte skymmer något och att inget tecken
   saknar glyf.
6. **Granska i skärmdump** (verifieraren fångar inte etiketter som ligger
   på linjer): mounta scenen i en liten testsida under `.shots/` med
   `HANDSKRIFT.mount(el, {typ:'…'}, {instant:true, stegvis:false})` och
   kontrollera figuren, bråkstrecken och att vinkelbågen landar på sina
   ben.
7. **MATTESCENER SOM LÖSER EKVATIONER ska stödja BÅDA
   redovisningslägena** — "Båda led" (operationen skrivs med blåpennan i
   båda led) och "Väggen" (lodrätt blått streck + operationen till höger
   om raden; elevens val i inställningsrutan, infört 2026-08-15). Läs
   EKVATIONSREDOVISNING i `handskrift.js` filhuvud: layoutfunktionen
   läser `cfg.vagg`, använder `T.vaggOp()` för väggstegen och sätter
   `ekvval: 1` i returobjektet. Kravet är SAMMA ANTAL klicksteg i båda
   lägena (positionen bevaras via stegindex vid växling). Väggen gäller
   term-/faktoroperationer (+, −, ·, /) — rotdragningar och
   upphöjningar skrivs likadant i båda lägena, och ryms inte väggen på
   raden (pilzonen!) får det steget behålla ledformen. **Gäller även
   fysiken** (användarkrav 2026-11-24): en fysikscen som löser en
   ekvation med en operation i båda led (multiplicera, subtrahera,
   dividera) ska ha samma val, med `cfg.vagg`, `mkEkvOp(T, vagg)` och
   `ekvval: 1`. Referens: `layoutTvaperiodtider` och
   `layoutAmplitudurfart` (fy2-2.A). Äldre fysikscener som bara har
   båda led byggs om när de ändå skrivs om. Omskrivningar med ⟺
   (lös ut en storhet ur en formel) är inga ekvationsoperationer och
   skrivs som förut. I fysikscener ritar `physTools.fracH` hela bråket
   i en färg, så divisionsraden i båda led skrivs med en egen hjälpare
   (`fracBla` i `mkKap2Avancerad`) som ger streck och nämnare i blått.
   `verify-handskrift.js` granskar båda lägena automatiskt, och
   ekvval-scener har en HÖGRE inställningsruta: inget bläck med x > 420
   får ligga ovanför y = 210 (i stället för 150).
   **Varje operation på båda led skrivs ALLTID ut i det valda läget**
   via `y = ekvOp(y, op, xw, ekvation)` (`mkEkvOp(T, vagg)`): i "Båda
   led" en egen rad med operationen i blått efter vardera ledet, i
   "Väggen" streck + operation. Ett enradigt `if (vagg) T.vaggOp(…)`
   utan båda led-rad är förbjudet (verifieraren ger fel), och en
   ekvationsoperation ringas aldrig in — ringar är för hopslagning och
   insättning. En ekvation skrivs alltid på EN rad: ryms den inte
   krymper helpern raden i stället för att bryta den. Se REGEL
   "EKVATIONSOPERATIONEN SKRIVS ALLTID UT" och "EN EKVATION SKRIVS PÅ EN RAD" i
   filhuvudet (felet hände 2026-09-07: 12x² ringades in i båda led i
   stället för att −12x² skrevs ut).
   **Väggarna ligger rakt under varandra** så långt det går (användarkrav
   2026-10-16, `ma1c-4.5` exempel 3): en vägg på en kortare rad flyttas
   åt höger till väggen på raden strax ovanför, i stället för att
   strecken bildar en trappa. Det sköts centralt av `vaggOp()` i
   `mathTools` (gäller alla scener, även prov och övningar) så länge
   operationen ryms före pilzonen; `opt.fri` stänger av det. Räknar en
   scen ut väggarnas x själv, välj hellre ETT gemensamt x för hela
   deluppgiften (den bredaste raden).
   **⛔ Väggen hamnar ALDRIG på bläck** (användarkrav 2026-10-17: "/20"
   skrevs rakt över "60" i `ma3b-2.2` exempel 3, sedan raden flyttats
   men väggens hårdkodade x stått kvar). Räkna väggens x ur raden som
   faktiskt står på arket, aldrig ur ett fast `padL + 360` eller en
   kortare variant av raden. `vaggOp()` flyttar själv väggen till höger
   om bläck på raden, och `verify-handskrift.js` ger fel om strecket
   eller operationen korsar bläck. **Ändras en rad som har en vägg,
   granska scenen i läget Väggen i skärmdump**, inte bara i Båda led.
   Se REGEL "VÄGGEN HAMNAR ALDRIG PÅ BLÄCK" i filhuvudet.

## Hjälpmedelsmarkering på varje matematikuppgift

**Varje övning och varje exempel i matematiken är markerad Utan räknare,
Med räknare, Med GeoGebra eller Med kalkylblad** (användarkrav 2026-12-02),
som en liten ikon högst upp vid uppgiften: en överkryssad räknare, en
räknare, en datorskärm med GeoGebras ellips eller ett rutnät med en
markerad cell (`hjalpmedel.js`, CSS `.hjalpmedel-ikon` i
`styles-laborans.css`).

- **Övningar**: `hjalpmedel: 'utan' | 'räknare' | 'geogebra' |
  'kalkylblad'` direkt efter `level:` i `data/ovningar.js` (alla
  `ma*`-avsnitt).
- **Exempel i teorin**: raden `hjälpmedel: utan` (eller `räknare`,
  `geogebra`, `kalkylblad`) direkt efter `::: exempel "…"` i `data/teori/ma*.md`.
  Renderarna i `katalog.html` och `avsnitt.html` gör om raden till ikonen
  i rubrikraden.
- **Kriterierna** är framtagna ur mönstren i de nationella proven
  (delprov B/C utan digitala verktyg, D med) och står i
  `.claude/hjalpmedel/KRITERIER.md`. Läs dem innan du markerar.
- **Nya uppgifter**: sätt markeringen själv, eller kör
  `node .claude/hjalpmedel/stampla.js`, som bara fyller i det som saknas
  (aldrig skriver över en handsatt markering), och granska förslaget.
- **Markeringen avgörs av vad som BEHÖVS för att lösa uppgiften, inte av
  vad den handlar om.** En kunskapsfråga om verktyget ("Hur skrivs talet
  7,5 när det matas in i GeoGebra?", "Vilket kommando faktoriserar ett
  polynom?", "Vad betyder skärningspunkten?") är Utan räknare (påpekat
  2026-12-02: 29 sådana övningar var markerade Med GeoGebra).
- **Med kalkylblad** är för de få uppgifter som löses genom att formler
  skrivs i celler och dras nedåt (sparande och lån år för år i Ma 1b/1c).
  Att tolka en formel som redan står i uppgiften är ingen
  kalkylbladsuppgift.
- Fysiken har ingen markering.

## Varje deluppgift avslutas med "Svar:"

**Varje lösning ska sluta med ett tydligt `**Svar:**`, och har uppgiften
deluppgifter får VARJE deluppgift sitt eget svar** (uttryckligt krav
2026-10-12). Det gäller även när lösningen visas som ett kalkylblad, en
tabell eller en simulering: att svaret "syns i bladet" räcker inte, och
en bisats som "Efter 8 år är behållningen 52 672,36 kr" mitt i
förklaringen är inget svar. Felet som utlöste regeln: Exempel 1 i
`ma1c-3.4` hade tre deluppgifter och inte ett enda "Svar:".

- Skriv `**Svar:** …` direkt efter deluppgiftens lösning, eller en
  gemensam svarsrad sist (`**Svar:** a) …&emsp;&emsp;b) …`).
- Undantag: bevis och ritningar ("Visa att", "Bevisa", "Härled", "Rita",
  "Konstruera"), där det inte finns något svar att ge.
  **En ritningsuppgift ("Rita", "Skissa", "Skugga", "Konstruera") slutar
  när figuren är klar: ingen "Svar:"-rad, varken i pennscenen, i
  textlösningen eller i provens `svar`/`delsvar`** (användarkrav
  2026-10-13; "Svar: y = 500 + 400x" efter grafen i `ma1c-4.1` exempel 1c
  var en övertolkning av regeln). En ritningsuppgift i proven får
  `svar: ''`, och då visar `np.html` ingen svarsruta.
- Gäller teorins exempel, övningarnas lösningar, pennscenerna och de
  nationella provens lösningar. Svarsraden följer reglerna 3b och 3f
  under pennlösningarna (ingen bokstav i "Svar:", stor bokstav efter).
- `node .claude/verify-svar.js` granskar teorins exempel. Listan
  `UNDANTAG` i skriptet är arvsskulden från 2026-10-12 och ska bara krympa.

## Varje exempel och deluppgift ska tillföra något nytt

**Lägg aldrig till ett exempel eller en deluppgift som bara upprepar det
som redan visats i ett tidigare exempel i genomgången** (uttryckligt krav
2026-11-12). Exempel 3 i `ma1c-4.12` hade ett b) där eleven skulle
beräkna $f(6)$, men att räkna ut ett funktionsvärde fanns redan i
exempel 1a. Deluppgiften gjorde bara exemplet längre, och den togs bort.

- Fråga för varje exempel och varje deluppgift: vad lär sig eleven här som
  de tidigare exemplen inte redan visat? Ett nytt moment, en ny metod, ett
  nytt fall (udda i stället för jämn exponent, negativt högerled) eller en
  svårare variant räknas som nytt. Samma räkning med andra tal räknas inte.
- Är svaret "ingenting": stryk deluppgiften, eller byt den mot något som
  tillför. Det gäller också när du skriver om ett äldre exempel.
- Övningarna är något annat: där är upprepning med nya tal meningen (se
  `OVNINGAR.md`). Regeln gäller genomgångens exempel, inklusive
  pennlösningar och textlösningar, och provens genomgångar av exempel.

## Pennlösningar till övningarna (`penna:` i data/ovningar.js)

En övning kan få samma animerade pennlösning som teorins exempel (infört
2026-10-09, första avsnitt: `fy1-3.6`). Övningen får fältet
`penna: 'ov-<avsnitt>-u<nr>'` (numret = övningens plats i listan), och
scenen registreras med `HANDSKRIFT.registrera` i
`data/ovningar-penna/<avsnitt>.js`, en fil per avsnitt. Katalogen laddar
filen först när ett lösningsförslag i avsnittet öppnas och visar då växeln
"Med penna"/"Som text" (`Ovning`/`OvningPenna` i `katalog.html`).

- Alla regler för pennscener gäller (handskrift.js filhuvud), och
  **siffrorna ska vara identiska** med övningens textlösning. Skriv om
  textlösningen när den avrundar i mellanled.
- `node .claude/verify-handskrift.js` laddar filerna och granskar
  `ov-`-scenerna automatiskt. Kör även `verify-rakning.js <avsnitt>`.
- Granska figurerna i skärmdump: en testsida under `.shots/` som laddar
  `handskrift.js` + scenfilen och monterar med `{instant:true, stegvis:false}`.

## Polynomdivision ställs alltid upp som en trappa

**Varje polynomdivision på sajten, i teori, exempel, pennlösningar, övningar
och lösningsförslag, redovisas på samma sätt** (lärarens egen uppställning,
fotograferad steg för steg 2026-10-06). Referens: `layoutPolynomdivision` i
`handskrift.js` och Exempel 4 i `ma4-4.4`.

1. Täljaren skrivs först. Sedan ritas trappan: ett streck ovanför täljaren,
   ett lodrätt streck vid dess högra ände och ett streck under nämnaren, som
   står i trappsteget till höger om täljaren.
2. Kvoten byggs term för term **ovanför** strecket, med början ovanför
   täljarens första term.
3. **Innan en term skrivs i kvoten ringas först nämnarens *x* och sedan
   radens första term in med blåpennan** (de två som delas). Ringarna tonar
   ut i nästa steg (`ringaIn` + `fadeRings`).
4. Produkten skrivs under termerna med samma grad, och i nästa steg får den
   en parentes med minus framför: `−(x³ − 2x²)`. Hela produkten dras bort.
5. Ett streck under raden, och under strecket skrivs **hela** det som blir
   kvar (`6x² − 7x − 10`), inte bara nästa term.
6. När resten är skriven ringas kvoten in.

I text (KaTeX) görs samma uppställning med en `array{l}`, `\overline` +
`\rule` + `\underline` för trappan och `\phantom` för kolumnerna. Kopiera
mallen från `ma4-4.4.md` (eller lösningarna till `ma4-2.13` i
`data/ovningar.js`), i stället för att bygga en egen. Skriv aldrig bara
"polynomdivision ger kvoten …" i en lösning utan att visa divisionen.

## ⚠️ KRITISK: Uppdateringskedja när teoriinnehåll ändras

**En ändring i en teorigenomgång (`data/teori/*.md`) är ALDRIG klar med bara
md-filen.** Övningar, exit tickets och uppläsning bygger alla på genomgångens
innehåll — ändras teorin utan att de följer med testar/uppläser sajten stoff
som inte längre finns. Gå därför igenom hela kedjan i samma arbetspass, varje
gång innehåll skrivs om, läggs till, tas bort eller byter titel (gäller även
när en genomgång byggs om från en ny PDF i `Genomgångar/`):

1. **Teori-bundle**: `node data/teori/build.js` (se avsnittet ovan).
2. **Övningar** — `data/ovningar.js`, nyckel = teori-id (t.ex. `'fy2-1.2'`).
   Uppgifterna ska spegla det NYA innehållet (minst 7 Grund + 7 Mellan + 7 Avancerad,
   kalibrerade mot nationella prov, fler går alltid bra, se
   `OVNINGAR.md`); ta bort/ersätt uppgifter som testar borttaget stoff.
   Blanda flervalsalternativen och kör `node .claude/verify-ovningar-flerval.js`.
   Välj svarsfält efter frågan (alla värden → `values`, par → `tupler`,
   intervall → `olikhet`) och kör `node .claude/verify-svarsfalt.js`.
   **I matematiken får varje ny eller omskriven uppgift sin hjälpmedels-
   markering när den skrivs** (`hjalpmedel: 'utan' | 'räknare' |
   'geogebra'` efter `level:`), avgjord efter
   `.claude/hjalpmedel/KRITERIER.md`: vad kräver just den här uppgiften,
   och i vilket delprov hade den stått på ett nationellt prov? Ändras
   talen eller frågan i en befintlig uppgift ska markeringen prövas om.
   Lämna den aldrig åt `stampla.js`, som bara är en reserv för det som
   glömts. Kör `node .claude/verify-hjalpmedel.js`.
3. **Exit tickets** — `data/exittickets.js`, samma id. Frågorna ska förhöra
   det nya innehållet. Kör `node .claude/verify-exittickets.js`.
3b. **Pennlösningar** — varje nytt eller omskrivet `::: exempel` med
   `::: textlosning` ska ha en `::: handskrift`-scen (se avsnittet ovan).
   Kör `node .claude/verify-handskrift.js`. Ett nytt eller omskrivet
   exempel i matematiken får dessutom raden `hjälpmedel: …` direkt efter
   `::: exempel "…"`, avgjord på samma sätt som övningarnas (steg 2).
4. **Uppläsning (TTS)** — ⛔ **borttagen från sajten 2026-10-05 och PAUSAD**
   (se Kommandon):
   generera inget nytt ljud och committa inga ljudkedje-artefakter;
   ljudet löses separat. (Normalt: `node data/tts/build-manus.js` +
   `python data/tts/generate-audio.py`, dev-server på port 8000 krävs.)
5. **Simuleringar + katalog** — grep på avsnittets ämnesord i
   `data/katalog.js`, `index.html` och `fysikN-*.html`: stämmer beteckningar,
   formler och beskrivningar fortfarande med den nya genomgången?
6. **Angränsande teoriavsnitt** — grep i `data/teori/` efter hänvisningar
   till avsnittet ("förra avsnittet", gamla titeln, begrepp som flyttats).
7. **Verifierare före commit**: `node .claude/verify-figur-bounds.js` och
   `node .claude/verify-no-white-outline.js` om figurer ändrats,
   `node .claude/verify-brak.js` och `node .claude/verify-formelklipp.js`
   om formler ändrats, `node .claude/verify-hjalpmedel.js` om en
   matematikövning eller ett matematikexempel lagts till eller ändrats.

## ⚠️ KRITISK: Matematik nivå 1b delar innehåll med nivå 1c

**Matematik nivå 1b är en HÄRLEDD kurs — nästan alla genomgångar är
identiska med nivå 1c och lagras bara EN gång, i ma1c-filerna.** Kursen
byggs programmatiskt av `MA1B_SPEC` i slutet av `data/katalog.js`, som
också genererar aliaskartan `window.MA1B_ALIAS` (`ma1b-id → ma1c-id`,
t.ex. `ma1b-4.6 → ma1c-4.8` — numreringen SKILJER sig där avsnitt
tagits bort eller lagts till). Sidorna (`katalog.html`) speglar teori,
övningar, exit tickets och visualiseringar via kartan vid sidladdning.

- **Ändra ALDRIG ett delat avsnitt "för 1b"** — en ändring i ma1c-filen
  (md, övningar, exit tickets, visualisering, pennlösning) slår
  automatiskt igenom i 1b. Det är hela poängen: inget dubbelarbete.
- **Skapa ALDRIG poster med ma1b-id** i `data/ovningar.js`/
  `data/exittickets.js`/`data/teori/` för ett avsnitt som finns i
  aliaskartan — `verify-exittickets.js` ger DUBBLETT-fel.
- **Egna 1b-filer finns bara för:** `ma1b-3.4` (KPI och index),
  `ma1b-5.1` (Tolka och granska tabeller och diagram) samt
  sammanfattningarna `ma1b-3.S`, `ma1b-4.S`, `ma1b-5.S` (kapitlen
  skiljer sig där). Dessa underhålls som vanligt under sina ma1b-id.
- **Sammanfattningarna är det enda manuella synkstället:** ändras
  gemensamt kapitelinnehåll i `ma1c-3.S`/`4.S`/`5.S` ska samma ändring
  göras i ma1b-versionen (en kommentar i filerna påminner).
- **Skillnaderna mot 1c** (styrs helt av `MA1B_SPEC`): kapitel 6
  (Trigonometri + vektorer) och 1c-avsnitten 4.6 (Parallella och
  vertikala linjer samt allmän form) och 4.7 (Vinkelräta linjer, fördjupning)
  ingår inte; 3.4 KPI och index samt
  5.1 Tolka och granska tabeller och diagram är egna 1b-avsnitt;
  efterföljande avsnitt är omnumrerade.
- **Nytt/borttaget avsnitt i 1b?** Redigera ENDAST `MA1B_SPEC` (ordning,
  `fran:`-nummer, egna avsnitt) — numrering och aliaskartan räknas om
  automatiskt. Lägger 1c till ett nytt avsnitt i kapitel 3–5 måste det
  manuellt läggas in i spec-listan (kapitel 1–2 använder `'alla'` och
  följer med av sig självt).

**Matematik nivå 2b är på samma sätt HÄRLEDD ur nivå 2c** (`MA2B_SPEC` +
`window.MA2B_ALIAS` i `data/katalog.js`, infört 2026-08-30). Alla regler
ovan gäller likadant, med 2b:s egna fakta:

- **Skillnaderna mot 2c**: "Rotekvationer" (ma2c-2.8) och "Logaritmer med
  andra baser" (ma2c-5.6) ingår inte — båda ligger sist i sina kapitel, så
  ingen omnumrering sker och aliaskartan är identitetsmappad
  (`ma2b-X.Y → ma2c-X.Y`). Inga egna 2b-avsnitt finns.
- **Egna 2b-filer finns bara för** sammanfattningarna `ma2b-2.S` och
  `ma2b-5.S` (utan de strukna momenten) — de synkas manuellt mot
  `ma2c-2.S`/`5.S` när gemensamt innehåll ändras (kommentar i filerna
  påminner). 2c-avsnitt som ska hållas UTANFÖR 2b: nämn aldrig
  rotekvationer eller andra baser i de delade kapitel 2-/5-avsnitten utan
  att tänka på att 2b-elever också läser dem.
- **2b i spec-listan**: kapitel 2 och 5 räknar upp sina avsnitt manuellt
  (nya 2c-avsnitt där måste läggas in för hand); kapitel 1, 3, 4 och 6
  använder `'alla'`. En spec-post med `fran:` kan i 2b även skriva över
  `description`/`keywords` (används för 2.S, vars 2c-beskrivning nämner
  rotekvationer).

**Matematik fortsättning nivå 1b (Ma3b, kurskod `ma3b`) är på samma sätt
HÄRLEDD ur Matematik fortsättning nivå 1c (`ma3c`)** (`MA3B_SPEC` +
`window.MA3B_ALIAS` i `data/katalog.js`, infört 2026-10-17). Alla regler
ovan gäller likadant, med 3b:s egna fakta:

- **Skillnaderna mot 3c** följer ämnesplanen för Gy25: nivå 1b har "Metoder
  för linjär optimering" och "Begreppet geometrisk summa" i stället för
  1c:s absolutbelopp och trigonometri (samma skillnad som mellan Origo 3b
  och Origo 3c). Kapitel 1, 3, 4 och 5 delas rakt av (`'alla'`).
- **Egna 3b-avsnitt** (egen md, egna övningar och exit tickets under
  ma3b-id): `ma3b-2.1` Olikheter och system av olikheter, `ma3b-2.2`
  Linjär optimering, `ma3b-2.7` Kontinuitet och deriverbarhet (ma3c-2.5
  utan absolutbelopp, scenen `deriverbarhet` delas), hela kapitel 6
  Geometrisk summa (`ma3b-6.1`–`6.5` och `6.S`) samt sammanfattningen
  `ma3b-2.S`. Kapitel 2 heter "Linjär optimering och derivatan" i 3b.
- **Manuella synkställen:** ändras kontinuitet/deriverbarhet i `ma3c-2.5`
  (teori eller övning 3, 5, 6) ska `ma3b-2.7` följa med, och ändras
  gemensamt innehåll i `ma3c-2.S` ska `ma3b-2.S` följa med (kommentarer i
  filerna påminner).
- **Spec-formatet har två tillägg** för kapitel: `namn:` (kapitlets namn i
  3b när det skiljer sig från källkapitlets) och `kapitel: null` för ett
  helt eget kapitel utan källa i 3c.
- Nämn aldrig absolutbelopp eller trigonometri i de delade kapitel 1–5 utan
  att tänka på att 3b-elever också läser dem.

## Matematik nivå 1a: egen kurs med programvarianter

**Matematik nivå 1a (kurskod `ma1a`) är en EGEN kurs för yrkesprogrammen**,
lanserad 2026-12-09. Den är inte härledd som 1b, 2b och 3b: genomgångarna
ligger i egna filer (`data/teori/ma1a-*.md`), eftersom nivån är lägre och
nästan varje tillämpningsuppgift finns i en variant per yrkesprogram.
Planen, tekniken och lärdomarna från bygget står i `.claude/ma1a/PLAN.md`;
läs den innan du ändrar något i kursen.

- **Tolv program plus en grundvariant** (`standard`), listade i
  `data/program-1a.js` (`window.MA1A_PROGRAM`). Eleven väljer program i
  raden "Uppgifterna visas för" överst i kursen eller i växeln vid en
  uppgift. Valet sparas i `localStorage` (`ma1aProgram`) och kan sättas med
  `?program=bygg` i adressen, så att en lärare kan dela länkar till sin
  klass. Ett programbyte laddar om sidan.
- **Teorin**: ett `::: variant <program>`-block per program inuti
  `::: exempel`, med frågestam, `::: handskrift` och `::: textlosning`.
  Rubriken är gemensam och programneutral.
- **Övningar**: fältet `varianter: { bygg: { question, answer, solution }, … }`
  i `data/ovningar.js`. Toppnivåns fält är grundvarianten; en variant
  ärver allt den inte själv anger. Slumpa uppgifter visar
  grundvarianten.
- **Pennlösningarna** bor i `data/ma1a-penna.js`: en layoutfunktion per
  exempel och en tabell med variantens texter och tal (`variant(tabell, cfg)`).
  Siffrorna i tabellen och textlösningen ska vara desamma i varje variant.
- **Varianterna ska vara verklighetstrogna yrkesuppgifter**, med tal och
  situationer som stämmer i det yrket. Generera dem med ett skript ur en
  tabell, så att text, penna och facit får samma tal.
- **Verifierare**: `node .claude/verify-varianter.js` (alla program finns,
  samma nivå och hjälpmedel, inga dubbletter av grundvarianten).
  verify-handskrift, verify-rakning och de övriga granskar varje variant.
- **Ett avsnitt delas med 1c bara när det passar rakt av** (`{ fran:
  'ma1c-1.11' }` i katalogen, aliaset i `window.MA1A_ALIAS`). Redigera
  aldrig ett delat avsnitt "för 1a".
- **NP Ma 1a VT 2022** (`data/np/ma1a-vt2022.js`) härleder de uppgifter som
  är desamma som i Ma 1c och Ma 1b VT 2022 ur källproven (KARTA). Rätta en
  delad uppgift i källprovets fil.
- `avsnitt.html` tar bara emot fysikens id:n; matematikens avsnitt nås
  genom `katalog.html?id=…`.

## Matematik nivå 2a: egen kurs med samma programvarianter som 1a

**Matematik nivå 2a (kurskod `ma2a`) är en EGEN kurs för yrkesprogrammen**,
lanserad 2026-12-15. Allt i avsnittet ovan om programvarianter,
pennlösningar och verifierare gäller även här; programvalet är gemensamt
med nivå 1a. Planen och tekniken står i `.claude/ma2a/PLAN.md`; läs den
innan du ändrar något i kursen. Det som är eget för 2a:

- **Genomgångarna** ligger i `data/teori/ma2a-*.md` och pennscenerna i
  `data/ma2a-penna.js`. Inget avsnitt delas med en annan kurs i dag
  (`window.MA2A_ALIAS` är tom).
- **Programvarianter bara där det är naturligt med en tillämpning**
  (användarkrav 2026-12-13). Ren algebra har inga varianter.
- **Logaritmer ingår inte i 2a.** Exponentialekvationer löses grafiskt, med
  prövning eller i GeoGebra. Använd aldrig logaritmer i en 2a-lösning
  (Napier i historikavsnittet 6.4 är enda omnämnandet).
- **NP Ma 2a VT 2022** (`data/np/ma2a-vt2022.js`) hämtar de 15 uppgifter som
  är desamma som i Ma 2c eller Ma 2b VT 2022 ur källproven (KARTA). Rätta en
  delad uppgift i källprovets fil.

## ⚠️ Kraftmomentet delas mellan Fysik nivå 2 och Fysik nivå 1

Med Gy25 flyttade kraftmomentet till Fysik nivå 1, men elever som läser den
gamla kursen Fysik 2 behöver det kvar där. Avsnitten fy2-1.1 (Kraftmoment),
fy2-1.2 (Mer kraftmoment) och fy2-1.3 (Stabilitet, fördjupning) visas därför
ÄVEN som fy1-3.11–3.13 i Fysik nivå 1, kapitel Krafter (infört 2026-10-01
efter ett lärarmejl). Samma mekanism som Matematik 1b/1c: `DELADE` +
`window.FY1_ALIAS` sist i `data/katalog.js`.

- **Redigera alltid fy2-filerna** (md, övningar, exit tickets,
  pennlösningar). Skapa aldrig egna poster under fy1-3.11/3.12/3.13 —
  `verify-exittickets.js` ger DUBBLETT-fel.
- Fältet `delad` på katalogposten gör att `section-nav.js` hoppar över
  kopian (simuleringssidan pekar på nivå 2-avsnittet) och att sökrutan bara
  ger kopian en teorirad, ingen dubblerad simuleringsrad.
- Ett nytt avsnitt i fy1 kapitel 3 läggs FÖRE de delade (eller så numreras
  de om): de räknas fram som "sista numret + 1", så ett nytt 3.11 skulle
  flytta kraftmomentet till 3.12 och bryta gamla länkar till fy1-3.11.
- `fy1-3.S` (sammanfattningen) och enhetskollen fy1-3 täcker ännu inte
  kraftmomentet.

## ⚠️ Fysik nivå 2 kapitel 3: visat nummer och fast id skiljer sig åt

Ordningen i kapitlet ändrades 2026-12-27: cirkelbanan bröts ut ur 3.4 till
ett eget avsnitt, och masspektrometern flyttades fram. **Avsnittens id
ändrades inte**, för annars hade gamla länkar (YouTube, sociala medier,
nyhetsbrev, Google, lärares planeringar) lett till fel avsnitt.

| Visas som | id och filnamn | Avsnitt |
|---|---|---|
| 3.4 | `fy2-3.4` | Laddade partiklar i magnetfält |
| 3.5 | `fy2-3.15` | Cirkelbana i magnetfält |
| 3.6 | `fy2-3.12` | Hastighetsväljare och masspektrometer |
| 3.7–3.13 | `fy2-3.5`–`fy2-3.11` | Strömförande ledare … Transformator |
| 3.14 | `fy2-3.13` | Virvelströmmar |
| 3.15 | `fy2-3.14` | Magnetfältsmätare och Halleffekt |

- `num` i `data/katalog.js` är det fasta id:t, `visas` är numret som skrivs
  ut. **Skriv ut `visas || num`, bygg id och adresser med `num`.**
- Säger användaren "3.7" om det här kapitlet menas numret på sajten, alltså
  `fy2-3.5`. Slå upp i tabellen innan du öppnar en fil, och fråga vid
  tveksamhet.
- Skriv aldrig ett avsnittsnummer i löptext för kapitlet. Länka med titeln.

## ⚠️ KRITISK: Navigation i ALLA HTML-filer

**Varje HTML-simulering MÅSTE innehålla:**

1. I `<head>`: `<link rel="stylesheet" href="styles.css">`

2. Direkt efter `<body>`:
```html
<nav class="navbar">
    <div class="nav-container">
        <a href="index.html" class="logo">
            <span class="logo-icon">⚛️</span>
            <span class="logo-text">Fysiklabbet</span>
        </a>
        <ul class="nav-menu">
            <li><a href="index.html" class="nav-link">Hem</a></li>
            <li><a href="fysik1.html" class="nav-link active">Fysik 1</a></li>
            <li><a href="fysik2.html" class="nav-link">Fysik 2</a></li>
            <li><a href="om.html" class="nav-link">Om</a></li>
        </ul>
    </div>
</nav>
```

3. **Uppdatera** `.claude/verify-navigation.js` — lägg till filnamnet i `HTML_FILES_TO_CHECK`

4. Direkt före `</body>`:
```html
<script src="feedback.js" defer></script>
<script src="sim-dock.js" defer></script>
```
   (feedback-widget + hopfällbar verktygsdock på mobil — se
   "Mobil (≤600px)" nedan. Båda ska finnas i ALLA simuleringar.)

## ⚠️ KRITISK: Synka beteckningar och kurs med teorigenomgången

**Innan du skapar (eller ändrar) en simulering MÅSTE du läsa motsvarande
teorigenomgång i `data/teori/*.md` och använda EXAKT samma beteckningar,
enheter och formelskrivning.** Simuleringen, katalogen och övningarna ska
spegla genomgången — inte en egen variant. Detta är ett ÅTERKOMMANDE fel:
en sim byggdes med egna beteckningar som inte stämde med elevernas
genomgång, vilket förvirrar.

**Originalgenomgångarna finns som PDF i `Genomgångar/Fysik 1/` och
`Genomgångar/Fysik 2/`.** När du bygger figurer (eller simuleringar) ska du
öppna motsvarande PDF (läs med Read, `pages`-param) och **efterlikna dess
figurer** — perspektiv, vilka objekt som ritas, etiketter. Kapitelnumren i
PDF-filnamnen skiljer sig från md-filerna → mappa via `title:`, inte numret
(ex: md `fy1-3.2` "Newtons andra lag" = PDF `Fy 1 4.02 Newtons andra
lag.pdf`). Projektet att ersätta `::: bild`-platshållare med riktiga
inline-SVG-figurer styrs av `.claude/figurer-plan.md`.

Gör så här, varje gång:

1. **Hitta avsnittet.** Sök i `data/teori/` efter ämnet (t.ex.
   `grep -rin "kraftmoment" data/teori/`). Filnamnet avslöjar kursen:
   `fy1-*.md` → Fysik 1, `fy2-*.md` → Fysik 2. **Lägg simuleringen i samma
   kurs som genomgången** (filnamn `fysikN-…`, breadcrumb, katalog-`#fyN`,
   och länka den i rätt katalog-avsnitt i `data/katalog.js`). Ett ämne du
   tror är Fysik 1 kan ligga i Fysik 2 i denna kursplan — kontrollera
   alltid, gissa aldrig.
2. **Kopiera beteckningarna exakt.** Variabelbokstäver, index och enheter
   ska vara identiska med genomgången. Exempel som redan bitit:
   - Hävarm betecknas **`l`** (kursiv), aldrig `r`. Kraftmoment: `M = F · l`.
   - Enheten skrivs som i genomgången (t.ex. **`Nm`**, inte `N·m`, för
     kraftmoment).
   - Krafter följer master-konventionen (`F_G` med stort G osv.).
3. **Spegla formeln.** Samma uppställning (`M = F · l`), samma ord-etiketter
   och samma enhetsskrivning i formelkort, scen-etiketter, avläsningar,
   katalogtext och uppdateringsrutan.
4. **Vid minsta avvikelse mellan din sim och genomgången → rätta sim:en**,
   inte genomgången (om inte användaren uttryckligen ber om motsatsen).

## Interaktiva grafer i teorin (`::: graf`)

**REGEL: När en teorigenomgång handlar om hur en eller flera parametrar
formar en graf ska du bädda in en interaktiv grafritare (`::: graf`) direkt
i genomgången — inte bara en statisk figur.** Eleven/läraren ska kunna dra i
glidare (eller skriva i sifferfält) och se grafen ändras live. Det gäller
`::: graf` för alla kurser (matematik och fysik) och ska ske **automatiskt**
när nya graf-tunga avsnitt läggs in.

**Bädda in när avsnittet bygger på "parameter → grafens utseende", t.ex.:**
- räta linjer (`y = kx + m` — lutning och m-värde),
- proportionalitet (`y = kx`),
- andragradsfunktioner/parabler (`y = ax² + bx + c`),
- exponential- och potensfunktioner (`y = C·a^x`, `y = C·x^n`),
- trigonometriska funktioner (amplitud, period, fasförskjutning),
- fysik-samband som ritas som graf (v–t, s–t, sönderfall, svängningar).

**Hoppa över när** avsnittet inte handlar om en parametriserad graf (ren
räkning, definitioner, geometri utan funktionsgraf).

### Syntax

Blocket skrivs i `.md`-filen och byggs av `graf.js`
(`window.FYSIKGRAF.mountAll`), som kopplas in efter render i både
`katalog.html`, `avsnitt.html` och presentationsläget:

```
::: graf
titel: y = kx + m
uttryck: k*x + m
ekvation: y = {k}x + {m}
lutningstriangel: ja
k: -2, -5, 5, 0.5
m: 3, -10, 10, 1
x: -6, 6
y: -6, 6
:::
```

- `titel:` — KaTeX-etikett ovanför grafen (valfritt; `$` behövs ej, hela
  raden tolkas som matte så variabler blir kursiva).
- `uttryck:` — **obligatoriskt.** Maskin-uttrycket i `x` och parametrarna,
  med `.` som decimaltecken. Stöder `+ - * / ^`, parenteser, unärt minus och
  funktionerna `sin cos tan asin acos atan sqrt abs exp ln log sign` samt
  konstanterna `pi` och `e`. (`·` och `−` tolereras och normaliseras.)
- `ekvation:` — KaTeX-mall med `{param}`-platshållare. Visas under grafen
  **med aktuella värden insatta, live** (blå som kurvan). Städas automatiskt:
  `+ -3` → `- 3`, `1x` → `x`, `1 \cdot` → bort, `0x + 3` → `3`, `+ 0` tas
  bort. **Använd nästan alltid detta** — kopplingen "allmän form ovanför,
  konkret ekvation under" är kärnpedagogiken. (Utan `ekvation:` visas i
  stället värde-chips.) **Parameter i exponent:** skriv dubbla klamrar,
  `x^{{a}}` — substitutionen konsumerar de inre (`{a}` → `2`) och de yttre
  blir KaTeX-exponentens klamrar (`x^{2}`), vilket krävs för fleteckens-
  värden som `-1` och `0{,}5`.
- `lutningstriangel: ja` — streckat "trappsteg" från y-skärningen: 1 steg åt
  höger, Δy steg upp/ner (för räta linjer = `k`), med etiketter. Får
  automatiskt en kryssruta "Visa trappsteget" i widgetens footer. Använd på
  avsnitt om räta linjer/lutning.
- `<param>:` — en glidare per parameter: `värde, min, max[, steg]`. Utan
  fjärde värdet gissas ett rimligt steg. Parameternamnen måste matcha dem i
  `uttryck:`.
- `x:` / `y:` — STARTfönster `min, max` (valfritt, standard `-6, 6`; det
  ger stödlinjer för varje heltalssteg i startläget — behåll den storleks-
  ordningen om inte kurvan kräver annat).
  Rutnätet är ALLTID symmetriskt (1 enhet i x-led = 1 enhet i y-led,
  kvadratiska rutor), så skalan sätts så att BÅDA intervallen ryms — den
  rymligare riktningen får luft. Panorering (dra i rutnätet, touch/pinch)
  och zoom (mushjul över rutnätet, +/−-knappar) är inbyggt; användaren kan
  alltid flytta vyn själv, så fönstret behöver bara vara en rimlig start.

**Konventioner:** parameternamn med **en bokstav** (`k`, `m`, `a`, `b`, `c`,
`A`, `T`) speglar genomgångens beteckningar exakt (samma synk-regel som för
simuleringar). Låt en parameters default matcha ett exempel som redan står i
avsnittet, så eleven kan "spela upp" exemplet i verktyget. Widgeten ritar
själv koordinatsystem i papperstemat (ink-axlar med pilspetsar, blå kurva,
röd prick i `y`-skärningen) — du behöver inte rita någon SVG.

**Byggkedja:** `::: graf`-block skyddas i `data/teori/build.js` (rörs ej av
NBSP/term-transformer) och hoppas över av uppläsningen (config läses aldrig
upp). Efter att du lagt in ett block: kör `node data/teori/build.js` som
vanligt. Ingen TTS-omgenerering behövs för själva grafen (den ger ingen
uppläsningstext), men omgivande brödtext följer den vanliga
uppdateringskedjan.

## Minisimuleringar i teorin (`::: minisim`)

En **minisimulering** är en liten inbäddad interaktiv demo direkt i ett
teoriavsnitt — ett superlättillgängligt sätt att se/testa ett fysikaliskt
koncept utan att lämna genomgången (enklare än de fristående
simuleringssidorna). Passar särskilt för att göra `::: demo`-rutornas
klassrumsdemonstrationer körbara virtuellt. Motorn bor i `minisim.js`
(`window.FYSIKMINISIM.mountAll`), vanilla-JS med egen intern CSS,
och kopplas in efter render i `katalog.html` och `avsnitt.html`.

### Syntax

```
::: minisim
typ: tomtebloss
:::
```

- `typ:` — **obligatoriskt.** Vilken minisimulering som byggs. Tillgängliga
  typer: `tomtebloss` (demonstrationen i fy2-1.5 Cirkulär rörelse: tänd ett
  tomtebloss fäst i en skruvdragare, i mörker, och se gnistorna lämna
  cirkelbanan tangentiellt; varvtalsglidare, pausknapp som fryser bilden,
  "Ultrarapid"-kryssruta för slow motion, "Visa spår"-kryssruta som ritar
  gnistornas banor som en långsamt borttonande lång exponering (tangenterna
  syns i efterhand), fullskärmsläge samt syntetiserat
  ljud via Web Audio — motorton som följer varvtalet + sprakande gnistor,
  inga ljudfiler — med ljudknapp uppe till höger) och `centrifug`
  (demonstrationen i fy2-1.5: en blöt tvättsvamp i en roterande
  centrifugkorg sedd rakt uppifrån; vattendropparna lämnar banan
  tangentiellt enligt Newtons första lag. Samma kontrolluppsättning som
  tomteblosset: varvtalsglidare, paus som fryser bilden, "Ultrarapid",
  "Visa spår", fullskärm och syntetiserat ljud — motorton + vattenfräs. Ritad i
  laboranstemat: ljus pappersbakgrund med kollegieblocks-rutnät). Senare
  tillkomna typer dokumenteras i filhuvudet på `minisim.js` (bl.a.
  `fjaderpendel` i fy2-2.1, `linjal` i fy2-1.2 — linjalen på två
  pekfingrar som växelvis glider tills de möts under tyngdpunkten — och
  `valtning` i fy2-1.3: en kloss med tyngdpunktsvisare som lutas kring
  sitt nedre hörn på vågrätt underlag och välter när visaren släpps
  utanför vridningspunkten).
- `titel:` — liten rubrik ovanför scenen (valfritt; blocket ligger oftast
  inuti en `::: demo`-ruta som redan har titel).
- Blocket kan nästlas inuti andra `:::`-rutor (som `::: figur`).

### Bygga en ny minisim-typ

Lägg en builder-funktion i `minisim.js` och registrera den i `TYPES`.
Canvas-scen med DPR-skalning, svenska UI-texter (Poppins — INTE
`--lab-font-display`, som är serif), komma som decimaltecken,
IntersectionObserver som pausar rAF-loopen när widgeten inte syns.
Simuleringen ska vara omedelbart begriplig: 1–3 knappar, inga menyer.

**Tema: minisimuleringar ska generellt gå i laboranstemat** — ljus
pappersbakgrund (`#f7f2e8` → `#ece3d2`) med ett blått kollegieblocks-
rutnät, som om simuleringen låg ritad på ett anteckningsblock. Använd
kortklassen `ms-ljus` (ljusa knappar/reglage) + `drawBackground()`-mönstret
i `buildCentrifug` (referens). Mörk scen är UNDANTAG och kräver att fysiken
motiverar det (tomteblosset: gnistor i mörker). På den ljusa botten gäller
no-white-outline-regeln som vanligt — mörka/mättade färger, inga haloer,
och ingen additiv `lighter`-blending (den är till för mörka scener).

### Byggkedja (samma mönster som `::: graf`)

Blocket skyddas i `data/teori/build.js`, byggs om till en
`.lab-minisim`-placeholder av `preprocessBlocks()` i `katalog.html`/
`avsnitt.html`, undantas från bionic-läsning och tangentbordsklick, och
hoppas över helt av TTS-manuset (`data/tts/export-manus.html` — config-
raderna får aldrig läsas upp). Marginal-CSS i `styles-laborans.css`
(`.lab-minisim`), övrig CSS injiceras av widgeten själv. Efter att du lagt
in ett block: kör `node data/teori/build.js` som vanligt.

### ⛔ Ordet "minisimulering" är internt — på sidan heter det "simulering"

**Besökaren ska aldrig se ordet minisimulering** (uttryckligt önskemål
2026-09-15). Det är vårt interna namn på motorn och blocktypen; i teoritext
("I simuleringen nedan kan du …"), i `UPDATES` i `index.html`, i
nyhetsartiklar, nyhetsbrev och sociala medier heter det bara **simulering**.
Kodkommentarer, filhuvuden, CLAUDE.md och verifierare får förstås fortsätta
säga minisimulering.

### ⚠️ En ny minisimulering ska ALLTID nämnas i "Senaste uppdateringar"

**Varje ny minisimulering får en egen rad i `UPDATES` i `index.html`** —
precis som en ny fristående simulering (uttryckligt önskemål 2026-08-24).
Det är inte bara de stora simuleringarna som förtjänar att uppmärksammas:
en minisim ligger inbäddad INNE i en genomgång och är därför osynlig för
alla som inte råkar öppna just det avsnittet. Nämns den inte på startsidan
finns den i praktiken inte för besökaren.

- **`href` pekar på genomgången den bor i**, i `?id=`-form:
  `katalog.html?id=fy1-4.4` (se "Adresser till teoriavsnitt" nedan) — det
  finns ingen egen sida att länka till.
- **Skriv raden i samma ton som de övriga**: vad man kan göra och vad man
  ser hända, inte vad som är byggt. Inga emojier, komma som decimaltecken.
- Raden läggs överst i listan (nyast först) med dagens datum.

## Presentationsläget: hela steget ska synas när det klickas fram

Presentationsläget (`buildPresSteps` + autoskrollen i `katalog.html`) visar
genomgången som ett bildspel, ett stycke/block per klick. Fyra regler styr
vad ett steg är och var det hamnar på duken — alla fyra kommer av fel som
användaren påpekat (2026-08-25).

1. **Text och figur som hör ihop tänds SAMTIDIGT.** Refererar stycket till
   figuren ("figuren nedan", "se bilden", "diagrammet visar") blir figuren
   en *tvilling* till styckets steg i stället för ett eget steg — annars
   står texten "Betrakta cirkeln i figuren nedan" ensam på duken och man
   undrar vilken cirkel som menas. Regeln är generell och utlöses av orden
   figur/bild/diagram/graf/kurva/tabell i stycket precis före figuren.
   Samma hopparning finns sedan tidigare inuti exempelrutorna (uppgiftens
   figur hör till frågestammen, textlösningen till pennlösningen).
2. **Ett steg får ALDRIG hamna med sina första rader ovanför överkanten.**
   Autoskrollen mäter därför HELA steget, tvillingarna inräknade: ryms det
   centreras det, annars läggs dess överkant 10 % ned i rutan. Mäts bara
   det första elementets höjd centreras *det*, och en hög figur under
   trycker upp textens början utanför bild.
3. **Mät aldrig layouten medan titelbilden krymper — och placera steget
   bara EN gång.** Titelbilden går från `80vh` till `16vh` under 0,6 s när
   man lämnar den (CSS-transition i `styles-laborans.css`). Räknas målet ut
   mot den ännu höga layouten klipper webbläsaren skrollningen till sitt
   max när sidan sedan krymper, och steget hamnar ovanför överkanten utan
   att något ser trasigt ut i koden. Att rätta till det med en andra
   placering en stund senare duger INTE — då ser man duken hoppa ned för
   långt och sedan tillbaka upp. Autoskrollen väntar därför ut
   `transitionend` för titelns `min-height` (med en reservtimer) och
   placerar steget en enda gång, i rätt läge.
4. **Räkna aldrig med dolda element i mätningen.** Ett element med
   `display: none` — typiskt textlösningen bakom växeln "Med penna"/"Som
   text" — har en nollrektangel i punkten 0,0. Tas den med blir stegets
   överkant sidans topp och skrollningen uteblir helt (End-tangenten
   stannade kvar på titelbilden). Filtrera bort rektanglar utan bredd och
   höjd innan du mäter.
5. **Refererar texten till en figur ska figuren SYNAS medan texten läses.**
   Regeln gäller åt båda hållen. Ligger figuren EFTER stycket tänds de
   samtidigt (punkt 1). Ligger figuren FÖRE stycket är den redan
   framklickad — men då får skrollningen inte trycka upp den ur bild
   när stycket tänds. Figuren blir därför *kontext* till stycket
   (`st.context`) och räknas in när steget placeras: ryms figur + text
   tillsammans centreras klumpen, annars går själva stycket före och
   figuren får skrollas bort. Felet som utlöste regeln (påpekat
   2026-08-25): stycket "De skuggade areorna motsvaras i bråkform av
   15/4" i `ma1c-1.3` sköt upp tårtfiguren så att bara två av fyra
   tårtor syntes — resonemanget gick inte att följa. Kontexten är ett
   MÄT-begrepp, inte ett visningsbegrepp: klicka aldrig fram den på
   nytt och märk den aldrig som aktuell.
6. **Hela uppgiften i ett exempel levereras i ETT klick.** Allt i en
   `::: exempel`-ruta som ligger FÖRE lösningen (`::: handskrift` /
   `::: textlosning`) är uppgiftsdelen: frågestammen, uppgiftens figur
   och deluppgifterna a), b), c) … De tänds samtidigt, även när
   deluppgifterna står som egna stycken i md-filen. Eleven ska läsa hela
   frågan på en gång, inte klicka fram en deluppgift i taget (påpekat
   2026-09-02: Exempel 1 i `fy2-1.8` krävde fyra klick innan frågan var
   komplett). Regeln sitter i `buildPresSteps` (`losningIx`) och gäller
   automatiskt för alla exempel med lösning. Skriv ändå nya frågestammar
   som ETT stycke med `<br>` före deluppgifterna (se "Deluppgifter" under
   Typografi), så att teorivyn och presentationsläget läser likadant.

7. **En inbäddad simulering, graf eller film i en ruta får ett EGET steg.**
   En demonstrationsruta med text + simulering var ett enda steg och högre
   än duken: rutans överkant lades 10 % ned, simuleringen hamnade under
   kontrollisten och nästa klick hoppade förbi den (påpekat 2026-10-14,
   båda demonstrationsrutorna i `fy2-2.3`). `buildPresSteps` delar därför
   varje ruta som har en `.lab-minisim` som direkt barn: texten före är
   ett steg, och simuleringen tänds tillsammans med stycket direkt före
   den ("I simuleringen nedan …") som nästa steg. Skriv alltså gärna ett
   kort inledande stycke direkt före en inbäddad simulering. Kör
   `node .claude/verify-pres-inbaddning.js <avsnitt>` när du lagt in en
   ny inbäddning.

8. **En hänvisning till en formel längre upp skrivs ut på nytt.** Står
   det "Insättning av dessa i (1) ger …" har formel (1) för länge sedan
   skrollats bort i presentationsläget, och eleven ser inte vad som
   sätts in i vad. Skriv därför alltid ut formeln där den används:
   "Insättning av dessa i (1), $k = \dfrac{\Delta y}{\Delta x}$, ger …"
   (användarkrav 2026-10-16, `ma1c-4.5`). Gäller varje numrerad
   ekvation, "formeln ovan", "sambandet från förra avsnittet" och
   liknande, i teori, exempel, textlösningar och övningarnas lösningar.
   Ledordet är pedagogiskt: eleven ska hela tiden kunna följa med utan
   att leta.

9. **Numrera bara en ekvation som hänvisas till med sitt nummer.**
   Ett (3) efter en rad som aldrig nämns som "(3)" är brus: eleven
   letar efter hänvisningen och hittar ingen (användarkrav 2026-11-24,
   `fy2-2.A` exempel 1). Sätt numret först när texten faktiskt skriver
   "insättning i (3)", "ur (1)" eller liknande, och ta bort ett nummer
   som blivit oanvänt när en lösning skrivs om. Gäller teori, exempel,
   textlösningar, pennlösningar och övningarnas lösningar.
   Omvänt: ska ett värde senare sättas in i en rad, ska raden ha ett
   nummer, så att det går att säga var det sätts in.

10. **Ekvationssystem redovisas med klammer och med ord vid varje
    insättning** (användarkrav 2026-11-24, referens: `fy2-2.A`
    exempel 1). Det är så eleverna är vana vid från matematiken, och
    utan orden blir det svårt att följa vart ett värde tar vägen:
    - Systemet skrivs med klammer (`\begin{cases}` i text,
      `systemKlammer` i pennan), med nummer på de ekvationer som
      hänvisas till: (1), (2).
    - Den utlösta storheten skrivs efter en egen rad, **"Ur ekvation (1) fås"**,
      och får ett eget nummer om den används igen: $A = \dfrac{v_{\max}}{\omega}$ (3).
    - Varje insättning inleds med en egen rad som säger var den görs:
      **"Detta i ekvation (2) ger"**, och när den första obekanta är
      beräknad **"Detta i ekvation (3) ger"**. Raden står ensam, och uttrycket
      kommer på nästa rad.
    - I textlösningen skrivs formeln ut efter numret (punkt 8):
      "Detta i ekvation (3), $A = \dfrac{v_{\max}}{\omega}$, ger".

9. **Håll inne med posterna när klassen kan resonera fram dem.** En tabell
   eller lista där varje post bygger på den förra (kapitalet år för år, en
   värdetabell, stegen i en metod) ska inte "slängas upp" i ett klick:
   läraren ska kunna fråga klassen vad som kommer härnäst innan det syns
   (användarkrav 2026-11-10, kapitaltabellen i `ma1c-4.11`). Lägg då
   tabellen eller listan i ett `::: stegvis`-block i md-filen:

   ```
   ::: stegvis
   | Tid | Kapital (kr) |
   | --- | --- |
   | 0 år | $25\,000$ |
   | 1 år | $25\,000 \cdot 1{,}02$ |
   :::
   ```

   I presentationsläget tänds rubrikraden och första cellen först, och
   sedan tänder varje klick nästa cell, rad för rad (i en lista nästa
   punkt). Bakåt går det cell för cell. Utanför presentationsläget syns
   inget av blocket: ingen ram och ingen rubrik.
   - **Håll inne med det som står efter likhetstecknet** genom att skriva
     cellen som flera formler: `$25\,000 \cdot 1{,}02 \cdot 1{,}02$ $= 25\,000 \cdot 1{,}02^2$`.
     Varje formel i cellen tänds då i ett eget klick, på samma rad
     (cellerna i en stegvis tabell bryts aldrig).
   - **`::: stegvis "kolumner"`** tänder en kolumn per klick i stället,
     med radernas rubriker synliga från början. Passar en jämförelse av
     funktionsvärden, där klassen gissar alla funktioners nästa värde
     innan kolumnen visas (tabellen med $2x$, $10x$ och $2^x$ i
     `ma1c-4.11`). Koden är `stegCtl` i
   `katalog.html` (samma inre stegning som textlösningen och kalkyl-
   bladen), och `avsnitt.html` renderar blocket som en osynlig ruta.
   Gör det när det är en pedagogisk vinst, inte för varje tabell: en
   tabell som bara redovisar fakta eller jämför färdiga värden får tändas
   hel.

**Granska i skärmdump på en låg skärm (t.ex. 1290×730), inte bara i DOM:en**
— felet syns bara i renderingen. Skriptet
`%TEMP%\pptr-test\pres-alla.js` stegar igenom ett avsnitts alla steg och
larmar om det AKTIVA delsteget får `top < 0` (exempelrutans ram får däremot
gärna börja ovanför kanten när man stegar inne i den). Kom ihåg att
presentationsläget bygger på `requestAnimationFrame`: i en bakgrundsflik
körs autoskrollen aldrig, så en mätning i en dold flik säger ingenting.

## ⚠️ KRITISK: Varje genomgång avslutas med en `::: sammanfattning`

**Sist i varje `data/teori/*.md` ska det stå en sammanfattning av allt viktigt
i genomgången.** Den blir en egen, sista slide i presentationsläget. Två krav
styr allt annat (uttryckliga önskemål 2026-08-26):

1. **Hela sammanfattningen ska rymmas på EN skärm** i liggande datorläge, utan
   att man behöver skrolla. (Kravet gäller inte i mobil- eller stående läge —
   där får den skrolla.)
2. **Inget viktigt får strykas för att spara plats.** Definitioner av
   nyckelbegrepp (ofta de fetmarkerade i teoritexten), formler och allt som
   eleven behöver för att förstå avsnittet och lösa uppgifter ska vara med.

### Ytan ska utnyttjas — texten så stor som möjligt

**En sammanfattning som slutar en bit ned på duken är ett FEL, inte ett
lyckat resultat.** Läsbarheten sitter i teckenstorleken, och varje outnyttjad
centimeter i underkant betyder att texten kunde ha varit större. Felet som
utlöste regeln (påpekat 2026-08-26): `ma1c-1.2` lämnade nästan en tredjedel av
duken tom i underkant och lästes därför på 15 px.

Detta sköts av `fitSammanfattning()` i `katalog.html` och kräver normalt
ingenting av dig — men förstå vad den gör innan du rör den:

- Den **krymper** rutan om den är för hög OCH **växer** den så länge det finns
  luft kvar, mellan `PRES_SAM_MIN` (11 px) och `PRES_SAM_MAX` (30 px). Bara
  krympa räcker inte: då blir en kort sammanfattning liten i onödan.
- Den **låser kolumnantalet** efter antalet kort (`SAM_KOLUMNER`). Med
  `grid-auto-fit` hamnar 4 kort som 3 + 1 — det sista kortet blir ensamt på sin
  rad med två tomma platser bredvid, smalt och därför högt. Jämnt fyllda rader
  (4 kort → 2 × 2) ger bredare kort, färre radbrytningar och alltså plats för
  större text: `ma3c-5.4` gick från 15 px till 24 px enbart på detta.
- Slår ett kort avsnitt i **takstorleken** med yta kvar sträcks raderna ut så
  att rutan ändå fyller duken. Texten får inte bli större, men luften fördelas
  jämnt i korten i stället för att samlas som ett tomt band i underkant.
- Allt i rutan är **em-baserat**, även KaTeX, så det följer med av sig självt.
  Sätt aldrig en fast `px`-storlek på något inuti `::: sammanfattning`.

### Så skriver du en sammanfattning som blir rätt direkt

- **4–6 `::: sampunkt`-kort.** Färre än 4 ger en gles duk, fler än 6 tvingar
  ned teckenstorleken. Sikta på 4.
- **Håll korten jämnstora.** Det är det HÖGSTA kortet på varje rad som sätter
  radhöjden, så ett kort med dubbelt så mycket text som de andra stjäl plats
  från alla. 2–4 punkter per kort är lagom.
- **Kortaste möjliga formulering utan att tappa tydlighet.** Punktlistor, inte
  löptext. Inga inledande fraser ("Här gäller att …") — gå rakt på saken.
- **Sparsamt med matte i kortrubrikerna.** Rubriken versaliseras, men KaTeX
  undantas (`.katex { text-transform: none }`), så `$x$` blir `x` som det ska.
  En beteckning i rubriken måste alltså sättas som matte: skriv aldrig ut den
  som vanlig text. Oftast är ren svenska ändå bättre ("Tecknet i sidled").
- Typografireglerna gäller som vanligt: inga tankstreck, `\dfrac` i löptext,
  variabler kursiva, komma som decimaltecken.

### Figurer och animeringar i sammanfattningen

**Ge sammanfattningen en figur eller en animering där den gör innehållet
tydligare** (användarkrav 2026-12-01): pipor med noder och bukar, en
kaströrelse med hastighetens komposanter, en graf som visar vad parametrarna
gör. Inte där den bara pyntar eller upprepar texten, och högst en per
sammanfattning (två bara när det är uppenbart bäst).

- **Statisk figur:** `::: figur` sist i ett `::: sampunkt`-kort (höjd 7em),
  eller direkt i `::: sammanfattning` mellan två kort som en remsa i full
  bredd (höjd 11em). Höjden är em-baserad så att storleksanpassningen
  fungerar; `style="--sam-fig-h: 6em"` på `<svg>` ändrar den. Gör figuren
  bred och låg med få, stora etiketter. Referens: piporna i `fy2-2.10`.
- **Animering:** `::: minisim` direkt i `::: sammanfattning`, som remsa
  mellan korten. Typerna för sammanfattningar (ramen `saKort` i
  `minisim.js`, en pausknapp, inga reglage): `vagjamforelse`, `svangning`
  (`visa: fjader | pendel | bada`), `kastbana`, `cirkelbana`,
  `accjamforelse`, `energistaplar`, `halvering` och `nodbuk`. Samma
  animering läggs gärna i kapitelsammanfattningen (K.S) under "Figurer
  värda att minnas".
- Kör `verify-sammanfattning.js` efteråt: en figur som tvingar ned texten
  under ungefär 13 px görs lägre, flyttas in i ett kort eller stryks.
- **En smal scen får inte bli en remsa med tomma ytor** (användarkrav
  2026-12-02, "Plan matematisk pendel" i `fy2-2.5`: pendlarna tog hela
  bredden, och korten över och under trycktes ihop till liten text). Är
  scenen smalare än remsan, skriv `placering: sida` i `::: minisim`: då
  ritar animeringen sin höga variant, och i presentationsläget och
  bildspelet står den i en smal, hög kolumn till höger om korten. Höga
  varianter finns för `svangning` (pendel), `cirkelbana`, `energistaplar`,
  `halvering` och `kastbana`; en ny sammanfattningsanimering som är smal
  ska få en (läs `cfg.placering` i byggaren). En bred scen behåller
  remsan, men när det finns minst fyra kort prövar `sam-disposition.js`
  också att lägga scenen eller figuren i två kolumner bredvid de sista
  korten, och väljer det läget när texten blir större (eller lika stor och
  remsan lämnar en tom plats i sista raden). Dispositionen bor i
  `sam-disposition.js`, som delas av `katalog.html` och
  `sammanfattningar.html`. Granska sliden i skärmdump, inte bara siffran.

### Före commit

Kör mätskriptet, som laddar avsnittet på 1290×730 (den snålaste vanliga
liggande laptopskärmen), stegar till sista sliden och kontrollerar att den är
sista steget, att den ryms i höjd- och sidled ovanför kontrollisten, att den
inte krympts under 12 px — **och att den fyller minst 80 % av den tillgängliga
höjden**. Underkänt fyllnadsvärde betyder oftast att korten är för få eller för
ojämna, inte att koden är trasig.

## ⚠️ Fastnålade uppgiftsrutor skrollar ALDRIG i sig själva

Tre ställen nålar fast uppgiftstexten i överkanten medan lösningen rullar
under den: frågekortet i provens stegvy (`.np-fraga-fast` i `np.html`),
frågekortet i provens presentationsläge (`.np-pres-fraga-fast`) och
uppgiftspanelen i pennlösningens helskärm (`.hk-uppgift` i
`handskrift.js`, som klonar frågestammen ur `.lab-block-exempel`). Alla tre
hade `max-height` + `overflow-y: auto`, så att en uppgift med figur fick en
inre rullningslist med figuren avhuggen i underkant (uppgift 11 i Ma 2c
VT2022, påpekat 2026-09-13). Det ser inte trasigt ut i koden, bara på
skärmen, och det är fult.

Regeln, som gäller ALLA fastnålade rutor, även nya:

1. **Ingen inre skroll.** Sätt aldrig `overflow-y: auto`/`scroll` (eller
   `max-height` som förutsätter det) på en fastnålad uppgiftsruta.
2. **Rutan görs kompakt i stället:** figuren läggs BREDVID texten och
   krymps i höjd efter skärmen (`max-height` i `vh` på svg:n, `width:
   auto`), så att rutan håller sig under sin takhöjd. I `np.html` sköts
   det med ett rutnät (`grid-template-areas: "label label" "text fig"`),
   eftersom en float bara lägger sig bredvid text som kommer EFTER den i
   DOM:en. I `handskrift.js` floatas figuren, och därför renderar
   `PennaVy` i `np.html` figuren FÖRE frågetexten i klonkällan
   `.np-penna-fraga`.
3. **Ryms rutan ändå inte (lång frågestam): släpp nålen.** JS mäter rutan
   (`nalMatare()` i `np.html`, `fitFS()` i `handskrift.js`) mot takhöjden
   (`NP_FAST_TAK` 38 %, `NP_PRES_TAK` 34 %, `UPG_TAK()` 42 %/30 % av
   fönstret) och sätter `.np-fraga-los`/`.hk-los`, som gör rutan
   `position: static`. Den rullar då med sidan som ett vanligt kort. Mät
   om vid `resize` och när teckensnitten laddats.
4. **Skrollcentreringen räknar bara med en nålad ruta.** `stickyH`/`sh`
   i `np.html` och `ph` i `followPen()` ska vara 0 när nålen är släppt.
5. **Rutan går att fälla ihop.** Knappen Dölj/Visa (`FragaHuvud` i
   `np.html`, `.hk-upg-btn` i `handskrift.js`) fäller ihop uppgiftstexten
   till en smal remsa när den är i vägen för lösningen (önskemål
   2026-09-13); valet minns i `localStorage` (`npFragaDold`) mellan
   uppgifter och besök. Knappen ligger absolut i rutans övre högra hörn,
   UTANFÖR flödet: i en huvudrad gjorde den kortet 14 px högre och
   tippade det över takhöjden på en 730 px-skärm.

**Uppgiftstexten i pennlösningens helskärm görs så stor som ytan
tillåter** (användarkrav 2026-11-12: på en projektor var texten 18–19 px och
gick knappt att läsa, fast panelen hade plats för dubbelt så stor text).
`fitFS()` i `handskrift.js` binärsöker den STÖRSTA teckenstorleken där
panelen ryms under takhöjden `UPG_TAK()`, mellan `UPG_MIN` (16,5 px) och
`UPG_MAX()` (6 % av skärmhöjden, högst 64 px; på mobil 16,5 px). På en
1280×720-projektor blir texten i `ma1c-4.12` exempel 2 cirka 39 px i
stället för 19. Regeln gäller varje ny ruta som visar uppgiftstext vid
sidan av en lösning i helskärm eller presentationsläge:

- **Sätt aldrig en fast teckenstorlek** och aldrig en storlek som bara
  följer bredden. Mät rutans höjd mot den yta den får ta och välj den
  största storleken som ryms.
- **Taket på storleken ska stå i förhållande till skärmhöjden**, så att en
  enradig fråga inte sväller till en rubrik.
- Mät om vid `resize`, när helskärmen byts och när teckensnitten laddats.

**Breda displayformler i proven bryts, de radbryts aldrig mitt itu.**
`styles-laborans.css` sätter `white-space: normal` i `.katex-display`, och
på en telefon delade webbläsaren då `∠DAB = α, ∠CAB = 2α …` mitt i formeln
med ett ensamt `2α` i vänsterkanten (påpekat 2026-09-13). `np.html` håller
därför raden ihop (`.np-md .katex-display .katex { white-space: nowrap }`)
och låter `fitNpDisplays()` anpassa formler som inte ryms, i tre steg:
först bryts de vid `\qquad` och pilar (⟺, ⟹) på toppnivå, sedan även vid
`\quad`, sedan bryts rena kedjor `a = b = c` vid likhetstecknen (bara om
formeln saknar kommatecken på toppnivå, annars blir raderna obegripliga).
Räcker inte det skalas formeln ned, men aldrig under `NP_MINSTA_SKALA`
(70 %): då behåller den full storlek och rullar i sidled i sin egen ruta.
Höjden sätts på innehållets höjd så att nämnare inte kapas (se "Block-
formler får aldrig klippas av sin egen ruta"). Körs efter KaTeX i
`MdBlock`, när teckensnitten laddats och vid `resize`.

`node .claude/verify-uppgiftsruta.js` mäter alla tre rutorna för varje
provuppgift med figur, på 1290×730 (MOBIL=1 lägger till 390×844), och ger
fel på en ruta som skrollar i sig själv eller är nålad fast trots att den
är högre än sin takhöjd. Kör den vid ändringar i frågekorten,
uppgiftspanelen eller figurernas CSS.

## ⚠️ Genomgångsfilmer: användaren granskar först, sedan läggs de in i avsnittet

**⛔ En film publiceras ALDRIG offentligt innan användaren har tittat på den och
godkänt den** (uttryckligt krav 2026-12-11, efter att 3.4 Laddade partiklar i
magnetfält publicerades direkt och visade sig ha ett fysikfel). Gäller alla
filmer: genomgångsfilmer, lösningsfilmer och Labbfolket.

- Ladda upp filmen som **Olistad**, utan spellista, och skicka länken
  `https://youtu.be/<id>` så att användaren kan granska den i mobilen.
- Gör den inte offentlig, lägg den inte i spellistan, bädda inte in den och
  pusha ingenting om den förrän användaren uttryckligen sagt ja.
- Låt agenten `fysikgranskare` granska talmanuset och stillbilder ur varje
  scen INNAN filmen renderas. Felet som utlöste regeln: Ørsteds försök visade
  positiva laddningar som rörde sig i ledaren, fast det är elektronerna som
  rör sig i en metallisk ledare.

**När användaren godkänt filmen** görs den offentlig, läggs i kursens spellista
och bäddas in i sitt avsnitt på sajten i samma arbetspass, och pushas till
main. Gör så här:

1. Lägg ett `::: video`-block direkt under avsnittets `# Rubrik` i
   `data/teori/<id>.md`:
   ```
   ::: video
   ankare: genomgang-film
   titel: Genomgång: <avsnittets titel>
   youtube: <video-id>
   :::
   ```
   Ingen `länk:`-rad: spelaren har redan "Titta på YouTube". Skriv ingen
   mening före filmen: renderarna sätter rubriken "Genomgång på film"
   ovanför varje film med `ankare: genomgang-film` (användarkrav 2026-12-26).
2. `node data/teori/build.js`, och committa bara md-filen och
   `data/teori/bundle.js` (inte de engelska filerna, som byggs om av sig själv).
3. En rad i `UPDATES` i `index.html` med
   `href: 'katalog.html?id=<id>&block=genomgang-film'`. Kommer flera filmer
   samma dag räcker en gemensam rad.
4. En punkt i `.claude/nyhetsbrev/planerat.md`, så att filmen nämns i nästa
   veckobrev.
5. **`python .claude/verify-yt-miniatyr.py <id>` innan du pushar.** Visningsbilden
   i spelaren är miniatyren på YouTube, inte något i repot, och den kan vara
   fel utan att något ser trasigt ut. Skriptet jämför YouTube-miniatyren med
   den lokala `.shots/genomgang-video/<id>/yt/miniatyr.jpg` (och med alla
   andra filmers), kontrollerar att YouTube-titeln börjar med avsnittets
   nummer och att beskrivningen länkar till `katalog.html?id=<id>`. Felet
   har hänt (upptäckt 2026-12-11): fy2-3.2 hade fått miniatyren
   "Vattenvågor och brytningslagen" och fy2-2.9 både miniatyren och
   beskrivningen från fy2-2.10. **Ladda upp miniatyren och klistra in
   beskrivningen från filmens EGEN mapp, och kontrollera förhandsvisningen
   i YouTube Studio innan du sparar.** YouTube kan ta någon minut att byta
   bilden; kör om skriptet om det larmar direkt efter uppladdningen. Kör
   det utan argument för att granska alla filmer.

Delade avsnitt (fy2-1.1–1.3, som också visas som fy1-3.11–3.13) och härledda
kurser (1b, 2b, 3b) får filmen automatiskt. Redigera alltid källavsnittet.
Första filmerna: fy2-1.1, 1.2, 1.3 och 1.5 (2026-11-16).

## Fritt filmmaterial (`::: video` + video-block i nyheter)

**REGEL: När en text (teoriavsnitt, nyhetsartikel, simulering) refererar
till filmmaterial som är fritt tillgängligt (public domain/CC) — som
Apollo 15:s hammare-och-fjäder eller Tacoma-brons kollaps — ska filmen
bäddas in intill referensen, så att läsaren kan titta direkt.** Går den
inte att bädda in läggs en extern länk. Bädda ALDRIG in upphovsrätts-
skyddat material (uttryckligt önskemål 2026-08-06).

- **Självhostad mp4 är FÖRSTAHANDSVALET** — tredjeparts-iframes
  (archive.org-embed) visade svart ruta i mobilen. Filmerna ligger i
  `media/video/` (mp4 + affisch-jpg) och hämtas av GitHub Actions-
  arbetsflödet **Hämta videomaterial**: skriv
  `<archive.org-id> <filnamn> <affisch-tidpunkt>` i
  `.github/videoorder.txt` och pusha (samma mönster som `bildorder.txt`
  för pressbilder; körningen committar filerna och tömmer filen). Håll
  filerna små — minsta fullängds-mp4-derivatet väljs automatiskt.
- **Teorin**: `::: video`-block med `titel:`, `fil:`, `affisch:`,
  `format: 4:3` (äldre filmmaterial; standard 16:9), `källa:` och
  `länk:`. Byggkedja som `::: graf`: skyddas i `data/teori/build.js`,
  renderas av `buildVideoEmbed()` i `katalog.html`/`avsnitt.html`
  (`.lab-video`, CSS i `styles-laborans.css`), hoppas över av TTS-
  manuset. `arkiv:`/`youtube:` finns som iframe-reserv. Kör
  `node data/teori/build.js` efteråt. Referens: `fy1-2.4`, `fy2-2.6`.
- **Nyheter**: body-block `{ type: 'video', src, poster, ratio, title,
  caption, credit, url }` — dokumenterat i huvudet på `data/nyheter.js`.
  Blocket läggs intill det ställe i artikeln som refererar filmen.
- **`länk:`/`url` ska peka DIREKT på filmens egen sida** (t.ex.
  `archive.org/details/<id>`), aldrig på en startsida — och undvik
  NSSDC-länkar (nssdc.gsfc.nasa.gov låg nere 2026-08-06 och visade en
  underhållssida i stället för filmen).

## Verktyg för lärare (kopplingsschema.html)

Sajtens första verktyg (2026-09-26) är **kopplingsschema-editorn**:
`kopplingsschema.html` + `kopplingsschema.js` i roten. Lärare drar in
komponenter på ledningarna och kopierar bilden till sina dokument. Modellen,
layoutreglerna och kretsberäkningen beskrivs i filhuvudet och i sektionerna
i `kopplingsschema.js`; läs dem innan du ändrar något.

- **Menyvalet Resurser** (infört 2026-09-30, hette tidigare Verktyg) ligger
  efter Nationella prov i huvudmenyn. Det är en rullgardin med tre grupper,
  byggda som Ämne-menyns grupper (`.lab-nav-dd-grupp`): **Verktyg**
  (sedan 2026-11-20 i tre undermenyer, en tredje menynivå: **Matematik** med
  Sannolikhetskalkylator, Sannolikhetshörnan, Geobräda och Slumpa uppgifter,
  **Fysik** med Rita kopplingsschema och Slumpa uppgifter (samma verktyg, med
  `?amne=matematik` respektive `?amne=fysik`) och **Lärarverktyg** med Slumpa
  grupper; ett nytt verktyg
  läggs i rätt undermeny på alla sidor, och verktygen står i bokstavsordning
  i varje undermeny (Geobräda före Sannolikhetshörnan och
  Sannolikhetskalkylator), på startsidan också; den
  tredje nivån fälls ut åt vänster mellan 601 och 1000 px, se slutet av
  `styles-laborans.css`),
  **Övningsblad** (Fysik, Matematik, som går till
  `ovningsblad.html#fysik`/`#matematik`) och **Sammanfattningar** (Fysik,
  Matematik, som går till `sammanfattningar.html?amne=fysik`/`?amne=matematik`;
  valrutan visar då bara det ämnets kurser). Menyn finns på femton sidor:
  `avsnitt`, `begrepp`, `index`, `katalog`, `kontakt`, `nyheter`,
  `nyhetsbrev`, `om`, `simuleringar`, `np`, `kopplingsschema`,
  `sannolikhetskalkylator`, `sannolikhetshornan`, `slumpa-grupper` och
  `ovningsblad`. Ett nytt verktyg läggs till i alla;
  en ny sida med huvudmenyn ska ha Resurser med.
- **`sammanfattningar.html`** (2026-10-05) visar avsnittens
  `::: sammanfattning`-rutor som bildspel för valda kapitel i en kurs. Den
  nås också från kortet "Sammanfattningar för varje avsnitt" i varje
  kapitelsammanfattning (K.S) i `katalog.html`, som öppnar valrutan med
  kapitlet förkryssat (`?kurs=…&kap=…&val=1`). Kurser och kapitel läses ur
  katalogen, så sidan behöver inte ändras när avsnitt läggs till.
  **⛔ Avancerade exempel (avsnitt K.A, till exempel `fy2-2.A`) hör ALDRIG
  till kapitlets sammanfattning** (användarkrav 2026-11-25): de visas inte
  i bildspelet och nämns inte i kapitelsammanfattningen (K.S),
  repetitionspaketet eller enhetskollen. `sammanfattningar.html` hoppar
  över alla avsnitt vars nummer slutar på `.A`, och `katalog.html` räknar
  inte med dem; ta inte bort de villkoren. Samlas lösta exempel i ett
  eget avsnitt ska det därför numreras K.A. Avsnittets egen
  `::: sammanfattning` visas bara i avsnittet självt.
- **`ovningsblad.html`** listar alla övningsblad ämne för ämne och kurs för
  kurs, direkt ur `data/ovningsblad.js` + `data/katalog.js`. Ett blad som
  registreras där syns alltså både på avsnittets kort och på översikten,
  utan att sidan behöver ändras.
- **Sökrutan** hittar verktygen via listan `VERKTYG` överst i `data/sok.js`.
- **Glödlampan (`feedback.js`) ska finnas på varje verktygssida**, precis
  som på simuleringarna, så att besökaren kan lämna synpunkter på sidan
  (användarkrav 2026-11-20). Lägg `<script src="feedback.js" defer></script>`
  före `</body>` i ett nytt verktyg.
- **Öka versionsnumret** i `<script src="kopplingsschema.js?v=…">` när
  skriptet ändras. GitHub Pages låter webbläsaren spara filerna i tio
  minuter, och en ny HTML-fil med ett gammalt skript ger konstiga blandfel.
- **Sökmotoroptimering**: sidan har strukturerad data (JSON-LD med
  WebApplication, BreadcrumbList och FAQPage) och en läsbar text under
  verktyget. Frågorna och svaren i FAQPage måste vara ordagrant samma som
  de synliga under "Vanliga frågor", annars bryter sidan mot Googles regler.
  Teoriavsnittet `fy1-7.6` länkar till verktyget.
- **Formathandtaget** (runda knappen vid schemats nedre högra hörn) sparar
  slingans bredd och höjd i `doc.frame`. Då gäller det formatet i stället för
  de automatiska proportionerna, men aldrig mindre än `lay.minW`/`lay.minH`,
  som räknas med de tätare måtten `TIGHT_*` så att alla etiketter ryms.
  Dubbeltryck eller "Automatiskt format" tar bort `doc.frame`.
- `utkast/kopplingsschema.html` är en vidarebefordran från den gamla
  adressen (behåller `#s=` så att sparade scheman fortsätter fungera).

### Sannolikhetskalkylatorn (sannolikhetskalkylator.html)

Andra verktyget (officiellt 2026-10-03): `sannolikhetskalkylator.html` +
`sannolikhetskalkylator.js` i roten, med samma sidhuvud, exportmeny och
SEO-upplägg som kopplingsschemat. Strukturen beskrivs i filhuvudet.

- **Grundläget är bara normalfördelningen** (det som hör till Ma 2c), och
  grafen ritas där utan *y*-axel som figurerna i `ma2c-6.5`. Knappen
  **Avancerad** visar övriga fjorton fördelningar, fliken Test och
  intervall, kumulativ fördelning, formeln och stickprovssimuleringen.
- **Frågan ställs i ord** efter tabellen i `ma2c-6.5` (Öppet åt vänster,
  Intervall, Intervallkomplement, Öppet åt höger) och efter vad som mäts:
  exemplen har egna ordval (`Q_KVINNOR`, `Q_IQ` …), så längder är kortare
  och längre, aldrig mindre och större. Beteckningen *P*(*a* ≤ *X* ≤ *b*)
  följer `ma4-3.6` och står bara som en extra rad, och redovisningen följer
  "Lämplig redovisning" i `ma2c-6.5` (intervallet 160 ≤ *x* ≤ 170).
- **Exemplen med riktiga data har källor** under "Källor till exemplen" i
  sidans text. Lägg aldrig till ett exempel utan en kontrollerad källa.
- `utkast/sannolikhetskalkylator.html` är en vidarebefordran från
  förhandsvisningens adress. Öka `?v=` på skriptet när det ändras.
- Teoriavsnittet `ma2c-6.5` länkar till verktyget.

### Slumpa grupper (slumpa-grupper.html)

Tredje verktyget (förhandsvisat 2026-10-13, officiellt 2026-10-14):
`slumpa-grupper.html` + `slumpa-grupper.js` i roten.
`utkast/slumpa-grupper.html` är en vidarebefordran från förhandsvisningens
adress. Omskrivet från lärarens egen app Slumpify (repot `Goliatbagge/slumpify`,
React + Firebase) till sajtens stil. Strukturen beskrivs i filhuvudet.

- **Ingen inloggning och inget moln.** Klasslistor, inställningar och
  senaste indelning ligger i `localStorage` (nyckeln `slumpaGrupper.v1`);
  närvaron och de tillfälliga eleverna nollställs varje ny dag. Lägg aldrig
  till något som skickar elevnamn till en server.
- **Spara och öppna som fil** ersätter Slumpifys molnsynk. Filformatet
  (`format: 'fysiklabbet-slumpa-grupper'`, `version: 1`) står i filhuvudet;
  ändras det ska äldre filer fortfarande gå att öppna. En textfil med ett
  namn per rad öppnas som ny klasslista.
- "Hellre större grupper" får bara göra grupperna en elev större än valt
  (7 elever, fyra per grupp blir 4 + 3, inte en grupp med sju).
- **Storskärmen** (`passaStorskarm()`) räknar fram kolumnantal och
  textstorlek ur antalet grupper, den största gruppen och det bredaste
  namnet, och väger in hur mycket av höjden som fylls. Måtten i em hör ihop
  med `.ark.fs`-reglerna i HTML-filen. Mät ytan med
  `getBoundingClientRect()`, aldrig `clientWidth` (avrundningen uppåt bröt
  om korten till fler rader). Den inbyggda webbläsaren ger ingen helskärm;
  prova med puppeteer i riktig Chrome.
- FAQ:n i JSON-LD ska vara ordagrant samma som de synliga frågorna. Öka
  `?v=` på skriptet när det ändras.

### Sannolikhetshörnan (sannolikhetshornan.html)

Fjärde verktyget (förhandsvisat i `utkast/` från 2026-09-27, officiellt
2026-10-22): `sannolikhetshornan.html` + `sannolikhetshornan.js` (ES-modul,
three@0.160 och cannon-es@0.20 via importmap). Slumpförsök i 3D på ett bord
med fem stationer: tärningar, mynt, kortlek, urna och lyckohjul, plus ett
stapeldiagram som jämför relativ frekvens med sannolikhet.
`utkast/sannolikhetshornan.html` är en vidarebefordran från
förhandsvisningens adress. Filhuvudet beskriver stationerna.

- **Rättvisan får aldrig kompromissas.** Tärningar och mynt är
  fysiksimulerade och rättvisa av symmetri, kort och kulor väljs likformigt,
  och hjulets slutvinkel dras likformigt över varvet innan animeringen
  räknas ut baklänges. Styr aldrig ett utfall för att animeringen ska se
  bättre ut, och dämpa aldrig rörelsen på ett sätt som gynnar en sida.
- **Tärnings- och myntbrickan är samma kod** (`skapaBricka()`) med var sin
  fysikvärld. Mynten har eget material, kortare tidssteg och ett eget
  stillhetsvillkor (samma sida uppåt en stund), annars dallrade de i flera
  sekunder när de låg på varandra.
- **Scenen renderas bara när något rör sig** (`wake()`). En station som
  aldrig somnar håller renderingen igång för alltid, så tärningar och kulor
  söves efter en stund i vila. **Väck kropparna direkt** när en handling
  startar (inte först i en tween): tweenens första anrop kan hoppas över en
  bildruta, och då hinner steget se att allt sover och stänga av fysiken
  (så slutade skakningen av urnan att göra något, 2026-10-18).
- **Instansierade meshar måste ha `frustumCulled = false`**: deras
  avgränsningssfär räknas en gång, när instanserna låg i origo, och då
  försvann kulorna ur bild (bara skuggorna syntes).
- Allt ritas och låter ur koden: texturer på canvas, ljud syntetiserade med
  Web Audio. Inga bild- eller ljudfiler.
- Granska i riktig Chrome med puppeteer, aldrig i den inbyggda
  webbläsarrutan: den stryper `requestAnimationFrame` till några bilder per
  sekund, och då ser fysiken ut att hänga sig.
- FAQ:n i JSON-LD ska vara ordagrant samma som de synliga frågorna. Öka
  `?v=` på skriptet när det ändras.

### Geobräda (geobrada.html)

Fjärde verktyget (2026-11-20, efter en lärares önskemål i en Facebookgrupp):
`geobrada.html` + `geobrada.js`. Ett gummiband med 3–6 hörn på en spikbräda
(11 × 11) och en gradskiva som eleven själv flyttar och vrider, så att
vinklarna mäts och skrivs in i ett mätprotokoll. Facit (bågar, gradtal,
triangelindelning, hörnen lagda runt en punkt) slås på separat. Strukturen
beskrivs i filhuvudet. Teoriavsnittet `ma2c-4.2` länkar hit.

- **⛔ Verktyget nämns aldrig på Facebook, Instagram eller i nyhetsbrevet**
  (uttryckligt beslut 2026-11-20) och marknadsförs inte på startsidan:
  inte i `UPDATES`, inte i verktygslistan och inte i sidfotens lista i
  `index.html`. Däremot ska den finnas i Resurser-menyn på ALLA sidor,
  också startsidan (förtydligat samma dag: "Menyn ska den finnas och synas
  i. Bara att den inte ska marknadsföras tydligt någonstans"). Regeln står i
  `fb-lansering.md`, `ig-lansering.md` och `nyhetsbrev.md`.
- Öka `?v=` på skriptet när det ändras. FAQ:n i JSON-LD ska vara ordagrant
  samma som de synliga frågorna.

### Slumpa uppgifter (slumpa-uppgifter.html)

Verktyg för elever och lärare (2026-11-30): `slumpa-uppgifter.html` +
`slumpa-uppgifter.js`, med uppgiftsbanken `data/uppgiftsbank.js`. Man väljer
kurs, ett eller flera kapitel och en eller flera svårighetsgrader (Grund,
Mellan, Avancerad), och sidan slumpar fram uppgifter ur `data/ovningar.js`.
Verktyget ligger under Resurser > Verktyg > Matematik och > Fysik.

- **Varje övning har ett id** i uppgiftsbanken, `<källavsnitt>-<g|m|a><nr>`
  (`ma1c-4.8-m3` = tredje Mellan-övningen i ma1c-4.8), och en lista över
  kurserna och avsnitten den visas i. Banken räknas fram vid sidladdning ur
  övningarna och aliaskartorna, så ingenting skrivs för hand: en ny övning
  blir slumpbar av sig själv, och 1b-kurserna och de delade
  kraftmomentsavsnitten får sina övningar via källkursen. Lägg nya övningar
  SIST i avsnittets lista, annars flyttas id:na efter dem (en delad länk
  med `&u=` pekar då på andra uppgifter). Formatet står i filhuvudet.
- **Renderingen och rättningen är kopior** av katalogens (markdown-kedjan,
  `checkAnswer`, delsvar, värdesiffror). Ändras de i `katalog.html` ska
  `slumpa-uppgifter.js` följa med. Olikhetssvar rättas inte, och
  pennlösningarna nås via länken till avsnittet.
- **Adressen speglar valet och uppgifterna** (`?kurs=ma1c&kap=4,5&niva=g,m
  &antal=5&u=…`), så Kopiera länk ger hela klassen samma uppgifter.
- `node .claude/verify-uppgiftsbank.js` kontrollerar id:na och varnar för
  övningar som inte hör till någon kurs i katalogen.
- **Gäller varje ny övning** (användarkrav 2026-11-30): rätt avsnitt,
  fältet `level` och placering sist i listan, så att den får ett stabilt id
  och går att filtrera fram. Ändra nivån på en befintlig övning bara när den
  är tydligt fel, eftersom id:na efter den då flyttas. Se OVNINGAR.md,
  "Varje övning får ett id i uppgiftsbanken".
- FAQ:n i JSON-LD ska vara ordagrant samma som de synliga frågorna. Öka
  `?v=` på skriptet när det ändras.

## Besöksstatistik

Sajten mäts med **Cloudflare Web Analytics** (uppsatt 2026-08-30). Den är
gratis, cookiefri och samlar inga personuppgifter, så den kräver ingen
kakruta och inget samtycke.

- **Rapporten:** [dash.cloudflare.com](https://dash.cloudflare.com) →
  Analytics → Web analytics → `fysiklabbet.se`. Sidvisningar, besök,
  populäraste sidor, hänvisande källor, land och enhetstyp.
- **Mätningen sker med en JS-tagg** som ligger före `</body>` i varje sida i
  projektroten. Den läggs in för hand i nya sidor och granskas av
  `node .claude/verify-analytics.js`.
- **Delningssidorna** under `nyheter/dela/` och `katalog/dela/` har medvetet
  INGEN tagg — de är rena vidarebefordringar, och besökaren räknas på den
  riktiga sidan en halvsekund senare. Skulle de mätas blev varje delad länk
  två sidvisningar.

**⚠️ Välj aldrig Cloudflares "automatic setup" för den här sajten.** Den
injicerar taggen via Cloudflares proxy, och våra DNS-poster är DNS-only
(`fysiklabbet.se` pekar rakt på GitHub Pages IP-adresser). Ingen trafik
passerar alltså Cloudflare, och automatisk injicering skulle ge noll
sidvisningar utan att något ser trasigt ut. Manuell JS-tagg är rätt väg så
länge sajten ligger på GitHub Pages.

**Mätning från localhost räknas inte.** Taggens anrop till
`cloudflareinsights.com` stoppas av CORS när värdnamnet inte är
`fysiklabbet.se`, så provkörningar mot dev-servern smutsar aldrig ned
statistiken. Ett CORS-fel i konsolen på `localhost:8000` är alltså väntat
och inget att laga.

Övriga siffror finns på andra håll: **Google Search Console** (sökfrågor och
indexering), **EmailOctopus** (nyhetsbrevets öppningar och klick) och **Meta
Business Suite** (Facebook och Instagram).

## Projektstruktur

```
fysiklabbet/
├── index.html              # Startsida
├── fysik1.html             # Fysik 1 översikt
├── fysik2.html             # Fysik 2 översikt
├── fysik1-*.html           # Fysik 1 simuleringar
├── fysik2-*.html           # Fysik 2 simuleringar
├── styles.css              # Gemensam CSS
├── OVNINGAR.md             # Guide för övningar per avsnitt
└── .claude/
    ├── verify-navigation.js    # Navigationsverifiering
    ├── commands/               # Slash-commands
    └── agents/                 # Specialiserade agenter
```

## Språkgranskning: kör verifieraren, ta korrekturläsaren vid tveksamhet

**Språkfel ser aldrig trasiga ut.** En anglicism eller ett felböjt verb
passerar varenda annan kontroll i projektet och ligger kvar tills en
människa läser meningen högt för sig själv. Så tog sig "vågen räknar aldrig
med facit" och "luftpartiklarna svepar ner mot botten" hela vägen ut i en
simulering, på startsidan och i ett nyhetsbrev (påpekat 2026-08-29).

- **`node .claude/verify-sprak.js <filerna du rört>` före commit** när du
  skrivit ny löptext eller skrivit om gammal. Den tar det mekaniska.
- **Agenten `korrekturlasare`** tar det som kräver ett öra: meningsbyggnad,
  personifiering, klichéer, tunga inversioner. Använd den när en text är
  innehållsligt klar men inte språkgranskad, och särskilt **när användaren
  påpekat en formulering** — samma uttryck brukar finnas på fler ställen,
  eftersom texten återanvänds mellan simuleringens ingress, `UPDATES` i
  `index.html`, katalogtexten och nyhetsbrevet.
- **Hittar du ett fel av en typ som kan återkomma: lägg till en regel** i
  `REGLER` i `verify-sprak.js`. Det är så listan är tänkt att växa, och
  enda sättet att inte göra om samma miss.
- **Enklare språk (klarspråk):** ber användaren om en text "med enklare
  språk" följer du råden i `.claude/klarsprak.md` (Isofs klarspråkshjälp,
  sammanfattad 2026-11-19). Ber användaren om **lättläst** text gäller
  `.claude/lattlast.md` (MTM:s råd), som går längre. Projektets egna
  typografiregler går före i båda.
- **Provuppgifter skrivs med tydligt och enkelt språk** (användarkrav
  2026-12-07), i matematik och fysik: prov, diagnoser, övningar, exempel
  och övningsblad. Elever med lässvårigheter eller annat modersmål ska
  prövas på ämnet, inte på språket. Tillämpningsuppgifter får ha längre
  text, men ingen formulering får gå att läsa på två sätt, och krångliga
  ord som INTE ingår i kursen byts mot vardagsord ("används", inte
  "nyttjas"). Kursens begrepp (interferens, diffraktion, derivata …)
  står förstås kvar. Läs varje uppgift en gång till med frågan: finns
  ett enklare ord, kan meningen missförstås?
- **"I vila", aldrig "i ro".** "Hålla kuben i ro" är en översättning av
  engelskans *at rest*; på svenska är ett föremål *i vila* eller *står
  still* (påpekat 2026-12-02, fy1-5.5). "I lugn och ro" och "i ro och mak"
  är riktig svenska och går bra. `verify-sprak.js` har regeln
  `i-ro-anglicism`. (Norskans *i ro* i `i18n/nb/` är rätt norska.)
- **Äldre text saneras inte retroaktivt** utan att användaren ber om det.
  Därför kör en full svepning bara de blockerande reglerna: sajten har en
  arvsskuld på ~850 förkortningar som inte ska blockera någon commit.

## Typografi (master)

### ⛔ FÖRBJUDET: emojis och dekorativa piktogram

**Emojis är strikt förbjudna överallt — i simuleringar, katalog, teori,
övningar, knappar, rubriker, kort och löptext. Inga undantag.** Färgglada
piktogram (📦, 🪨, 🚀, ⚛️, ⚠️, ✋, 🎈, ↕️, ✅, 🔍 osv.) får aldrig
användas som ikoner, rubrikprydnader eller blickfång. De ser
oprofessionella ut och "skriker AI" — exakt motsatsen till den sobra
laborationsestetiken sidan ska ha. Detta gäller även emoji-varianten av
symboler (med `U+FE0F` variation selector) och dingbat-emoji (☀️, ⭐, ✔️).

Ersätt i stället med:
- **Ingenting** — en ren textrubrik utan prydnad är förstahandsvalet.
- **Inline-SVG-ikoner** med `currentColor` (samma stil som `fs-btn`,
  logotypen, nav-pilarna) när en ikon verkligen behövs.

**Legitima undantag (INTE emoji):** matematiska och typografiska tecken som
→ ⟶ ⟂ · × ≈ ≤ ≥ ∝ ⟺ ⟹ ± ∑ √ ° ′ ″, pilar i formler/figurer, samt
grekiska bokstäver. Dessa är inte emoji utan riktig notation och ska
användas där de hör hemma. Tumregel: om tecknet bär matematisk/typografisk
betydelse i sammanhanget → behåll; om det bara är en färgglad dekoration →
ta bort.

### ⛔ "Siffra" är ALDRIG en synonym för "tal"

**En siffra är ett tecken (0–9); ett tal är det värde man bygger av
siffror** — precis som en bokstav inte är ett ord, utan det ord byggs av
(uttryckligt önskemål 2026-08-27). Att skriva "både siffran och variabeln
upphöjs" eller "räknar inte bara med siffror" lär eleven en
sammanblandning som senare gör positionssystemet, värdesiffrorna och
grundpotensformen svårare att förstå. Regeln gäller ALL text: teori,
övningar, exit tickets, nationella prov, pennlösningarnas tankebubblor,
simuleringar, visualiseringar, nyhetsartiklar och ordlistan.

| Skriv inte | Skriv |
|---|---|
| Både **siffran** och variabeln upphöjs | Både **talet** och variabeln upphöjs |
| räknar inte bara med **siffror** | räknar inte bara med **tal** |
| förenkla **siffrorna** för sig | förenkla **talen** för sig |
| data som inte är **siffror** | data som inte är **tal** |
| minus framför en negativ **siffra** | minus framför ett negativt **tal** |
| den **siffran** står i tabellen | det **värdet** står i tabellen |
| en **siffra** som säger de flesta ingenting | ett **tal** som säger de flesta ingenting |
| ju högre **siffra**, desto svagare ljus | ju högre **tal**, desto svagare ljus |

**Behåll "siffra" där det verkligen är tecknet 0–9:** värdesiffror och
gällande siffror, avrundningssiffra, entals-/tiondels-/heltalssiffra,
"talet 42 har två siffror", "den första siffran som inte är 0",
positionssystemets siffror, binära siffror, handskrivna siffror och
siffrorna i ett objektnamn. Ett tal kan också *skrivas med siffror* till
skillnad från med ord — "tolka svaret i ord, inte bara i siffror" är
alltså rätt.

**Hittar du felet någonstans: rätta det.** Välj ersättningsord efter vad
som avses — *tal* när det är ett tal, *värde* eller *mätvärde* när det är
ett mätresultat, *belopp* när det är absolutbeloppet. Se upp med *"ett
udda tal"*, som betyder något helt annat än "ett udda värde".

### Förkortningar skrivs ut i klartext

**Förkortningar ska generellt inte användas — skriv ut orden.** Gäller
genomgångar (`data/teori/*.md`), övningar, exit tickets, katalogtexter,
simuleringarnas löptext och nyhetsartiklar (uttryckligt önskemål
2026-08-25). En förkortning sparar några tecken men bryter läsflytet, och
för en elev som läser matematik eller fysik på ett andraspråk är den ett
extra hinder.

| Skriv inte | Skriv |
|---|---|
| t.ex. | till exempel |
| bl.a. | bland annat |
| m.m. | med mera |
| d.v.s. / dvs. | det vill säga |
| o.s.v. / osv. | och så vidare |
| etc. | och så vidare |
| ca | cirka |
| fr.o.m. / t.o.m. | från och med / till och med |
| s.k. | så kallad |
| jfr | jämför |

**Undantag (behåll förkortningen):**

- **Enheter och SI-beteckningar** — m/s, kg, N, °C, kWh, mm. De är
  standardiserade symboler, inte förkortningar.
- **Etablerade namn och akronymer** som skrivs så överallt — SI, LED, DNA,
  CERN, NASA, pH, KPI, GPS.
- **Rena räkne-/tabellsammanhang där utrymmet är hårt** — en axeletikett
  eller en trång tabellcell får korta av, men aldrig brödtext.
- **Citat och källhänvisningar** återges ordagrant.

### Tankstreck ska inte användas

**Skriv aldrig tankstreck (—) i text som eleven läser** (uttryckligt
önskemål 2026-08-26). I en fysik- och mattekontext står strecket ofta
alldeles intill en formel, och då **förväxlas det lätt med ett
minustecken**: "$F_G$ — kraften nedåt" läses som ett subtraktionsuttryck.
Risken är störst i täta sammanhang som sammanfattningarnas kort, där
formler och löptext ligger tätt.

Skriv om meningen i stället för att byta ut tecknet mot ett annat streck:

| Skriv inte | Skriv |
|---|---|
| Kraftmoment: $M = F \cdot l$ — kraft gånger hävarm | Kraftmoment: kraft gånger hävarm, $M = F \cdot l$ |
| Välj stödet — momentlagen ger … | Välj stödet. Momentlagen ger … |
| glider sist — fingrarna möts | glider sist. Fingrarna möts |
| Typuppgift — bräda på två stöd | Typuppgift: bräda på två stöd |

Verktygen är punkt (dela meningen), kolon (följt av en förklaring),
kommatecken och parentes. Gäller ALL text i nya och omskrivna
`::: sammanfattning`-block, och nyskriven text i teori, övningar, exit
tickets, katalog och simuleringar.

**Bindestreck (-) i sammansättningar är förstås oberört** (*x*-axeln,
*pq*-formeln), liksom minustecken (−) i matematik och intervallstreck i
sifferspann. Det är det LÅNGA strecket som pausmarkör i löptext som är
förbjudet. Äldre text på sajten har kvar sina tankstreck; de saneras inte
retroaktivt utan att användaren ber om det.

### Versaler
ALDRIG title case på svenska — endast första ordet i mening/rubrik med stor bokstav.
- ✓ "Elektrostatisk induktion"  ✗ "Elektrostatisk Induktion"
- ✓ "Visa laddningar"  ✗ "Visa Laddningar"

### Funktionsnamn och variabler i rubriker

**Ett funktionsnamn ska ALLTID stå med liten bokstav, också i rubriker:
`f(x)`, aldrig `F(X)`.** Versalen är upptagen: `F(x)` betecknar den primitiva
funktionen till `f(x)`, så en versaliserad rubrik påstår något helt annat än
den ska. Samma sak med `g`/`G`, `h`/`H` och `v`/`V` (volym): i matematik och
fysik är gemen och versal två olika storheter, inte två sätt att skriva samma.

Rubrikerna på sajten (`.lab-block-title`, härledningarnas `<summary>`,
sammanfattningskortens titlar, etiketter i visualiseringarna) sätts med
`text-transform: uppercase`. Två regler följer av det:

1. **Sätt beteckningen som matte, aldrig som vanlig text.**
   `::: formel "Derivatan av $f(x) = e^x$"`, inte
   `::: formel "Derivatan av f(x) = e^x"`. KaTeX undantas från
   versaliseringen av regeln `.katex { text-transform: none }` i
   `styles-laborans.css`, så matten behåller sitt skiftläge. **Rör inte den
   regeln**: utan den blir varje formel i en rubrik fel, och det ser inte
   trasigt ut, bara felaktigt (påpekat 2026-08-29: rubriken "Derivatan av
   $f(x) = a$" visades som "DERIVATAN AV F(X) = A").
2. **Skriver du ändå ut beteckningen i ren text** (i en HTML-rubrik, en
   canvas-etikett, en knapp eller något annat versalsatt element): låt då inte
   versaliseringen ändra betydelsen. Antingen sätts texten som matte,
   eller så formuleras rubriken om utan beteckning ("Derivatan av en konstant
   funktion").

`node .claude/verify-sprak.js` har regeln `funktionsnamn-i-rubrik`, som
blockerar en `:::`-titel med ett funktionsnamn utanför matte.

### Formler i rubriker: KaTeX sätts större än rubrikens teckenstorlek

**En formel i en `:::`-rubrik ska se lika stor ut som versalerna runt
omkring.** Rubrikerna är 11 px monospace i vikt 600 med versaler och
letter-spacing, och KaTeX ärver bara 11,55 px i normal vikt: "Knep: i högsta
punkten är $v_y = 0$" i `fy2-1.8` fick en formel som såg ut som finstil
bredvid de tunga versalerna (påpekat 2026-09-22). Det sköts centralt av
regeln `.lab-block-title .katex, .formel-harledning > summary .katex` i
`styles-laborans.css`, som sätter formeln i 1,4 em och nollställer
letter-spacing, så att siffror och parenteser når samma höjd som
versalernas kaphöjd. Du behöver alltså inte göra något i md-filen, men:

- **Rör inte regeln** utan att mäta om. Riktvärdet togs fram genom att
  jämföra formelns glyfhöjd med versalerna i en zoomad skärmdump (tips-,
  formel- och härledningsrubriker), inte på ögonmått i källan.
- **Gör du en NY sorts versalsatt rubrik** (ny blocktyp, ny summary, en
  etikett i en visualisering) som kan innehålla KaTeX: lägg till dess
  selektor i samma regel, annars får den den lilla formeln igen.
- **Granska i skärmdump**, inte i DOM:en. Felet syns bara i renderingen,
  och bara där rubriken faktiskt innehåller matte.

### Variabler och enheter
- **Fysikaliska variabler**: alltid *kursiv* — *F*, *Q*, *r*, *v*, *a*
- **Enheter**: alltid rakt — N, C, m/s, kg/m³
- **Konstanter har också benämning** — t.ex. *G* (gravitationskonstanten),
  *k* (Coulombs konstant), σ (Stefan–Boltzmanns konstant). Skriv aldrig
  bara symbolen utan att i närheten ange namn och värde med enhet.
- **Komponent-etiketter är INTE variabler** — bokstäver som identifierar
  ett objekt (inte en storhet) skrivs rakt:
  - L₁, L₂ (Lampa 1, Lampa 2) — rakt
  - A (amperemeter), V (voltmeter) — rakt
  - R₁, R₂ (resistans 1, 2) — *kursivt* (resistans är en storhet)
  - U, I, Q, P — *kursivt* (alla fysikaliska storheter)

  Tumregel: kan man säga "*storheten X*" om bokstaven (spänningen *U*,
  strömmen *I*, resistansen *R*)? Då är det variabel → kursiv. Är det
  ett *namn* på ett objekt (Lampa, Amperemeter)? Då är det etikett → rakt.

- **Variabler i sammansättningar (pq-formeln, x-axeln, k-värde) — kursiv
  variabeldel, rakt efterled.** I ord som "*pq*-formeln", "*abc*-formeln",
  "*x*-axeln", "*y*-led", "*k*-värde", "*m*-värdet", "*x*-koordinaten",
  "*x*-termer" ska variabeldelen kursiveras och bindestreck + efterled stå
  rakt (uttryckligt önskemål 2026-07-21). Gäller ÖVERALLT: rubriker,
  brödtext, blocktitlar, katalogtitlar/beskrivningar, övningar och exit
  tickets. Skrivsätt per kontext:
  - **md-löptext, rubriker och `data/ovningar.js`/`data/exittickets.js`**:
    markdown-kursiv — `*pq*-formeln`, `*x*-axeln`. Använd INTE math-block
    (`$pq$-formeln`) — TTS-manuset läser det som "p q -formeln" medan
    `*pq*` strippas till "pq-formeln"; markdown-formen ger alltså bättre
    uppläsning och identiskt manus med råtext.
  - **Fetstil**: nästla — `***pq*-formeln**` (kursiv variabel i fet fras).
  - **`:::`-blocktitlar** (`::: formel "*pq*-formeln"`): samma
    asterisk-form; renderarna i `katalog.html`/`avsnitt.html` gör om
    `*…*` till `<em>` (och `export-manus.html` strippar till råtext).
  - **Titlar i `data/katalog.js` och md-frontmatter** (`title:`): samma
    asterisk-form (frontmatter-värdet citeras: `title: '*pq*-formeln'`).
    Renderas via `emTitle()`-helpern i `katalog.html`/`avsnitt.html`;
    `keywords:`-listorna hålls ASTERISK-FRIA (råtext för sökningen).
  - **Rå HTML/JS-UI** (t.ex. visualiserings-moduler med `innerHTML`):
    `<em>pq</em>-formeln`.
  - **Kodkommentarer och GeoGebra-kommandonamn** (`` `IntegralMellan(från
    x-värde, …)` ``): råtext — ingen kursivering i kod.
  - **Radbrytningsskydd (automatiskt)**: `restoreMath()` i
    `katalog.html`/`avsnitt.html` wrappar `$x$-termen` och
    `<em>pq</em>-formeln` i en `.var-compound`-nowrap-span (CSS i
    `styles-laborans.css`) så att raden aldrig bryts efter bindestrecket —
    **rör inte den regeln/klassen.** Suspenderat led ("*x*- och *y*-led")
    får däremot brytas.

- **Variabler i inline-SVG-figurer**: kursiveringen gäller även i
  `<text>`-element i SVG, inte bara i markdown och KaTeX. Bokstaven i
  ett SVG-tal som "*v*₁ = 3,0 m/s" eller "*λ*₂ = 8,0 m" måste vara
  kursiv — wrappa den i `<tspan font-style="italic">v</tspan>₁ = 3,0 m/s`.
  SVG ärver inte `font-style` från omgivande HTML/CSS, så utan
  uttryckligt `font-style="italic"` (på `<text>` eller `<tspan>`) renderas
  variabeln rakt. Vanligaste fällan: man skriver in Unicode-subscript
  direkt i strängen (`λ₁`, `v₁`) och glömmer att kursivera bokstaven.
  Granska alltid figuren genom en skärmdump och kontrollera att varje
  variabel ser ut som "*v*", inte "v".

  **ALDRIG `font-style="italic"` på ett helt `<text>`-element som
  innehåller `= värde enhet`** — då blir mätetalet och enheten också
  kursiverade ("*I* = *4,0 A*" istället för "*I* = 4,0 A"). Detta är
  den vanligaste figurbuggen. Två säkra mönster:

  1. **Använd helpern `sceneQty(label)`** (eller `sceneVar(label)` för
     ren variabel utan värde). Den finns i `data/ovningar.js` och
     kursiverar bara variabeldelen före `' = '`. Använd den i alla
     figur-helpers (`makeBField`, `makeRefraction`, `makeForceDiagram`
     m.fl. gör det redan).
  2. **Skriv `<tspan>` manuellt** i rå-SVG: lägg italic på `<tspan>`,
     **inte** på `<text>`:
     ```html
     <!-- RÄTT -->
     <text font-size="13"><tspan font-style="italic">I</tspan> = 4,0 A</text>
     <!-- FEL -->
     <text font-size="13" font-style="italic">I = 4,0 A</text>
     ```

  **⚠️ Teori-figurer (`::: figur` i `data/teori`) ÄRVER kursiv stil.**
  `marked` lindar `<svg>` i ett `<p>`, och `.lab-block-figur p` är kursiv
  (bildtext-stil) → SVG-texten ärver `font-style: italic`, så **mätetal och
  enheter blir kursiva** trots att källan inte kursiverar dem (påpekat
  2026-07-01: "34 N" och "0,25 m" renderades kursivt). Detta neutraliseras
  globalt av regeln `.lab-block-figur svg { font-style: normal }` i
  `styles-laborans.css` — **rör inte den regeln.** Regeln sitter ENBART på
  `svg`-roten (inte på `text`), så det ärvda kursiv-värdet slås ut medan
  variabler som är explicit kursiva via `<tspan font-style="italic">` (eller
  ett helt `<text font-style="italic">` för en ren variabel) BEHÅLLER sin
  kursivering — presentationsattribut på `<text>`/`<tspan>` vinner över det
  ärvda värdet. Granska alltid en
  katalog-skärmdump (inte bara isolerad SVG) — kursiv-arvet syns bara i
  katalog-kontexten.

### Subscript

- **Sifferindex**: Unicode (Q₁, Q₂, v₀) eller `F_1` i math-block.
- **Bokstavsindex i löptext**: alltid math-block `$F_G$`, aldrig `*F*_G`
  (markdown sväljer underscore-tecknet och G blir kvar med `_` framför).
  Gäller även Unicode-tecken som ρ, σ, μ — skriv `$\rho_\text{guld}$`,
  inte `ρ_guld`.
- **Upright vs kursiv subscript**: bokstavs-subscript som är etikett (N,
  G, R, drag) ska renderas upright med `\mathrm{}`, inte kursivt.
  Build-skriptet `data/teori/build.js` har `uprightSubscripts()` som
  **automatiskt** konverterar `F_G` → `F_\mathrm{G}` i teori-bundeln —
  skriv enkelt `F_G`, `F_\text{drag}`. Siffror lämnas oförändrade.
- I `data/ovningar.js` finns ingen sådan transform — där måste du själv
  skriva `F_\\mathrm{G}` (med dubbelt backslash, se nedan).

### ⛔ Index och annat som inte är en variabel kursiveras ALDRIG

**Kursiveringen tillhör variabeln själv, ingenting annat som råkar stå
bredvid den.** Ettan i *m*₁ är en etikett som skiljer massa 1 från massa 2,
inte en storhet, och ska därför stå rakt — precis som KaTeX sätter den i
formeln ovanför (uttryckligt önskemål 2026-08-31). Lutar index och variabel
lika mycket ser raden dessutom annorlunda ut än formeln den förklarar, och
det är just den kopplingen där-listan finns till för.

Rakt (aldrig kursivt):

- **Sifferindex**: ₁, ₂, ₀ i *m*₁, *v*₀, *F*₂ — och siffrorna i `m_1`.
- **Etikett-index**: G i $F_G$, N i $F_N$, p i $E_p$ (sköts automatiskt av
  `uprightSubscripts()`, se ovan).
- **Operatorer och prefix framför variabeln**: Δ i Δ*t*, Σ, ∫, d i d*x*.
- **Mätetal, enheter och ord**: 1 J, 5,0 m/s, "Min", "Median".
- **Parenteser, kommatecken och likhetstecken.**

Kursivt: bara storhetsbeteckningen — latinsk (*m*, *v*, *T*) eller grekisk
gemen (*α*, *λ*, *ω*, *ρ*). Versal grekisk som är en storhet kursiveras
också (*Φ* för magnetiskt flöde), men Δ och Σ som operatorer gör det inte.

**Skriv alltså `- *m*₁ = massa hos föremål 1 (kg)`** i där-listan, med
asteriskerna om *bara* bokstaven. Samma sak i löptext, figurernas
`<tspan font-style="italic">`, formelkortens `.flbl`-spann och
canvas-etiketter: kursivera tecken för tecken, aldrig hela strängen.

⚠️ **Sätt aldrig `font-style: italic` (eller `font-family: KaTeX_Math`) på
en behållare som rymmer mer än variabeln.** Det var precis det felet i
`.vardef-stack .vardef-sym`, som kursiverade *allt* före likhetstecknet i
formelrutornas där-listor: sifferindexen, Δ i Δ*t*, "1 J" och till och med
prosarader som råkade innehålla ett likhetstecken (upptäckt 2026-08-31).
Regeln är numera tvåskiktad — `.vardef-sym` sätter upprätt KaTeX_Main och
`.vardef-sym em` matematikkursiven KaTeX_Math. **KaTeX_Math finns bara i
kursiv skärning**, så den familjen på en behållare lutar innehållet hur än
`font-style` står; den hör hemma enbart på det som ska vara kursivt.

### Exponenter och tiopotenser

**Använd ALDRIG Unicode-superscript-tecken (⁻, ¹, ², ⁷, ⁰ …) för exponenter
i löptext.** De ligger i olika teckensnittsglyfer med olika storlek och
baslinje, så `10⁻¹⁷` renderas ojämnt — minustecknet och siffrorna får olika
höjd och "hoppar". Extra synligt i fet/stor text. Återkommande fel (påpekat
2026-06-25).

Skriv i stället exponenten med riktig markup:

- **I HTML-kontext** (t.ex. `body`-strängar i `data/nyheter.js`, rå inline-SVG/
  HTML): `10<sup>−17</sup>`. Använd **äkta minustecken** `−` (U+2212) i
  exponenten, inte bindestreck `-`.
- **I markdown-/KaTeX-kontext** (`data/teori/*.md`, `data/ovningar.js`):
  math-block — `$10^{-17}$` (md) / `$10^{-17}$` med `\\` vid ev. kommandon (JS).
- **Sifferindex (subscript) i ren text** får använda Unicode (Q₁, v₀) — se
  Subscript ovan. Det är exponenter (superscript) som ALDRIG ska vara Unicode.

**Undantag — ren textkontext utan HTML/KaTeX-rendering:** där taggar visas
bokstavligen (t.ex. `research.citation` i `data/nyheter.js`, som renderas som
React-textbarn utan `dangerouslySetInnerHTML`) går varken `<sup>` eller
math-block. Skriv då `10^-17` (caret) eller behåll Unicode som nödlösning —
men välj alltid `<sup>`/math-block så fort kontexten faktiskt renderar dem.

### Vinklar betecknas α, inte θ

**En vinkel skrivs med *α* (alfa) — och därefter *β*, *γ*, *v* — aldrig med
*θ* (theta)** (uttryckligt önskemål 2026-08-31). Det är den beteckning
svenska läroböcker i fysik och matematik använder, och den eleven möter på
formelbladet; *θ* hör hemma i engelskspråkig litteratur och känns främmande
i en svensk genomgång. Gäller överallt: teori, övningar, exit tickets,
nationella prov, pennlösningarnas skisser, figurer (KaTeX såväl som SVG),
simuleringar och nyhetsartiklar.

- Skriv `\alpha` i KaTeX (`\\alpha` i JS-strängar) och α i SVG-etiketter,
  kursivt som alla andra variabler (`<tspan font-style="italic">α</tspan>`).
- **Vinkeländringar** följer med: `$\Delta \alpha$`, aldrig `$\Delta \theta$`.
- **Behövs en andra vinkel tar du β, sedan γ, aldrig någon annan grekisk
  bokstav** (påpekat 2026-09-30: kaströrelseuppgifterna i ett övningsblad
  betecknade landningsvinkeln med *φ*, som eleverna inte känner igen).
  Den första vinkeln som förekommer i uppgiften, till exempel utkastvinkeln
  eller backens lutning, får α. Nästa vinkel, till exempel hastighetens
  vinkel vid landningen, får β.
- **Undantag:** en beteckning som hör till en etablerad formel där något
  annat är standard behålls — sfäriska koordinater, fasvinkeln *φ* i
  svängningar, *λ* för våglängd. Det är *θ* som generell vinkelbeteckning
  som är bortvald.
- Äldre text saneras inte retroaktivt utan att användaren ber om det (det
  finns *θ* kvar i `handskrift.js`), men **allt nyskrivet och omskrivet
  använder α**.

### T heter periodtid, aldrig bara period

**Storheten *T* (tiden för ett varv eller en hel svängning) heter
periodtid** i all fysiktext: teori, där-listor (`*T* = periodtid (s)`),
övningar, exit tickets, prov, simuleringar, pennlösningar och filmer
(användarkrav 2026-11-14; hela sajten gicks igenom samma dag med
`.claude/periodtid-byte.py`). Räknas svängningar ("tio perioder") skrivs
**svängningar** eller **varv**: "tar tid på tio svängningar". Undantag:
matematikens period hos en funktion ("perioden för sin *x* är 360°") och
sökorden, där "period" står kvar som synonym.

### Standardbeteckningar för krafter

- **Tyngdkraften betecknas ALLTID `F_G` med STORT `G`** — aldrig `F_g`
  (litet g). Litet `g` är *tyngdfaktorn* (9,82 N/kg), en helt annan storhet;
  använder man `F_g` blandar man ihop kraften med faktorn. Gäller överallt:
  md-teori, `data/ovningar.js`, KaTeX, JSX-formelkort, canvas- och
  SVG-etiketter (`<tspan>G</tspan>`, inte `g`). `G` är en upright
  etikett-subscript (se ovan), så `F_\mathrm{G}` i ovningar.js / rå-KaTeX.
- Övriga vedertagna kraftbeteckningar: normalkraft `F_N`, spännkraft `F_S`,
  friktionskraft `F_f`, resulterande kraft `F_R`, elektrisk kraft `F_e`.

### Hårt mellanslag (NBSP) i löptext

Använd NBSP (U+00A0) eller pakka i math-block (`$…$`) för att förhindra
radbrytning mellan ihörande element. Math-blocket har `white-space: nowrap`
(regel i `styles-laborans.css`) → hela uttrycket flyttas tillsammans.
**Rör inte den CSS-regeln** utan att samtidigt återinföra NBSP överallt.

Tre fall där radbrytning måste förhindras:

1. **Tusentalsgrupper**: `10 000 Pa` (NBSP), inte `10000 Pa`. Vid flera
   grupper i samma tal (`10 130 000`) — *alla* mellanslag är NBSP.
2. **Värde + enhet**: `5,0 m/s` (NBSP mellan 5,0 och m/s). Gäller också
   `100 °C`, `180°`, `5 %`, `3 st`.
   **All markdown sköts automatiskt** av `radbrytning.js` (2026-12-23), som
   `restoreMath()` i `katalog.html`, `avsnitt.html`, `np.html`,
   `sammanfattningar.html` och `slumpa-uppgifter.js` anropar: tal + enhet,
   också procent, promille och tusentalsgrupperna framför, får hårt
   mellanslag. En inline-formel före enheten (`$p$ %`, `$x$ km`) limmas
   ihop med den i en nowrap-span. Text i svg och kod rörs inte. Ladda
   filen på varje ny sida som renderar markdown, och skriv aldrig en egen
   kopia av regeln. I HTML-strängar som inte går genom renderarna
   (`data/nyheter.js`, `data/begrepp.js`) skrivs det hårda mellanslaget
   direkt i källan.
   **⛔ Alla enheter, på hela sajten** (användarkrav 2026-11-12: "10" och
   "meter" bröts på var sin rad i Exempel 1 i `fy2-2.13`). Det gäller både
   enhetssymboler (`10 m`, `3 kWh`, `20 °C`) och utskrivna enheter
   (`10 meter`, `5 minuter`, `200 kr`, `3 ljusår`), och tusentalsgrupperna
   framför dem (`2 500 meter`). Enhetslistan bor i `radbrytning.js`
   (`ENHETER`) och används också av `.claude/nbsp-enhet.js`. **Teorin**
   (`data/teori/build.js`), **övningarna och exit tickets** sköts
   automatiskt: skriv vanligt mellanslag, och kör aldrig `--laga` på
   `data/ovningar.js` (figurkodens koordinater skadas). **Allt annat**
   (prov, nyheter, ordlistan, katalogen, simuleringarna, sidorna i roten)
   ska ha U+00A0 i källan: `node .claude/verify-nbsp-enhet.js` ger fel på
   varje vanligt mellanslag mellan tal och enhet, och `--laga` byter dem.
   Saknas en enhet i listan, lägg till den i `ENHETER`. Pennlösningarna
   undantas (de ritas glyf för glyf och bryter aldrig rad).
3. **Variabel + värde + enhet**: ALLTID math-block — `$g = 9{,}82\ \mathrm{N/kg}$`.
   Gäller alla operatorer: `=`, `≈` (`\approx`), `<`, `>`, `≤` (`\leq`),
   `≥`, `∝` (`\propto`), `≠`.
4. **Hela relationen i ETT math-block** — en relation mellan storheter
   (t.ex. `F_f = F_drag`, `F_N = F_G`) skrivs som **ett** sammanhållet
   math-block `$F_f = F_\text{drag}$`, ALDRIG som två separata inline-math
   med operatorn utanför (`$F_f$ = $F_\text{drag}$`). I det senare fallet är
   ` = ` vanlig löptext och webbläsaren får bryta raden vid operatorn, så
   `F_drag` hamnar på nästa rad. Math-blocket har `white-space: nowrap` och
   håller ihop hela uttrycket. Återkommande fel (påpekat 2026-06-22).
5. **ALDRIG markdown-kursiv variabel följt av värde** (`*t*₁ = 0 min`,
   `*t* = 5,0 s`) i löptext eller frågestam — använd math-block
   (`$t_1 = 0\ \mathrm{min}$`, `$t = 5{,}0\ \mathrm{s}$`). Markdown-formen
   bryter raden mellan beteckning och värde (` = värde` är vanlig löptext),
   och **inuti en fet `::: exempel`-stam** (`**…**`) kolliderar dessutom
   asteriskerna i `*t*` med fet-asteriskerna `**` så att hela frågan
   renderas kursiv med en lös `*` i kanten. **Det får ALDRIG ske en
   radbrytning mellan beteckning, likhetstecken och värde** — pakka alltid
   `beteckning = värde [enhet]` i ett math-block. Återkommande fel
   (påpekat 2026-06-23).

Math-block ($...$) är immuna mot NBSP-behov — inom KaTeX används `\,`
som tunt skyddande tusentalsavgränsare (`2\,700`).

**Anti-mönster** (vanligast): `(m = 150 g)` i parentes — varken kursiv eller
math. Rätt: `($m = 150\ \mathrm{g}$)` i md, `($m = 150\\ \\mathrm{g}$)` i JS.
Stanna alltid upp vid "(*m* = …)", "(*V* = …)", "(*t* = …)"-mönster och
pakka hela parentesen i math-block.

4. **Öppningsparentes direkt före inline-formel** — `($q_e = …$)`. KaTeX
   renderar formeln som inline-block, så webbläsaren får bryta raden mellan
   `(` och formeln → `(` blir ensam kvar i radslutet. **Detta hanteras numera
   automatiskt** av `restoreMath()` i `katalog.html`, som limmar ihop `(` med
   den efterföljande inline-formeln i en `.math-paren`-nowrap-span (CSS i
   `styles-laborans.css`). Du behöver alltså *inte* göra något särskilt i
   md/JS — men **rör inte** den regeln eller CSS-klassen utan att förstå
   detta. Skriver du rå inline-HTML/SVG (utanför markdown-pipelinen) gäller
   inte automatiken: lägg då parentesen *inuti* formeln, `$(q_e = …$`.

### ⛔ Nowrap-omslag kring formler körs mot platshållarna, aldrig mot `$` i texten

**Ett mönster som letar `$…$` i den färdiga texten vet inte vilka
dollartecken som öppnar och vilka som stänger.** `restoreMath()` hade två
sådana (parentes + formel, formel + bindestreck + efterled). I
`VL = $3x - 5$ och HL = $-x + 3$` paras då slutet på första formeln ihop
med början på nästa (`$ och HL = $-x`): KaTeX satte "och HL =" som kursiv
matte, och formlerna runt omkring visades med dollartecken (påpekat
2026-11-05 i Exempel 1 i `ma1c-4.9`; samma fel låg på drygt 30 ställen, i
alla texter där en formel börjar med minus framför en bokstav, `$-x$`,
`$-c$`, `$-i$`).

- Omslagen körs nu mot platshållarna `@@LABMATH<n>@@` **innan** formlerna
  sätts tillbaka, i `katalog.html`, `avsnitt.html`, `np.html` och
  `sammanfattningar.html`. `nyheter.html` har inga platshållare, och där
  paras formlerna från vänster till höger (`prepMath`) innan parentesen
  limmas.
- **Skriv aldrig ett nytt omslag som matchar `\$[^$]+?\$` i
  återställd html.** Matcha platshållaren, eller para formlerna från
  vänster först.
- Innehållet behöver inte skrivas om: `$-x + 3$` är rätt i md-källan.
- **Inline-kod (`` `y = 7.5x + 3` ``) bryts aldrig**, eftersom eleven
  skriver av kommandot exakt i GeoGebra (regeln `:not(pre) > code` i
  `styles-laborans.css`).

### ⚠️ Inline-math `$…$` måste ligga på EN källrad — aldrig radbrytas

**Ett inline-math-span (enkelt `$…$`) får ALDRIG spänna över en radbrytning i
md-källan.** marked+KaTeX kräver att hela `$…$` ligger på en rad. Bryts det
mitt itu — t.ex.

```
sinusraden är $\dfrac{\sqrt{0}}{2},\ \dfrac{\sqrt{1}}{2},\
\dfrac{\sqrt{2}}{2}$ — täljarens rot …
```

— så bryts delimiter-paringen och felet **kaskaderar**: efterföljande löptext
hamnar i math-mode, mellanslagen strippas och rå LaTeX visas
("täljarensroträknarbarauppp…"). Radbryt alltid MELLAN math-spann, aldrig
inuti ett. Långa inline-formler får hellre ligga på en lång rad (eller göras
till ett `$$…$$`-displayblock, som DÄREMOT får spänna flera rader).

**Verifierarna fångar INTE detta** — bara en katalog-skärmdump avslöjar det.
Vanlig fälla när subagenter radbryter för ~76-teckensmarginal. Scanner: dela
på `$$…$$`, splitta resten på `$`, flagga udda index som innehåller `\n`.

### ⚠️ Figur-viewBox får aldrig klippa cirkeln/kurvan; axeletikett aldrig på kurvan

När en `::: figur` innehåller en cirkel eller kurva: sätt viewBoxen så att
HELA geometrin ryms med ~3 px marginal (räkna `cx±r`, `cy±r` — inte på
ögonmått). Lägg axeletiketten (`x`/`y`) vid pilspetsen, **ovanför/bredvid**
kurvan, och kontrollera numeriskt att glyfboxen inte överlappar cirkeln (vid
etikettens x är cirkelns rand `cy − √(r² − (x−cx)²)`). `verify-figur-bounds.js`
fångar INTE detta (den mäter TEXTENS klipp — se avsnittet om etiketter nedan —
inte geometrins; phantom-punkter i 0,0 gör vänster/topp-marginal negativ) —
granska ALLTID skärmdump.

### ⚠️ Kurvor ska ritas UR SIN FUNKTION — aldrig på fri hand

**En graf är en matematisk kurva, inte en teckning.** Rita den genom att
räkna ut punkter ur funktionen och sampla TÄTT — aldrig genom att gissa
några punkter och dra raka streck emellan. En polylinje med långa segment
ger synliga facetter och en spetsig topp där kurvan ska vara rund
(uttryckligt önskemål 2026-08-20: normalfördelningskurvorna i `ma2c-6.5`
var "spetsigt och hackigt" i stället för "fina och jämna klockkurvor").

- **Sampla ur formeln med steg ≤ 4 enheter** och skriv ut punkterna som en
  polylinje, ELLER rita med riktiga kurvkommandon (`C`, `Q`, `A`). Ett
  litet genereringsskript i scratchpad är alltid rätt väg — skriv aldrig
  koordinaterna för hand.
- **Toppar och vändpunkter måste ha en punkt PÅ SIG och punkter tätt
  omkring**, annars blir extrempunkten ett hörn. Det är där facetteringen
  syns värst.
- **`node .claude/verify-kurvor.js` före commit.** Den flaggar paths som
  bara har `M`/`L`, svänger mjukt i minst tre hörn och har segment längre
  än 10 px renderat.
- **Avsiktligt raka grafer är undantagna** — en v–t-graf med konstant
  acceleration, en styckvis linjär funktion, en area-polygon. Verifieraren
  skiljer dem åt på svängvinkeln: knäckar skarpare än 40° räknas som
  avsiktliga hörn.

**Fysiken ska stämma i kurvans form, inte bara i dess etiketter.** Tre
normalfördelningskurvor med samma medelvärde men olika spridning har
**samma area** (arean under en täthetsfunktion är alltid 1), så höjden är
omvänt proportionell mot spridningen: $h = C/\sigma$. Ritar man dem på
ögonmått blir "högre och smalare" fel i förhållande till "lägre och
bredare", och figuren motsäger texten bredvid.

### ⚠️ Figurernas storlek: skala upp `width`/`height`, aldrig 1:1

**En teori-figur ska renderas STÖRRE än sin viewBox**, så att etiketterna
hamnar i nivå med brödtexten (17 px) i stället för de 9–13 px de ritas i.
Figurerna ritas alltså fortfarande i bekväma viewBox-koordinater, men
`<svg>`-taggens `width`/`height` sätts till viewBox-måtten **gånger en
skalfaktor** (uttryckligt önskemål 2026-08-20: "alla har inte så bra syn").

Räkna faktorn så här — den minsta av fyra gränser:

```
k = min( 664 / viewBoxBredd,      // får inte bli bredare än spalten
         520 / viewBoxHöjd,       // rimligt tak i höjdled
         19  / största font-size, // texten ska inte svälla förbi brödtexten
         1.8 )                    // generellt tak
width = round(viewBoxBredd · k)   height = round(viewBoxHöjd · k)
```

- **Spalten är 664 px** (figurblockets innehållsbredd på bred skärm). En
  figur som sätts bredare krymps av `max-width: 100%`, och då blir skalan en
  annan än den avsedda — `verify-figur-bounds.js` ger fel på det.
- **Samma k i båda led**, annars förvrängs figuren. Aldrig k < 1.
- **Rör aldrig viewBoxen eller koordinaterna** när du skalar — bara de två
  attributen. Geometri, etiketter och streckbredder följer med av sig
  själva, så inga nya kollisioner kan uppstå.
- **Hover-etiketter räknas som text**: en dold etikett i font-size 10 i en
  figur med k = 1,2 renderas som 12 px och är för liten. Sikta på minst
  ~13 px renderat — dela hellre etiketten på två rader i större grad än att
  låta den ligga på en rad i mikroskopisk stil. (Upphöjda exponent-`tspan`
  är förstås mindre än sin bastext, som sig bör.)
- **CSS:en har en fälla**: `marked` lindar `<svg>` i ett `<p>`, och
  bildtextens `max-width: 46ch` träffade därför även figuren och kapade
  varje figur till 405 px. Undantaget `.lab-block-figur p:has(> svg)` i
  `styles-laborans.css` löser det — **ta inte bort det**, då blir alla
  figurer små igen oavsett vad `width` säger.

### ⚠️ Etiketter får aldrig klippas av viewBox-kanten — räkna på TEXTENS BREDD

En SVG-etikett har en bredd, och den bredden ryms inte alltid innanför
viewBoxen. Klassikern är **diagrammets y-värden**: de sätts med
`text-anchor="end"` några px till vänster om y-axeln, och då sticker den
BREDASTE siffergruppen ut åt vänster — "300" fick sin första siffra avhuggen
i `ma2c-3.5` (påpekat 2026-08-15), och samma fel fanns i tio figurer till
(bl.a. y-värdena i `ma3c-2.1` och `ma4-2.5` samt hela x-axelpilen i
`fy2-2.12`). Det ser inte trasigt ut i källan — bara i renderingen.

Räkna alltid ut etikettens ytterkanter innan du sätter viewBoxen:

- `text-anchor="end"` → texten går från `x − bredd` till `x`
- `text-anchor="middle"` → `x ± bredd/2`
- `text-anchor="start"` → `x` till `x + bredd`

Bredden är ≈ `0,54 · font-size` per siffra, ≈ `0,50` per gemen och
≈ `0,68` per versal — exakta värden finns i **`.claude/teckenbredd.js`**
(uppmätta i Chrome i figurernas typsnittsstack). Behöver du bredden i ett
skript: `require('.claude/teckenbredd.js').textWidth(str, fontSize)`.

- **Dimensionera efter den bredaste etiketten**, inte efter den första:
  y-skalans "300" är bredare än "0", och "10 000" bredare än "500".
- **Utöka hellre viewBoxen (och `width`/`height`) än att krympa gapet till
  axeln** — 4–6 px luft mellan tal och axel ska finnas kvar.
- **Ryms etiketten inte ens då: flytta den in i en fri yta i stället**
  (t.ex. in i figuren med `text-anchor="start"`), och kontrollera att den
  inte hamnar på en linje.
- Detsamma gäller **geometrin**: `fy2-2.12` hade axelpilens spets 36 px
  utanför viewBoxen, så hela pilen försvann.

`node .claude/verify-figur-bounds.js` mäter detta automatiskt (både i
höjd- och sidled) för alla `::: figur` — men bara för text utan egen
`transform`; roterade etiketter och simuleringarnas scener måste du
fortfarande granska i skärmdump.

### Bråk i löptext: `\dfrac` — aldrig `\frac`, och ALDRIG `\tfrac`

**Ett inline-bråk i brödtext skrivs alltid `$\dfrac{15}{4}$`** (påpekat
2026-08-19, 2026-08-25 och 2026-08-26). KaTeX renderar `\frac` inline i
*textstyle*, alltså med minisiffror i täljare och nämnare — bråket blir
mindre än omgivande text och "flyter inte ihop" med den. `\dfrac` tvingar
fram displaystyle, så bråket får samma teckenstorlek som brödtexten runt
omkring.

⛔ **`\tfrac` får ALDRIG användas — inte ens där undantagen nedan gäller.**
Det är den vanligaste orsaken till fula minibråk (`$f = \tfrac{1}{T}$` i
härledningen i `fy2-1.4` (dåvarande fy2-1.3), påpekat 2026-08-26 — 169 sådana bråk fanns då i
teorin, övningarna, exit tickets och de nationella proven). `\tfrac` tvingar
fram textstyle *oavsett* omgivning, så det ger ett litet bråk även inuti ett
`$$…$$`-block där allt annat är stort. Skriv `\dfrac` i löptext och `\frac`
där ett litet bråk faktiskt är rätt (undantagen nedan) — `\tfrac` behövs
aldrig.

**Kör `node .claude/verify-brak.js` före commit.** Den granskar alla
inline-spann i `data/` och känner igen undantagen automatiskt.

Gäller överallt inline-matte förekommer: `data/teori/*.md` (löptext,
`:::`-rutor, figurernas bildtexter), `data/ovningar.js` (frågestammar och
svarsalternativ), `data/exittickets.js` (frågor, `choices`, `why`) och
`data/nyheter.js`. I JS-filerna dubblas backslashen: `\dfrac`.

**Undantag — där `\frac` är rätt och `\dfrac` skulle bli fel:**

- **Blandad form.** `$3\frac{3}{4}$` (3 hela och 3 fjärdedelar) ska ha det
  lilla bråket bredvid heltalet — det är så blandad form skrivs, och ett
  `\dfrac` här gör bråket lika stort som heltalet. Regeln i praktiken: står
  det en **siffra direkt före** `\frac`, behåll `\frac`.
- **Displayblock** (`$$…$$`) och `\displaystyle` — redan displaystyle,
  `\dfrac` tillför ingenting.
- **Exponenter och index**: `$e^{i\frac{\pi}{3}}$`, `$10^{\frac{1}{2}}$`.
  Ett bråk i upphöjt läge ska vara mindre än bastexten.
- **Nästlade bråk**: det inre bråket i
  `$x = \dfrac{\lg\left(\frac{3}{4}\right)}{\lg\left(\frac{5}{2}\right)}$`
  behåller `\frac`, annars sväller uttrycket ur raden.
- **Under rottecken**: `$T = 2\pi\sqrt{\frac{m}{k}}$`, `$\omega =
  \sqrt{\frac{k}{m}}$`. Ett `\dfrac` drar ut rotmärket på höjden så att
  raden spränger radavståndet — värre än storleksskillnaden.
- **Parentes upphöjd till en exponent**: `$\left(\frac{p}{2}\right)^2 - q$`
  (diskriminanten i *pq*-formeln) — hela parentesen läses som en enhet i
  textstyle.

### ⚠️ Block-formler får aldrig klippas av sin egen ruta

**KaTeX ritar bråkens nämnare en bit NEDANFÖR sin egen ruta**, samtidigt som
`.katex-display` **klipper i höjdled** (`overflow: hidden`, och
`overflow-y: hidden` på de rutor som scrollar i sidled). Utan luft kapas
alltså bläcket rakt av, och det syns bara i renderingen: källan ser felfri
ut. Felet som utlöste regeln (rapporterat 2026-08-29): i
sammanfattningsrutan i `ma3c-3.1` var nedre halvan av nämnaren **`a`** i
$f'(x) = \dfrac{g'(x)}{a}$ bortklippt på en telefon. Uppåt behövs ingen
luft — KaTeX reserverar alltid gott om plats ovanför bläcket.

Luften sätts på två ställen — rör dem bara med den här regeln i huvudet:

1. **`--katex-luft-botten`** i `styles-laborans.css` (`:root`) är den
   padding som vidgar rutans klippyta nedåt. Marginalreglerna för
   `.katex-display` (i `styles-laborans.css`, `np.html` och
   `nyheter.html`) räknar bort lika mycket med `calc()`, så att luften
   under formeln blir densamma som förr. **Ändrar du den ena måste du
   ändra den andra**, annars flyttar sig hela sidans vertikala rytm.
   (Marginaler kollapsar mot grannens marginal, padding gör det inte —
   därför räcker det inte att bara lägga på padding.)
2. **`skalaNed()`** i `formelpassning.js` skalar ned
   en formel som är för bred och sätter då rutans höjd själv. Höjden ska
   räknas på INNEHÅLLETS höjd (`scrollHeight`), aldrig på `.katex`
   `offsetHeight` — den saknar överhänget, och det var precis så `a`:et
   kapades. Rutans egen padding läggs på när `box-sizing` är
   `border-box`.

**Kör `node .claude/verify-formelklipp.js` före commit** när du rört
teorins formler, `.katex-display`-CSS:en eller nedskalningen. Den laddar
avsnitten på 390×844 (smalast, där formlerna skalas ned och klippet slår
hårdast), fäller ut härledningarnas dropdowns och mäter bläckets
utsträckning mot rutans klippkant. Bara kanter som verkligen klipper
granskas: en `overflow-x: auto`-ruta får ha innehåll utanför i sidled,
det går att dra fram.

**Granska dessutom i skärmdump på 390 px** när du lagt in en ny sorts
formel (nästlade bråk, höga rottecken, `\begin{array}` med bråk på sista
raden). Mätningen är geometrisk och kan i teorin missa ett tecken vars
glyf sticker längre ned än sin ruta.

**Breda formler bryts av `formelpassning.js`** (katalogen och
avsnittssidan, 2026-12-22): vid pilar och `\qquad`, sedan vid
likhetstecknen, och först därefter skalas formeln ned (aldrig under 55 %,
då rullar den i stället i sin egen ruta). Klassen `.en-rad` stänger av
webbläsarens egen brytning, som annars delar formeln mitt i en produkt så
att bråken krockar. Ta inte bort den klassen. En kedja med likhetstecken
behöver alltså inte delas för hand för mobilens skull.

### Mätvärdesklammern: ett värde per rad, alltid

**Värdena i en mätvärdesklammer staplas ALLTID, ett värde per rad**
(uttryckligt krav 2026-10-12), även när det bara är två korta värden som
skulle få plats bredvid varandra. Samma sak gäller varje rad i en
`aligned`-, `cases`- eller `array`-uppställning. Radbrytningen skrivs
`\\` i radslutet i md-filerna och `\\\\` i JS-källan:

```
\left[ \begin{array}{l}
k = 40\ \mathrm{N/m} \\
n = 2
\end{array} \right]
```

Ett ensamt bakstreck (`\` i md, `\\` i JS) ger ingen radbrytning i KaTeX,
bara ett mellanslag, och inget felmeddelande. Värdena hamnar då på samma
rad utan att något ser trasigt ut i källan. Felet hände 2026-10-12 i
Exempel 3 i `fy2-2.2` (klammern med *k* och *n*), och när verifieraren
först kördes hittades samma fel i `fy2-1.8`. Den vanligaste orsaken är att
ett block skrivs eller flyttas med ett skript, där bakstrecken halveras på
vägen. **Kör `node .claude/verify-matte-radbrytning.js` före commit**, och
titta på klammern i skärmdump när du skrivit en ny.

### JS-strängar: dubbla alla backslash

I `data/ovningar.js` (och andra `.js`-filer där KaTeX-källa ligger i
template literals): **alla backslash dubblas**, annars sväljer JS dem och
KaTeX får råtext. I `.md`-filer används enkla backslash.

- md: `Räkna med $g = 9{,}82\ \mathrm{N/kg}$.`
- JS: `` `Räkna med $g = 9{,}82\\ \\mathrm{N/kg}$.` ``

Gäller alla KaTeX-kommandon: `\\cdot`, `\\frac`, `\\sqrt`, `\\left`,
`\\right`, `\\sin`, `\\alpha`, `\\mathrm`, `\\,` osv. Titta i grannraderna
— om de använder `\\cdot` ska din också göra det.

### Värdesiffror: räkna om avrundningen, gissa aldrig

**Slutsvaret avrundas till lika många värdesiffror som den minst
noggranna given — och avrundningen ska räknas ut, inte "kännas rimlig".**
Felet som utlöste regeln (påpekat 2026-08-22): $78{,}56\ \mathrm{N}$
skrevs $\approx 80\ \mathrm{N}$ i pennlösningen till `fy2-1.2`, trots att
givna 20 kg, 1,0 m och 2,5 m ger **två** värdesiffror — rätt svar är
**79 N**. Talet såg ut att "höra hemma" vid 80 eftersom grannsvaret i
uppgiften var 120 N, och ingen verifierare fångar det.

- **Räkna avrundningen som ett eget steg.** Skriv ut det oavrundade värdet,
  bestäm antalet värdesiffror ur givna data, och avrunda sedan siffra för
  siffra: 78,56 → två värdesiffror → 7 och 8 behålls, nästa siffra är 5 →
  **79**. Runda ALDRIG "till närmaste tiotal" bara för att talet är tvåsiffrigt
  — 79 har redan två värdesiffror.
- **Nollor räknas inte som värdesiffror i början av talet.** 117,84 med två
  värdesiffror blir 120 N (= 1,2 · 10²) — där är tiotalsavrundningen rätt,
  och just den likheten gör 78,56 → 80 lätt att skriva av misstag.
- **Samma tal, samma avrundning överallt.** Pennlösningen
  (`::: handskrift`), `::: textlosning`, svarsraden, tankebubblorna,
  figurens etiketter och eventuella övningar/exit tickets måste visa
  identiskt avrundat svar. Ändras ett svar: grepa på BÅDA formerna (det
  oavrundade och det avrundade) i `data/teori/`, `handskrift.js`,
  `data/ovningar.js` och `data/exittickets.js`.
- **Överslag ska märkas ut som överslag.** Resonerar texten med grovt
  avrundade värden ("ungefär 200 N minus ungefär 120 N ger 80 N") måste det
  stå att det är ett överslag, och den exakta räkningen redovisas separat —
  annars ser två olika svar (80 N och 79 N) ut som ett fel.
- **Mellanled avrundas aldrig** (redan regel i `handskrift.js` filhuvud):
  196,4 och 117,84 bärs vidare oavrundade, och avrundningen sker först i
  sista steget.

### Formler som inte står i formelsamlingen härleds i lösningen

**En lösning får bara börja i formler som står i formelsamlingen**
(användarkrav 2026-12-11, gäller hela sajten: teori, exempel,
pennlösningar, övningar, exit tickets, prov, övningsblad och
lösningsförslag). Eleverna kan inte slå upp en formel som inte står där,
och man kan inte räkna med att de kan den utantill. Ett samband som
bara följer ur formelsamlingens formler härleds därför i varje lösning
där det används. Exempel är radien $r = \dfrac{m \cdot v}{q \cdot B}$ och
periodtiden $T = \dfrac{2\pi \cdot m}{q \cdot B}$ för en laddning i ett
magnetfält.

1. Ställ upp det fysikaliska villkoret: $F_\mathrm{m} = F_\mathrm{c}$.
2. Sätt in formlerna ur formelsamlingen:
   $q \cdot v \cdot B = \dfrac{m \cdot v^2}{r}$.
3. Lös ut den sökta storheten, en operation per rad (i pennan med
   elevens redovisningsläge, Båda led eller Väggen).
4. Först därefter kommer klammern med värden och insättningen.

- **Ingen grön formelruta (`::: formel`) för sådana samband.** Teorin får
  gärna resonera om vad sambandet visar (vad som gör cirkeln större), men
  som en härledning i löptexten, inte som en formel att lära sig.
- **Hänvisa inte till härledningen i en annan uppgift.** Gör om den.
  En tidigare deluppgift i samma uppgift går bra.
- **Referens:** `fy2-3.4`, avsnittet "Cirkelbana i ett homogent
  magnetfält", exempel 2 och 3, och `radieUrCentripetal` i
  `handskrift.js`.
- Äldre innehåll har fortfarande lösningar som börjar i härledda formler.
  Rätta dem när du ändå arbetar i avsnittet.

### Räkningen ska räknas om, inte läsas

**Ett slutvärde får aldrig skrivas in utan att det räknats fram ur just det
led som står före det — och facit (`answer.value`) ska vara samma tal som
svarsraden.** Felet som utlöste regeln (påpekat 2026-10-02): stighöjden i
`fy2-1.8` stod som $\dfrac{324 \cdot 0{,}25}{19{,}64} = 8{,}2\ \mathrm{m}$,
fast kvoten är 4,1. Uppställningen var rätt, men slutvärdet hade räknats
med $\sin 30^\circ$ i stället för $\sin^2 30^\circ$, och facit följde
slutvärdet. Ett sådant fel ser helt rimligt ut för den som läser, och en
elev som räknar rätt får "fel" av sidan. När
`node .claude/verify-rakning.js` först kördes hittade den sex fel till av
samma sort: en acceleration på 1,32 m/s² i stället för 2,2, ett friktionstal
0,094 som borde varit 0,47, ett facit på 1 929 N mot svarets 2,4 kN, ett
facit dubbelt så stort som lösningens svar (med "Vänta, låt mig räkna om …
Hmm." kvarlämnat i lösningen) och 1 176 J avrundat till 1,1 kJ.

- **Räkna varje led på nytt med räknaren (eller Node)** innan det skrivs:
  insättningsledet, varje mellanled och slutvärdet. Skriv aldrig ett tal
  för att det "ser rimligt ut" eller för att det stod i ett tidigare utkast.
- **Facit kopieras från svarsraden, aldrig tvärtom**, och ändras ett svar
  ändras facit i samma redigering.
- **En lösning får aldrig innehålla spår av omräkning** ("Vänta", "Hmm",
  "låt mig räkna om", "korrigerar jag"). Räkna klart först, skriv sedan
  lösningen rent.
- **Ändras givna data i en uppgift** (för att få ett rimligare svar) ska
  hela kedjan räknas om: frågestammen, varje led, svarsraden och facit.
- **Kör `node .claude/verify-rakning.js` före commit.** Den räknar om alla
  led som bara innehåller tal och jämför facit med svarsraden. Den granskar
  inte algebran (led med bokstäver hoppas över) och inte pennlösningarna i
  `handskrift.js`, så räkna själv där. Ett medvetet felräknat led (en
  elevlösning som ska granskas) läggs i listan `UNDANTAG` i skriptet.

### Decimalformatering

**Exakt noll skrivs ALLTID utan decimaler** — `0`, aldrig `0,0`, `0,00`,
`-0,0` osv. Gäller överallt värden visas (avläsningar, etiketter i scen/
canvas/SVG, diagram, formelkort, övningar). Ett värde som *avrundas* till
noll (t.ex. 0,03 m/s vid en decimal) räknas också som noll och skrivs `0`.
Decimalsiffror på en nolla ser ut som onödigt brus. Varje sifferformaterare
i projektet måste hantera detta (lägg `if (parseFloat(s) === 0) return '0';`
direkt efter `toFixed`):

```javascript
const formatNumber = (num, decimals = 2) => {
    const s = num.toFixed(decimals);
    if (parseFloat(s) === 0) return '0';        // exakt/avrundat noll → "0"
    return s.replace('.', ',');
};
```

Tusentalsavgränsare-helper (NBSP):
```javascript
function fmtNum(n, d) {
    const s = n.toFixed(d);
    if (parseFloat(s) === 0) return '0';        // exakt/avrundat noll → "0"
    const [intp, frac] = s.split('.');
    const withSpaces = intp.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return frac !== undefined ? withSpaces + ',' + frac : withSpaces;
}
```

### Deluppgifter (a, b, c …) i frågor — a) börjar ALLTID på egen rad

**Deluppgifterna får aldrig hänga kvar i frågestammens sista rad: lägg en
hård radbrytning `<br>` direkt före "a)"** (uttryckligt önskemål
2026-08-14 och 2026-08-26). Markdown-pipelinen kör `marked` med
`breaks: false` (se `katalog.html`), så ett vanligt radslut räcker
*inte* — det måste vara `<br>` (eller två avslutande blanksteg).

**Om b), c) … får en egen rad eller följer på a):s rad avgörs av
LÄNGDEN.** Är deluppgiften en mening att läsa får den en egen rad, med
`<br>` före varje bokstav — annars knuffas b) in i radslutet och bryts
mitt itu. Är den kort (ett uttryck, en enhet, ett par ord) skrivs de i
stället bredvid varandra på a):s rad med `&emsp;&emsp;` emellan; att
stapla korta deluppgifter lämnar hela ytan till höger tom i onödan.
Se undantagen längst ned.

- ✓ `**Priset var 80 kr år 2010 och 140 kr år 2023.<br>a) Bestäm indextalet år 2023.<br>b) Med hur många procent har priset ökat?**`
- ✗ `**…<br>a) Bestäm indextalet år 2023.&emsp;&emsp;b) Med hur många procent …**`
- ✗ `**Vad är SI-enheten för a) hastighet, b) volym?**` (inbäddat i meningen)

**Aldrig en tomrad mellan deluppgifterna** (uttryckligt önskemål
2026-10-05, Exempel 1 i `fy2-2.2`). Står deluppgifterna som egna rader i
md-filen ska raderna ligga DIREKT under varandra, en deluppgift per
källrad:

```
**a) Bestäm fjäderkonstanten.**
**b) Hur stor är accelerationen i släppögonblicket?**
```

Renderarna (`preprocessSubproblems` i `katalog.html`/`avsnitt.html`)
samlar då raderna i det täta rutnätet `.lab-deluppgifter`. En tomrad
emellan gör varje deluppgift till ett eget stycke med full styckesluft,
och en deluppgift som bryts över två källrader faller ur rutnätet. Båda
felen ger `verify-sprak.js` fel på (`tomrad-mellan-deluppgifter`,
`deluppgift-over-flera-rader`). Hela teorin sveptes samma dag.

**Deluppgifter åtskiljs BARA av radbrytningen — aldrig av kommatecken**
(uttryckligt önskemål 2026-08-26). Radbrytningen gör redan hela jobbet, och
ett kommatecken som hänger kvar i radslutet läser som om meningen fortsatte.
Det gäller även när deluppgifterna är korta ord eller enheter, och även när
den gemensamma frågestammen slutar mitt i en mening ("Bestäm
vinkelhastigheten i"). Det gäller
också när deluppgifterna står på egna rader i md-filen: `**a) amplituden**`,
aldrig `**a) amplituden,**`. Sista deluppgiften får sluta med punkt eller
frågetecken (påpekat 2026-10-14, Exempel 1 i `fy2-2.3`; `verify-sprak.js`
har regeln `kommatecken-efter-deluppgift`).

- ✓ `**En karusell roterar ett varv på 10 sekunder. Bestäm vinkelhastigheten i<br>a) grader/s&emsp;&emsp;b) rad/s.**`
- ✗ `**… Bestäm vinkelhastigheten i<br>a) grader/s, b) rad/s.**` (kommatecken)
- ✗ `**… Bestäm vinkelhastigheten i a) grader/s&emsp;&emsp;b) rad/s.**` (a) hänger kvar i stammens rad)

Gäller både teori-exemplens frågor (`::: exempel` i `data/teori/*.md`) och
`question`-strängarna i `data/ovningar.js` — korta ettordsalternativ ligger
bredvid varandra (`<br>a) hastighet&emsp;&emsp;b) volym`), medan
deluppgifter som är hela meningar får var sin rad.

**Undantag som behåller inline-formen:**

- **Svarsrader**: den kompakta sammanfattningen i slutet av en lösning
  skrivs fortfarande på EN rad med `&emsp;&emsp;` som avskiljare —
  `**Svar:** a) Index 175&emsp;&emsp;b) Priset har ökat med 75 %.`
  (En svarsrad är kort och är inte en uppgift.)
- När a)/b) är **inflätade som separata satser mitt i en mening**
  ("Vilken a) acceleration får vikterna, b) spännkraft …?").
- **Korta deluppgifter som ryms bredvid varandra** — ett uttryck att
  beräkna (`a) $\dfrac{8}{3} \cdot \dfrac{7}{2}$`), en enhet att svara i
  (`a) grader/s`) eller ett par ord — skrivs på EN rad med `&emsp;&emsp;`
  emellan (uttryckligt önskemål 2026-08-26, referens: `ma1c-1.4` exempel
  1 och 3, `ma1c-1.3`, `ma1c-1.6` exempel 1 och `fy2-1.4` exempel 1).
  **Detta är ett krav, inte ett val:** finns det gott om plats kvar på
  raden ska deluppgifterna stå bredvid varandra, och en stapling som du
  stöter på ska rättas till (påpekat igen 2026-08-27). Staplade lämnar de
  hela ytan till höger tom, och höga bråk trängs på varandra. Skälet till
  huvudregeln — att en lång a-uppgift knuffar in b) i radslutet — finns
  inte här: deluppgifterna är korta. Bind bokstaven till sitt innehåll
  med `&nbsp;` när det är ett matematiskt uttryck (`a)&nbsp;$…$`), så att
  en smal skärm aldrig bryter raden mellan bokstaven och uttrycket.
  `<br>` före "a)" gäller fortfarande — det är bara b), c) … som flyttar
  upp på raden. Kräver deluppgiften en mening att läsa gäller
  huvudregeln (egen rad).

### ⚠️ Deluppgiftens bokstav får ALDRIG bli ensam kvar i radslutet

**Ett hårt mellanslag räcker INTE för att binda "f)" till sin uppgift när
uppgiften är en formel.** KaTeX renderar en inline-formel som ett atomärt
inline-block, och webbläsaren tar sig rätten att bryta raden mellan texten
och rutan oavsett vad som står i mellanrummet. Så hamnade "f)" ensam i
radslutet i `ma1c-2.9`, med `$3x^2 - 2{,}31 = 17{,}97$` på nästa rad
(påpekat 2026-09-21) — trots att källan skrev `f)&nbsp;$…$` precis som
regeln om korta deluppgifter säger.

Det är samma fälla som den ensamma öppningsparentesen, och lösningen är
densamma: **`restoreMath()` limmar ihop bokstaven med sin formel i en
nowrap-span** (`.delupp-bokstav`, CSS i `styles-laborans.css`). Är
deluppgiften vanlig text i stället för en formel byts mellanslaget mot ett
hårt mellanslag — där är det två teckenföljder som ska hållas ihop, och då
räcker NBSP. Reglerna finns i `katalog.html`, `avsnitt.html` och `np.html`;
**rör dem inte** utan att förstå detta, och kopiera dem till varje ny sida
som renderar markdown med matte.

- Skriv `a)&nbsp;$…$` i md-källan som förut. Automatiken gör resten, också
  för de hundratals frågestammar som redan står med vanligt mellanslag.
- **Granska i skärmdump**, inte i DOM:en: felet syns bara i renderingen,
  och bara vid vissa bredder. Pröva några bredder mellan 400 och 1100 px —
  en deluppgift som bryter fel på 820 px kan se perfekt ut på 900.
- Regeln gäller ALLA fastnålade bokstäver i en uppgiftsrad: teorins
  `::: exempel`, övningarna, exit tickets och de nationella proven.
**Mekanisk kontroll:** `node .claude/verify-sprak.js` har regeln
`korta-deluppgifter-staplade`, som ger fel på ett kort a)-led (ett ensamt
math-block eller högst ~32 tecken utan frågetecken) som följs av `<br>b)`
med ett lika kort b)-led. Deluppgifter som börjar med ett imperativ eller
ett frågeord ("Bestäm", "Hur", "Vilken") undantas, de är meningar. Hela
sajten sveptes 2026-09-03 (drygt hundra frågestammar flyttades upp på
raden), så en ny träff är ett nytt fel. Är a) och b) korta men c) en hel
mening: skriv a) och b) bredvid varandra och ge c) egen rad (referens:
`fy1-5.4`, `ma2c-6.7`).

## Designtänk för simuleringar (5/5-arbetssättet)

Detta arbetssätt användes när "Flyta eller sjunka" gjordes om 2026-08-06 och
fick uttryckligt toppbetyg av användaren ("exakt samma tänk" ska användas
framöver). Tillämpa det på VARJE ny simulering och varje större revidering:

1. **Eget koncept — aldrig en kopia.** Kolla hur kända simuleringar (PhET
   m.fl.) brukar visa momentet och gör MEDVETET annorlunda: byt scenmetafor,
   upplägg och interaktionsmönster så att simuleringen känns som Fysiklabbets
   egen. Fysiken och beteckningarna följer förstås genomgången som vanligt.
   (Exempel: PhET:s nedgrävda bassäng + block A/B med radioknappar blev ett
   akvarium på en labbänk med föremålskort och färdiga försök.)
2. **Labbautentisk scen i laboranstemat.** Bygg scenen som ett riktigt
   skolexperiment på papperet: labbänk, akvarium, labbstativ, dynamometer,
   literskala — hellre än abstrakta lådor i ett tomrum. Små omsorger
   (glasreflexer, materialtexturer som träådring/tegelfog, plask och ringar)
   ger karaktär utan att störa pedagogiken.
3. **En pedagogisk centerpiece som förklarar VARFÖR.** Utöver själva
   skeendet ska scenen ha en visualisering som bär förklaringen — något
   eleven kan läsa av och resonera ur. (Exempel: flytkartan — en
   densitetsskala med "tätare nedåt" där föremål ovanför vätskans linje
   flyter. Motsvarigheter: energistaplar, vektortriangel, fasdiagram.)
   Hitta en egen, konkret representation i stället för ännu en siffertabell.
4. **Gissa-läge (förutsäg–testa–förklara) när momentet passar.** Låt eleven
   förutsäga utfallet av ett dolt/slumpat fall innan simuleringen visar
   facit: maskera avläsningar som avslöjar svaret, kräv en liten beräkning
   (t.ex. ρ = m/V), ge feedback med förklaring och räkna poäng/svit.
   Detta gör simuleringen till ett självtest, inte bara en demonstration.
5. **Färdiga försök i stället för lägesradioknappar.** Klassiska jämförelser
   ("samma volym", "samma massa", "samma densitet") läggs som förvalsknappar
   som ställer upp scenen med ett klick — eleven kan sedan ändra fritt.
   Parametrar väljs helst fysiskt begripligt (material + volym) i stället
   för råa glidare, med härledda värden visade (m = ρ · V = …).
6. **Husets standarder gäller fullt ut**: layout, fullskärmsmönstret
   (`.scene-toggles` med `.st-sliders`/`.st-actions`, hopfällbar via
   `.st-hide`/`.st-show-btn` — se placeringsregeln nedan; definiera inga
   egna dubbletter av centralklasserna i styles-laborans-sim.css), mobil-dock,
   skalenliga kraftpilar, typografi och alla verifierare. Testa interaktivt
   med skärmdumpar (dra föremål, byt läge, fullskärm, mobil 390 px) och
   kontrollera fysiken numeriskt i jämvikt (t.ex. F_L = F_G) före commit.

## Simuleringsmönster

Alla simuleringar följer samma struktur:
1. Navigation (mall ovan)
2. Breadcrumb: `Hem / Fysik X / [Namn]`
3. Titel + introduktion
4. `<div id="root">` för React-app
5. React-komponenter: Simulation, Controls, Results, Explanation
6. Footer

### Standardlayout (icke-fullskärm)

Visualiseringen vänster, sidopanel med reglage höger. På smal skärm:
sidopanelen flyter ner under visualiseringen.

```jsx
<main className="flex-grow flex flex-col lg:flex-row px-4 sm:px-6 pb-6 gap-6 max-w-7xl mx-auto w-full">
    <div className="flex-grow lg:w-2/3 xl:w-3/4 min-h-[400px] order-1">
        <SimulationView ... />
    </div>
    <div className="lg:w-1/3 xl:w-1/4 flex-shrink-0 order-2">
        <ControlsView ... />
    </div>
</main>
```

**Anti-mönster**: enbart flytande kontrollpanel inne i scenen i icke-
fullskärmsläget — reglagen blir otillgängliga. Flytande panel är ENDAST
för fullskärm.

Referensimpl: `fysik2-brytning-app.html`, `fysik2-fotoelektrisk-effekt.html`.

### Fullskärmsläge

Varje sim ska ha fullskärmsläge. **All interaktion måste vara möjlig även i
fullskärm** — fullskärm får aldrig bli ett "titta-men-rör-inte"-läge.

⚠️ **PLACERINGSREGEL (gäller ALLA simuleringar; omskriven 2026-08-31):**
I fullskärm på **bred skärm** samlas ALLA verktyg i inställningsrutan uppe
till höger, så att ingenting ligger ovanpå scenen. (På skärmar ≤600 px
gäller i stället "Mobil (≤600px)" nedan: overlay-lägena kopplas bort och
verktygen dockas under scenen. Du behöver inte göra något särskilt för
det — men skriv inga egna `align-items: center`-regler på
`.scene-wrap:fullscreen`, se fällan där.)

- **Alla verktyg → rutan UPPE TILL HÖGER** (`.scene-toggles`): kryssrutor
  och radioknappar (visningsval, lägesval) som vanligt, och i fullskärm
  dessutom glidarna/sifferfälten under en egen rubrik "Reglage"
  (`.st-sliders` med kompakta `.st-slider`-rader: etikett + sifferfält på
  en rad, glidaren under) samt styrknapparna (Start/Paus/Börja om) sist i
  `.st-actions`. Rutan visas i både normalt läge och fullskärm — men i
  normalläget UTAN glidare och styrknappar (de bor då i sidopanelen,
  aldrig dubblerade).
- **Rutan ska vara HOPFÄLLBAR**: ett minimeringsstreck (`.st-hide`, ett
  vågrätt streck, aldrig ett kryss, se regeln nedan) i rutans övre hörn
  fäller ihop den, och en rund knapp (`.st-show-btn`, samma stil som
  `.fs-btn` men uppe till höger) tar tillbaka den. I fullskärm får rutan
  `max-width: 280px`, `max-height: calc(100vh - 28px)` och
  `overflow-y: auto`, så att den skrollar i stället för att växa ur
  skärmen. På mobilen göms strecket — dockens eget "Dölj verktyg"-handtag
  sköter hopfällningen där, och det ska bara finnas EN fäll-knapp.
- Fullskärmsknappen (`.fs-btn`) sitter uppe till vänster.
- ⛔ **Bottenpanelen (`.fs-controls` + `.fs-toggle-handle`) används INTE i
  nya simuleringar.** Den låg absolut positionerad ovanpå scenens nederdel
  och skymde skeendet precis när man drog i reglagen (påpekat 2026-08-31 i
  Cirkulär rörelse). Många äldre simuleringar har den kvar; migrera en
  sådan sim till rutan uppe till höger när du ändå arbetar i den, och
  särskilt om panelen täcker något som rör sig.

⛔ **VARJE reglage får finnas på EXAKT ETT ställe per läge — aldrig
dubblerat.** Glidarna finns i sidopanelen i normalläget och i
inställningsrutan i fullskärm — aldrig på båda ställena samtidigt, och
aldrig kvar i en `.fs-controls`-panel parallellt med rutan. Har ett
scenario inga glidare renderas ingen "Reglage"-rubrik alls. Kontrollera
alltid i fullskärm att inget reglage förekommer på två platser.

Så: allt uppe till höger i en hopfällbar ruta, fullskärm uppe till
vänster — inga överlapp, inga dubbletter. Referensimpl:
`fysik2-cirkular-rorelse-app.html` (mönstrets original, med CSS för
`.st-hide`/`.st-show-btn`/`.st-sliders`), `fysik1-arkimedes.html`.

Krav på mönstret:

1. Scen-wrapper (`.scene-wrap`) med `position: relative` och
   `:fullscreen`/`:-webkit-full-screen` som sätter `100vw/100vh`.
   **För SVG-/HTML-scener (inte THREE.js):** `body.lab-sim .scene-wrap` har
   som standard en MÖRK gradient-bakgrund. En ljus pappersscen kräver
   attributet `data-theme="ljusPapper"` på scen-wrappern
   (`<div className="scene-wrap" data-theme="ljusPapper">`) — annars blir
   bakgrunden marinblå och dina mörka pilar/etiketter syns knappt. Gäller
   även i fullskärm. THREE.js-sims slipper detta eftersom canvasen fyller
   wrappern med sin egen `scene.background`.
   ⚠️ **Scope `width:100%`-regeln till DIREKTA scen-svg:n.** En regel som
   `.scene-wrap svg { width:100%; height:100% }` träffar **även ikon-svg:n
   inne i `.fs-btn`** och blåser upp den från 18 px till hela 40 px-cirkeln —
   kanterna spiller utanför cirkeln och fullskärmsikonen ser fel ut jämfört
   med övriga sims. Använd barnselektorn `.scene-wrap > svg { width:100% }`
   så att bara scenens egen svg fylls, inte knapparnas ikoner.
2. Fullskärmsknapp (`.fs-btn`) i ett hörn → `el.requestFullscreen()`.
   **Ikonen ska vara IDENTISK på alla simuleringar** — exakt samma som på
   `fysik2-fotoelektrisk-effekt.html` (referens). Hitta ALDRIG på en egen
   fullskärmsikon. **Använd ALLTID klassen `fs-btn`** — den är globalt stylad i
   `styles-laborans-sim.css` till en cirkulär ikon-knapp (40 px, vit
   cirkel, ink-ikon, uppe till vänster). **Definiera ALDRIG en egen lokal
   `.fs-btn`-CSS** och lägg **ingen text** i knappen — bara expandera/
   komprimera-ikon-SVG:n (annars spiller texten ut under cirkeln och varje
   sim ser olika ut). Exakt mönster (kopiera från
   `fysik2-fotoelektrisk-effekt.html` eller `fysik2-konisk-pendel-app.html`):
   ```jsx
   <button className="fs-btn" onClick={toggleFullscreen} aria-label="Fullskärm"
           title={isFullscreen ? 'Lämna fullskärm' : 'Fullskärm'}>
     {isFullscreen ? (
       <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
         <path d="M9 3v6H3"/><path d="M15 21v-6h6"/><path d="M21 9h-6V3"/><path d="M3 15h6v6"/>
       </svg>
     ) : (
       <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
         <path d="M3 9V3h6"/><path d="M21 9V3h-6"/><path d="M3 15v6h6"/><path d="M21 15v6h-6"/>
       </svg>
     )}
   </button>
   ```
3. Inställningsrutan (`.scene-toggles`) uppe till höger, som i fullskärm
   även rymmer glidarna (`.st-sliders`) och styrknapparna (`.st-actions`)
   — se placeringsregeln ovan.
4. Hopfällbarhet: minimeringsstrecket `.st-hide` i rutans hörn fäller ihop den, runda
   `.st-show-btn` tar tillbaka den (göms båda aldrig samtidigt; på mobil
   göms strecket och dockens handtag tar över).
5. Tunga/sällan använda kontroller stannar i sidopanelen utanför scenen.
6. `user-select: none` på scen-wrappern (förhindrar att etiketter markeras
   blått när användaren drar i scenen).

Komplett CSS- och React-mall: kopiera från
`fysik2-cirkular-rorelse-app.html` eller `fysik1-arkimedes.html`.

### ⚠️ Glidare får aldrig monteras om under ett drag

**En React-komponent som innehåller en glidare (eller annan `<input>`) ska
definieras på TOPPNIVÅN i skriptet, utanför `App`, och skickas aldrig som en
ny pilfunktion.** Annars blir den en ny komponenttyp vid varje render, React
byter ut hela underträdet och `<input>`-elementet som eleven håller i
försvinner. Draget dör efter första steget, och glidaren känns omöjlig att
ta tag i (påpekat 2026-10-24 i fullskärm i Plan matematisk pendel 3D, där
`sliderSet((p) => <StSlider {...p} />)` gjorde det; samma fel fanns i
fullskärmsglidarna i Sträcka–tid). Felet syns nästan bara i fullskärm,
eftersom det är där inställningsrutan har egna, kompakta glidare, och värst
i simuleringar som renderar om ofta (avläsningar som uppdateras flera gånger
i sekunden).

- **Skicka komponenten själv**: `sliderSet(StSlider)`, aldrig
  `sliderSet((p) => <StSlider {...p} />)`.
- **Behöver komponenten något ur `App`** (en formaterare, ett state): skicka
  det som prop i stället för att definiera komponenten inne i `App`.
- **En hjälpfunktion inne i `App` döps med gemen och anropas**:
  `{sceneToggles()}`, aldrig `<SceneToggles />`. Ett anrop skapar ingen ny
  komponenttyp.
- `node .claude/verify-glidare-remount.js` hittar båda mönstren. Kör den
  före commit när du skrivit eller ändrat reglage i en simulering, och dra
  i varje glidare i fullskärm innan simuleringen räknas som klar.

### ⛔ Det som ska dras syns alltid, hur långt ner man än bläddrar

**Ska eleven dra något till ett mål (brickor, ord, kort) ska både det som
dras och målet synas samtidigt, på varje skärm** (användarkrav 2026-12-24:
i repetitionsspelen låg orden överst och rullade ur bild på mobilen, så att
de nedersta meningarna inte gick att fylla i utan att bläddra fram och
tillbaka). Felet syns inte på datorn, där allt oftast ryms på en skärm.

- **Brickorna ligger i en hylla som följer med** (`position: sticky`) i
  överkanten när man bläddrar. På stående mobil ligger hyllan överst och
  inte till vänster: en vänsterkolumn halverar bredden för både brickor och
  meningar. På liggande mobil, där höjden är knapp, står den till vänster.
- **I `fysik-repetition.html` sköts det av `<Brickhylla>`.** En ny
  stationstyp med brickor lägger dem där, aldrig direkt i en `.rep-pool`.
- **Hyllan ska lämna plats för målen**: tätare brickor på mobil och korta
  svarstexter i `data/repetition/`.
- **`overflow` på en förälder stänger av sticky** utan att något ser
  trasigt ut i koden. Mät i stället för att läsa.
- **Pekskärm:** man ska kunna bläddra med fingret på allt som inte går att
  dra (`touch-action: none` bara på det som dras), och tryck på brickan
  följt av tryck på målet ska alltid fungera som alternativ till att dra.
- Regeln gäller också annat som eleven behöver ha framme medan de arbetar
  längre ner på sidan: en ordbank, en teckenförklaring eller en
  värdetabell som frågorna bygger på.
- Prova på 390 × 744 med det SISTA målet framme, och kör
  `node .claude/verify-dra-brickor.js`.

### ⛔ Kryss stänger, streck fäller ihop

**En knapp som fäller ihop eller minimerar en ruta (verktygsrutan i en
simulering, `.st-hide`, `.vk-dolj` i geobrädan) visar ett vågrätt
minimeringsstreck, aldrig ett kryss** (användarkrav 2026-11-20). Ett kryss
betyder att rutan stängs och försvinner, och den som ser det tror inte att
rutan går att få tillbaka. Rutan kommer ju tillbaka med den runda knappen.

- Ikonen är ett enda streck: `<path d="M6 12h12"/>` i en 24-ruta, i
  `currentColor` med rundade ändar. Etiketten säger vad som händer:
  `aria-label="Fäll ihop verktygen"`, inte "Stäng".
- **Kryss används bara när något verkligen stängs eller tas bort**: en
  dialog som stängs, en notis som avfärdas, en rad som raderas.
- Äldre simuleringar har kryss på `.st-hide`. Byt till strecket när du
  ändå arbetar i en sådan sida.

### Mobil (≤600px): scenen överst, verktygen UNDER — aldrig ovanpå

**På smal skärm är overlay-placeringen ovan FÖRBJUDEN.** En 860×520-viewBox
mot 390 px bredd ger en rityta som bara är ~215 px hög — en panel uppe till
vänster eller höger täcker då i praktiken hela simuleringen. Dispositionen
byggs därför om, och det sköts **centralt i `styles-laborans-sim.css`
sektion 8** plus `sim-dock.js`. Du behöver normalt inte skriva någon
mobil-CSS i en ny simulering; du behöver däremot **inte motarbeta** reglerna:

    scenen överst  →  verktygen dockade under  →  hopfällbara med handtag

- **Normalläge**: scenramen får `height: auto` (fast höjd + `aspect-ratio`
  neutraliseras) så att den hugger scenen och rymmer `.scene-toggles`,
  `.scene-info` och `.scene-hint` under den. Sätt alltså gärna en fast höjd
  på `.scene-wrap` för desktop — mobilen skriver över den.
- **Fullskärm**: ramen blir en flex-kolumn, scenen ligger `sticky` i
  överkanten och verktygsrutorna flödar under i ordningen scen → avläsning →
  hint → handtag → `.fs-sliders` → `.scene-toggles` → `.fs-controls`.
- **Hopfällbart**: `sim-dock.js` lägger till ett handtag ("Dölj verktyg" /
  "Visa verktyg") som fäller hela docken. Det ersätter simuleringens egna
  `.fs-toggle-handle` på mobil, så att det bara finns EN fäll-knapp.
- **Ark-läge**: har scenen ingen egen proportion (canvas/div som JS skalar
  efter ramen) blir den 100vh i fullskärm och det finns ingen yta under att
  docka i. Då lägger `sim-dock.js` verktygen som ett ark över scenens nedre
  del (max ~60 % av skärmen) och fäller ihop det som utgångsläge.
- **Avläsningsrutan (`.scene-info`) får ALDRIG ligga som en ruta över
  scenen i ark-läget** (uttryckligt önskemål 2026-08-15: rutan centrerades
  mitt över solförmörkelsen och "skymde hela sikten"). Standard: sektion 8
  gömmer/visar den ihop med docken, precis som verktygsrutorna — du behöver
  inte göra något. Ska avläsningen synas HELA tiden även i ark-läget (t.ex.
  en nedräkning): sätt klassen **`si-diskret`** på `.scene-info` — då ritas
  den som ren text utan ruta/ram/skugga uppe till vänster under
  fullskärmsknappen. Simuleringen sätter då SJÄLV textfärger som håller mot
  sin scenbakgrund (ljus text + tunn mörk textskugga på mörk himmel; bläck
  på ljus pappersscen — aldrig vit halo på ljus botten). Referens:
  `fysik2-solformorkelse.html`. `verify-mobil-scen.js` ger fel om en
  avläsning med bakgrund/ram ligger över scenen i ark-läget.
- **Snabbverktyg i ark-läget (`.fs-quick`)**: de VIKTIGASTE reglagen
  (start/paus + 1–2 glidare, t.ex. tid och förstoring) ska vara åtkomliga
  även med hopfälld dock (uttryckligt önskemål 2026-08-15) — annars måste
  eleven öppna hela verktygsarket för att alls styra skeendet. Lägg en
  `<div className="fs-quick">` i scen-wrappern: `.fq-play`-knapp
  (SVG-ikon, currentColor) + `.fq-rows` > `.fq-row` med `.fq-lbl` +
  range-input (samma state som huvudreglagen — ingen egen kopia av
  värdet). CSS:en är central (bas + sektion 8 i styles-laborans-sim.css);
  raden visas BARA i ark-läge med hopfälld dock, så inget reglage är
  synligt på två ställen samtidigt — när arket fälls ut tar
  `.fs-controls`/`.scene-toggles` över. Etiketterna ska matcha
  huvudreglagens namn ("Förstoring", inte "Zoom"). Referens:
  `fysik2-solformorkelse.html`.

Fällor som redan kostat tid (finns som kommentarer i CSS:en — läs dem innan
du ändrar):

1. **`align-items: center; justify-content: center` på
   `body.lab-sim .scene-wrap:fullscreen`** i en simulerings egna
   `<style>`-block har exakt samma specificitet som sektion 8 men står
   senare → utan `!important` i sektion 8 vann centreringen och docken
   överflödade symmetriskt ut ur skärmen. Skriv inte nya sådana regler.
2. **Absolut positionerad scen** (`div.absolute.inset-0`) gör att
   `height: auto` kollapsar ramen till 0 px. Sektion 8.1 undantar det med
   `:not(:has(> .inset-0))` — behåll klassen `inset-0` om du bygger så.
3. **`bottom`-ankrade overlays** (`.scene-info`) följer med nedåt när ramen
   växer och landar bakom verktygen. De dockas därför också.
4. **En `.scene-stage` som görs `position: absolute; inset: 0` i fullskärm**
   (mönstret i dubbelkonen och gaffelbalansen) hoppas över av
   `sim-dock.js` när den letar efter scenen, så verktygen flödar in över
   bilden från toppen i stället för att dockas under den. Ge stagen en
   egen höjd i flödet på mobil i fullskärm (`position: relative; height:
   58vh` under 600 px), som i `fysik2-dubbelspalt-3d-app.html`.

5. **⛔ En Three.js-scen i en absolut positionerad behållare** (`.tre-mount`,
   `.motor-mount` med `position: absolute; inset: 0`) är samma fälla, och
   den är lätt att missa eftersom normalläget på mobil redan har en egen
   regel. I fullskärm hittade docken ingen scen, och avläsningsrutan,
   ledtexten och handtaget "Visa verktyg" hamnade mitt över bilden (Lenz
   lag i 3D, påpekat 2026-11-07: "massa rutor och skit i vägen"). **Varje
   3D-scen ska därför ha BÅDA mobilreglerna:**
   ```css
   @media (max-width: 600px) {
     body.lab-sim .scene-wrap:not(:fullscreen) .tre-mount { position: relative; inset: auto; height: 440px; }
     body.lab-sim .scene-wrap:is(:fullscreen, :-webkit-full-screen) .tre-mount {
       position: sticky; inset: auto; top: 0; z-index: 2; flex: 0 0 auto; width: 100%; height: 52vh;
     }
   }
   ```
   Samma sak för en HTML-/canvasscen i ett `div.absolute.inset-0`
   (referens: `fysik1-faradays-bur.html`, `fysik1-influens.html`) och en
   `.scene-stage` som blir absolut i fullskärm (`fysik2-dubbelkon-app.html`,
   `fysik2-gaffelbalans-app.html`).
   Renderaren måste följa behållarens storlek (`ResizeObserver`), och
   kamerans synfält ska räknas om efter proportionen så att hela försöket
   ryms och fyller bredden på en stående skärm.
6. **Granska varje vy, inte bara standardvyn.** Har simuleringen en 3D-vy,
   ett annat försök eller ett läge bakom en knapp ska det läget också
   provas i mobil fullskärm. Lägg adressen med parametrar
   (`fysik2-lenz-lag-app.html?vy=3d&ledare=spole`) i `EXTRA_LAGEN` i
   `verify-mobil-scen.js`, så granskas den varje gång. Skärmdumpa
   fullskärmen på 390 px innan en ny simulering räknas som klar.

**Kör `node .claude/verify-mobil-scen.js` före commit** när du rört en scen,
en verktygsruta eller sektion 8. Den startar 390×744, går in i fullskärm i
varje simulering och mäter att ingen verktygsruta ligger ovanpå ritytan,
klipps bort, kollapsar ramen eller krockar med avläsningsrutan. Ligger
scenen ur flödet granskas den största absoluta canvas- eller svg-behållaren
i stället, och då får varken verktygen, avläsningen, ledtexten eller
handtaget ligga över den. Kräver dev-servern på port 8000.

### Inga överlappande objekt

UI-element får aldrig ligga ovanpå varandra. Testa både normalt OCH
fullskärmsläge på både bred och smal skärm innan klart.

Vanliga fällor:
- **Övre vänstra hörnet tillhör `.fs-btn` — ensam.** Den globala CSS:en
  lägger fullskärmsknappen absolut på `top: 14px; left: 14px` (40×40 px;
  32×32 vid ≤600 px), så en egen absolut-positionerad knapp/etikett på
  ~`24,24` hamnar RAKT BAKOM den (hänt: en Play-knapp doldes helt).
  Placera egna overlays till höger om (`left: 66px`) eller under
  (`top: 66px`) knappen — och kör `node .claude/verify-fs-btn.js`, som
  mäter just detta i både normalläge och fullskärm.
- SVG-etikett (t.ex. "Medium 1") kolliderar med fullskärmsknappen i samma
  hörn → flytta etiketten åt höger/nedåt.
- Flytande panel täcker det eleven faktiskt vill se → toggle-knapp.
- Vinkeletiketter (i₁, b₁) hamnar på strålarna → större etikettradie.
- Formel i headern upprepas i sidopanelen → välj en plats, inte båda.

### ⛔ FÖRBJUDET: vit kontur/halo runt text och pilar på ljus scenbakgrund

**Detta är ett ÅTERKOMMANDE fel som upprepade gånger har påpekats och rättats
— gör det INTE igen.** På ljusa scenbakgrunder (t.ex. "Laborans papper"
`#f7f2e8` → `#ece3d2`, men även ljus himmel/mark i andra scener) får SVG-
textetiketter och pilar **ALDRIG** en vit eller nästan-vit kontur/halo:

- ✗ `stroke="#ffffff"` / `stroke="#fff"` / `stroke="white"` på `<text>`,
  `<tspan>`, `<line>` eller `<polygon>` som utgör en etikett/pil
- ✗ `paintOrder: 'stroke'` (eller `paint-order: stroke`) kombinerat med vit
  `stroke`
- ✗ `WebkitTextStroke` eller `text-shadow` i vitt/ljust

Mot en redan ljus botten gör konturen ingen nytta — den lägger bara en
suddig vit gloria runt texten/pilen och gör den **svårare** att läsa, inte
lättare. Körs `node .claude/verify-no-white-outline.js` (se "Kommandon")
före varje commit för att fånga detta maskinellt.

Lösning, i prioritetsordning:

1. **Mörk/mättad textfärg** (bläck, eller komponentens egen kraft-/
   accelerationsfärg) räcker för kontrast mot ljus bakgrund — **ingen
   kontur alls**. Förstahandsvalet, nästan alltid rätt.
2. **OBS – även en ljus papperston-halo läses som vit gloria.** På en
   pappers-*gradient* (`#f7f2e8` → `#ece3d2`) är `#f3eee4` ljusare än botten
   i nedre halvan av scenen, så en `#f3eee4`-halo syns där som en suddig vit
   ring runt texten — exakt det fel användaren upprepat påpekar. Använd
   **ingen halo som standard**, ens i papperston. Endast om en etikett
   faktiskt korsar rörliga figurdelar (skrollande golvmarkeringar,
   luftpartiklar) och punkt 3 inte räcker: lägg en *ultratunn* halo
   (`strokeWidth 2`) i tonen för den **lokala** bakgrunden just där etiketten
   sitter (inte en generell ljus ton) — och granska i skärmdump att den inte
   ser vit ut. Vid minsta tveksamhet: ta bort halon.
3. **Hellre flytta etiketten till en lugn yta** än att lösa en kollision
   (etikett ovanpå figur/objekt) med kontur. En etikett som hamnar ovanpå
   t.ex. en röd bil löses genom att flytta etiketten till himlen/vägen ovan/
   under pilen — inte genom att lägga en kontur runt den.

Samma princip gäller pilkonturer (`Arrow`-komponenter): på ljus bakgrund
räcker pilens egen färg. En tunn bläckfärgad kantlinje
(`rgba(15,22,32,0.18)`) kan användas enbart där pilen korsar andra
figurdelar (kärra, hjul) för lite separation — aldrig en tjock vit kontur.

**Undantag (legitima vita konturer, INTE detta fel):** vita ikon-strokes på
*mörka* knappar/scener (t.ex. `.fs-btn`-fullskärmsikonen, ljud-knappen,
muspekar-cursors), eller dekorativa effekter på riktigt mörka ytor (t.ex.
en grön LED-display). Avgör alltid utifrån den FAKTISKA bakgrunden bakom
elementet — inte filens generella tema.

### ⛔ Etiketter ska kontrastera mot det som FAKTISKT ligger bakom dem

**En etikett i en scen ritas i en färg som syns mot bakgrunden just där den
står, i varje läge simuleringen kan hamna i** (användarkrav 2026-11-08).
Felet som utlöste regeln: i Magdeburgska halvkloten blir scenen mörk när
bänken flyttas till Månen, men 3D-etiketterna "Kran" och "Vakuumpump" stod
kvar i mörkt bläck och syntes knappt mot den marinblå himlen. I standardläget
såg allt rätt ut, så felet syntes bara i ett av lägena.

- **Byter scenen bakgrund** (plats, dag/natt, tema, vakuum): rita om
  etiketterna när bakgrunden byts. Bläck och mättade färger på ljus botten,
  ljusa toner (papper `#f3eee4`, ljusare varianter av kraftfärgerna) på mörk
  botten. Referens: `ritaEtikett()` + `MORK_FARG` i
  `fysik1-magdeburgska-halvklot.html`.
- **Avgör färgen efter den LOKALA bakgrunden**, inte efter scenens tema: en
  etikett som ligger mot bänken eller golvet behåller bläcket även när
  himlen blir mörk (`motBank` i referensen). Ljus text på en ljus bänk är
  samma fel åt andra hållet.
- **Lös det aldrig med en halo eller kontur**: no-white-outline-regeln ovan
  gäller fortfarande. Lösningen är rätt färg eller en annan placering.
- **Granska varje läge i skärmdump**, inte bara standardläget: varje plats,
  varje vy och varje tema som ändrar bakgrunden. Samma sak med
  avläsningsrutor och canvasetiketter.

### Formelpresentation

Gäller överallt formler visas (ingress, header, paneler, förklaringar):

1. **Raka divisionsstreck** — aldrig `/` mellan täljare och nämnare.
   Snedstreck endast i sammansatta enheter (`m/s`, `kg/m³`).
2. **Definiera beteckningar med ord-etikett ovanför/under variabeln**
   (OBLIGATORISKT, inte valfritt). Varje variabel i formelkortet får sitt
   *namn* satt som en liten etikett **direkt ovanför täljaren och under
   nämnaren** (och ovanför/intill resultatvariabeln) — t.ex. MASSA över
   *m*, VOLYM under *V*, RESULTERANDE KRAFT över *F*_R. Exakt som i
   densitets- och Newtons andra lag-korten. Det räcker INTE att bara skriva
   `a = F/m = värde` med symbolerna — varje symbol ska ha sitt ord.
   En intilliggande lista (`där …`) är endast nödfallsutväg när utrymmet är
   för trångt; förstahandsvalet är alltid etikett över/under. **Gäller även
   React/JSX-formelkort i headern**, inte bara canvas/densitet — använd
   `.flbl`-spann över/under variabel-spannen. Vanlig fälla: man bygger ett
   snabbt JSX-bråk `a = F/m` utan ord-etiketter — det är fel.
3. **Insatta värden har SI-enheter** — `5,0 kg`, inte bara `5,0`.
4. **Variabler kursiv, enheter rakt** (se Typografi).
5. **Multiplikationstecken `⋅` (U+22C5) skrivs alltid ut** mellan faktorer
   — `n₁ · sin i`, `F = G · m₁ · m₂ / r²`. Undantag: implicit multiplikation
   inom funktionsargument (`sin i`).
6. **Operatorer i nivå med variablerna** — i formelkort med etiketter
   ovanför variablerna: använd `items-end` (inte `items-center`) på
   flex-containern så att `=`, `·`, `sin`, `+`, `−` ligger på variablernas
   baslinje.
7. **Vertikal linjering i fleruttrycks-formler (OBLIGATORISKT)** — när ett
   formelkort har flera former på rad (t.ex.
   `F_R = m · a  ⟺  a = F_R/m = värden = resultat`) eller **blandar
   variabler-med-ord-etikett och bråk**, ska ALLA delar ligga på *samma
   mittlinje*. Operatorer (`=`, `·`, `⟺`, `⟹`), bråk och variabler får
   aldrig hamna högre eller lägre än varandra. Lägg hela formeln på **EN
   `items-center`-rad** (inte separata grupper med olika alignment).
   ⚠️ Vanligaste fällan: en variabel med ord-etikett *ovanför* (utan
   motvikt under) trycks ned **under** bråkens mittlinje, så vänsterledet
   hamnar lägre än högerledet. Lös det med en **osynlig spacer-etikett
   under symbolen** (lika hög som etiketten) så att symbolen centreras i
   sin ruta:
   ```jsx
   <div className="flex flex-col items-center">
     <span className="flbl">Massa</span>
     <span className="fnum"><em>m</em></span>
     <span className="flbl" aria-hidden="true" style={{visibility:'hidden'}}>Massa</span>
   </div>
   ```
   Referensimpl: `fysik1-newtons-andra-app.html` (`Vbl`/`Frac`-helpers).
8. **Samband mellan två bråk med index 1 och 2: en etikett per BRÅK, inte
   per variabel** (användarbeslut 2026-11-08, provat i transformatorn).
   I `N₁/N₂ = U₁/U₂` gav en ord-etikett över och under varje variabel
   ("varv i primärspolen" över *N*₁) bråkstreck som var mycket bredare än
   symbolerna och en formel som såg uppsplittrad ut. Skriv i stället:
   - **Ett ord ovanför varje bråk** som säger vad bråket jämför (VARV,
     SPÄNNING, STRÖM). Bråkstrecket blir då bara så brett som symbolerna.
   - **Indexen färgkodade som i scenen**: 1 i bläck, 2 i simuleringens färg
     för den andra sidan (lila `#7b3fa0` i transformatorn), med en kort
     förklaring bredvid formlerna: "1 = primärspolen", "2 = sekundärspolen".
   - **Tätt kring likhetstecknet**: ett rutnät med tre kolumner (bråk, =,
     bråk), `columnGap` cirka 7 px, och etiketterna med `width: 0` och
     `white-space: nowrap`, så att ett långt ord ("spänning") inte breddar
     sin kolumn. Annars hamnar bråket mitt i en bred ruta och luften kring
     likhetstecknet växer.
   Punkt 2 gäller fortfarande för formler med olika storheter
   (`ρ = m/V`, `a = F_R/m`): där får varje variabel sitt eget ord.
   Referensimpl: `FormulaCard` i `fysik2-transformator-app.html`
   (`Formel`/`Brak`/`Sym`-helpers).
9. **Varje bråk i ett formelkort: smalt bråkstreck, tätt kring
   likhetstecknet** (användarkrav 2026-11-08, alla simuleringar rättade
   samma dag). Bråkstrecket ska bara vara så brett som täljare och
   nämnare, med cirka 3 px luft på var sida (`padding: '0 3px'`), aldrig
   lika brett som ordet ovanför eller under. Ge därför varje etikett i
   ett bråk klassen `flbl brak-etikett` (central regel i
   `styles-laborans-sim.css`): bredden 0, ordet går ut lika långt åt
   båda håll. Mellanrummet mellan bråk och likhetstecken är cirka 8 px
   (`gap-x-2`), inte `gap-x-3` eller mer.
   - **Krockar två ord** (två bråk med etiketter bredvid varandra):
     dela orden på två rader med `<br />`, både ovanför och under, så att
     bråket står kvar mitt på raden (`fysik1-effekt-verkningsgrad-app.html`).
   - **Bråk under rottecken**: orden står utanför roten, ovanför och
     under, så att rottecknet inte breddas (`RotBrak` i
     `fysik2-resonans-app.html`).
   - **Den fristående variabeln** (`a` i `a = F_R/m`) behåller sitt ord
     med full bredd, eftersom ordet annars krockar med täljaren.
   - Kör `node .claude/verify-formelkort-brak.js` före commit när du rört
     ett formelkort. Den mäter strecken och letar krockar mellan orden.
10. **Formelkortets variabler står i sidans vanliga typsnitt** (användarkrav
   2026-11-09). Klasserna `.fnum` och `.flbl` ska ärva simuleringens
   typsnitt (DM Sans), som i `fysik1-newtons-andra-app.html`. Sätt aldrig
   `font-family: 'Instrument Serif'` eller `var(--lab-font-display)` på
   formelns symboler, varken i sidans CSS eller i en inline-stil: det är
   ett smalt rubriksnitt, och variablerna ser då hoptryckta ut i sidled.
   Åtta simuleringar hade felet (Coulombs lag, transformatorn, Lenz lag,
   elmotorn, generatorn, ljudnivå, Magdeburgska halvkloten och
   jordmagnetiska fältet) och rättades samma dag. Teckenstorleken är
   20 px, eller 19 px som i referensen. Kör
   `node .claude/verify-formelkort-typsnitt.js` före commit när du byggt
   eller rört ett formelkort.

Mönster (densitetssimuleringen är referens):

```
        Massa
ρ  =     m       =     5,0 kg       =   1 000 kg/m³
       ─────         ─────────
         V            0,005 m³
        Volym
```

I JSX: stackad layout, `borderTop: '2px solid currentColor'` mellan
täljare och nämnare. I canvas: rita en horisontell linje, inte `/`.

**Central formel ska ligga i formelkort i headern**, direkt under
ingressparagrafen — inte gömd i sidopanelen, och inte inbäddad i
ingresstextens löptext med snedstreck. Referensimpl:
`fysik2-energinivaer.html`, `fysik1-densitet-app.html` (etiketter över/under)
och `fysik1-newtons-andra-app.html` (etiketter + *F*_R för resulterande kraft).

### Vektorpilar: hastighet vs kraft

**Hastighetsvektorer startar vid objektets KANT, inte vid tyngdpunkten.**
En *v*-pil (eller komposant *v*ₓ/*v*ᵧ) ritas så att dess bakkant ligger på
objektets rand i pilens riktning. Aldrig inifrån objektet. Gäller både
inline-SVG-figurer (övningar) och canvas/SVG-renderade simuleringar.

**Kraftvektorer startar däremot i angreppspunkten:**
- **Tyngdkraft `F_G`** — i tyngdpunkten (CM).
- **Normalkraft `F_N`** — i **KONTAKTYTAN** (där kropparna möts), aldrig uppe
  på kroppen. En vikt på ett vågrätt bord → `F_N`-pilens *svans* sitter vid
  lådans **undersida** (kontaktytan mot bordet) och pilen pekar uppåt
  *genom* kroppen. Rita ALDRIG `F_N` med svansen i toppen eller mitten av
  kroppen. (Uttryckligt önskemål, påpekat 2026-06-22.)
- **Friktion `F_f`** — i kontaktytan, i kroppens bakkant (se nedan).

Kraftpilens *bas* får alltså ligga inuti/under kroppen — det är hela poängen
med en angreppspunkt. **Markera angreppspunkten med en prick
(`<circle r="2.6">`) ENDAST för tyngdkraften `F_G`** (för att tydliggöra
tyngdpunkten). Övriga krafter (`F_N`, `F_f`, `F_S`, applicerad `F` …) får
INGEN prick — bara pilen.

**Pilens skaft ska sluta vid pilhuvudets BAS, inte vid spetsen.** Ritas
pilen som `<line>` + `<polygon>`-huvud (i SVG-figurer) måste linjens
ändpunkt ligga vid huvudets bakkant, inte vid spetsen — annars sticker
linjens rundade ände ut förbi spetsen som en liten tagg. Ex: spets
`(x, t)`, huvudhöjd 9 px ⇒ `<line … y2="t+9">` och
`<polygon points="x-6,t+9 x,t x+6,t+9">`. Återkommande påpekat.

**Kraftpilens skaft ska ha `stroke-linecap="butt"`, ALDRIG `"round"`.** En
rund linjeände buktar ut en halv linjebredd **bakom** svansen (angrepps-
punkten), så pilen ser ut att starta bakom/under kontaktytan i stället för
exakt på den. Med `butt` slutar linjen precis vid angreppspunkten. (Gäller
även en ev. mörk casing-linje under pilen.) Dekorativa linjer (mark,
hatch) får däremot gärna ha runda ändar. Påpekat 2026-06-22.

**Friktion mot underlag: angreppspunkten ligger i kroppens BAKKANT** (den
kant som är "bak" sett i rörelse-/dragriktningen), inte i mitten. Puttas en
låda åt höger → `F_f` pekar åt vänster med *svansen på lådans vänsterkant*
(vid bottenhörnet) och pilen sticker ut åt vänster utanför lådan. Detta är
ett uttryckligt önskemål från användaren.

Hur du applicerar i kod:

- För ett objekt med radie *r* och pil i riktning **û**: starta vid
  `(cx + r·ûₓ, cy + r·ûᵧ)`, inte `(cx, cy)`. (För SVG y-axeln: byt tecken
  på *y*-komponenten.)
- För rektangulära objekt (bilar, vagnar): använd halv-bredden längs
  pilens riktning som offset.

Helpers som redan följer regeln: `makeBField`, `makeProjectile`,
`makeCircularPath`, `makeCrest`, `makeLoop` (i `data/ovningar.js`).
Skriver du en ny helper eller ny canvas-sim med v-pilar måste du själv
implementera kant-offseten. **Granska alltid skärmdump** och verifiera
att hastighetspilen kommer från kanten, inte mitten.

### Fältlinjer: pilspetsen MITT PÅ linjen, aldrig i dess ände

**En fältlinje avslutas ALDRIG med en pilspets — spetsen sitter mitt på
linjen och linjen löper obruten förbi den** (uttryckligt önskemål
2026-07-26). Gäller ALLA fält, i alla medier: elektriska och magnetiska
fältlinjer i simuleringar (SVG, canvas och THREE.js), i teori-figurer
(`::: figur`) och i övningsfigurer.

Skälet är att en fältlinje inte är en vektor: den har varken början, slut
eller längd som betyder något — den visar bara fältets *förlopp*. En pil i
änden gör att linjen läses som en enskild vektorpil som "pekar på" objektet,
i stället för som en linje genom hela fältet. Pilspetsen är en
riktningsmarkör längs linjen, precis som i läroböckerna.

- **Rak linje**: spetsen centreras på sträckans mittpunkt; skaftet ritas
  hela vägen till den gamla spetsens position.
- **Kurva/sluten slinga**: spetsen placeras på en punkt längs kurvan
  (t.ex. `t ≈ 0,3` och `0,7`, eller på slingans ytterpunkter) — flera
  spetsar per linje är helt i sin ordning på långa linjer.
- **Parallella fältlinjer**: alla spetsar ska ligga *vinkelrätt över
  varandra* (samma *x* för vågrätt fält, samma *y* för lodrätt) så scenen
  läses som ETT fält, inte som spridda pilar. `makeBField` i
  `data/ovningar.js` gör redan detta — kopiera mönstret.
- **Krockar**: hamnar mittpunkten på ett objekt (ledartvärsnitt ⊗/⊙,
  strömslinga, magnet) — flytta i första hand *objektet*, i andra hand
  spetskolumnen till en fri del av linjen. Lägg ALDRIG spetsen tillbaka i
  änden, och lägg aldrig en kontur/halo bakom den.

⚠️ **Detta gäller INTE vektorpilar**, som fortsatt har spetsen i änden
eftersom pilens *längd* bär informationen: kraft-, hastighets- och
accelerationspilar, fältstyrke-*vektorer* vars längd visar beloppet,
strömriktningspilar längs en ledare, kompassnålar/riktningspilar (norr,
deklination), måttpilar och högerhandsregelns fingrar. Fråga: visar pilen
en storhets belopp eller en linjes förlopp? Belopp → spets i änden.
Förlopp → spets mitt på.

### Magnetens ändar heter nordända och sydända, aldrig nordpol och sydpol

**Ändarna på en magnet, en kompassnål eller en spole kallas nordända (N)
och sydända (S). Orden nordpol och sydpol är GEOGRAFI och reserveras för
jordens poler** (besökarpåpekande 2026-09-02: teorin och stavmagnet-
simuleringen blandade båda orden i samma text). Skälet är att orden annars
kolliderar på värsta tänkbara ställe: jordens magnetiska pol i norr är en
sydända. Med två ordpar går det aldrig att blanda ihop.

- **Magneter, kompassnålar, spolar, slingor**: nordända/sydända. Det
  generella ordet är *pol*: "magnetens båda poler", "lika poler
  repellerar", "magnetpoler uppträder parvis".
- **Jorden**: *geografiska nordpolen/sydpolen* för geografin, *norra/södra
  magnetiska polen* för jordens magnetiska poler (lägesbeskrivning), och
  om deras natur: "den norra magnetiska polen är en sydända". Skriv aldrig
  "magnetisk nordpol"/"magnetisk sydpol", det är just den formen som
  betyder olika saker i olika böcker.
- Gäller teori, övningar, exit tickets, simuleringar, katalogtexter och
  nyheter. `verify-sprak.js` har regeln `nordpol-pa-magnet` som blockerar
  "magnetens nordpol", "kompassens sydpol", "magnetisk sydpol" och
  liknande. Sökordslistorna i `data/simuleringar.js` får däremot behålla
  nordpol/sydpol som synonymer, så att den som söker på dem hittar rätt.

### Magnetpoler: nordändan röd, sydändan VIT — aldrig blå

I svensk fysiklitteratur markeras **nordändan röd och sydändan vit**. Blått
är i våra figurer strömmens färg (*I*), så en blå sydända läses som ström i
stället för som pol. Gäller polkroppar och polbeteckningar överallt: sims
(SVG, canvas, THREE.js), teori-figurer och övningsfigurer.

**Sydändans `S` ritas vitt med en tunn svart kontur** (`#0f1620`), så att
den håller både mot den ljusa pappersbotten (`#f3eee4`) och mot en vit
polkropp. Nordändans `N` är vitt på den röda polkroppen och behöver ingen
kontur.

Konturen ritas som `strokeText` **före** `fillText` (canvas) respektive
`paint-order: stroke` (SVG) — då täcker fyllningen konturens inre halva och
bara den yttre halvan syns, vilket ger en jämn tunn kant i stället för en
uppsvälld glyf. Riktvärde `lineWidth` ≈ 4,5–6 vid 64–100 px teckenstorlek.

⚠️ Detta är INTE ett brott mot no-white-outline-regeln nedan: där är felet
en *vit halo runt mörk text*. Här är vitt fyllnadsfärgen och konturen svart.
Referensimpl: `textSprite()` i `fysik2-magnetfalt-spole-app.html` och
`createCurvedLabel()` i `fysik2-jordmagnetiska-faltet.html`.

### Spolar: varven är EN sammanhängande tråd, med synlig in- och utgång

**En spole ritas alltid så att man ser att den är lindad av en enda tråd**
(användarkrav 2026-12-20, efter en extern granskares kommentar på Facebook:
spolen i simuleringen Magnet, spole och galvanometer var ritad som
fristående ringar där inget varv nuddade nästa, och yttervarven såg
slarviga ut). Gäller simuleringar (canvas, SVG, Three.js), minisimuleringar,
teorifigurer, övningsfigurer och pennscener.

1. **Rita en skruvlinje, inte ringar.** Varje varv går över i nästa:
   framsidans halvvarv lutar en halv stigning och ligger över kärnan/röret,
   baksidans halvvarv ligger bakom (dämpat, eller synligt genom ett
   genomskinligt rör). Rita den ur sin parametrisering, aldrig som
   upprepade ellipser. Referens: `helixPkt`/`ritaVarv` i
   `buildMagnetspole` i `minisim.js`. I SVG-figurer: `.claude/spolfigur.js`
   (`lodrat`, `vagrat`, `ovanifran`, `ledning`), som används av
   `.claude/rita-spolar.js` och provfigurgeneratorerna. I pennscener:
   `penSpole()` i `handskrift.js` (exporterad i `HANDSKRIFT.verktyg`), där
   baksidans halvvarv bara ritas där kärnan inte skymmer dem, eller i
   ljusare grafit (`SPOLE_BAK`) när spolen saknar kärna.
2. **Yttervarven ska vara lika omsorgsfulla som de mittersta.** Tråden
   slutar inte mitt i luften: den börjar och slutar i spolens ändar.
3. **In- och utgången ska synas, och det ska synas om tråden går in/ut
   på spolens framsida eller baksida.** Sladden till galvanometer, batteri
   eller kopplingsplint är samma tråd som fortsätter från spolens ände
   (samma färg och tjocklek) och nuddar trådänden utan glipa. Ingen
   lödpunkt behövs (användarbeslut 2026-12-20). Låt helst ena änden gå in
   på framsidan och den andra lämna spolen från baksidan, med baksidans
   halvvarv tydligt dämpade eller skymda av kärnan, så att det aldrig är
   oklart var strömmen går in och var den går ut.
4. **Granska i inzoomad skärmdump**, i normalläge och på 390 px.

### Kraftfigurer: angreppspunkt, komposanter, kontakt och etiketter

Detta avsnitt samlar fel som **upprepade gånger** har behövt rättas i
kraftdiagram (låda, hand mot vägg, ballong mot tak, lutande plan). Granska
ALLTID en skärmdump mot dessa punkter innan en kraftfigur räknas som klar —
de ska inte behöva påpekas av användaren:

1. **Kraftpilen måste synligt utgå FRÅN den kropp den verkar på.** En
   normalkraft på en hand/ballong/låda ska ha sin svans i kontaktpunkten på
   *det objektet* och sitt skaft/sin spets tydligt **över objektet** — aldrig
   svävande bredvid eller liggande på den *andra* ytan (väggen/taket). Fälla:
   `F_N` ritad en bit nedanför handen eller uppe vid taket → ser ut att verka
   på fel kropp. Lägg pilen så att huvudet pekar in i/ligger på objektet.
2. **Tyngdkraften `F_G` ritas ALLTID från tyngdpunkten** (kroppens mitt),
   aldrig sidoförskjuten. Markera tyngdpunkten med en liten ifylld prick
   (`<circle r="2.6">`) vid pilens svans. OBS: i sned-/3D-projektion
   projiceras tyngdpunkten till frontytans mitt + halva djupvektorn — inte
   till frontytans mitt.
2b. **VRIDMOMENTSKONTROLL — Στ = 0 i varje jämviktsfigur (kontrollregel,
   infördes efter besökarpåpekande 2026-08-18).** En kropp som ritas i vila
   får inte ha krafter som ger ett nettovridmoment — då visar figuren en
   kropp som borde rotera. Räkna, gissa aldrig:
   - **Motriktade lika stora krafter (`F_N`/`F_G`, `F`/`F_N` mot vägg) ska
     ligga på SAMMA verkningslinje** — annars bildar de ett kraftpar.
     Förskjut inte `F_N` i sidled för att särskilja den från `F_G` — det
     gav ett synligt kraftpar och påpekades av en besökare. Läsbarheten
     löses i första hand genom att skaften ritas precis INTILL varandra på
     verkningslinjen (centrum ≈ en skaftbredd isär, ~4 px vid bredd 3,6)
     med pilspetsarna åt var sitt håll.
     **Sanktionerat undantag (användarbeslut 2026-08-18):** i 3D-/sned-
     projektion där tyngdpunkten ligger inne i kroppen (t.ex. bordsfiguren
     i `fy1-3.4.md`) får en liten sidledsförskjutning behållas när
     intill-varandra-ritningen blir för tät och svårläst — läsbarheten går
     då före. I platta 2D-figurer gäller samma verkningslinje utan undantag
     (referens: väggfiguren i `fy1-3.4.md`).
   - **Hävstångsgeometrier (bom, gungbräda, spett) ritas så att momenten
     kring vridpunkten/stödet faktiskt balanserar**: räkna F·l för varje
     kraft kring stödet och välj x-koordinaterna så att summorna blir lika
     (dubbelt så stor kraft → halva hävarmen, exakt). Referens: bom-figuren
     i `fy1-3.4.md` (armar 47/94 px för krafter 2:1).
   - Kontrollen gäller överallt: teori-figurer, övningsfigurer,
     simuleringsscener och pennlösningarnas skisser i `handskrift.js`.
3. **SKALENLIGA KRAFTVEKTORER — pilens längd ∝ kraftens belopp (viktig
   princip, upprepat påpekad).** Rita ALDRIG alla kraftpilar "lagom långa".
   Räkna ut beloppen, välj en skala (px per N) som rymmer alla pilar, och
   sätt varje pils längd = belopp · skala. Pilhuvudet hålls lika stort på
   alla pilar — det är skaftets/totallängden som bär informationen.
   - **Lika stora krafter ritas exakt lika långa** (jämvikt `F_N = F_G` på
     vågrätt underlag; `F_N = F` mot vägg; en komposant `F_⊥ = F_N`). Annars
     klagar användaren att "den ena ser kortare ut".
   - **Dubbelt så stor kraft → dubbelt så lång pil** (24 kg-vikt ger pil
     dubbelt så lång som 12 kg-vikt).
   - **Resulterande/summa-vektor ritas lika lång som komposanterna
     tillsammans** (bom: `F_N = F_Gbom + F_Gvikt` ⇒ `F_N`-pilen lika lång som
     `F_Gbom`- och `F_Gvikt`-pilarna staplade).
   - **Vid komposantuppdelning: rita ALLA relevanta komposanter.** På lutande
     plan ska *både* den vinkelräta (`F_G · cos α`) *och* den parallella
     (`F_G · sin α`) komposanten ritas — streckade, som en parallellogram där
     `F_G` är diagonalen (rita de två kompletterande sidorna som svaga
     streckade guider).
   Gör figuren stor nog (höj `LMAX`/standardvärdet) så pilarna inte trasslar
   ihop sig till en klump vid små krafter.
3b. **RESULTANTEN ritas med STRECKAT skaft, i samma färg som de övriga
   pilarna** (`stroke-dasharray="6 4"`, pilhuvudet helt). Så skiljs en
   sammansatt kraft (`F_R`, `F_C`) från de krafter som faktiskt verkar på
   kroppen. Utan markeringen läses ett diagram med `F_S`, `F_G` och `F_C`
   som om det verkade tre krafter på kroppen i stället för två (påpekat
   2026-08-31). `dashed: true` i `makeForceDiagram` gör detta i
   övningsfigurerna; i handskriven SVG lägger du dasharrayen på skaftets
   `<line>`. Färgbyte är fel väg: färgerna bär redan annan betydelse i
   scenerna, och en streckad pil läses som "den här är uträknad, inte
   påförd".

4. **Etiketter får ALDRIG ligga på en färgad/mönstrad bakgrund** (tegelvägg,
   ballong, planets fyllning) — de blir svårlästa. Flytta etiketten ut till
   den lugna pappersytan precis utanför objektet (`text-anchor="end"`/
   `"start"` så den hamnar bredvid, inte på, mönstret). Detta är samma
   princip som no-white-halo-regeln: **lösningen är att flytta etiketten,
   inte att lägga en kontur/halo bakom den.**
5. **Objekt som "trycker mot / ligger mot / mot" en yta måste faktiskt
   nudda ytan** — inget mellanrum. Fejka tillplattad kontakt med z-ordning:
   rita objektet först och ytan (taket/väggen) *ovanpå*, så objektets kant
   göms och ser intryckt ut.
   **Det gäller varje kontakt som ger en kraft: handen som skjuter, snöret
   som drar, lådan på golvet, hjulet på vägen.** Felet har hänt trots
   regeln (2026-09-30, övningsbladet "Rita krafterna"): fingrarna slutade
   3 px före lådan de skulle skjuta på. Kraft- och momentkontrollen gick
   igenom och översiktsskärmdumpen såg rätt ut, men eleven ser en hand som
   inte rör lådan, och då finns ingen kontaktkraft att rita. Därför:
   - **Placera det som trycker utifrån ytan det trycker på**, aldrig med
     egna fristående koordinater: räkna ut handens läge ur lådans kant
     (`translate(boxX − handX)`), inte "ungefär där".
   - **Märk båda elementen** med samma `data-k`-namn och kör
     `node .claude/verify-ovningsblad-kontakt.js`, som mäter glipan i den
     renderade figuren (övningsbladen; mönstret går att återanvända).
   - **Zooma in på varje kontaktpunkt i skärmdumpen** innan figuren räknas
     som klar. En glipa på 1–3 px syns inte i en översikt.
6. **Igenkännbara verkliga objekt (hand, kropp, fordon) ritas med omsorg**
   värdig en modern, inspirerande sida — inte som grova klumpar. Bygg t.ex.
   en hand av handflata + separata fingrar + tumme + en subtil veck-linje,
   inte två rundade rektanglar. Vid minsta tvekan: använd `grafik`-agenten.
6b. **Personer och föremål ritas i rätt proportion till varandra**
   (användarkrav 2026-12-23: två personer som puttade en bil i `fy1-3.6`
   var jättar bredvid bilen). Välj en skala i px per meter för hela figuren
   och räkna ut storlekarna: en vuxen är cirka 1,7–2,0 m, en personbil
   4,5 m lång och 1,5 m hög, en lyktstolpe 8 m, en roddbåt 4 m. Har figuren
   ett utsatt mått ska föremålen följa samma skala. Gäller teori, övningar,
   pennscener, simuleringar och prov. Undantag: figurer där skalan är omöjlig
   (äpplet och jorden, planeter), och en liten symbol på en karta.
7. **Kraftvektorns etikett (beteckning + värde) STARTAR vid pilens SPETS
   och löper utåt i fri yta — aldrig ovanpå objektet pilen verkar på.**
   Lägg etiketten en bit bortom pilspetsen i pilens riktning (med
   `text-anchor="start"`/`"end"` så texten flödar *bort* från objektet, inte
   in över det) och lyft den till en lugn pappers-/himmelsyta. Detta är
   återkommande påpekat: en kort kraftpil (liten kraft) får en spets som
   hamnar nära kroppen → en `anchor="middle"`-etikett breder då ut sig över
   kroppen. Fäst alltid etiketten vid spetsen, inte vid mitten. Gäller alla
   kraftpilar (även korta friktions-/normalpilar). Referensimpl:
   `fysik1-lutande-plan-app.html` (friktionsetiketten).
8. **En kraftpil som ligger MOT/PÅ ett objekt med liknande färg får en tunn
   MÖRK kantlinje för separation — aldrig att den smälter in.** Vanlig fälla:
   orange friktionspil på en orangebrun låda → pilen försvinner. Lägg en
   smal bläckfärgad casing (`rgba(15,22,32,0.5–0.55)`, skaft `width+3.5`,
   huvud-stroke `~2`) under den färgade pilen — INTE en vit halo (det är
   förbjudet, se no-white-outline-regeln). Skala dessutom pilhuvudet efter
   skaftlängden för korta pilar (`head = max(12, min(20, Lf·0.95))`) så att
   en liten kraft inte blir ett rent pilhuvud utan synligt skaft. Mönstret
   finns som `edge`-flaggan på `Arrow` i `fysik1-lutande-plan-app.html`.

### Måttsättning av hävarm och avstånd (måttlinje i FRI yta)

**En markerad hävarm (eller annat måttsatt avstånd) ska ALLTID vara lättläst
och får ALDRIG ligga ovanpå ett annat objekt (mark, sten, kropp, kärra …)
som försvårar läsningen** (uttryckligt önskemål 2026-07-01). Rita den som en
riktig **måttlinje**, inte som en lös streckad linje på golvet:

1. **Måttlinje med dubbelpil** (pilhuvud i båda ändar) placerad i **fri
   yta bredvid/under figuren**, förskjuten ut från objekten. Aldrig ovanpå
   marken/stenen/kroppen.
2. **Projektionslinjer** (tunna streckade) från de två punkterna avståndet
   mäts mellan (t.ex. vridpunkten och kraftens riktningslinje) ut till
   måttlinjen. Kraftens **riktningslinje** ritas gärna som en streckad
   förlängning så måttet tydligt utgår från den.
3. **Etiketten** (`l`, `l_P`, `0,25 m` …) mitt på måttlinjen, i fri yta
   (ovanför/under/vid sidan), aldrig på ett objekt. Variabel kursiv, mätetal
   och enhet rakt.
4. **Hävarmen är kraftens vinkelräta avstånd till vridpunkten** — måttet ska
   ha den riktningen (t.ex. en lodrät kraft ⇒ hävarmen är det **vågräta**
   avståndet, `l = 1{,}0\cos 45^\circ`), inte parallellt med kraften.
5. Behöver figuren vändas för att en vinkel-/måttetikett ska hamna i fri yta
   (t.ex. spegla så stenen hamnar på motsatt sida om vinkelbågen) — gör det;
   följ genomgångens PDF-orientering när den redan är fri.

Referensimpl: `fy2-1.1.md` (skiftnyckel 0,25 m, spett `l`, gungbräda
`l_P`/`l_B`) — generator-helper `dimHead(pt,dir)` i scratchpad-generatorerna.

### Geometrifigurer: vinkelbågar, likhetsstreck och etiketter

Gäller alla geometriska figurer (matte-teorin, men även vinklar i
fysikfigurer). Dessa fel har ALLA förekommit och rättats i stor skala
(ma2c kap 4, 2026-07-07) — bygg rätt från början och kör
`node .claude/verify-vinkelbagar.js` före commit:

1. **Rita ALLTID från beräknade koordinater, aldrig på ögonmått.** Välj
   hörnens koordinater först, räkna sedan ut bågändpunkter, etikett-
   positioner och streck numeriskt (cos/sin). Alla fel nedan uppstod ur
   handplacerade punkter.
2. **Vinkelbågens medelpunkt är HÖRNET.** Ändpunkterna ligger PÅ de två
   vinkelbenen: `hörn + r·(cos θ, sin θ)` för respektive bens riktning θ.
   En båge som slutar mitt i luften, sticker ut förbi benet eller spänner
   halva vinkeln är fel — bågen ska spänna HELA vinkeln, ben till ben.
3. **Sweep-flaggan (sista flaggan i `A`-kommandot) avgör åt vilket håll
   bågen buktar — DET VANLIGASTE FELET.** Fel flagga speglar medelpunkten
   till andra sidan kordan så bågen buktar bort från hörnet (∩ i stället
   för ∪). Regel i SVG:s y-nedåt-system: går bågen från θ₁ till θ₂ med
   **minskande** vinkel → sweep `0`, **ökande** → sweep `1`. Vid
   tveksamhet: kör verifieraren, den räknar ut den faktiska medelpunkten.
4. **Mätetal/beteckning FRAMFÖR vinkelbågen**: på bisektrisen, strax
   utanför bågens radie (radie + ~6–14 px), inne i vinkelns "kil" — aldrig
   ovanpå bågen, vinkelbenen eller andra objekt. För mycket spetsiga
   vinklar (< ~20°): lägg kilen vågrätt om möjligt (texten är vågrät) och
   placera talet längre ut där kilen är bred nog; räkna att glyfboxen får
   marginal mot BÅDA benen.
5. **Likhetsstreck (tvärstreck) står VINKELRÄTT mot sidan**, centrerade på
   sidans mittpunkt, med ändpunkterna symmetriskt på var sin sida om
   sidan (± ~4 px längs sidans normal; flera streck förskjuts ~2,5 px
   längs sidan). Ett streck som lutar längs sidan är fel.
5b. **Lika vinklar får ett streck på respektive båge** (användarkrav
   2026-10-29). Vertikalvinklar, likbelägna vinklar och andra vinklar som
   är lika stora markeras med ett kort streck tvärs över bågen, mitt på
   den och riktat mot hörnet (radiellt). Ett andra par lika vinklar får
   två streck, ett tredje tre. Gäller teorifigurer, övningsfigurer,
   pennscener och lösningsfilmer. Räta vinklar behåller sin fyrkant.
6. **Skalenlighet**: sträckor som påstås/markeras lika ritas LIKA LÅNGA;
   vinklar ritas nära sina angivna gradtal; likformiga figurer ritas
   likformiga (samma form, olika skala); längdförhållanden i uppgiften
   (t.ex. 9 mot 15) ska synas i figuren. Konstruera geometrin ur de givna
   måtten (sinussatsen/cosinussatsen vid behov) i stället för att rita en
   godtycklig triangel och sätta siffror på den.
7. **Etiketter aldrig på linjer/objekt** (gäller även koordinatpar som
   "(−4, 2)" och sidbeteckningar): flytta till fri yta bredvid/under
   punkten, offsetta vinkelrätt ut från sidan. Sidlängds-etiketter på en
   bas kan läggas UNDER basen (utanför figuren) i stället för inuti en
   trång figur.
8. **viewBox ska rymma alla glyfer** — rubriketiketter med versaler
   ("Randvinkel") kräver ~9–10 px ovanför baslinjen; kontrollera att
   inget klipps i över-/underkant (verify-figur-bounds.js fångar detta).
9. **Bevisfigurer ska vara geometriskt korrekta**, inte bara snygga: en
   bisektris ska faktiskt dela vinkeln mitt itu (och träffa motstående
   sida i rätt delningsförhållande), hjälpsträckor ska gå till de hörn
   beviset använder, medelpunktsvinkeln 2v ska vara just 2v (kan bli
   reflex > 180° — rita den då som reflexbåge med large-arc-flagga 1).

### Kopplingsscheman: jämn fördelning och centrering

**Komponenterna i ett kopplingsschema ska sitta JÄMNT FÖRDELADE på sin
ledare — aldrig hopklumpade i ena änden** (uttryckligt önskemål
2026-07-31). Balansen är det första ögat läser i ett schema: två lampor
tryckta åt vänster med tom ledning till höger, eller ett batteri som
sitter bredvid mitten, ser slarvigt ut även när kopplingen är elektriskt
rätt. Kör `node .claude/verify-kopplingsschema.js` före commit — den
mäter mellanrummen i teorifigurerna och i schemana som
`makeCircuit`/`makeBridge` genererar.

1. **Lika stora mellanrum — räkna, gissa aldrig.** På en ledarsträcka
   ska mellanrummet före första komponenten, mellan varje par och efter
   sista komponenten vara lika stort:
   `g = (sträckans längd − Σ komponentbredder) / (antal komponenter + 1)`.
   Komponentens mittpunkt blir då `sträckans början + g + bredd/2` osv.
   (Detta ger automatiskt en centrerad rad — centrering är alltså inte
   ett separat steg.)
2. **Sträckan går från nod till nod.** En nod är ett hörn, en
   förgrening eller en utmärkt/jordad punkt. Varje sträcka fördelas för
   sig: sitter en resistor mellan noderna A och B centreras den mellan
   A och B, inte mot hela ledarens mitt.
3. **Batteriet centreras på sin ledare** — även när det sitter ensamt på
   bottenledningen (mittpunkt = ledarens mittpunkt) och även när ledaren
   är lodrät. Samma sak för växelspänningskälla, amperemeter och andra
   symboler som sitter ensamma på en sträcka.
4. **Parallellkopplingens grenar ligger på LIKA avstånd** — och
   avståndet toppledning → första grenen och sista grenen →
   bottenledning ska vara lika stora som avståndet mellan grenarna.
   Vanligaste felet: bottenledningen klistras fast strax under understa
   grenen medan grenarna har rejält med luft mellan sig.
5. **Grenarnas komponenter centreras i sin gren.** En gren med EN lampa
   sätter lampan mitt på grenen, även om en annan gren har två
   komponenter — grenarna fördelas var för sig.
6. **Symmetriska ben.** Har schemat en seriekomponent på ena sidan om en
   parallellsektion ska ledningsbenen på var sida vara lika långa, så
   att parallellsektionen och batteriet hamnar på samma lodräta
   mittlinje.
7. `makeCircuit()`/`makeBridge()` i `data/ovningar.js` gör allt detta
   automatiskt via `spreadCenters()` — bygg övningsscheman med dem, och
   ändra inte fördelningslogiken till fasta slot-avstånd igen.

### Diagramkonventioner (svensk fysik/matte-standard)

1. **Axelfärg**: x-axel (y=0) och y-axel (x=0) ljusblå/cyan (`#38bdf8`).
2. **X-axel-etiketter** placeras direkt **under x-axeln (y=0)**, inte
   längst ned i diagrammet.
2a. **Storheten och enheten på var sin sida om axeln** (användarkrav
   2026-12-11). Vid axelns pilspets står storhetsbeteckningen på ena sidan
   och enheten på den andra, aldrig ihop som "d (mm)":
   - **x-axeln:** storheten (*d*, *t*) **ovanför** axeln och enheten (mm, s)
     **under** axeln, båda vid pilspetsen.
   - **y-axeln:** storheten (*B*, *v*) **till höger** om axeln och enheten
     (µT, m/s) **till vänster** om axeln, båda vid pilspetsen.
   Storheten är kursiv och enheten rak (se Typografi). Enheten skrivs utan
   parentes. Ett axeltal som skulle hamna under enheten tas bort i stället
   för att krocka med den. Gäller teori-figurer (`::: figur`),
   övningsfigurer, simuleringarnas diagram, pennlösningarnas
   koordinatsystem och `::: graf`, där `xetikett: d (mm)` och
   `yetikett: B (µT)` delas upp automatiskt av `graf.js`
   (`domän: 0,` begränsar dessutom kurvan till positiva *x*). Äldre
   diagram saneras när de ändå ändras.
2b. **Pilspets BARA åt det positiva hållet — aldrig åt båda.** En tallinje
   och en koordinataxel har pilspets i **en enda** ände: tallinjen och
   x-axeln åt **höger**, y-axeln **uppåt**. Den negativa änden lämnas
   öppen, utan pilspets. Pilen talar om åt vilket håll talen växer; sätter
   man en pil i vardera änden säger den ingenting, och det är inte så
   läroböckerna ritar (uttryckligt önskemål 2026-08-11). Gäller överallt:
   teori-figurer (`::: figur`), övningsfigurer, `data/visualiseringar/*.js`,
   simuleringar (SVG och canvas) och pennlösningarnas tallinjer i
   `handskrift.js`.
   **Detta gäller AXELN — inte allt som råkar ligga på den.** Pilar som
   bär egen information behåller sin riktning: en **lösningsmängds stråle**
   ($x < -3$) pekar åt vänster, en **riktningsmarkör** ("negativa tal" ←)
   pekar åt vänster, och en **måttlinje** har spets i båda ändar (se
   "Måttsättning av hävarm och avstånd"). Fråga: är pilen axelns egen? Då
   en pil, åt det positiva hållet.
2c. **Lutningstrappan: Δx-måttet på det vågräta steget, Δy-måttet på det
   lodräta, båda på utsidan.** När ett trappsteg ritas för att visa
   lutningen (1 steg åt höger, *k* steg upp eller ned) skrivs "1" mitt
   under (eller över) det VÅGRÄTA strecket och "*k*" mitt till höger om det
   LODRÄTA, på den sida som vänder bort från linjen. Skriv aldrig ettan
   bredvid det lodräta strecket: då läses den som Δ*y* och lutningen blir
   fel (felet fanns i NP Ma 2c VT 2018 uppgift 1, påpekat 2026-09-20).
   Gäller teori-figurer (`::: figur`), figurgeneratorerna under
   `.claude/np-figs/`, `graf.js` och pennlösningarnas
   `mkAxes().stair()`, som placerar måtten rätt av sig själv och bara
   låter `dxOff`/`dyOff` knuffa etiketten längs dess eget steg.
3. **Symmetrisk skala** om negativa värden visas (-12 till +12, inte
   -12 till +2).
4. **Axeletiketter måste få plats INOM viewBox/ramen.** Vanlig fälla:
   en x-label "t (s)" eller "a (m/s²)" placeras inline efter pilspetsen
   med `text-anchor="start"` på en *x*-position så nära viewBox-höger
   att texten sticker ut till höger. Eller en y-label med en stor
   bokstav (Φ, Σ, β) placeras med en *y*-position så nära viewBox-topp
   att glyfens topp sticker över. **Använd `text-anchor="end"`** med
   *x* nära men inom högerkant (`x = W - 6`), och placera y-label
   **tillräckligt nedanför** topp-kanten (`y = padT - 8`, inte
   `padT - 18`) så att stora glyfer ryms.
5. **Text i diagram ska vara minst cirka 11–12 px renderad på en 390 px
   bred skärm.** En 500 px bred svg krymps till ungefär halva storleken i
   mobilens spalt. `makeDiagram`/`makeOscillation` ger därför både en
   bred och en smal svg (CSS-växling vid 600 px, utskrift visar den
   breda), och `graf.js` ritar `::: graf` i ytans egna mått när den är
   smalare än 420 px (`grafGeo()`), med glesare axeltal. En ny
   diagramritare ska göra något av detta, inte bara skala ned.

```javascript
const xAxisLabelY = (minY < 0 && maxY > 0)
    ? height - padding.bottom - ((0 - minY) / range) * graphHeight + 16
    : height - padding.bottom + 16;
```

### Skärmdumpsverifiering av figurer

Innan du markerar en figur (diagram, scen, SVG-helper-output) som klar:
**generera en PNG-skärmdump via headless Chrome och inspektera den
visuellt.** SVG-källan kan se rätt ut samtidigt som rendering visar att
texter sticker utanför ramen, ligger på linjer, eller överlappar
varandra.

```powershell
# Skapa förhandsvisning (.html i .shots/)
# Skjut sedan en skärmdump:
& "C:\Program Files\Google\Chrome\Application\chrome.exe" `
  --headless=new --disable-gpu --hide-scrollbars `
  --window-size=900,1200 `
  --screenshot="C:\claude\Fysiklabbet\.shots\name.png" `
  "http://localhost:8000/.shots/name.html"
```

Vid varje skärmdumpsgranskning, kontrollera **systematiskt**:

1. **Inga texter sticker ut över ramen** (varken viewBox-kant eller en
   `<rect>`/`<svg border>`). Gäller särskilt:
   - X-axelns label vid högerkant.
   - Y-axelns label vid övre kant (Φ, β, Σ är extra höga glyfer).
   - Tick-labels längst ute (t.ex. "10" på y=10 längst upp).
2. **Inga texter på linjer eller andra figurdelar** (regeln finns
   utförligt i `OVNINGAR.md`). Speciellt: wire-/laddningsetiketter i
   scener med parallella fältlinjer måste hamna *mellan* linjer.
3. **Inga texter överlappar varandra.**
4. **Vektorpilar från objektkant, inte från CM** (för hastighet) — se
   regel ovan.
5. **Fältlinjepilar i samma kolumn/rad** (vinkelrätt mot fältriktningen)
   och **homogen täthet** mellan parallella fältlinjer.
6. **Formelkort linjerat på en mittlinje** — alla led, operatorer (`=`,
   `·`, `⟺`, `⟹`) och bråk ligger på samma nivå; inget högerled hamnar
   högre/lägre än vänsterledet, och varje variabel har sin ord-etikett
   över/under (se Formelpresentation punkt 2 och 7).
7. **Ingen vit kontur/halo runt etiketter eller pilar på ljus
   scenbakgrund** — kontrollera att texter och pilar inte har en suddig vit
   gloria runt sig (se "⛔ FÖRBJUDET: vit kontur/halo..." ovan). Kör även
   `node .claude/verify-no-white-outline.js`.
8. **Στ = 0 i jämviktsfigurer** — motriktade lika stora krafter på samma
   verkningslinje, hävarmar som balanserar momenten numeriskt (se
   "Vridmomentskontroll" punkt 2b under Kraftfigurer).
9. **Kontakt där figuren påstår kontakt** — zooma in på varje ställe där
   något trycker, drar eller vilar mot något annat (hand mot låda, snöre
   mot krok, låda mot golv) och kontrollera att det inte finns en glipa.
   Se punkt 5 under Kraftfigurer.

Markera först som klart när skärmdumpen passerar alla nio kontroller.

## Fysikämnen

### Fysik 1
- Rörelse: hastighet-tid, sträcka-tid, rörelsediagram
- Kraft: Newtons lagar, tyngdfaktor
- Tryck: atmosfärstryck, Magdeburgska halvklot
- Arkimedes princip, densitet
- Ellära, värme, influens

### Fysik 2
- Rörelse i gravitationsfält
- Magnetfält, magnetisk kraft på ledare
- Vågor: brytning, stående våg
- Pendlar: matematisk, konisk
- Jordmagnetiska fältet

## Sökruta och nyckelord

Sökrutan i sidhuvudet (`index.html`, `katalog.html`, `simuleringar.html`)
filtrerar i realtid. Alla tre sidorna använder **samma sökindex**,
`data/sok.js`, som byggs av `data/katalog.js` + `data/simuleringar.js`.
Ändra aldrig sökningen i bara en av sidorna — logiken bor i `sok.js`.

Varje avsnitt expanderas till flera träffrader:

- en **TEORI**-rad (alltid) → `katalog.html#<kurskod>-<num>`,
- en **SIMULERING**-rad **per simulering** avsnittet har,
- **REPETITION** för kapitelsammanfattningarnas länk till
  `fysik-repetition.html`.

### ⚠️ Varje enskild simulering ska gå att söka fram

Har ett avsnitt **två simuleringar** (`href` + `href2` i `data/katalog.js`,
se två-sim-mönstret) måste **båda** komma upp i sökrutan under sina **egna
namn** — inte som en enda rad med avsnittets titel. Namn, beskrivning och
länk hämtas ur `data/simuleringar.js` (`SIM_NAMES`), så:

1. Lägg in en post i `SIM_NAMES` för avsnittets `href`, som en array med en
   post per simulering: `{ name, desc, href, kw }` (`href` utelämnas för
   avsnittets egen fil; ange den för den andra simuleringen).
2. **`kw:` är obligatoriskt när avsnittet har flera simuleringar.** Ett
   avsnitt med EN simulering ärver avsnittets `keywords` från
   `data/katalog.js`; med FLERA ärvs de inte (annars skulle "bandgenerator"
   också träffa "Elektrisk influens"). Ge då varje simulering egna nyckelord
   — huvudområde, specifika begrepp och synonymer.
3. Testa i sökrutan att **varje** simulering kommer upp på sitt eget namn
   och på minst ett eget nyckelord.

(Saknas `SIM_NAMES`-posten helt lägger `sok.js` ändå in `href2` som en rad
med avsnittets titel — ett skyddsnät, inte ett godkänt slutläge.)

Nyckelord (`keywords` i `data/katalog.js`, `kw` i `data/simuleringar.js`):
- **Huvudområde** (ett av: `rörelse`, `krafter`, `densitet`, `tryck`,
  `värme`, `ellära`, `kärnfysik`, `vågor`, `optik`, `elektromagnetism`,
  `magnetism`, `modern fysik`, `kvantfysik`, `atomfysik`, `astronomi`,
  `mekanik`, `termodynamik`).
- **Specifika begrepp** (t.ex. `coulomb`, `halveringstid`, `interferens`).
- **Synonymer/vardagsuttryck** (både `elektricitet` och `ellära`).
- Gemener och svenska tecken — sökningen normaliserar å/ä/ö automatiskt.

```javascript
// data/katalog.js — avsnittet (två simuleringar: href + href2)
{ num: '7.1', title: 'Laddning och influens', description: '…',
  href: 'fysik1-influens.html', href2: 'fysik1-bandgenerator-app.html',
  icon: '🧲', keywords: ['ellära','laddning','influens','bandgenerator', …] }

// data/simuleringar.js — en post per simulering, med egna nyckelord
'fysik1-influens.html': [
  { name: 'Elektrisk influens', desc: '…',
    kw: ['ellära','influens','elektrostatik','laddad stav', …] },
  { name: 'Bandgeneratorn', href: 'fysik1-bandgenerator-app.html', desc: '…',
    kw: ['ellära','bandgenerator','van de graaff','gnista','urladdning', …] },
],
```

## ⚠️ Två simuleringar på samma avsnitt (`href2`) — måste gå att nå

**Katalogen länkar BARA till avsnittets `href`.** Lägger du en andra
simulering som `href2` i `data/katalog.js` är den osynlig för alla som
klickar "Simulering" i katalogen — om inte avsnittsraden överst på
simuleringssidorna länkar dit. Felet har hänt (2026-08-23): flugan i
bägaren lades som href2 på fy1-3.3, och besökaren som kom in via
astronautsimuleringen såg aldrig att den fanns.

**En TREDJE simulering läggs som `href3`** (infört 2026-08-28 för
dubbelkonen, som numera bor på fy2-1.3) — avsnittsraden, sökindexet och verifierarna
hanterar den likadant som `href2`, och samma krav gäller (egen post med
`name`/`kw` i `data/simuleringar.js`, båda skripten laddade).

**Växlingen sköts av `section-nav.js`** — samma rad som visar
Teori / Simulering / Övningar. Har avsnittet två simuleringar ritar den
en egen ruta för var och en, med namnen ur `data/simuleringar.js`
(SIM_NAMES-filen hämtas automatiskt om sidan inte redan laddat den).
Det sker **av sig självt** så snart `href2` finns i katalogen — du
behöver inte skriva någon växlare för hand.

Kraven, som `node .claude/verify-sim-vaxlare.js` kontrollerar:

1. **Båda HTML-filerna måste ladda `data/katalog.js` OCH `section-nav.js`**
   (sist i `<body>`, se checklistan för nya simuleringar). Utan dem ritas
   ingen avsnittsrad och simuleringen blir oåtkomlig.
2. **Varje simulering ska ha eget `name` och egna `kw`** i
   `data/simuleringar.js` — annars får rutan en anonym etikett
   ("Simulering 2") och sökrutan hittar den inte på sina egna begrepp.
3. **Lägg INTE till egna flikar i sidhuvudet för att växla mellan
   simuleringarna på nya sidor.** Avsnittsraden gör det redan, och två
   växlare på samma sida är dubbelt UI. (Några äldre simuleringar har
   kvar sådana flikar sedan tidigare — de är ett komplement, inte
   mönstret att kopiera.)

## Adresser till teoriavsnitt, prov och repetitionspaket

Tre sidor visar allt sitt innehåll i EN HTML-fil och väljer vad som ska
visas utifrån adressen:

| Sida | Hash (som förr) | `?id=` (sitemap/sökmotorer) |
|---|---|---|
| `katalog.html` | `#fy1-3.2`, `#fy1-3.2:ovningar` | `?id=fy1-3.2`, `?id=fy1-3.2:ovningar` |
| `np.html` | `#fy2-vt2016`, `#fy2-vt2016:7` | `?id=fy2-vt2016` |
| `fysik-repetition.html` | `#fy1-3` | `?id=fy1-3` |

**Varför båda formerna finns:** allt efter `#` är osynligt för sökmotorer.
`katalog.html#fy1-3.2` och `katalog.html#ma4-5.1` räknas som *samma* sida av
Google, så alla 333 genomgångar var i praktiken omöjliga att hitta via
sökning. `?id=` ger varje avsnitt en egen riktig adress.

### Direktlänk till en enskild ruta i genomgången (`&block=`)

**⚠️ REGEL: syftar en länk på en bestämd DEL av en genomgång ska den ha ett
ankare, aldrig bara `?id=`.** Formen är
`katalog.html?id=<avsnitt>&block=<ankare>`, till exempel
`katalog.html?id=fy2-1.6&block=den-fatala-gungan`. Besökaren ska landa på det
du skriver om, inte överst i ett långt avsnitt med uppgiften att skrolla och
leta själv (uttryckligt önskemål 2026-08-29: nyhetsbrevets länk till
Tacoma-filmen i `fy2-2.6` gick till avsnittets början, och filmen ligger
långt ned).

Regeln gäller överallt en länk skrivs: nyhetsartiklarnas `body`-strängar,
nyhetsbrevet, "Senaste uppdateringar" i `index.html`, teoritexternas egna
korshänvisningar och sociala medier. Ställ frågan varje gång: *pekar jag på
avsnittet, eller på något inuti det?* Är det det senare, hämta ankaret ur
tabellen nedan. I HTML-attribut skrivs `&` som `&amp;`.

Används framför allt när en nyhetsartikel eller ett nyhetsbrev refererar till
ett bestämt exempel i katalogen.

Ankarnamnen sätts automatiskt av `preprocessBlocks` i `katalog.html` — du
behöver inte skriva något i md-filen. Varje `:::`-ruta får tre former, och
`&block=` matchar vilken som helst av dem:

| Attribut | Exempel för `::: exempel "Exempel 1 — Den fatala gungan"` |
|---|---|
| `data-block` | `exempel-1-den-fatala-gungan` (hela titeln som slug) |
| `data-blockkort` | `den-fatala-gungan` (utan `<typ>-<nummer>-`) |
| `data-blocknr` | `exempel-1` (typ + ordningsnummer, även för rutor utan titel) |

- **`::: video` har ett EGET, handsatt ankare.** Filmblocken får ingen titel
  att slugga, så de skrivs med raden `ankare: <namn>` i config-blocket
  (t.ex. `ankare: tacoma-narrows` i `fy2-2.6`, `ankare: apollo15-hammare-fjader`
  i `fy1-2.4`). Det ger `data-block="<namn>"` på `<figure class="lab-video">`,
  och `data-blocknr="video-N"` sätts alltid automatiskt som reserv. **Lägger du
  in ett nytt `::: video`-block: sätt en `ankare:`-rad direkt** — annars finns
  inget vettigt sätt att länka till filmen, och nästa text som nämner den
  hamnar överst på sidan igen. Kör `node data/teori/build.js` efteråt som
  vanligt.
- **Rubriker i löptexten (`## …`) går också att länka till**, med slug av
  rubriktexten: `&block=stodytan-avgor-om-foremalet-star-kvar` för
  "Stödytan avgör om föremålet står kvar" (å/ä → a, ö → o, allt annat än
  a–z och 0–9 blir bindestreck). Rubrikerna får inga egna attribut; de
  matchas sist i `scrollaTillBlock()`, efter rutornas ankare.
- **Länka helst med den korta formen** (`den-fatala-gungan`) — den överlever
  att exemplen numreras om, medan `exempel-2` överlever att titeln skrivs om.
- **Ankaret läses bara när hashen är tom**, precis som `?id=` (se nedan), och
  bara vid första inläsningen av teorivyn. Hittas ingen ruta händer
  ingenting: besökaren landar överst i avsnittet som vanligt. Ändras en titel
  blir en gammal länk alltså inte trasig, bara trubbig.
- **Rullningen räknas om några gånger** medan KaTeX, teckensnitt,
  pennlösningar och minisimuleringar sätter layouten, men avbryts så snart
  besökaren själv rör sidan. Rutan man landar i markeras kort med en
  bortonande accentram (`.block-mal`).
- **Länken skrivs med klassen `artikel-lank`** i nyhetsartiklarnas
  `body`-strängar (`<a class="artikel-lank" href="…">`). Utan klassen blir
  länken osynlig svart text: `body.laborans a:not(…)` nollställer färg och
  understrykning för alla andra länkar. Den prickade `.begrepp-lank` är
  ordlistans stil och ska inte användas för avsnittslänkar.

**Regler:**

- **`?id=` läses BARA när hashen är tom.** Hashen vinner alltid, så
  befintliga länkar, bokmärken och sökrutans träffar beter sig oförändrat.
  Rör inte den ordningen.
- **`katalog.html` skriver avsnittets `?id=`-adress i adressfältet när man
  navigerar** (`pushState`, infört 2026-09-17). Tidigare stod adressen kvar
  på det man landade på (`?id=fy2`) hur långt man än klickade, så elever och
  lärare som kopierade adressfältet skickade kursens startsida i stället för
  genomgången. Reglerna, som står som kommentar i adress-effekten i `App`:
  adressen skrivs BARA när fältet betyder något annat än det som visas
  (landningsadressen lämnas orörd, även `#`-formen och `&block=`), vyn tas
  med (`?id=fy1-3.2:ovningar`), och `popstate` läses tillbaka med
  `parseInitialState` precis som `hashchange`. `?id=fy1-3` (kapitel utan
  avsnitt) betyder sedan samma dag KAPITELÖVERSIKTEN, samma vy som ett
  klick på kapitelfliken, inte första avsnittet. `np.html` och
  `fysik-repetition.html` skriver fortfarande aldrig om adressfältet.
- **I `fysik-repetition.html` gäller `?id=` bara första inläsningen.**
  `read()` körs även vid `hashchange`; faller den tillbaka på `?id=` när
  användaren går tillbaka till listan dras hen in i paketet igen.
- **Katalogens egen navigation länkar med `?id=`** (kapitelflikarna och
  avsnittsraderna i `katalog.html`, samt Ämne-menyns kurslänkar). Det var
  tidigare `<button>`-element utan adress, och det visade sig vara orsaken
  till att sajten inte indexerades: Google kände till avsnittens adresser
  enbart genom `sitemap.xml`, och en adress utan en enda inlänk hamnar
  sist i genomsökningskön. I Search Console låg 393 av 408 icke-indexerade
  sidor som **"Upptäckt – inte indexerad"** (2026-08-08) — alltså aldrig
  ens hämtade — medan bara 3 var dubbletter. Ta ALDRIG bort `href` från
  de listorna igen; en robot kan inte klicka på en knapp.
  - Elementen fångar vanligt vänsterklick (`preventDefault` + `setState`)
    så vyn byts utan omladdning precis som förr. Modifierarklick släpps
    igenom, så "öppna i ny flik" fungerar.
  - **De måste stylas som knapparna de ersatte.** Reglerna ligger överst i
    `styles-laborans.css`: `a.lab-tab-3`/`a.lab-section-item` får
    `font: inherit` med **exakt** samma vikt som `body.laborans button`
    (en klass + ett element), och undantas från `body.laborans a { color:
    inherit }`. Skrivs font-regeln tyngre (t.ex. `body.laborans
    .lab-tab-3`) nollställs `font-weight: 600` på den aktiva fliken, hela
    flikraden byter radbrytning och sidan hoppar 40 px. Läs kommentaren
    där innan du rör reglerna.
- **`data/sok.js` bygger fortfarande `katalog.html#…`** för sökrutans
  träffar. Det är oförändrat och behöver inte ändras — sökrutan är JS-only
  och ger ändå inga länkar en robot kan följa.
- **Adresserna räknas upp i `data/build-nyheter-og.js`** av `loadAvsnitt()`
  (ur `KATALOG_FLAT`), `loadProv()` (ur `data/np/index.js`) och
  `loadRepetition()` (filnamnen i `data/repetition/`). Kursnamn → kurskod
  sker via `KURSKOD`, som **måste matcha `course`-fältet i `data/katalog.js`
  exakt** — byter någon ett kursnamn försvinner hela kursens avsnitt ur
  sitemapen. `.claude/verify-sitemap.js` larmar om det, och kontrollerar
  dessutom att varje genererad adress matchar katalogens routing-regexp
  (annars skulle den tyst visa standardsidan, och Google indexera hundratals
  identiska sidor). **Hålls regexpen i takt med `parseInitialState()`.**

## ⚠️ Nytt ämne eller ny nivå? Uppdatera välkomstmejlet också

**Välkomstmejlet räknar upp katalogens ämnen och nivåer i klartext.** Lägger
du till ett ämne, en nivå eller byter namn på något i `data/katalog.js`
(`course`-fältet och Ämne-menyn i `katalog.html`) blir mejlet fel tills det
uppdateras — och till skillnad från sajten *märks* det inte, eftersom mejlet
går ut automatiskt till varje ny prenumerant utan att någon läser det först.

- Källan är `.claude/nyhetsbrev/valkomstmejl.html`, stycket som börjar
  "Den rymmer tre ämnen på olika nivåer". Varje nivå är en egen länk till
  `katalog.html?id=<kurskod>` (`fy1`, `fy2`, `ma1a`, `ma1b`, `ma1c`, `ma2a`, `ma2b`, `ma2c`, `ma3b`,
  `ma3c`, `ma4`).
  Länka ALDRIG bara `katalog.html` — utan `?id=` landar man på Fysik nivå 1,
  vilket får katalogen att se ut som om den bara rymmer fysik.
- Nämns antalet avsnitt någonstans (i dag "matematiken är katalogens största
  del") måste påståendet stämma. Räkna om:
  `ls data/teori/ma*.md | wc -l` mot `ls data/teori/fy*.md | wc -l`.
- **Filen är inte kopplad till sajten** — den är ett utkast som måste
  klistras in för hand i EmailOctopus: Automations → Välkomstmejl → steget
  Send email → Content (mallen "Code your own"), markera allt och ersätt.
  Redigerar du bara filen händer ingenting med det som faktiskt skickas.
- **⚠️ Pausa automationen först.** Är den aktiv öppnas e-poststeget
  skrivskyddat ("To make changes, pause your automation first") och alla
  fält är gråa. Pausa via statusknappen uppe till höger, gör ändringen,
  starta igen. Räkna med det: mejlet går ut automatiskt, så en paus är ett
  litet fönster där en ny prenumerant kan hamna fel. Gör därför alla
  ändringar i ETT svep, och verifiera i förhandsvisningen innan du sparar —
  inklistringen har misslyckats tyst en gång och lämnade rutan tom, vilket
  hade skickat ett blankt brev om det inte upptäckts.
- **Kodkommentarer behöver inte synkas.** Filen är källan; att den
  EmailOctopus-lagrade kopian saknar en kommentarsrad är ofarligt och inte
  värt en paus. Innehåll och struktur MÅSTE däremot stämma överens.
- Ändra inget i sidfoten: `{{UnsubscribeURL}}`, `{{SenderInfo}}` och
  `{{RewardsURL}}` krävs av EmailOctopus, och rutnätsbrickan måste förbli
  genomskinlig (skälet står i filens egen kommentar).
- Inga tankstreck, se `.claude/agents/nyhetsbrev.md`.

## ⚠️ Dagens nyhet: Windows-uppgiften, omförsöket och nyhetsvakten

**Sedan 2026-10-25 förhandsgranskas nyheten av ägaren** (uttryckligt
önskemål). Rutinen, i `.claude/nyheter/daglig-nyhet.ps1`:

- **På natten skrivs nyheten ett dygn i förväg** (03.20, omförsök 07.20
  och 13.15, uppgiften "… imorgon"; reserv 03.15/07.15 och vid inloggning,
  uppgiften utan tillägg). Nyhetsagenten skriver MORGONDAGENS artikel med
  morgondagens datum, utgivaren granskar och jobbet pushar. Datumgrinden i
  `data/nyheter.js` håller den dold till midnatt. Sedan mejlas ägaren
  (Gmail-kopplingen, till ägarens egen adress) en länk till förhandsvisningen
  `nyheter.html?forhand=<id>` (en enda parameter; mejlagenten tappade `&forhand=1` ur den äldre formen 2026-10-26), så att den kan godkännas under dagen.
  (Första dagen, 2026-10-25, skrevs artikeln undantagsvis på eftermiddagen.)
- **07.45, 11.45, 15.45, 19.15 och 22.15, `-Lage svar`:** jobbet läser
  ägarens svar på mejlet. OK kvitteras, ändringar görs (med ny granskning om
  fakta ändras) och pushas, och "stoppa" tar bort artikeln och skriver en
  ny. Ett svar på gårdagens mejl gäller den artikel som just publicerats,
  som ägaren då kontrollerar i efterhand.
- **Inget svar betyder att artikeln publiceras ändå** vid midnatt.
- **Samma nattkörning är skyddsnätet** nedan: finns ingen förberedd artikel
  för dagen skrivs och publiceras den direkt, och ägaren får ett mejl om att
  den gick ut utan förhandsgranskning. Lägena `idag` och `imorgon` gör
  exakt samma sak; två uppgifter täcker natten oberoende av varandra.
- Varje mejl från jobbet har ämnesraden `[Nyhet <datum>] …` och slutar med
  markören `FL-JOBB FL-NYHET:<datum>`. Ett svar räknas som obehandlat så
  länge det senaste meddelandet i tråden saknar markören.

**Jobbet kör i en egen arbetskatalog**, git-worktreen
`C:\claude\Fysiklabbet-nyhetsjobb` (gren `nyhetsjobb`), som återställs till
`origin/main` före varje körning och pushar med `git push origin HEAD:main`.
Den gemensamma arbetskatalogen `C:\claude\Fysiklabbet` används aldrig av
jobbet: där står interaktiva sessioner på arbetsgrenar med stagade filer,
och natten 2026-10-25 drog jobbet in main i en sådan gren, fick konflikt i
`feed.xml` och kunde inte pusha. De schemalagda uppgifterna pekar därför på
skriptet i worktreen och registreras med `installera-task.ps1` därifrån.
Worktreen behöver en kopia av `.env` (Gemini-nyckeln), som git ignorerar.
Arbeta aldrig själv i den katalogen; den skrivs över vid nästa körning.

**Dagens nyhet skrivs av en schemalagd uppgift på Windows-datorn**, inte i
molnet: `.claude/nyheter/daglig-nyhet.ps1` kör nyhetsagenten headless kl 03.15
och pushar till main. Den 4 oktober 2026 kom ingen nyhet alls, och
ingenting såg trasigt ut. Listan visade bara gårdagens artikel överst, så
missen märktes först när användaren själv tittade. Sedan dess finns tre
skydd:

1. **Omförsök kl 07.15** (andra triggern på uppgiften, se
   `installera-task.ps1`) plus skyddsnätet 5 minuter efter inloggning.
   Skriptet tillåter tre försök per dygn och gör ingenting om dagens artikel
   redan finns. Omförsöket kräver att `installera-task.ps1` körs om en gång
   på datorn, **som administratör** (uppgiften skapades så, och annars ger
   `Register-ScheduledTask` "Åtkomst nekad").
1b. **Omförsök när Claude-gränsen släpper.** Slår körningen i
   sessionsgränsen ("You've hit your session limit · resets 3:50am", som
   natten 2026-10-04) läser skriptet av klockslaget och lägger en
   engångsuppgift, `Fysiklabbet daglig nyhet (efter grans)`, fem minuter
   efter det. Uppgiften kör samma skript med huvuduppgiftens inställningar.
   Ett sådant försök räknas inte mot taket på tre körningar; i stället
   gäller ett eget tak på fyra gränsförsök per dygn. Går klockslaget inte
   att läsa, eller ligger det mer än sex timmar bort, görs ett nytt försök
   om en timme.
   **Slår gränsen i först i mejlsteget** (2026-11-08: artikeln pushades,
   granskningsmejlet dog en minut senare) läggs mejlet som väntande i
   `logg/.mejl-vantar-<datum>`. Varje körning skickar väntande mejl först,
   också svarskörningarna, och snabbutgången "båda artiklarna finns" görs
   inte så länge ett mejl väntar. Larmet går ut först när gränsförsöken är
   slut, och säger då att det är gränsen, inte Gmail.
1c. **Jobbet loggar in med en långlivad token.** 2026-10-29 gick den
   vanliga Claude-inloggningen ut ("OAuth session expired and could not be
   refreshed"), och varje körning dog efter fem sekunder: ingen nyhet
   2026-10-30 och 2026-10-31, och inget mejl, eftersom mejlet också skickas
   av Claude. Skriptet läser nu `%USERPROFILE%\.claude\nyhetsjobb-token.txt`
   (utanför repot) och sätter `CLAUDE_CODE_OAUTH_TOKEN`. Token tas fram med
   `claude setup-token` och gäller ett år. Känner skriptet igen ett
   inloggningsfel startar det arbetsflödet **Nyhetsjobb-larm**
   (`gh workflow run`), som öppnar ett ärende med instruktionerna (öppnat av
   github-actions, så att GitHub mejlar ägaren), visar en ruta på skärmen
   (`msg`) och hoppar över resten av körningen utan att räkna försöket.
2. **`.github/workflows/nyhetsvakt.yml`** kollar main varje timme dygnet
   runt och öppnar ett ärende (alltså ett mejl till ägaren) i två fall:
   "Ingen nyhet publicerad <datum>" när dagens artikel saknas efter kl 08,
   och "Ingen nyhet förberedd för <datum>" när MORGONDAGENS artikel saknas
   efter kl 16, så att ägaren varnas ett halvt dygn innan sajten står utan
   nyhet. Ärendena stängs av sig själva när artikeln kommit in.
   Arbetsflödet skriver ingen nyhet själv, eftersom det inte finns någon
   Claude-nyckel i GitHub. **Glesa inte ut schemat:** GitHub hoppar över de
   flesta schemalagda körningar, och med det gamla schemat (bara 08.41–12.41)
   kom en enda körning fram per dag, kl 14.30. Natten 2026-10-30 och natten
   2026-10-31 misslyckades båda nattkörningarna utan att något larm gick
   förrän användaren själv såg att nyheten saknades.
2b. **Jobbets logg ligger på grenen `nyhetsjobb-logg`** (en fil per dag,
   `<datum>.log`), som `daglig-nyhet.ps1` pushar efter varje körning, utan
   nycklar och mejladress. Felsök en utebliven nyhet där, också från en
   molnsession (`git fetch origin nyhetsjobb-logg`). Före 2026-10-31 fanns
   loggen bara på Windows-datorn.
2c. **Uppgifterna väcker datorn** (`-WakeToRun`, sedan 2026-10-31). Kräver
   att `installera-task.ps1` körs om en gång i worktreen.
3. **Dagskollen känner igen båda nyckelformerna**, `date: "…"` och
   `"date": "…"`. Tidigare såg skriptet bara den första, så en artikel i
   JSON-stil (som extraartikeln 2026-10-03) hade gett två artiklar samma dag.

**En molnsession kan INTE skriva dagens nyhet med standardpolicyn för
nätverket.** Proxyn ger 403 på phys.org, physics.aps.org, arxiv.org,
nature.com, doi.org, journals.aps.org med flera, och nyhetsagenten får inte
skriva utan att ha läst originalkällan (se nyhetsagent.md). Ska en
molnrutin fungera som reserv måste miljöns nätverksåtkomst först vidgas
(Custom med nyhetskällorna under Allowed domains), och rutinen skapas från
claude.ai med repot som källa (se nästa avsnitt).

## Årliga artiklar: Ig Nobelpriset varje september

**Varje år ska det skrivas en utförlig artikel om årets Ig Nobelpris**
(uttryckligt önskemål 2026-11-30), utan att användaren behöver påminna.
Det sköts av den vanliga dagliga nyhetskedjan, inget eget schemaläggningsjobb:

1. **Nyhetsagenten har en kalender** (steg 1b i `.claude/agents/nyhetsagent.md`).
   Från 1 september till 31 oktober kollar den varje natt om årets
   pristagare är offentliggjorda på improbable.com och om årets artikel
   saknas. I så fall blir dagens nyhet Ig Nobel-artikeln: alla pristagare,
   fysikpriset utförligast, `category: "Ig Nobel"` och taggen
   `ig nobelpriset`.
2. **Nyhetsbrevet lyfter den** som en av veckans tre nyheter
   (`.claude/agents/nyhetsbrev.md`, steg 3).
3. **`.github/workflows/arsbevakning.yml` är skyddsnätet.** 1 och 15 oktober
   samt 1 november kontrollerar den att main har en artikel från i år med
   taggen, och öppnar annars ett ärende som nämner @Goliatbagge.

Ny årlig händelse: en rad i kalendertabellen i nyhetsagenten och en post i
`HANDELSER` i arbetsflödet. Taggen är det som binder ihop dem, så ta aldrig
bort `ig nobelpriset` från en sådan artikel.

## ⚠️ Schemalagda routines MÅSTE skapas via claude.ai — annars saknar de repot

**En routine (schemalagd trigger) som ska arbeta i Fysiklabbet-repot måste
skapas från claude.ai → Routines, där repot väljs som källa.** Skapas den i
stället inifrån en session, med MCP-verktyget `create_trigger`, får den
**inget `sources`-fält** — och varje körning startar då en tom molnsession
utan repo. Agentfilerna under `.claude/agents/`, `data/nyheter.js` och
git-loggen finns helt enkelt inte där, så jobbet kan inte utföras.

Det värsta är att det inte ser trasigt ut: routinen står som `enabled`,
`last_fired_at` uppdateras, och den fyller på `next_run_at` som vanligt.
Bara utebliven produkt avslöjar felet. Det hände nyhetsbrevsroutinen
("Nyhetsbrevsutkast — lördag morgon"), som brann varje lördag utan att
någonsin kunna skriva ett brev, upptäckt 2026-08-15.

- **Kontrollera en misstänkt routine** med `list_triggers` och titta efter
  `job_config.ccr.session_context.sources`. Saknas fältet är routinen
  blind — jämför med "Fysiklabbet — veckoavstämning säkerhetspunkter",
  som har `sources: Goliatbagge/Fysiklabbet` och därför fungerar.
  Fältet `created_via` skvallrar också: `http_api` = skapad via claude.ai
  (har källor), `meta_mcp` = skapad från en session (har inga).
- **`update_trigger` kan INTE laga det** — den ändrar bara namn, cron,
  prompt, modell och på/av. Källorna går inte att lägga till i efterhand,
  så en trasig routine måste skapas om från claude.ai och den gamla
  raderas.
- **Trigger-startade sessioner syns inte i sessionslistan.** Misslyckas en
  körning finns det ingen session att leta upp i efterhand; felsök därför
  mot routinens konfiguration, inte mot körningen.
- Routines skapade från en session ärver dessutom **inga connectors**
  (Gmail m.fl.) — samma sak där: skapa dem via claude.ai.

## Formler i nyhetsartiklar: KaTeX, precis som i teorin

**En formel i en nyhetsartikel sätts med KaTeX — `$…$` i `body`-strängarna i
`data/nyheter.js`** (uttryckligt önskemål 2026-08-05). Samma matematiksättning
som teoriavsnitten: **rakt bråkstreck** i stället för snedstreck, och
**rotmärke som spänner över hela uttrycket**. `nyheter.html` laddar KaTeX och
renderar artikelkroppen i `ArticleView`.

- ✓ `$v = \\sqrt{\\dfrac{G \\cdot M}{r}}$`, `$\\rho = \\dfrac{m}{V}$`,
  `$P = \\dfrac{\\Delta E}{\\Delta t}$`
- ✗ `<em>v</em>&nbsp;=&nbsp;√(<em>G</em>·<em>M</em>/<em>r</em>)`

Regler:

- **`data/nyheter.js` är JS → dubbla alla backslash** (`\\dfrac`, `\\cdot`,
  `\\mathrm`, `\\approx`). Samma fälla som `data/ovningar.js`.
- **Decimalkomma skrivs `{,}`** inuti math (`$z = 7{,}77$`) — annars blir
  kommat en listavgränsare med luft efter.
- **En ensam storhet i löptext är också ett math-block**: `talet $z$`,
  `bokstaven $\\eta$ (eta)`, `arbetet $W$`. `<em>` reserveras för kursiverad
  löptext (tidskriftsnamn, betoning), inte för variabler.
- **Variabel + värde + enhet i ETT block**:
  `$c \\approx 2{,}998 \\cdot 10^{8}\\ \\mathrm{m/s}$` — aldrig uppdelat, då
  kan raden brytas vid likhetstecknet.
- **Undantag som behåller HTML:** rena tiopotenser och enheter utan variabel
  (`10<sup>−17</sup>&nbsp;Pa·s`, `m<sup>−2</sup>`) samt kemiska formler
  (`Al<sub>0,28</sub>Ga<sub>0,72</sub>As`). Att sätta varje siffra i KaTeX
  skulle göra brödtexten spräcklig.
- **`title`, `deck` och `research.citation` får ALDRIG innehålla math** — de
  går ut som ren text i `og:description`, RSS-flödet och delningssidorna, där
  `$…$` syns bokstavligt.

Ordningen i `ArticleView`s effekt är **formler → begreppslänkning → bionisk
läsning**: KaTeX måste se råtexten först, och både `begrepp-lank.js` och
`applyBionic` hoppar över `.katex` (spann inuti en formel slår sönder
sättningen). **Rör inte den ordningen eller katex-undantagen.**

## Ordval i nyhetsartiklar: ge inte döda ting ett uppsåt

**Verbet ”förråda” får aldrig användas i artiklarna** (uttryckligt önskemål
2026-08-18). Ett brus, en gas eller ett mätinstrument har ingen vilja och
inget att dölja — ”bruset förråder hur stor laddningen är” och ”gasen
förrådde protonerna” läser som angiveri i stället för som fysik. (Ordet är
inte en anglicism; *förråda* i betydelsen röja är gammal svenska. Men det
bär alltid en avsikt, och därför personifierar det.)

Skriv i stället **avslöjar, visar, röjer, pekar ut, vittnar om** — eller
formulera om så att egenskapen hamnar hos den som mäter.

Samma fälla i annan form: **egenskaper som bara en människa kan ha ska inte
läggas på utrustningen.** ”Tålamodskrävande apparatur” säger att apparaten
har tålamod; rätt är ”känsliga instrument och gott om tålamod”. Gå igenom
den färdiga artikeln och fråga vid varje verb med ett dött ting som subjekt:
kräver det här ett uppsåt? Då ska verbet bytas.

Substantivet **förråd** (bränsleförråd, ordförråd, värmeförråd) berörs
förstås inte — regeln gäller verbet.

## "Vem" bara om människor, "vilken" om föremål

**Frågeordet *vem* används på svenska bara om människor** (och djur man
ser som personer). Om stjärnor, planeter, kulor, vagnar och andra föremål
heter det *vilken*, *vilket* eller *vilka* (påpekat 2026-11-20: gissa-läget
i Trekropparsproblemet hette "Vem kastas ut?" och meta-texten sa "se vem som
slungas ut"). Skriv "Vilken kastas ut?", "se vilken av stjärnorna som
slungas ut", "vilket av klotet och cylindern kommer först". Felet ligger
nära i tävlings- och gissa-lägen, där föremålen tävlar mot varandra som
personer. `verify-sprak.js` har regeln `vem-om-föremål`.

## Begreppsordlista

Nyhetsartiklarna innehåller ofta facktermer som ligger över gymnasienivå
(altermagnetism, kvasar, skyrmion). Sådana ord är **klickbara i artikeltexten**
och leder till ett uppslag i begreppsordlistan, där begreppet förklaras
enklare, utförligare och mer pedagogiskt än artikeln hinner göra. Hela listan
finns på `begrepp.html` i bokstavsordning (nav-länken "Ordlista").

**Ordlistan byggs på efterhand — den är aldrig "klar".** Varje ny nyhet är ett
tillfälle att fylla på den.

### Delarna

| Fil | Roll |
|---|---|
| `data/begrepp.js` | Datamängden (`window.BEGREPP`). Fältformatet dokumenteras i filens huvud. **Detta är filen du redigerar.** |
| `data/begrepp-sok.js` | **Genererad** — lätt index (id, term, kort, former, utan brödtext). Byggs av `data/build-nyheter-og.js`. |
| `begrepp-lank.js` | Autolänkaren + förhandsvisningen (popover). Delad, kan användas på fler sidor. |
| `begrepp.html` | Hela ordlistan (A–Ö, filter) + uppslagssidan `?ord=<id>`. |
| `.claude/verify-begrepp.js` | Validator — kör före commit. |

**Vilken fil laddar vad:** sidor som bara *länkar och förhandsvisar* begrepp
(`index.html`, `katalog.html`, `simuleringar.html`, `nyheter.html`) laddar det
lätta `data/begrepp-sok.js` — 20 kB i stället för 113 kB, eftersom de aldrig
renderar uppslagens brödtext. **Bara `begrepp.html` laddar hela
`data/begrepp.js`.** Båda sätter `window.BEGREPP`; det lätta indexet sätter
dessutom `window.BEGREPP_LATT = true`. Lägger du till något som renderar
`body` på en annan sida måste den byta till hela filen. **Kör
`node data/build-nyheter-og.js` efter varje ändring i `data/begrepp.js`** —
annars ser sidorna den gamla ordlistan (samma fälla som teori-bundeln).

Länkningen är **helt automatisk**: `begrepp-lank.js` går igenom artikelns
DOM och länkar **första** förekomsten av varje känt ord. Skriv därför
**aldrig** manuella `<a href="begrepp.html#…">` i artikeltexterna — lägg bara
till posten i `data/begrepp.js`, så blir ordet klickbart i *alla* artiklar,
även gamla. Sökrutan (`data/sok.js`) och `sitemap.xml` plockar upp nya
begrepp automatiskt.

### Lägga till ett begrepp

```javascript
{
  id: 'kvasar',                       // a–z, 0–9, bindestreck (å/ä/ö → a/a/o)
  term: 'Kvasar',                     // uppslagsordet, bara första bokstaven versal
  former: ['kvasar', 'kvasaren',      // ALLA böjningsformer, gemener
           'kvasarer', 'kvasarerna'], // (genitiv-s fångas automatiskt)
  kort: 'Kärnan i en avlägsen galax som lyser starkare än …',  // 1–2 meningar
  relaterade: ['mork-energi'],        // valfritt, id:n
  body: [ { type: 'p', html: '…' }, { type: 'h2', text: '…' },
          { type: 'fact', title: '…', items: ['…'] } ],
}
```

Regler:

- **Uppslagsordet måste finnas bland `former`** — annars länkas det aldrig
  i texten (validatorn fångar detta).
- **En böjningsform får bara tillhöra ETT begrepp.** Två poster som båda
  listar "gitter" gör länkningen tvetydig — validatorn ger fel.
- **Matchningen sker på hela ord.** Sammansättningar länkas bara om de står
  i `former` ("kristallgittret"), så lägg in de sammansättningar som är
  värda att länka. Korta former (< 4 tecken) ger varning — de riskerar att
  träffa fel ord. Validatorn listar under rubriken **"sammansättningar som
  inte är klickbara"** de ord i artiklarna som SLUTAR på en känd form utan
  att själva stå i `former` (t.ex. "diffraktionsgitter", "laserspektroskopi").
  Gå igenom listan och lägg till dem som betyder samma sak — men bara dem:
  "ytplasmon" är inte plasma, och "cirkulationskvantum" är inte kvantmekanik.
- **Håll isär rentext-fälten och HTML-fälten** (vanligaste felet):
  `term`, `kort`, h2-blockens `text` och faktarutans `title` renderas som
  **ren text** — HTML i dem syns bokstavligt på skärmen
  (`9,46&nbsp;·&nbsp;10<sup>12</sup>&nbsp;km`). Använd literalt hårt
  mellanslag (U+00A0) och skriv om exponenter i ord ("knappt tio biljoner
  kilometer"). Bara p-blockens `html` och faktarutans `items` är **HTML** —
  där hör `<em>`, `<sup>` och `&nbsp;` hemma.
- **Ingen KaTeX finns på `begrepp.html`.** Ett math-block (`$z = 1$`) visas
  bokstavligt med dollartecken och allt, även i p-blocken. Skriv
  `<em>z</em>&nbsp;=&nbsp;1`. Validatorn ger fel på både math-block och
  markup i rentext-fälten, och varnar för vanligt mellanslag mellan tal
  och enhet.
- **Förklaringen ska stå på egna ben** — hänvisa inte till kurserna eller
  till en enskild nyhetsartikel (uppslagssidan listar själv vilka nyheter
  som nämner ordet). Samma standalone-regel som för nyhetsartiklar.
- **Skriv för en 16-åring utan förkunskaper**: börja i det konkreta, använd
  vardagsjämförelser, och var utförligare än artikeln — ~3 stycken är lagom
  (validatorn varnar under ~90 ord).
- Vanlig HTML-kontext: `10<sup>−9</sup>` (äkta minus), `&nbsp;` mellan tal
  och enhet, kommatecken som decimalavskiljare, svenska citattecken ”…”.

### Var ordlistan används

`begrepp-lank.js` hoppar över rubriker, citat, bildtexter och redan länkad
text. Ett element med klassen `no-begrepp` lämnas också orört. På sidor som
har bionisk läsning **måste länkningen köras före `applyBionic`** — den
styckar orden i `<span>`-taggar och då hittas de inte längre (se
`ArticleView` i `nyheter.html`).

## Checklista: Ny simulering

1. [ ] Kopiera navigation från mall
2. [ ] Lägg till `<link rel="stylesheet" href="styles.css">`
3. [ ] Använd korrekt breadcrumb
4. [ ] Uppdatera `verify-navigation.js` med filnamnet
5. [ ] Kör `node .claude/verify-navigation.js`
6. [ ] Lägg till kort i `fysik1.html` eller `fysik2.html`
7. [ ] Länka simuleringen i rätt avsnitt i `data/katalog.js` (`href`, eller
    `href2` om avsnittet redan har en sim) med `keywords`
8. [ ] Namnge simuleringen i `data/simuleringar.js` — och vid **två sims på
    samma avsnitt**: en post per sim med eget `name`, `desc`, `href` och
    `kw` (se "Sökruta och nyckelord"). Kör då även
    `node .claude/verify-sim-vaxlare.js` så att BÅDA simuleringarna går
    att nå från avsnittsraden (se "Två simuleringar på samma avsnitt")
9. [ ] Lägg till rad i "Senaste uppdateringar" i `index.html` (max 4–5 poster)
10. [ ] Testa i webbläsare (normalt OCH fullskärm, bred OCH smal skärm)
11. [ ] Verifiera decimalformatering (komma, inte punkt)
12. [ ] Testa att sökningen hittar **varje enskild** simulering — på sitt
    eget namn och på minst ett eget nyckelord
13. [ ] Kör `node .claude/verify-no-white-outline.js` — inga vita konturer/
    halor runt etiketter eller pilar på ljus scenbakgrund
14. [ ] Lägg in `<script src="sim-dock.js" defer></script>` före `</body>`
15. [ ] Kör `node .claude/verify-mobil-scen.js` — scenen överst och verktygen
    under på 390×744, i både normalläge och fullskärm
16. [ ] **Sidspecifika meta-taggar i `<head>`** — kopiera mönstret från
    `fysik1-densitet-app.html`: `<meta name="description">`,
    `<link rel="canonical">`, `og:title`, `og:description`, `og:url`,
    `twitter:title`, `twitter:description`. Utan dem visar en delad
    simulering samma generiska Fysiklabbet-kort som alla andra, och Googles
    sökresultat får ingen beskrivningstext. `og:title` skrivs
    `"<Simuleringens namn> — <Kurs>"`, `<title>` som
    `"<Namn> — Fysiklabbet"` (em-streck). Kör
    `node .claude/verify-sitemap.js` — den larmar om taggarna saknas.
17. [ ] **Cloudflares mättagg före `</body>`** — kopiera de tre raderna från
    `fysik1-densitet-app.html`. Utan dem finns sidan inte i besöksstatistiken,
    och det syns inte på sidan. Kör `node .claude/verify-analytics.js`.

## Övningsblad: lösningsförslagen ska gå att följa rad för rad

**Lösningsförslagen till ett övningsblad (`ovningsblad/`, byggda av
`.claude/bygg-ovningsblad*.js`) ska vara pedagogiska ända ned till minsta
steg, också när uppgifterna är avsedda för de starkaste eleverna**
(uttryckligt önskemål 2026-09-30, efter bladet "Kapitel 1, avancerade
uppgifter" i Fysik nivå 2). En elev som kör fast ska kunna följa varje rad
utan att gissa varifrån ett uttryck kom. Referens:
`.claude/bygg-ovningsblad-fy2-kap1-avancerad.js`.

**Nivåerna heter Grund, Mellan och Avancerad, aldrig E, C eller A**
(uttryckligt önskemål 2026-09-30). Betyg sätts på en avslutad kurs, inte på
enskilda uppgifter, så en betygsbokstav får aldrig stå i ett blads titel,
rubriker, filnamn, beskrivning i `data/ovningsblad.js` eller i mejlet som
skickar bladet. Gäller även när beställningen själv säger "E-, C- och
A-nivå". Referens för ett blad med alla tre nivåerna:
`.claude/bygg-ovningsblad-potenser.js`.

1. **Hjälpfigur i uppgiften** när situationen inte är självklar i ord: en
   kroppsdel, en apparat, en attraktion eller en geometri ska ritas, inte
   bara beskrivas (uppgift 1 och 5 i referensbladet saknade figur, påpekat).
2. **Figur i lösningen med alla beteckningar som lösningen använder.**
   - *Kraftmoment:* förutom kraftfiguren en egen **hävarmsfigur** där
     krafternas verkningslinjer är streckade och hävarmarna ritas som
     måttlinjer (turkosa) med sina beteckningar (*l*_N2, *l*_G …), plus
     längder och vinklar (*L*, *x*, *α*). Krafter som angriper i
     vridningspunkten utelämnas där, och bildtexten säger varför.
   - *Komposantuppdelning:* en utlyft krafttriangel bredvid kroppen, med
     vinkeln *α* och komposanterna utskrivna (*F*_G · sin *α*).
   - *Kaströrelse:* koordinatsystemet med origo, punktens koordinater och
     hastighetens komposanter *v*_x, *v*_y med vinkeln.
   - Krafterna i skala; kan en kraft inte synas i skala säger bildtexten det.
3. **Numrera ekvationerna** som används igen (`\tag{n}`), och **skriv varje
   insättning i ord**: "$F_f = F_{N2}$ från (2) och $F_{N1} = (m + m_P) \cdot g$
   från (1) insatta i (3) ger", följt av ekvationen. Aldrig ett uttryck som
   bara dyker upp.
4. **En ekvationsoperation per rad, i båda led, med operationen i fetstil**
   (samma princip som "Båda led" i pennlösningarna). Skriv tecknet som
   `\mathbin{\boldsymbol{-}} \boldsymbol{…}`, annars tappar KaTeX
   mellanrummet runt tecknet och raden ser hopträngd ut.
5. **Motivera varje samband innan det används:** vilken sida som är
   motstående/närliggande katet eller hypotenusa, varför en kraft saknar
   moment, varför en kraft är centripetalkraften, att en vinkel är lika med
   lutningen och så vidare. Kort, en mening, och med stöd i figuren.
6. **Svar efter varje deluppgift** och en rimlighetsbedömning före svaret.
7. **Ingen display-formel får vara bredare än utskriftsspalten.** Mät med
   fönstret 700 px brett (`.katex-display` med `scrollWidth > clientWidth`)
   och dela för breda rader. En för bred formel klipps i PDF:en utan att
   något ser trasigt ut i webbläsaren.

## Nivåerna heter Grund, Mellan och Avancerad, överallt

**En uppgifts nivå skrivs med orden Grund, Mellan och Avancerad på hela
sajten, utan siffra** (beslut 2026-11-09, efter samråd med pedagogen).
Eleven ser exempel och övningar på samma sida, och olika ord på de två
ställena läses som två olika skalor. Tidigare stod det "Nivå 1 ·
Grundläggande", "Nivå 2 · Medel" och "Nivå 3 · Avancerad" vid övningarna,
medan exempel och övningsblad sa Grund, Mellan och Avancerad.

- **Övningarna** (`Ovning` och nivåfiltret i `katalog.html`): etiketten
  är bara ordet.
- **Teorins exempel** nivåmärks sist i rubriken:
  `::: exempel "Exempel 2 — Spett mot sten (Mellan)"`.
- **Övningsblad och diagnoser**: samma tre ord (se "Övningsblad" ovan).
- Skriv aldrig Grundläggande, Medel, Medelsvår, Lätt eller Svår som
  nivånamn, och aldrig betygsbokstäver. Orden ska säga var uppgiften
  ligger, inte hur den känns.
- I koden och i `OVNINGAR.md` finns siffrorna kvar (`level: 1`, N1, N2,
  N3). De är interna och visas aldrig för besökaren.

## Övningar

Se [`OVNINGAR.md`](OVNINGAR.md) för komplett guide:
- Nivåer N1/N2/N3 och kalibrering mot Impuls Fysik 1 / kursprov
- Antal per avsnitt (minst 7 + 7 + 7, kalibrerade mot nationella prov, fler är aldrig en nackdel) och formel-täckning
- Diagram-helper `makeDiagram` och kraftvektor-helper `makeForceDiagram`
- **⛔ Varje uppgift står på egna ben** (användarkrav 2026-12-10): ingen
  frågestam får syfta på en annan uppgift eller ett exempel ("En annan
  slinga …", "Rampen når …" utan att rampen nämnts). Övningarna visas en
  och en i Slumpa uppgifter och som programvarianter. Är det inte
  självklart vilken figur situationen bildar ska den ritas, med de givna
  måtten och "?" för det som söks. `verify-sprak.js` har regeln
  `uppgift-hanvisar-bakat`.
- **Figurer ska ritas, inte beskrivas** — uppgifter med rumslig/geometrisk
  uppställning (kast, hävstång, cirkelrörelse, lutning, pendel, loop) ska ha
  en illustrerande figur. Mekanik-helpers: `makeProjectile`,
  `makeConicalPendulum`, `makeLever`, `makeTippingBox`, `makeTorqueArm`,
  `makeCircularPath`, `makeCrest`, `makeBankedCurve`, `makeLoop`, `makeSwing`,
  `makeLadder`, `makeClock`. Avslöja aldrig svaret i figuren. Etiketter
  (värden/beteckningar) får aldrig ligga på linjer/figurdelar — offsetta
  vinkelrätt ut. Granska alltid renderingen (skärmbild) före klart.
- Flervalsformat (`choices` + `correct`)
- Lösningsmall (formel → bracket → beräkning → svar)
- **⛔ Aldrig en kopia av ett exempel i teorin**: övningarna görs efter
  genomgången och ska vara nya uppgifter, med annan situation och andra tal
  (användarkrav 2026-11-13, se OVNINGAR.md)
- **Figurerna ska vara omsorgsfullt ritade, aldrig amatörmässiga**
  (användarkrav 2026-11-13): samma arbetsinsats som i Labbfolket-filmernas
  egna scener. Riktiga kroppar och föremål med form, färg och skuggning,
  en miljö som visar var det händer (is, labbänk, väg) och små detaljer
  som ger liv. En streckgubbe och några linjer räcker inte. Fysiken,
  pilarna och etiketterna följer reglerna som vanligt. Referens: skytten
  på skridskor i `fy1-4.8`, uppgift 2.

## CDN-länkar (standard)

```html
<script src="https://cdn.tailwindcss.com"></script>
<script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
<script src="https://unpkg.com/@babel/standalone@7.29.7/babel.min.js"></script>
```

⚠️ **Babel-versionen MÅSTE vara pinnad (`@7.29.7`) — av-pinna ALDRIG.**
En opinnad länk (`@babel/standalone/babel.min.js`) hämtar senaste, och
Babel 8 bytte React-presetens standard till "automatic runtime" som
injicerar `import { jsx } from "react/jsx-runtime"` överst i den
kompilerade koden. Eftersom våra appar körs som klassiskt
`<script type="text/babel">` (inte module) kraschar varje sida då med
`Uncaught SyntaxError: ... Cannot use import statement outside a module`
och renderar blankt. Projektet använder UMD-globaler (React/ReactDOM via
`<script>`), inte ES-moduler, så vi behöver den klassiska runtimen som
Babel 7 har som standard. Lägg ALDRIG till nya HTML-filer med den opinnade
länken.

För 3D: `<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>`
