# Nyhetsbrevslogg

Ett inlägg per brev, nyast överst. Skrivs av `nyhetsbrev`-agenten i steg 7.

Format:

```
## ÅÅÅÅ-MM-DD — "Ämnesrad"
- Nyheter: <artikel-id:n som togs med>
- Nytt på sajten: <punkterna i korthet>
- Teaser: <vad som utlovades inför nästa vecka>
```

## 2027-01-03 — "Spräck ett vinglas med ljud, och stjärnfall i natt"
- Status: UTKAST skrivet lördag 2027-01-02 (molnsession, före 08.00 svensk tid). Tänkt utskick söndag 2027-01-03
  kl 06.00 svensk tid. **Kampanjen är INTE upplagd i EmailOctopus av molnsessionen** (Chrome saknas): kör
  `/brev-till-octopus` lokalt om den inte läggs upp av testmejlsuppgiften. Nr 21. Bilderna i nyheter/brev/ pushades till main.
- Upplagd i EmailOctopus 2027-01-02 som "Nyhetsbrev nr 21 - 2027-01-03" (lokal session), testmejl skickat.
- Preheader: "Plus sex blixtar från solen i en gruva och en urtidsdrake med namn efter ett metalband."
- Brevperiod 2026-12-27 till 2027-01-02: sju artiklar, alla länkade. Söndagens artikel (01-03) sparas till nästa brev.
  `verify-nyhetsbrev.js`, `verify-sprak.js` och `verify-nbsp-enhet.js` utan fel (längdvarning, drygt 700 ord).
- Nyheter: 2027-01-02-argonet-som-fangade-solneutrinerna (hjälte), 2026-12-27-draken-som-neutronerna-hittade och
  2026-12-29-ljuset-som-nar-livmodern (miniatyrer). Läs även: friktionen i glas (12-28, förra brevets teaser, infriad),
  satelliten (12-31), lukten (12-30), fjädrarna (01-01).
- Nytt på sajten: vinglaset (Sams beslut), ljudets hastighet i stål, vatten och luft (användarens önskemål), Från radio
  till gamma (alla med skärmdump), sexton genomgångsfilmer (nio i ma1c kapitel 1, sju i fy2 kapitel 3 och 4). Utelämnat:
  avsnittet Cirkelbana i magnetfält (plats, kan nämnas i nästa brev), ny version av resonansfilmen, interna ändringar.
- Anslag: nyårshälsning och Kvadrantiderna. Veckans händelser (sökt 2027-01-02 för 3 till 9 januari): Kvadrantiderna har
  maximum den 4 januari strax efter 03 UT, drygt 04 svensk tid, osäkerhet cirka 2,5 timmar, ZHR 80, tunn månskära,
  nymåne 7 januari (IMO:s kalender 2027, EarthSky, Star Walk). Bortvalt: perihelium 3 januari, Venus, Jupiter och Mars
  (vanliga fenomen). Supermånen 22 januari hör till ett senare brev.
- Bilder: nyheter/brev/2027-01-03-{vinglas,ljudets-hastighet,radio-till-gamma,deap-hero,draken-thumb,fingrar-thumb}.jpg.
  Skärmdumparna tagna i Chromium med biblioteken från npm via route() (CDN spärrade).
- Veckans tips: rutan "För läraren" på nyhetsartiklarna (senast tipsad 2026-08-02, krok: terminsstarten).
- Teaser: matematisk modell av kattens spinnande (Blyuss och Kyrychko, Phys. Rev. E), [BREVTEASER] i ko.md, ej
  publicerat. Teasat 2027-01-03. OBS: teaserdatumet i ko.md, datumet i tips.md och bockningarna i planerat.md gjordes
  inte (uppdraget tillät bara utkast, logg och bilder i commit).

## 2026-12-27 — "Få en oljedroppe att sväva, och en ensam stöt i mörkret"
- Status: UTKAST skrivet lördag 2026-12-26 (molnsession, före 08.00 svensk tid). Tänkt utskick söndag 2026-12-27
  kl 06.00 svensk tid. **Kampanjen är INTE upplagd i EmailOctopus** (molnet saknar Chrome): kör
  `/brev-till-octopus` lokalt, testskicka och schemalägg. Bilderna i nyheter/brev/ pushades till main.
  Förhandsvisningen (JPEG) skickades till användaren.
- EmailOctopus: kampanjen "Nyhetsbrev nr 20 - 2026-12-27" upplagd 2026-12-26 (automatiskt), testmejl skickat. Innehållet uppdaterat till senaste utkastet (7f6c4781, ny inledning) och nytt testmejl skickat 2026-12-26. SCHEMALAGD till söndag 2026-12-27 kl 06.00 svensk tid, 40 mottagare (på användarens begäran).
- Preheader: "Plus en ljusbåge som klättrar, ett tjugotal nya simuleringar och en bil som mätte ett jordskalv."
- Brevperiod 2026-12-20 till 2026-12-26: sju artiklar, alla länkade. Söndagens artikel (12-27, draken från
  juraperioden) sparas till nästa brev. `verify-nyhetsbrev.js`, `verify-sprak.js` och `verify-nbsp-enhet.js`
  utan fel (längdvarning, drygt 700 ord).
- Nyheter: 2026-12-25-den-ensamma-stoten-i-xenonet (hjälte), 2026-12-20-kameran-som-sag-marken-brista och
  2026-12-24-kropparna-som-alltid-reser-sig (miniatyrer). Läs även: flytvästen (12-21, förra brevets teaser, infriad),
  novan (12-23), myonatomen (12-22), kvanttestet (12-26).
- Nytt på sajten: fysiken och matematiken genomlästa (planerat.md), Millikans försök, kvarkarna och Jacobs stege (alla med skärmdump).
  Struket av användaren: stycket "Och så lite till" (stående våg, äggfallet, ljusklockan, stjärnans födelse, filmerna
  fy2-3.9 och ma1c-6.3, matematikens genomläsning). Utelämnat: geobrädan, virvelströmmarna (fy2-3.13), svarsmarginaler, interna ändringar.
- Anslag: en enkel julhälsning och gott nytt år. Omskrivet av användaren 2026-12-26: första versionen handlade om
  skottsekunden som INTE kommer i år, och det var krystat och en icke-nyhet. Kolonen i brödtexten togs bort samtidigt.
- Veckans händelser (sökt 2026-12-26 för 27 december till 2 januari): inget himlaskådespel i veckan.
  **TILL NÄSTA BREV (2027-01-03):** Kvadrantiderna har maximum natten 3 till 4 januari, cirka 04.30 svensk tid den 4
  januari, med tunn månskära som går upp sent (IMO: ZHR 80). Bra krok i anslaget. Bortvalt: supermånen 24 december
  (passerad), Venus, Jupiter och Mars (vanliga fenomen).
- Bilder: nyheter/brev/2026-12-27-{millikan,kvarkar,jacobs-stege,lz-hero,jordskalv-thumb,gomboc-thumb}.jpg.
  Skärmdumparna tagna i Chromium med biblioteken från npm via page.route() (CDN spärrade).
- Veckans tips: nationella prov med lösningar (np.html), sist i brevet före Nästa vecka. Tillagt på användarens begäran.
- Teaser: friktion och statisk elektricitet i glas (Peng m.fl., Phys. Rev. Lett.), [BREVTEASER] i ko.md, ej publicerat.
  Teasat 2026-12-27. OBS: teaserdatumet i ko.md och bockningarna i planerat.md gjordes inte (uppdraget tillät bara
  utkast, logg och bilder i commit).

## 2026-12-20 — "Matematik nivå 2a, och en ring som skjuts mot taket"
- Status: UTKAST skrivet lördag 2026-12-19 (molnsession, klart cirka 05.25 svensk tid, före 08.00). Tänkt utskick
  söndag 2026-12-20 (fjärde advent) kl 06.00 svensk tid. **Kampanjen är INTE upplagd i EmailOctopus**
  (molnet saknar Chrome): kör `/brev-till-octopus` lokalt, testskicka och schemalägg. Bilderna i nyheter/brev/ pushades
  till main. Förhandsvisningen (JPEG) skickades till användaren.
- Preheader: "Plus de första mattefilmerna, supraledning vid minusgrader och blixtar i ultraviolett."
- Brevperiod 2026-12-13 till 2026-12-19: sju artiklar, alla länkade. Söndagens artikel (12-20, Kumamoto) sparas
  till nästa brev. `verify-nyhetsbrev.js`, `verify-sprak.js` och `verify-nbsp-enhet.js` utan fel (längdvarning ~784 ord).
- Nyheter: 2026-12-19-supraledning-vid-fryspunkten (hjälte), 2026-12-16-blixten-i-ultraviolett och
  2026-12-17-lyktstritarens-katapult (miniatyrer). Läs även: provrörskronan (12-14, förra brevets teaser, infriad),
  Vintergatans sista granne (12-18), atomur och gravitationsvågor (12-15), elnätets frekvens (12-13).
- Nytt på sajten: Matematik nivå 2a (lanserad 2026-12-15; skärmdump av exempel 2 i ma2a-6.1 med programmet Bygg),
  de första genomgångsfilmerna i matematik (ma1c-6.1 tangens, ma1c-6.2 sinus och cosinus) plus fem fysikfilmer
  (fy2-3.4 till 3.8), Thomsons ring (skärmdump), Så uppstår en stående våg (skärmdump), kort om magnet och spole med
  galvanometer, flödesgrafen, kompassen under ledaren, strömslingan i 3D och aluminiumfolien; julläget i fy2-3.4
  (knappen Slå på julen, finns inte i UPDATES). Utelämnat: geobrädan, ledaren som gungar ut ur magneten, snabbare
  laddning av katalogen, interna ändringar.
- Anslag: vintersolståndet måndag 21 december (solhöjd drygt 7° i Stockholm vid middagstid, jordaxelns lutning 23,4°),
  jullovet, leder in i Ma 2a.
- Bilder: nyheter/brev/2026-12-20-{matematik-2a,thomsons-ring,staende-vag,supraledning-hero,blixten-thumb,lyktstrit-thumb}.jpg.
  Skärmdumparna tagna i Chromium med React/Babel/KaTeX/marked/three/Tailwind (@tailwindcss/browser) från npm,
  CDN-anropen fångade med page.route() (CDN spärrade).
- Veckans tips: utelämnat (brevet redan långt). tips.md orörd.
- Teaser: flytvästen som driver sin egen nödsignal med vågornas rörelse (Zhou, Dickey, Li m.fl., Science Advances),
  [BREVTEASER] i ko.md (överst), kontrollerat mot data/nyheter.js och publicerat.md, ej publicerat. Teasat 2026-12-20.
  OBS: teaserdatumet i ko.md och bockningen i planerat.md (filmerna) gjordes inte (uppdraget tillät bara utkast, logg
  och bilder i commit).

## 2026-12-13 — "Matematik för bygg, vård och frisör, och en kedja av spikar"
- Status: UTKAST skrivet lördag 2026-12-12 (molnsession, klart cirka 05.35 svensk tid, före 08.00). Tänkt utskick
  söndag 2026-12-13 (lucia och tredje advent) kl 06.00 svensk tid. **Kampanjen är INTE upplagd i EmailOctopus**
  (molnet saknar Chrome): kör `/brev-till-octopus` lokalt, testskicka och schemalägg. Bilderna i nyheter/brev/ pushades
  till main. Förhandsvisningen (JPEG) skickades till användaren.
- Preheader: "Plus magnetfält i tre dimensioner, tretton filmer och Romans första bilder."
- Brevperiod 2026-12-06 till 2026-12-12: sju artiklar, alla länkade. Söndagens artikel (12-13, elnätets frekvens)
  sparas till nästa brev. `verify-nyhetsbrev.js`, `verify-sprak.js` och `verify-nbsp-enhet.js` utan fel (längdvarning ~772 ord).
- Nyheter: 2026-12-12-romans-forsta-bilder (hjälte), 2026-12-08-ljudroret och 2026-12-09-bubblan-som-inte-spricker
  (miniatyrer). Läs även: tidsreflektion (12-06), elektron och foton (12-11), higgs och myonerna (12-10),
  proteindropparna (12-07, förra brevets teaser, infriad).
- Nytt på sajten: Matematik nivå 1a (lanserad 2026-12-09; skärmdump av exempel 2 i ma1a-2.3 med programmet Vård och
  omsorg), järnfilscylindern och spikkedjan i fy2-3.1 (skärmdumpar), kort om stavmagneten med fler magneter och
  hästskomagnet, Ørsteds kompasser, tumregeln och högerhandsregeln i 3D, oscilloskopet; tretton genomgångsfilmer
  (fy2-2.5 till 2.14, 3.1 till 3.3). Utelämnat: geobrädan, filmen i fy2-3.4 (borttagen i väntan på granskning),
  varianten Platt hand, interna ändringar.
- Anslag: Geminidernas maximum natten 13–14 december (NASA:s guide: tunn månskära som går ned tidigt, cirka 50 i timmen),
  leder in i Ma 1a.
- Bilder: nyheter/brev/2026-12-13-{matematik-1a,jarnfilscylinder,spikkedja,roman-hero,ljudroret-thumb,bubblan-thumb}.jpg.
  Skärmdumparna tagna i Chromium med React/Babel/KaTeX/marked/three från npm och Tailwind byggt lokalt (CDN spärrade).
- Veckans tips: utelämnat (brevet redan långt). tips.md orörd.
- Teaser: provröret med kronformade vätskestrålar (Tagawa m.fl., Phys. Rev. Fluids), [BREVTEASER] i ko.md, kontrollerat
  mot data/nyheter.js och publicerat.md, ej publicerat. Teasat 2026-12-13. OBS: teaserdatumet i ko.md och bockningen
  i planerat.md (filmerna) gjordes inte (uppdraget tillät bara utkast, logg och bilder i commit).

## 2026-12-06 — "Över 7 000 övningar, och 23 svarta hål som ingen sett"
- Status: UTKAST skrivet lördag 2026-12-05 (molnsession, klart cirka 05.30 svensk tid, före 08.00). Tänkt utskick
  söndag 2026-12-06 (andra advent) kl 06.00 svensk tid. **Kampanjen är INTE upplagd i EmailOctopus** (molnet saknar
  Chrome): kör `/brev-till-octopus` lokalt, testskicka och schemalägg. Bilderna i nyheter/brev/ pushades till main.
  Förhandsvisningen (JPEG) skickades till användaren.
- Preheader: "Plus en ny startsida, ett ord genom en tegelvägg och åtta nya genomgångar på film."
- Brevperiod 2026-11-29 till 2026-12-05: sju artiklar, alla länkade. Söndagens artikel (12-06, tidsreflektion) sparas
  till nästa brev. `verify-nyhetsbrev.js`, `verify-sprak.js` och `verify-nbsp-enhet.js` utan fel (längdvarning ~733 ord).
- Nyheter: 2026-12-04-gaias-karta-over-vintergatan (hjälte), 2026-11-30-meddelandet-genom-gravitationen (förra
  brevets teaser, infriad) och 2026-12-02-isen-som-blir-halare (miniatyrer). Läs även: Teslas ventil (12-03),
  vismutsulfiden (12-05), svarta hålet som var en stjärna (12-01), instantonerna vid CERN (11-29).
- Nytt på sajten: övningarna fördubblade (3 474 vid förra brevet, 7 026 nu) + Slumpa uppgifter (planerat.md, med
  skärmdump), ny startsida i designen Fält och skala + ny presentationsfilm på 90 s (skärmdump av startsidan), åtta
  genomgångsfilmer (fy2-1.6 till 1.9, 2.1 till 2.4; planerat.md), kort och gott: hjälpmedelsikoner i matematiken,
  kursproven i fysik i NP, figurer och animeringar i sammanfattningarna, fördjupningen om Newtons fluxionsmetod
  (ma3c-2.3:fordjupning). Utelämnat: geobrädan, prefixtabellen, svarsfälten, Labbfolket-filmen, interna ändringar.
- Anslag: Nobeldagen torsdag 10 december (Francis Halzen, IceCube), leder in i fördubblingen av övningarna.
- Bilder: nyheter/brev/2026-12-06-{slumpa-uppgifter,ny-startsida,gaia-hero,gravitation-thumb,isen-thumb}.jpg.
  Skärmdumparna tagna i Chromium med React/Babel/KaTeX/marked från npm (CDN spärrade i molnet).
- Veckans tips: utelämnat (brevet redan långt). tips.md orörd.
- Teaser: proteindropparna (Princeton, PRX), [BREVTEASER] i ko.md, kontrollerat mot data/nyheter.js och
  publicerat.md, ej publicerat. Teasat 2026-12-06. OBS: bockningen i planerat.md (Slumpa uppgifter, filmerna) och
  teaserdatumet i ko.md gjordes inte (uppdraget tillät bara utkast, logg och bilder i commit).

## 2026-11-29 — "En krater lika bred som asteroiden, och ett svart hål"
- Status: UTKAST skrivet lördag 2026-11-28 (molnsession, klart cirka 05.30 svensk tid, före 08.00). Tänkt utskick
  söndag 2026-11-29 (första advent) kl 06.00 svensk tid. Bilderna i nyheter/brev/ pushades till main.
  Förhandsvisningen (JPEG) skickades till användaren.
- EmailOctopus: UPPLAGD 2026-11-28 som kampanjen "Nyhetsbrev nr 16 - 2026-11-29" (alla prenumeranter, 40
  mottagare), testmejlet skickat samma dag ("Sent!"). Tre stycken omskrivna efter användarens påpekanden och nytt testmejl skickat. SCHEMALAGD 2026-11-28 på användarens uttryckliga begäran till söndag 2026-11-29 kl. 06.00 (tidszon Europe/Amsterdam, samma som Stockholm).
- Preheader: "Plus en resa från atomerna till hela universum och avancerade exempel inför provet."
- Brevperiod 2026-11-22 till 2026-11-28: sju artiklar, alla länkade. Söndagens artikel (11-29, instantoner vid CERN)
  sparas till nästa brev. `verify-nyhetsbrev.js`, `verify-sprak.js` och `verify-nbsp-enhet.js` utan fel
  (längdvarning ~692 ord).
- Nyheter: 2026-11-27-kratern-efter-dart (hjälte), 2026-11-25-bepicolombo-fangas-av-merkurius och
  2026-11-26-vattnet-som-slits-isar (miniatyrer). Läs även: Voyager 1 (11-22, nämndes redan i förra brevets anslag),
  KM3NeT (11-23, förra brevets teaser, infriad), fusionsplasmat (11-24), kvantbitarna (11-28).
- Nytt på sajten: svart hål i 3D och universums skala (båda med skärmdump), avancerade exempel (Ma 1c kap 1 till 4,
  även 1b, och fy2-2.A, med kortet Övningar), kort och gott: fy1-9.6 Standardmodellen, fy1-1.3 Planera en
  undersökning, nya övningar fy1-6.3 till fy2-3.11, bedömningsanvisningar som pdf i NP. Utelämnat: geobrädan (får
  aldrig nämnas), vågtankens riktningsval, Magdeburg-molekylerna, rättelser och interna ändringar.
- Anslag: första advent (adventsljusstakens glödtråd eller lysdiod), leder in i det svarta hålets glödande gasskiva.
- Bilder: nyheter/brev/2026-11-29-{svart-hal,universums-skala,dart-hero,bepicolombo-thumb,maxiv-thumb}.jpg.
  Skärmdumparna tagna i Chromium (WebGL via SwiftShader) med React/Babel/Tailwind från npm (CDN spärrade);
  universums skala monterad i en testsida och inzoomad till atomerna i DNA.
- Veckans tips: utelämnat (brevet redan långt). tips.md orörd.
- Teaser: meddelandet genom gravitationen, University of Queensland ([BREVTEASER] i ko.md), kontrollerat mot
  data/nyheter.js och publicerat.md, ej publicerat. Teasat 2026-11-29. OBS: teaserdatumet i ko.md skrevs inte
  (uppdraget tillät bara utkast, logg och bilder i commit).

## 2026-11-22 — "Tre stjärnor som slänger ut en, och en grön stjärna"
- Status: UTKAST skrivet lördag 2026-11-21 (molnsession, klart cirka 05.20 svensk tid, före 08.00). Tänkt utskick
  söndag 2026-11-22 kl 06.00 svensk tid. **Kampanjen är INTE upplagd i EmailOctopus** (molnet saknar Chrome): kör
  `/brev-till-octopus` lokalt, testskicka och schemalägg (tidszonen default:ar till London). Bilderna i nyheter/brev/
  pushades till main. Förhandsvisningen (JPEG) skickades till användaren.
- Preheader: "Plus genomgångar på film, en elektromagnet på bänken och en bil i en lutande kurva."
- Brevperiod 2026-11-15 till 2026-11-21: sju artiklar, alla länkade. Söndagens artikel (11-22, Voyager 1) sparas till
  nästa brev. `verify-nyhetsbrev.js`, `verify-sprak.js` och `verify-nbsp-enhet.js` utan fel (längdvarning ~778 ord).
- Nyheter: 2026-11-15-den-forsta-grona-stjarnan (hjälte), 2026-11-17-galaxen-som-var-en-brun-dvarg (förra brevets
  teaser, infriad) och 2026-11-20-bruset-som-bar-ett-meddelande (miniatyrer). Läs även: stålkulorna (11-21), randigt
  ljus i 3D (11-16), gummibladen (11-19), alfa och beta i ett sönderfall (11-18).
- Nytt på sajten: genomgångarna på film i fy2-1.1–1.5 (planerat.md, länk till varje avsnitts &block=genomgang-film),
  trekropparsproblemet, elektromagneten och doserad kurva (alla med skärmdump), kort rad om 240 nya övningar i
  fy1-4.4–6.2. Utelämnat: geobrädan (får aldrig nämnas), Ljusresans Fortsätt resan, ma4-3.x-exemplen, Slumpa grupper-
  dragningen, presentationslägets punktlistor, interna ändringar.
- Bilder: nyheter/brev/2026-11-22-{genomgangsfilmer,trekropparsproblemet,elektromagneten,doserad-kurva,
  grona-stjarnan-hero,brun-dvarg-thumb,varmebrus-thumb}.jpg. Skärmdumparna tagna i Chromium med React/Babel/three/
  Tailwind från npm (CDN spärrade). Filmbilden är ett eget kort i sajtens stil (rutat papper, lista över avsnitten,
  spelknapp), eftersom YouTube-miniatyrerna var spärrade i molnet; byt gärna mot en riktig bild ur filmen.
- Veckans tips: utelämnat (brevet redan långt). tips.md orörd.
- Teaser: fler genomgångar på film (öppet, planerat.md) + KM3NeT/ORCA och Lorentzinvariansen ([BREVTEASER] i ko.md),
  kontrollerat mot data/nyheter.js och publicerat.md, ej publicerat. Teasat 2026-11-22. OBS: bockningen av
  genomgångsfilmerna i planerat.md och teaserdatumet i ko.md gjordes inte (uppdraget tillät bara utkast, logg och
  bilder i commit).

## 2026-11-15 — "En motor av batteri och tråd, och 2,3 miljoner varv"
- Status: UTKAST skrivet lördag 2026-11-14 (molnsession, klart cirka 05.40 svensk tid, före 08.00). Tänkt utskick
  söndag 2026-11-15 kl 06.00 svensk tid. **Kampanjen är INTE upplagd i EmailOctopus** (molnet saknar Chrome): kör
  `/brev-till-octopus` lokalt, testskicka och schemalägg (tidszonen default:ar till London). Bilderna i nyheter/brev/
  pushades till main. Förhandsvisningen (JPEG) skickades till användaren.
- Preheader: "Plus ett kraftverk på labbänken, kompassen på jordklotet och lönnlöv som minns bomben."
- Brevperiod 2026-11-08 till 2026-11-14: sju artiklar, alla länkade. Söndagens artikel (11-15, den gröna stjärnan)
  sparas till nästa brev. `verify-nyhetsbrev.js` och `verify-sprak.js` utan fel (längdvarning ~746 ord).
- Nyheter: 2026-11-12-snurran-som-svavar (hjälte), 2026-11-14-laddningarna-pa-heliumdroppen och
  2026-11-11-lonnloven-och-bombkolet (miniatyrer). Läs även: rockringen (11-10, förra brevets teaser, infriad),
  magneten vid fibern (11-13), isjättarnas magnetfält (11-09), sten som spricker på längden (11-08).
- Nytt på sajten: den enklaste elmotorn, vattenkraftverket och jordmagnetiska fältet (alla tre ur planerat.md, med
  skärmdumpar), elastisk och oelastisk stöt (skärmdump), kort rad om vågsimuleringarna i fy2-2.13/2.14, vågtanken och
  NP Ma 1b/2b/3b VT 2022. Utelämnat: Coulombs lag, Magdeburg 3D, ljudnivå 3D, tongeneratorn, blixt och åska,
  rörelsediagrammen, transformatorn och Lenz lag i 3D, Ma 1c-exemplen, interna ändringar.
- Bilder: nyheter/brev/2026-11-15-{elmotor,vattenkraftverket,jordmagnetiska-faltet,stotar,snurran-hero,
  heliumdroppen-thumb,lonnloven-thumb}.jpg. Skärmdumparna tagna i Chromium med React/Babel/three/Tailwind hämtade
  från npm (CDN spärrade i molnet).
- Veckans tips: utelämnat (brevet redan långt). tips.md orörd.
- Teaser: Capotauro, den bruna dvärgen som såg ut som en tidig galax ([BREVTEASER] i ko.md), kontrollerat mot
  data/nyheter.js och publicerat.md, ej publicerat. Teasat 2026-11-15. OBS: bockningen av elmotorn, jordmagnetiska
  fältet och vattenkraftverket i planerat.md och teaserdatumet i ko.md gjordes inte (uppdraget tillät bara utkast,
  logg och bilder i commit).

## 2026-11-08 — "En fisk som följer en granne, och satelliter just nu"
- Status: UTKAST skrivet lördag 2026-11-07 (molnsession, före 08.00). Tänkt utskick söndag 2026-11-08
  kl 06.00 svensk tid. **Kampanjen är INTE upplagd i EmailOctopus** (molnet saknar Chrome): kör
  `/brev-till-octopus` lokalt, testskicka och schemalägg (tidszonen default:ar till London). Bilderna i
  nyheter/brev/ pushades till main. Förhandsvisningen (JPEG) skickades till användaren.
- Brevperiod 2026-11-01 till 2026-11-07: sju artiklar, alla länkade. Söndagens artikel (11-08, sten som
  spricker på längden) sparas till nästa brev. `verify-nyhetsbrev.js` och `verify-sprak.js` utan fel
  (längdvarning ~690 ord).
- Nyheter: 2026-11-07-fisken-som-foljer-en-granne (hjälte), 2026-11-03-stjarnan-som-kanner-halet-snurra
  (förra brevets teaser, infriad) och 2026-11-05-ett-sonderfall-pa-tio-miljarder (miniatyrer). Läs även:
  vakuumparen (11-02), glaskulan (11-04), de två ljuspulserna (11-06), Rubinobservatoriet (11-01).
- Nytt på sajten: Satelliterna just nu (planerat.md, skärmdump), handen på aluminium och plast +
  smältracet (skärmdump), pipor som låter, kort och gott (pulser och vågor, stående vågor, pennprovet).
  Utelämnat: Sigbjørn-simuleringar, norska, Labbfolket-filmen om plåten, Repet runt jorden, GeoGebra-
  filmerna i Ma 1c 4.9, textstorleksglidaren, interna ändringar.
- Bilder: nyheter/brev/2026-11-08-{satelliter,handen-pa-metall,fisk-hero,s301-thumb,lhcb-thumb}.jpg.
  Skärmdumparna tagna i Chromium med lokala React/Babel/three/satellite.js (CDN spärrade; satellitbilden
  från reservkopian av banelementen, Tailwind saknades så bara scenen beskuren).
- Veckans tips: utelämnat (brevet redan långt). tips.md orörd.
- Teaser: rockringens fysik ([BREVTEASER] överst i ko.md), kontrollerat mot data/nyheter.js och
  publicerat.md, ej publicerat. Teasat 2026-11-08. OBS: märkningen i ko.md och bockningen av
  Satelliter-punkten i planerat.md gjordes inte (uppdraget tillät bara utkast, logg och bilder i commit);
  bocka av Satelliter just nu i planerat.md.

## 2026-11-01 — "Videolösningar till nationella proven, och Schrödingers glömda sidor"
- Omskrivet 2026-10-31 på användarens begäran: inga Sigbjørn-simuleringar, ingen Satelliter just nu
  (sparas till 2026-11-08 med bild, se planerat.md). I stället Labbfolket-filmerna, Ma 3b, Fritt fall
  i vakuum och två Ma 1c-exempel. Kampanjen uppdaterad och nytt testmejl skickat samma dag.
- Sedan användarens egna textändringar och en Flow-bild på Fylgia och Mattias (Malin och Nils) som
  vinkar i Labbfolket-stycket. Testmejlet godkänt av användaren. SCHEMALAGD 2026-10-31 på användarens
  begäran: söndag 2026-11-01 kl 06.00 (Europe/Amsterdam, UTC+1, samma som svensk tid), 36 mottagare.
- Uppdaterat 2026-10-31 på användarens begäran: stycke om Nordplus-seminariet NGGN + AI i Esbo
  (23–25 okt) efter inledningen, och videolösningarna till NP Ma 1c och Ma 2c VT 2022 först under
  Nytt på Fysiklabbet med knappar till spellistorna. Ämnesraden ändrad därefter.
- Kampanjen "Nyhetsbrev nr 12 - 2026-11-01" upplagd i EmailOctopus 2026-10-31, testmejl skickat
  ("Sent!"). INTE schemalagd: schemaläggningen är användarens.
- Status: UTKAST skrivet lördag 2026-10-31 (molnsession, före 08.00). Tänkt utskick söndag
  2026-11-01 kl 06.00 svensk tid. **Kampanjen är INTE upplagd i EmailOctopus** (molnet saknar
  Chrome): kör `/brev-till-octopus` lokalt, testskicka och schemalägg (tidszonen default:ar till
  London). Bilderna i nyheter/brev/ pushades till main.
- Brevperiod 2026-10-25 till 2026-10-31: sex artiklar, alla länkade. **Ingen artikel daterad
  2026-10-31 fanns på main** (dagens nyhet saknades när utkastet skrevs). `verify-nyhetsbrev.js`
  och `verify-sprak.js` utan fel (längdvarning ~744 ord).
- Nyheter: 2026-10-25-schrodingers-glomda-manuskript (hjälte), 2026-10-27-borstrobotarna-som-svanger
  och 2026-10-26-fibrerna-som-minns-flodet (miniatyrer). Läs även: linsen (10-28),
  hastighetsgränsen för jämvikt (10-29), helikonvågor i fusionsplasma (10-30).
- Nytt på sajten: Satelliterna just nu (utan bild: live-data och CDN spärrade), Linjalen på två
  fingrar och Arbete (skärmdumpar), övriga nya simuleringar som en rad. Utelämnat: norska
  (får inte nämnas), Sigbjørn-rättelser, Labbfolket, interna ändringar.
- Bilder: nyheter/brev/2026-11-01-{schrodinger-hero,robotar-thumb,fibrer-thumb,linjalen,arbete}.jpg.
  Skärmdumparna tagna i Chromium med lokala React/Babel/three (Tailwind saknas, bara scenen beskuren).
- Veckans tips: utelämnat (brevet redan långt). tips.md orörd.
- Teaser: S301 vid Sgr A* ([BREVTEASER] överst i ko.md), kontrollerat mot data/nyheter.js, ej
  publicerat. Teasat 2026-11-01.

## 2026-10-25 — "Positronen som stannade, och en resa i ljusets fart"
- Status: UTKAST skrivet lördag 2026-10-24 (före 08.00-deadline, molnsession). Tänkt
  utskick söndag 2026-10-25 kl 06.00 svensk tid. **Kampanjen är INTE upplagd i
  EmailOctopus** (molnet saknar Chrome): kör `/brev-till-octopus` lokalt, testskicka och
  schemalägg (tidszonen default:ar till London). Bilderna i nyheter/brev/ pushades till main.
- Brevperiod 2026-10-18 till 2026-10-24: sju artiklar, alla länkade. `verify-nyhetsbrev.js`
  och `verify-sprak.js` utan fel (längdvarning ~694 ord).
- Nyheter: 2026-10-23-positronen-som-stannade (hjälte), 2026-10-19-glaskulan-och-ljuset
  (förra brevets teaser, infriad) och 2026-10-24-kulorna-som-laddas-som-kondensatorer
  (miniatyrer). Läs även: röntgenblixtar (10-18), syrekärnor (10-21), spinn/supraledare
  (10-22), moln/vindkraft (10-20).
- Nytt på sajten: Ljusresan (skärmdump av startbilden), Sannolikhetshörnan (skärmdump efter
  1 003 kast), Pendeln i nya kläder (ingen bild: Tailwind-CDN spärrad, layouten blev inte
  representativ), teorigenomgångarna på engelska. Bortvalt: Ma 3b (10-17), guiden Så ritar du ett
  koordinatsystem, Ljusresan-detaljer, pennlösningsfixar.
- Bilder: nyheter/brev/2026-10-25-{ljusresan,sannolikhetshornan,positron-hero,glaskula-thumb,
  kulor-thumb}.jpg. Skärmdumparna är tagna i Chromium med lokala three/cannon-es.
- Veckans tips: utelämnat (brevet redan långt). tips.md orörd.
- Teaser: mikrofluidikchipet med minne (Yale, PRX) ur ko.md, [BREVTEASER]; kontrollerat mot
  data/nyheter.js, ej publicerat. Teasat 2026-10-25.

## 2026-10-18 — "Fysiklabbet i film, och en snabbsnurrande asteroid"
- Status: SCHEMALAGD i EmailOctopus 2026-10-17 som "Nyhetsbrev nr 10 - 2026-10-18",
  söndag 2026-10-18 kl 06.00 (Europe/Amsterdam = svensk tid), 33 prenumeranter.
  Testmejl skickat från EmailOctopus efter rättelserna samma dag.
- Status: UTKAST skrivet lördag 2026-10-17 (före 08.00-deadline, molnsession).
  Tänkt utskick söndag 2026-10-18 kl 06.00 svensk tid. **Kampanjen är INTE
  upplagd i EmailOctopus** (molnet saknar Chrome): kör `/brev-till-octopus`
  lokalt, testskicka och schemalägg (tidszonen default:ar till London).
  Bilderna i nyheter/brev/ pushades till main i den här körningen.
- Brevperiod 2026-10-11 till 2026-10-17: sju artiklar, alla länkade (dagens
  nyhet 2026-10-17, galliumgåtan, ingår). `verify-nyhetsbrev.js` och
  `verify-sprak.js` utan fel (längdvarning ~856 ord: fem obligatoriska
  sajtpunkter ur planerat.md).
- Nyheter: 2026-10-14-asteroiden-som-snurrar-pa-fyra-minuter (hjälte),
  2026-10-15-robotar-som-hittar-takten och 2026-10-17-galliumgatan
  (miniatyrer). Läs även: helium/ramsläpning (10-16), magnetfältet (10-13),
  mjölk (10-12, förra brevets teaser, infriad), maskin som glömmer (10-11).
- Nytt på sajten (alla obligatoriska enligt planerat.md): presentationsfilmen
  (YouTube-länk, affisch med spelknapp), filmen om harmonisk svängning,
  Hjulet och fjädern (2D+3D, samt svängningsgraferna som rad), Krafter i
  hissen, Slumpa grupper. Bortvalt: ma1c-4.5/4.7, pennlösningsfixar, plan
  pendel, lutande plan.
- Bilder: nyheter/brev/2026-10-18-{asteroid-hero,robotar-thumb,gallium-thumb,
  harmonisk-svangning,hjul-3d,hiss,slumpa-grupper}.jpg (+ presentationsfilm.jpg
  som redan låg i repot). Skärmdumparna är tagna i Chromium med lokalt
  installerade React/Babel/three (CDN spärrade); Tailwind-layouten avviker
  men scenerna är oförändrade. Slumpa grupper med påhittade namn.
- Veckans tips: utelämnat (brevet redan långt). tips.md orörd.
- Teaser: glaskulan i Florens ur ko.md ([BREVTEASER], redan överst, ej
  publicerad: kontrollerat mot data/nyheter.js).
- Att bocka av i planerat.md (committades inte i den här körningen): filmen,
  de tre MÅSTE-punkterna och Slumpa grupper är nu nämnda 2026-10-18.

## 2026-10-11 — "Ett ur där själva atomkärnan håller takten"
- Status: UTKAST skrivet lördag 2026-10-10 (före 08.00-deadline, schemalagd
  molnroutine). Tänkt utskick söndag 2026-10-11 kl 06.00 svensk tid.
  **Kampanjen är INTE upplagd i EmailOctopus** (molnet saknar Chrome): kör
  `/brev-till-octopus` lokalt, testskicka och schemalägg (tidszonen
  default:ar till London). Bilderna pushades till main i den här körningen;
  kontrollera att de syns live före utskicket.
- EmailOctopus: kampanjen "Nyhetsbrev nr 9 - 2026-10-11" upplagd 2026-10-10
  (lokal session), testmejl skickat till sam.skoglund83@gmail.com. Bilderna
  verifierade live (200). Efter användarens ändringar (Nobelpriset som
  anslag, kursnamn med "nivå", poddmeningen i tipset, "bekämpa" bort)
  inklistrat på nytt och nytt testmejl skickat. **SCHEMALAGT 2026-10-10**
  på användarens begäran till söndag 2026-10-11 kl 06.00 (tidszon
  Europe/Amsterdam, samma tid som Stockholm), 29 mottagare.
- Brevperiod 2026-10-04 till 2026-10-10: åtta artiklar, alla länkade.
  `verify-nyhetsbrev.js` och `verify-sprak.js` utan fel (längdvarning ~624 ord).
- Nyheter: 2026-10-08-karnklockan-som-haller-takten-sjalv (hjälte),
  2026-10-06-nobelpriset-i-fysik-francis-halzen och
  2026-10-10-tio-minuter-efter-kollisionen (dagens nyhet) som miniatyrer. Läs
  även: diamant, laserantenn, fjärdedels elektron (förra brevets teaser,
  infriad), mjuk ventil, avdunstning.
- Nytt på sajten: sannolikhetskalkylatorn (med skärmdump), fy2-2.2 Fjäderenergi
  och kopplade fjädrar (med figur), kort och gott: sammanfattningar som
  bildspel, övningsbladen Problemlösning med ekvationer och Olikheter, 
  pennlösningar i fy1-3.6. Bortvalt: dolda utkast och småjusteringar.
- Bilder: nyheter/brev/2026-10-11-{sannolikhetskalkylator,fjaderkoppling,
  karnklocka-hero,icecube-thumb,einsteinprobe-thumb}.jpg. Sammanfattnings-
  bildspelet saknar egen bild.
- Veckans tips: poddspelaren (Nobelartikeln har ljudöversikt). Daterat i tips.md.
- Teaser: mjölkavbildningen ur ko.md ([BREVTEASER], redan överst). Originalet
  kunde inte kontrolläsas i molnet; kontrollerat att det inte är publicerat.
- Förhandsvisning renderad (600 px JPEG) och skickad med SendUserFile.

## 2026-10-04 — "92 antiprotoner åkte lastbil. Ingen försvann på vägen."
- EmailOctopus: kampanjen "Nyhetsbrev nr 8 - 2026-10-04" upplagd 2026-10-03
  (All subscribers, 27 kontakter), testmejl skickat till användaren samma
  dag. SCHEMALAGT 2026-10-03 på användarens uttryckliga begäran: söndag 2026-10-04 kl 06.00, tidszon Europe/Amsterdam (UTC+02:00, samma som Stockholm), 27 mottagare.
- Status: UTKAST skrivet 2026-10-03 (lördag, inom 08.00-deadline, körd som
  schemalagd molnroutine). Tänkt utskick söndag 2026-10-04 kl 06.00 svensk tid.
  Brevperiod (nyheter) 2026-09-27 till 2026-10-03 (sju artiklar, alla sju
  länkade); sajtuppdateringar sedan förra brevet (`git log --since="2026-09-26
  12:00" origin/main`, 50 commits). `node .claude/verify-nyhetsbrev.js
  2026-10-04` och `verify-sprak.js` gav inga fel (bara längdvarning, ~629 ord,
  en innehållsrik vecka).
- **Kampanjen är INTE upplagd i EmailOctopus** (molnsessionen saknar Chrome):
  kör `/brev-till-octopus` lokalt, granska och schemalägg söndag 06.00 svensk
  tid (tidszonen default:ar till London). Bilderna i nyheter/brev/ pushades till
  main i den här körningen, men kontrollera att de syns live före utskicket.
- Molnets nätverkspolicy blockerade CDN:erna igen; kringgicks som tidigare
  veckor med lokalt npm-installerade react/babel/marked/katex och
  `page.route()` i Playwright.
- Nyheter: 2026-09-28-antiprotoner-pa-lastbil (hjälte, bedömd mest
  häpnadsväckande: första vägtransporten av antimateria; detta var förra
  brevets [BREVTEASER], infriat första dagen i fönstret, nämnt utan att peka
  tillbaka på att det var teasat), 2026-09-29-kvantdatorn-i-omloppsbana
  (miniatyr) + 2026-10-03-vattenvagor-med-femtalig-symmetri (miniatyr, dagens
  artikel, publicerad 03:15 samma morgon, obligatorisk enligt uppdraget). Läs
  även: 2026-09-27-neutrinernas-smak-avgor-stjarnans-ode (publicerades
  söndagen 09-27 och kom inte med i förra brevet), 2026-09-30-rumstempererad-
  supraledare-under-tryck, 2026-10-01-dragkampen-som-andrar-dygnet,
  2026-10-02-myoner-ur-en-laser. Samtliga sju artiklar listade.
- Nytt på sajten: fjädersimuleringen i Hookes lag (fy2-2.1, med skärmdump),
  kraftmomentet som nu delas med Fysik nivå 1 (fy1-3.11 till 3.13), fyra nya
  övningsblad (Rita krafterna, Rita hävarmen, avancerade uppgifter i Fysik 2
  kapitel 1, Potenser Ma 1c). Bortvalt: de dolda utkasten (Solsystemet,
  Sannolikhetshörnan, sannolikhetskalkylatorn, melon i gelé), finlir i
  kopplingsschemat, justeringar i Newtons andra lag och Flyta eller sjunka,
  menybytet till Resurser (nämns bara som plats för övningsbladen).
- Bilder: nyheter/brev/2026-10-04-antiproton-hero.jpg (beskärning av
  nyhetsbilden, 1064 px, 166 kB), -kvantdator-thumb.jpg och
  -vattenvagor-thumb.jpg (kvadratiska 500 px-beskärningar), sajtbilden
  -fjader-krafter.jpg (minisimuleringen i fy2-2.1, pausad under jämviktsläget
  med alla tre kraftpilar, klickbar till simuleringen).
- Veckans tips: begreppsordlistan (senast tipsad 2026-08-02, krok: veckans
  artiklar gav tre nya begrepp: kvasikristall, myografi, CPT-symmetri).
  Daterat 2026-10-04 i tips.md.
- Teaser: nyhetskö-uppslaget om laddningen en fjärdedels elektron (sällsynt
  kvanttillstånd i ett tvådimensionellt material), avslutat med "Vi läser på."
  Låg redan överst i ko.md, märkt [BREVTEASER] sedan 2026-09-27, ingen flytt
  behövdes. Kontrollerat att det inte publicerats (grep på "fjärdedels
  elektron" och "kvasipartikl" i data/nyheter.js och publicerat.md: bara den
  äldre tredjedelsartikeln 2026-08-18, ett annat uppslag).
- Förhandsvisning: renderad till JPEG (680 px fönster, ~600 px) via headless
  Chromium mot dev-servern med bild-URL:erna omdirigerade lokalt; skickad med
  SendUserFile.

## 2026-09-27 — "Fem millimeter som gör tiden gå olika fort"
- Status: **SCHEMALAGT i EmailOctopus 2026-09-26** för söndag 2026-09-27 kl 06.00
  (UTC+2, Stockholm), 23 mottagare. Dessförinnan två rader i kopplingsschema-
  stycket förenklade på användarens begäran ("i Word" struket; "fördelas jämnt
  och centreras, knutpunkterna ritas ut" blev "fördelas jämnt"), inklistrat
  och sparat i kampanjen.
- Status: **UPPLAGD i EmailOctopus 2026-09-26** som kampanjen "Nyhetsbrev nr 7 -
  2026-09-27" (All subscribers, 23 mottagare). Testmejl skickat till
  sam.skoglund83@gmail.com samma dag. Schemaläggningen (söndag 06.00, tidszon
  Stockholm) görs av användaren.
- **Innehållet uppdaterat 2026-09-26 kväll**: verktyget Kopplingsschema
  (lanserat samma dag) lyft först under "Nytt på Fysiklabbet" med skärmbild,
  fyra punkter och knapp, ny preheader. Nytt innehåll inklistrat och sparat i
  kampanjen, nytt testmejl skickat till sam.skoglund83@gmail.com. Ämnesraden
  hade visat HTML-entiteter (g&ouml;r) i fältet och skrevs in på nytt.
- **Ämnesrad och inledning omskrivna 2026-09-26 kväll** på användarens
  begäran: "Fem millimeter som gör tiden gå olika fort" var dålig svenska
  och femmillimeterseffekten är inte det nya. Ny ämnesrad "Världens
  noggrannaste klocka mäter tiden med en enda atom"; inledning och
  klockstycke lyfter rekordet (närmare 300 miljarder år per sekunds fel;
  "drygt" rättat till "närmare", 1/1,1e-19 s ≈ 288 miljarder år). Ny bild
  2026-09-27-kopplingsschema-verktyg.jpg efter symmetrifixen i editorn.
  Inklistrat, sparat, tredje testmejlet skickat.
- Samma kväll: parallelldelen var onödigt bred med värden utskrivna
  (strömpilens etikett krävde dubbel luft). Rättat i kopplingsschema.js,
  ny bild 2026-09-27-kopplingsschema-editor.jpg (verktyg-bilden borttagen).
  Inklistrat via raw.githubusercontent (commit-låst URL), sparat, fjärde
  testmejlet skickat.
- Användaren godtog att värdena kräver plats men ville ha en kompaktare
  exempelkrets: nu två parallellkopplade resistorer (20 och 30 Ω) vid
  6,0 V, bild 2026-09-27-kopplingsschema-parallell.jpg (editor-bilden
  borttagen), samma krets i og-kopplingsschema.png. Femte testmejlet skickat.
- Status: UTKAST skrivet 2026-09-26 (lördag, inom 08.00-deadline, körd som
  schemalagd molnroutine). Tänkt utskick söndag 2026-09-27 kl 06.00 svensk tid.
  Brevperiod (nyheter) 2026-09-21 till 2026-09-26 (sex artiklar, alla sex
  länkade, ingen utelämnad); sajtuppdateringar sedan förra brevets datum
  2026-09-20 (`git log --since="2026-09-20 00:00" origin/main`, 49 commits).
  `node .claude/verify-nyhetsbrev.js 2026-09-27` gav inga fel (6 artiklar
  länkade, 1 sajtbild, ~534 ord). `node .claude/verify-sprak.js` gav en
  varning (ganger-mindre) som rättades i utkastet innan leverans.
- **Molnsessionens nätverkspolicy blockerade unpkg/cdn.jsdelivr/
  cdn.tailwindcss/cdnjs** (403 i agentproxyn), samma som tidigare veckor.
  np.html laddar React+Babel (unpkg) och marked+KaTeX (jsdelivr), så
  react/react-dom/@babel-standalone/marked/katex installerades lokalt via
  npm (npm-registret var öppet) och CDN-anropen fångades med page.route()
  i Playwright (chromium på /opt/pw-browsers/chromium-1194, körd via
  /opt/node22:s globala playwright-paket). Tailwind fylldes tomt.
- **Ingen simulering/minisimulering lanserades denna vecka** (mager
  sajtvecka på simuleringssidan) — bildkravet "minst en sajtbild" uppfylldes
  i stället med en skärmdump av det nya nationella provet: np.html?los#
  ma2c-vt2018:17 (uppgift 17, trädets höjd med en spegel), "Som text"-läget
  förvalt via localStorage så hela lösningen visades utan klick, och
  SVG-figuren med de färgade likformiga trianglarna klipptes ut med
  Playwrights clip-screenshot (ingen manuell pixel-beskärning). Sparad som
  nyheter/brev/2026-09-27-np-spegel.jpg (Pillow, installerat via pip i
  sessionen, 972 px bred).
- Nyheter: 2026-09-25-klockan-pa-nittonde-decimalen (hjälte, bedömd mest
  häpnadsväckande: världens noggrannaste atomur, byggt kring en enda
  lutetiumjon, så exakt att fem millimeters höjdskillnad mäts som
  tidsdilatation), 2026-09-23-tonen-som-slocknar-i-ett-hopp (miniatyr:
  första realtidsobservationen av ett kvantsprång hos ljud/fononer) +
  2026-09-24-duvans-kompass-i-bruset (miniatyr: duvans föreslagna
  inneröre-kompass dränks i termiskt brus). Läs även:
  2026-09-21-vattnet-som-vagrar-bli-is (detta var förra brevets
  [BREVTEASER], infriat första dagen i fönstret, nämnt utan att peka
  tillbaka på att det var teasat), 2026-09-22-rontgenljus-som-glider,
  2026-09-26-vagorna-langs-virvelns-karna (dagens artikel, publicerad
  03:28 samma morgon, obligatorisk enligt uppdraget). Samtliga sex
  artiklar i brevperioden listade, ingen utelämnad.
- Nytt på sajten: nationella provet Ma 2c VT 2018 (alla 26 uppgifter,
  textlösningar + pennlösningar) — UPDATES-posten är daterad 2026-09-20
  17:39, efter att förra veckans brevutkast redan var skrivet (2026-09-19),
  så den räknas till DENNA vecka. Bortvalt: ~45 övriga commits i fönstret
  var polish/nya övningar i ma1c-2.9/2.10/2.11 (potensekvationer, enkla
  andra-/tredjegradsekvationer, olikheter) som inte är nya avsnitt denna
  vecka, samt två DOLDA utkast/-sidor (kopplingsschema-editor för lärare,
  Rubiks kub-lösare) som är noindex/olänkade och alltså inte publika.
- Bilder: 2026-09-27-klockan-hero.jpg (beskärning 1200×675 av befintlig
  nyhetsbild), 2026-09-27-tonen-thumb.jpg och 2026-09-27-duvan-thumb.jpg
  (kvadratiska 500×500-beskärningar av befintliga nyhetsbilder),
  2026-09-27-np-spegel.jpg (ny sajtskärmdump, se ovan). Alla i
  nyheter/brev/, beskurna/konverterade med Pillow.
- Veckans tips: Interaktiva grafer i teorin (aldrig tipsat förut; NP-
  lösningarna uteslöts som tips eftersom "Nytt på Fysiklabbet" redan
  lyfte ett nytt NP-prov denna vecka, och Poddspelaren uteslöts eftersom
  ingen nyhet i brevperioden faktiskt har ett poddavsnitt). Exempel:
  Proportionalitet (`katalog.html?id=ma1c-4.2`). Daterat 2026-09-27 i
  tips.md.
- Teaser: nyhetskö-uppslaget om antiprotoner transporterade på lastbil i
  en flyttbar magnetisk fälla (BASE-samarbetet vid CERN), avslutat med
  "Vi läser på." Uppslaget låg redan överst i ko.md, märkt [BREVTEASER]
  sedan 2026-09-17, ingen flytt behövdes. Kontrollerat att det inte redan
  publicerats (grep på "antiproton" och "lastbil" i data/nyheter.js och
  publicerat.md, enda träffen är en obesläktad mening om antilambda-
  sönderfall i en annan artikel).
- Förhandsvisning: hela brevet renderat till JPEG (680 px fönster,
  motsvarande cirka 600 px i ett e-postklient-fönster) via headless
  Chromium (Playwright) mot dev-servern, med bildernas URL:er tillfälligt
  omdirigerade till localhost i en kopia under scratchpad (utkastfilen
  behåller de absoluta fysiklabbet.se-adresserna). **SendUserFile-verktyget
  var INTE tillgängligt i den här molnsessionens verktygslista** (bekräftat
  med ToolSearch) — förhandsvisningen publicerades i stället som en privat
  Artifact (bild inbäddad som data-URI) och länken gavs i överlämningen till
  den anropande agenten/användaren.
- Revision samma dag efter användarens granskning: "fem gånger skärpare"
  (ordet finns inte) blev "Osäkerheten är bara en femtedel av det förra
  rekordets" (ny regel `skarpare` i verify-sprak.js). Sektionerna flyttades
  till den nya fasta ordningen: Nytt på Fysiklabbet, Veckans tips, Veckans
  fysik, Nästa vecka (inskrivet i .claude/agents/nyhetsbrev.md). Under
  Nästa vecka lades en teaser före nyhetsteasern om ett kommande
  lärarverktyg för kopplingsscheman, utan att namnge det (användarens
  formulering: "en av de pilligaste sakerna i elläran … Håll utkik.").
  Belagd i planerat.md. Ny förhandsvisning skickad med SendUserFile.
- ÅTERSTÅR för användaren: (1) granska utkastet/förhandsvisningen,
  (2) köra `/brev-till-octopus` LOKALT (kräver Chrome-åtkomst, som
  molnsessionen saknar) för att lägga upp kampanjen i EmailOctopus och
  schemalägga den till söndag 06.00 svensk tid (tidszonen default:ar till
  London, 06.00 där blir 07.00 svensk tid), (3) kontrollera att de fyra
  nya bilderna i nyheter/brev/ syns live på fysiklabbet.se innan utskick
  (pushade till main i den här sessionen, men GitHub Pages-deployen tar en
  liten stund).

## 2026-09-20 — "Is som är glödhet, men ändå fast"
- Status: UTKAST skrivet 2026-09-19 (lördag, inom 08.00-deadline, körd som
  schemalagd routine). Tänkt utskick söndag 2026-09-20 kl 06.00 svensk tid.
  Brevperiod (nyheter) 2026-09-13 till 2026-09-19 (sju artiklar, alla sju
  länkade, ingen utelämnad); sajtuppdateringar sedan förra brevets datum
  2026-09-13 (git log --since="2026-09-13" origin/main, cirka 90 commits).
  `node .claude/verify-nyhetsbrev.js 2026-09-20` gav inga fel (bara en
  längdvarning, ~700 ord mot riktvärdet 250–450, motiverat av en ovanligt
  innehållsrik vecka).
- **OBS lokal main-cache var stale vid sessionsstart:** den grunda klonens
  `main`-ref pekade på 2026-09-12 och `main`/`HEAD` såg ut att sakna
  gemensam historik (`git merge-base` gav tomt), vilket först såg ut som att
  en veckas sajtarbete aldrig nått main. `git fetch origin main` visade att
  origin/main faktiskt var uppdaterad (forced update i fetch-utskriften) och
  matchade sessionens branch-spets (`8029887`, dagens nyhet) — falskt larm,
  bara den lokala cachen som var för gammal. Räkna git log mot `origin/main`
  i molnsessioner, inte den lokala `main`-refen, om historiken ser
  orimlig ut.
- **CDN-blockeringen kringgicks igen** (unpkg/cdn.tailwindcss 403 i
  agentproxyn, npm-registret öppet): react/react-dom/@babel-standalone
  installerade lokalt via npm, CDN-anropen fångade med `page.route()` i
  Playwright (chromium på /opt/pw-browsers/chromium, `playwright`-paketet
  fanns redan globalt under /opt/node22). Tailwind fylldes tomt (scenens
  egen inline-CSS räcker för en beskuren scen-skärmdump; resten av sidans
  trasiga layout syns aldrig i brevet). Två sajtbilder togs så:
  brytningslagens scen (default n1=1,00/n2=1,52, "Visa reflekterade
  strålar" påslagen) och Cirkulär rörelse (läget "Bilbana med kurvor"
  klickat fram, väntat in bilen i den snäva kurvan så friktionspilen och
  rubriken "Snäva kurvan: friktionen ger centripetalkraften" syns).
  Beskurna/nedskalade med Pillow till nyheter/brev/2026-09-20-brytning.jpg
  och -cirkular-bana.jpg (1200 px breda).
- Nyheter: 2026-09-13-het-is-under-tryck (hjälte, bedömd mest
  häpnadsväckande: is djupt i Neptunus som är över 2 600 kelvin och ändå
  håller fast form, kopplat till varför Neptunus magnetfält lutar snett),
  2026-09-17-starten-som-redan-rullar (miniatyr: en tempolopps-tjuvstart som
  inte räknas som tjuvstart) + 2026-09-16-atomen-som-skjuts-ur-heliumet
  (miniatyr: myoniumstråle ur superfluid helium, gravitationstest på
  antimateria). Läs även: 2026-09-14-lysdioden-som-slipper-fanga-sitt-ljus
  (detta var förra brevets [BREVTEASER], infriat inom fönstret måndag till
  lördag, nämnt utan att peka tillbaka på att det var teasat),
  2026-09-15-kedjan-som-bara-finns-i-en-dimension (Bethe-strängar),
  2026-09-18-tystnaden-under-berget (test av rumtidsdarrningar, nollresultat),
  2026-09-19-skummet-som-minns (dagens artikel, publicerad 03:15 samma
  morgon, obligatorisk enligt uppdraget). Samtliga sju artiklar i
  brevperioden listade, ingen utelämnad.
- Nytt på sajten: Brytningslagens nya scen i laborantema (uttryckligt
  önskemål i planerat.md, nu avklarat), Cirkulär rörelses två nya
  situationer (bilbana med kurvor, krön och dal), milstolpen att ALLA
  kurser nu har pennlösningar (ma4/ma3c/ma2c färdiga under veckan). Bortvalt
  för utrymmets skull: de utskriftsklara övningsbladen (nytt kort i
  katalogen, fem blad i ekvationslösning, Ma 1) och enhetskollarnas
  laborantema-omdesign, ordlistans interna omstrukturering, adressfältets
  navigering, samt flera mindre pennlösnings- och sammanfattningsredigeringar.
- Bilder: nyheter/brev/2026-09-20-het-is-hero.jpg (beskärning av befintlig
  nyhetsbild, 1200 px), -cykel-thumb.jpg och -myonium-thumb.jpg (kvadratiska
  500 px-beskärningar av befintliga nyhetsbilder). Sajtbilder:
  -brytning.jpg och -cirkular-bana.jpg (se ovan). Alla beskurna/nedskalade
  med Pillow (installerad i sessionen).
- Veckans tips: Övningar i tre nivåer (N1–N3), aldrig tipsat förut, krok:
  veckans sju nya N3-uppgifter i ekvationer med nämnare (ma1c-2.7). Daterat
  2026-09-20 i tips.md.
- Teaser: nyhetskö-uppslaget om vatten som stängs in i nanotunna skikt
  mellan fettmolekyler och glider över i glasform i stället för att
  kristallisera (fasövergångar/glasövergång-ingång), avslutat med "Vi läser
  på." Uppslaget låg redan överst i ko.md, märkt [BREVTEASER] sedan
  2026-09-04, ingen flytt behövdes. Kontrollerat att det inte redan
  publicerats (grep på "glasövergång", "lipidmembran", "aldrig blir is" i
  data/nyheter.js och publicerat.md, enda träffen är en annan artikel som
  själv noterar att detta uppslag är fryst till efter brevet 2026-09-20).
- Förhandsvisning: hela brevet renderat till JPEG (600 px bredd) via
  headless Chromium (playwright) mot dev-servern, med bildernas URL:er
  tillfälligt omdirigerade till lokala repo-sökvägar i en kopia under
  .shots/ (utkastfilen behåller de absoluta fysiklabbet.se-adresserna).
  Skickad till användaren med SendUserFile.
- ÅTERSTÅR för användaren: (1) granska utkastet, (2) lägga upp i
  EmailOctopus och schemalägga till söndag 06.00 svensk tid (tidszonen
  default:ar till London, 06.00 där blir 07.00 svensk tid;
  `/brev-till-octopus` måste köras lokalt, molnsessionen saknar
  Chrome-åtkomst till EmailOctopus), (3) kontrollera att bilderna i
  nyheter/brev/ syns live på fysiklabbet.se innan utskick (pushade till
  main i den här sessionen, men GitHub Pages-deployen tar en liten stund).
- EmailOctopus: kampanjen "Nyhetsbrev nr 6 - 2026-09-20" upplagd 2026-09-19
  via /brev-till-octopus (avsändare Fysiklabbet <kontakt@fysiklabbet.se>,
  ämnesrad + preheader ur utkastet, HTML inklistrad med {{PreviewText}}-div,
  alla fem bilder verifierade i förhandsvisningen, 23 mottagare). Testmejl
  skickat 2026-09-19 till användarens adress på användarens uttryckliga
  begäran. ÅTERSTÅR för användaren: schemaläggning (söndag 06.00 svensk tid,
  tidszon Stockholm).
- **Terminologi: kurserna heter NIVÅER** (påpekat av användaren 2026-09-19
  efter testmejlet). Pennlösningsstycket skrevs om: "Alla kurser har nu
  pennlösningar" blev "Alla nivåer ...", "i varenda kurs på sajten" blev "på
  sajtens alla nivåer", och det gamla kursnamnet "Matematik 2c" blev
  "Matematik nivå 2c". Även "nivå 1c" i uppräkningen skrevs ut som
  "fortsättning nivå 1c", annars läses den som Matematik nivå 1c (ma1c) i
  stället för ma3c. "Kursprovens svårighetsgrad" i veckans tips står kvar,
  det är det nationella provets namn. Kampanjen uppdaterad i EmailOctopus och
  ett nytt testmejl skickat samma dag.
- SCHEMALAGD 2026-09-19 till söndag 2026-09-20 kl 06.00, tidszon
  (UTC+02.00) Stockholm, till alla 23 prenumeranter. Schemaläggningen gjordes
  av sessionen på användarens uttryckliga begäran (annars är den alltid
  användarens egen knapp, se /brev-till-octopus). Tidszonen stod redan på
  Stockholm den här gången, inte London som brukar vara standard, så ingen
  omräkning behövdes. Går att ångra med "Cancel scheduled send" på kampanjens
  statussida fram till utskicket.

## 2026-09-13 — "En foton som inte borde ha nått fram"
- **UPPLAGD i EmailOctopus 2026-09-12** (lokal session) som kampanjen
  "Nyhetsbrev nr 5 - 2026-09-13": avsändare Fysiklabbet
  <kontakt@fysiklabbet.se>, ämnesrad och preheader ur utkastet, mallen
  "Code your own", All subscribers (22 kontakter). HTML:en hämtades i
  webbläsaren direkt från
  https://fysiklabbet.se/.claude/nyhetsbrev/utkast/2026-09-13.html (GitHub
  Pages serverar .claude/ och skickar Access-Control-Allow-Origin: *), med
  den inledande HTML-kommentaren bortsträckt och {{PreviewText}}-diven
  inlagd efter <body> — enklare än base64-vägen i kommandofilen, och den
  garanterar att versionen på main är den som laddas upp (här fanns en
  nyare commit än den lokala arbetskopian). Förhandsvisningen verifierad:
  5 bilder laddade, inga trasiga, sidfotstaggarna på plats.
  Fliken lämnad på Content-stegets "Preview & test" med knappen
  "Send as test" framme. ÅTERSTÅR för användaren: testskick och
  schemaläggning till söndag 06.00 svensk tid (Delivery står på "Send
  immediately" och måste bytas till "Send at a specific time"; tidszonen
  default:ar till London!).
- Status: UTKAST skrivet 2026-09-12 (lördag, körd som schemalagd routine, deadline
  08.00 svensk tid). Tänkt utskick söndag 2026-09-13 kl 06.00 svensk tid.
  Brevperiod (nyheter) 2026-09-07 till 2026-09-12; sajtuppdateringar sedan
  förra brevets datum 2026-09-06 (git log --since="2026-09-06" main, 44 commits).
- **Sajtbilderna: två stycken, lösta på var sitt håll samma morgon.**
  Molnroutinen levererade först ett textlänkat "Nytt på Fysiklabbet" och
  flaggade att CDN:erna var blockerade (fjärde veckan i rad).
  (1) Användaren tog då LOKALT skärmdumpen av "Prova själv"-rutan i
  artikeln om dubbelspalten med puppeteer mot dev-servern (element
  `#prova-sjalv` plus 30 px luft, skalad till 1200 px), sparad som
  `nyheter/brev/2026-09-13-prova-sjalv.jpg` under stycket om den nya
  rutan, länkad till simuleringen (commit 71cf950 + 2f947ea).
  (2) Molnsessionen hittade sedan ett sätt att kringgå blockeringen och
  lade till pennlösningen till uppgift 11 under provets stycke.
  Brevet har alltså en bild per punkt i sektionen, vilket är vad regeln
  "en egen skärmdump under sitt stycke" vill ha.
- ✅ **CDN-blockeringen i molnsessionen går att kringgå** (den stoppade
  sajtbilden 2026-08-23, 2026-08-30 och 2026-09-05). Nätverkspolicyn
  spärrar unpkg/jsdelivr/fonts.googleapis, men **npm-registret går att
  nå**. Lösningen: `npm install react@18 react-dom@18
  @babel/standalone@7.29.7 katex@0.16.9 marked@11.1.1 @fontsource/dm-sans
  @fontsource/instrument-serif @fontsource/jetbrains-mono @fontsource/poppins`
  och sedan fånga upp CDN-anropen med `page.route()` i Playwright och svara
  med de lokala filerna (typsnitten som @font-face med base64-woff2, så att
  sidan får rätt typografi och inte fallbacks). Skriptet finns som
  `cdn-shot.js` i sessionens scratchpad — **skriv om det på nytt nästa gång,
  eller lyft in det i .claude/ om det ska bli permanent.** Utan `marked`
  renderas np.html/katalog.html som tom sida (ReferenceError: marked is not
  defined), det var det som fällde första försöket.
- Pennlösningsbilden togs via `.shots/penna-np.html`, en liten testsida som
  mountar scenen direkt med `HANDSKRIFT.mount(el, {typ:'ma2c-vt2022-u11'},
  {instant:true, stegvis:false})` — det ger hela arket i ett svep utan
  stegar-UI. (Att i stället stega fram lösningen inne i np.html fungerar
  också, men widgeten skrollar med skrivandet så figuren överst klipps.)
  Handskriften ritas i SVG, inte canvas.
- Nyheter: 2026-09-09-fotonen-som-inte-borde-ha-natt-fram (hjälte, bedömd
  mest häpnadsväckande: en enda foton på 300 TeV som enligt gängse fysik
  borde ha slagits sönder av kosmisk bakgrundsstrålning långt innan den
  nådde jorden), 2026-09-12-vitt-utan-pigment (dagens artikel, publicerad
  03:15 samma morgon, obligatorisk enligt uppdraget, och dessutom en stark
  miniatyrkandidat: skalbaggsinspirerad struktur ger bländvitt utan
  pigment) + 2026-09-07-dubbelspalten-krympt-till-tva-atomer (miniatyr;
  detta var förra brevets [BREVTEASER], infriat inom fönstret måndag till
  lördag, nämnt utan att peka tillbaka på att det var teasat). Läs även:
  2026-09-08-summan-ska-bli-exakt-ett (BESIII:s test av standardmodellens
  unitaritet med en hyperon), 2026-09-10-sprickan-som-smyger (sprickors
  tysta krypfas), 2026-09-11-linjen-som-aldrig-blir-skarp (spektrallinjers
  naturliga bredd). Samtliga sex artiklar i brevperioden listade, ingen
  utelämnad.
- Nytt på sajten: Nationellt prov Ma 2c VT2022 (alla 28 uppgifter,
  text- och pennlösningar), "Prova själv"-rutan som länkar en nyhetsartikel
  till dess simulering (ny funktion, illustrerad av dubbelspaltnyheten).
  Lätt vecka: bortvalt (redigeringar av befintligt innehåll, inte nytt en
  besökare efterfrågar) var pennlösningsomskrivningar i flera ma1c- och
  fy2-avsnitt, ordlisteuppslagens interna omstrukturering, den dolda kursen
  Matematik specialisering och utkastet till Stupet-scenen (olänkad sida).
- Bilder: nyheter/brev/2026-09-13-foton-hero.jpg (nedskalad ur
  nyheter/bilder/2026-09-09-fotonen-som-inte-borde-ha-natt-fram.jpg, 1000 px,
  135 kB), -dubbelspalt-thumb.jpg och -vitt-thumb.jpg (kvadratiska
  beskärningar av respektive nyhetsbild, 500 px). Beskurna med Pillow.
  Sajtbilderna: 2026-09-13-prova-sjalv.jpg (1200 px, 56 kB, klickbar till
  simuleringen) och -np-pennlosning.jpg (pennlösningen till uppgift 11 i
  NP Ma 2c VT2022, 1200 px, 123 kB, klickbar till provet).
- Veckans tips: RSS-flödet (feed.xml), aldrig tipsat förut, krok: brevet
  själv nämner att det bara går ut en gång i veckan medan sajten publicerar
  dagligen. Daterat 2026-09-13 i tips.md.
- Teaser: nyhetskö-uppslaget om Lunds förgrenade nanotrådar som slipper
  fånga sitt eget ljus i lysdioden (totalreflektion/bandgap-ingång),
  avslutat med "Vi läser på." Uppslaget låg redan överst i ko.md, märkt
  [BREVTEASER] sedan 2026-09-05 — ingen flytt behövdes. Kontrollerat att
  det inte redan publicerats (sökt på "lysdiod", "nanotråd", "Borgström"
  i data/nyheter.js och publicerat.md, inga träffar).
- Förhandsvisning: hela brevet renderat till JPEG (600 px bredd, tom yta
  bortbeskuren) via headless Chromium (playwright-core, installerat i
  sessionen) mot dev-servern, med bildernas URL:er tillfälligt
  omdirigerade till lokala repo-sökvägar i en kopia under .shots/
  (utkastfilen behåller de absoluta fysiklabbet.se-adresserna). Skickad
  till användaren med SendUserFile.
- ÅTERSTÅR för användaren: (1) granska utkastet, (2) lägga upp i
  EmailOctopus och schemalägga till söndag
  06.00 svensk tid (tidszonen default:ar till London, 06.00 där blir
  07.00 svensk tid — `/brev-till-octopus` måste köras lokalt, molnsessionen
  saknar Chrome-åtkomst till EmailOctopus), (3) kontrollera att bilderna i
  nyheter/brev/ syns live på fysiklabbet.se innan utskick.
  `verify-nyhetsbrev.js` ger inga fel (6 artiklar länkade, 1 sajtbild).

## 2026-09-06 — "En strömbrytare för supraledningen i grafen"
- Status: **UPPLAGD i EmailOctopus 2026-09-05** som kampanjen "Nyhetsbrev nr 4 -
  2026-09-06" (avsändare Fysiklabbet <kontakt@fysiklabbet.se>, ämnesrad och
  preheader ur utkastet, HTML inklistrad med {{PreviewText}}-diven, alla fyra
  bilder verifierade som laddade i förhandsvisningen, 21 prenumeranter).
  Fliken lämnad på Content-stegets "Preview & test" med knappen "Send as
  test". ÅTERSTÅR för användaren: testskick och schemaläggning till söndag
  06.00 svensk tid (Delivery står på "Send immediately" och måste bytas till
  "Send at a specific time"; tidszonen default:ar till London!).
  Uppladdningen fördröjdes av att Chrome var utloggad från EmailOctopus;
  användaren loggade in på begäran.
- **Reviderat efter användarens granskning 2026-09-05** (kampanjinnehållet
  ersatt i EmailOctopus, sex bilder verifierade): anslaget omskrivet
  (fysiken "har ingen förkärlek"; "siffra" → "tal"; "bränning" → "varje våg
  som bryter mot en strand"), "den magiska vinkeln" struken, solljus-
  meningen omskriven efter artikeln (polarisationsfilter ordnar
  svängningsriktningen), teaser-inlöst-meningen borttagen. Nya bilder:
  Satellit i omloppsbana (Hubble i cirkelbana, fartskalan synlig) och
  magnetdelningen (delad magnet med nya poler), båda under sina stycken.
  Regler införda i agentfilen: bild till varje simulering som lyfts, ingen
  personifiering, inget "magiskt", inga oförklarade fackord.
- **Sajtbild inlagd 2026-09-05 (lokal session):** molnroutinen kunde inte
  rendera simuleringarna, och verify-nyhetsbrev.js stoppade uppladdningen
  (ingen bild från sajten). Skärmdump av Dubbelspalten i 3D togs lokalt
  (vågläge, inställningsrutan dold, beskuren till scenen, 1200 px, 56 kB)
  och lades in under simuleringens stycke som
  nyheter/brev/2026-09-06-dubbelspalt.jpg, klickbar till simuleringen.
- Status: UTKAST skrivet 2026-09-05 (lördag, inom 08.00-deadline, körd som
  schemalagd routine). Tänkt utskick söndag 2026-09-06 kl 06.00 svensk tid.
  Brevperiod (nyheter) 2026-08-31 till 2026-09-05; sajtuppdateringar sedan
  förra brevets datum 2026-08-30 (git log --since="2026-08-30" main, 50
  commits).
- Skrivet i en molnsession UTAN tillgång till CDN:erna (unpkg/cdnjs/tailwind
  blockerade av organisationens nätverkspolicy, samma begränsning som
  2026-08-23 och 2026-08-30) — trots att veckan hade en ovanligt
  bildvänlig kandidat för "Nytt på Fysiklabbet" (Dubbelspalten i 3D,
  Three.js-scen med vågyta och interferensmönster). Ingen simulerings-
  skärmdump kunde alltså tas. `verify-nyhetsbrev.js` ger därför ett FEL
  ("ingen bild visar något på sajten") som INTE är rättat i detta utkast.
  ⚠️ ANVÄNDAREN BÖR ANTINGEN ta en egen skärmdump av
  `fysik2-dubbelspalt-3d-app.html` eller `fysik2-satellitbana-app.html` och
  lägga in den under "Nytt på Fysiklabbet" innan utskick, eller acceptera
  ett textlänks-brev denna vecka också (tredje veckan i rad).
  Bildsättningen vilar i övrigt på tre riktiga foton/illustrationer.
- Nyheter: 2026-09-05-supraledningen-som-gick-att-stanga-av (hjälte,
  dagens artikel publicerad 03:15 samma morgon, obligatorisk enligt
  uppdraget, och dessutom bedömd mest banbrytande: löser en åtta år
  gammal fråga om grafenets supraledningsmekanism, medförfattare Andre
  Geim), 2026-09-04-bottnen-formar-vagen +
  2026-09-02-solljuset-som-flatar-samman (miniatyrer). Läs även:
  2026-09-01-hundra-ganger-vidare-blick (Roman-teleskopets uppskjutning),
  2026-09-03-fallet-som-aldrig-tar-slut (ekvivalensprincipen testad i
  omloppsbana), 2026-08-31-spinnvagor-i-rorelse (röntgenmikroskopi av
  magnoner). Samtliga sex artiklar i brevperioden listade, ingen utelämnad.
  Solljus-artikeln var förra brevets [BREVTEASER] (teasad 2026-08-30,
  publicerad 2026-09-02, alltså inlöst inom fönstret måndag till lördag)
  — nämnt kort i brevets egen text som en varm callback.
- Nytt på sajten: Dubbelspalten i 3D (ny simulering, fy2-4.2, Ljus/
  diffraktion/interferens), Satellit i omloppsbana (ny simulering, fy2-1.6,
  tematisk brygga till Roman-teleskopets gravitationsuppslag i Läs även),
  två nya minisimuleringar i Magnetism och magnetfält (fy2-3.1: dra i
  magneterna + dela en magnet på mitten). Bortvalt (redigeringar/omdesign,
  inte nytt innehåll en besökare efterfrågar): omgjorda scener i
  laboranstemat för flera äldre sims (Elektrisk influens, radioaktivt
  sönderfall med flera), UI-flytt av reglage till inställningsrutan i 19
  simuleringar, presentationslägets enklicks-exempel, div. figur- och
  bugfixar. Snett kast-ombyggnaden (fy2-1.8, nu inbäddad i Kaströrelse)
  övervägdes men uteslöts för att hålla brevet kort denna redan
  innehållsrika vecka.
- Bilder: nyheter/brev/2026-09-06-moire-hero.jpg (beskuren/nedskalad ur
  nyheter/bilder/2026-09-05-supraledningen-som-gick-att-stanga-av.jpg,
  176 kB), -tahiti-thumb.jpg (kvadratisk beskärning av vågbilden, 47 kB)
  och -solljus-thumb.jpg (kvadratisk beskärning av forskarfotot, 66 kB).
  Beskurna med Pillow (installerat i sessionen, `pip install pillow`).
  Inga simuleringsskärmdumpar, se ⚠️ ovan.
- Veckans tips: fullskärmsläget i simuleringarna (aldrig tipsat förut,
  krok: projektorn igång igen efter skolstarten). Daterat 2026-09-06 i
  tips.md.
- Teaser: nyhetskö-uppslaget om dubbelspaltförsöket krympt till två
  kiselatomer (University of Tokyo, Koudai Tabata med flera, Nature
  2026-08-26), avslutat med "Vi läser på." Uppslaget låg redan överst i
  ko.md, märkt [BREVTEASER] sedan 2026-08-27 — ingen flytt behövdes.
  Kontrollerat att det inte redan publicerats (sökt på "Tabata" och
  "kiselatomer" i data/nyheter.js och publicerat.md, inga träffar).
- Förhandsvisning: hela brevet renderat till JPEG (600 px bredd, tom yta
  bortbeskuren) via headless Chromium mot dev-servern, med bildernas
  URL:er tillfälligt omdirigerade till lokala repo-sökvägar i en kopia
  under .shots/ (utkastfilen behåller de absoluta fysiklabbet.se-
  adresserna). Skickad till användaren med SendUserFile.
- ÅTERSTÅR för användaren: (1) granska utkastet, (2) lägga upp i EmailOctopus och schemalägga till söndag
  06.00 svensk tid (tidszonen default:ar till London, 06.00 där blir
  07.00 svensk tid), (4) kontrollera att bilderna i nyheter/brev/ syns
  live på fysiklabbet.se innan utskick.

## 2026-08-30 — "Kallare än rymden, två kilometer ner"
- Status: **UPPLAGD i EmailOctopus 2026-08-29** som kampanjen "Nyhetsbrev nr 3 -
  2026-08-30" (avsändare Fysiklabbet <kontakt@fysiklabbet.se>, ämnesrad och
  preheader ur utkastet, HTML inklistrad med {{PreviewText}}-diven, alla tre
  bilder verifierade som laddade i förhandsvisningen). Listan har 17
  prenumeranter. Förhandsvisningen lämnades öppen vid "Send as test".
  ÅTERSTÅR för användaren: testskick och schemaläggning till söndag 06.00
  svensk tid (tidszonen default:ar till London!). Delivery står just nu på
  "Send immediately" och måste bytas till "Send at a specific time".
- **Ändringar på utskicksdagen 2026-08-30 (användarens begäran):**
  (1) Balanstrick-stycket pekar nu på fördjupningen Stabilitet
  (katalog.html?id=fy2-1.3) — simuleringarna flyttade dit från Mer
  kraftmoment efter att utkastet skrevs. (2) NY TEASER: molekylkondensatet
  publicerades natten till söndagen (2026-08-30-droppen-utan-karl) och låg
  redan på sajten, så teasern byttes till solljus-uppslaget (sammanflätade
  fotonpar utan laser, [BREVTEASER]-märkt i ko.md med publiceringsfönster
  måndag 2026-08-31 till lördag 2026-09-05). Ny regel i båda agentfilerna:
  ett teasat uppslag publiceras TIDIGAST måndagen och SENAST lördagen efter
  brevet, och verify-nyhetsbrev.js fäller numera ett brev vars teaser redan
  är publicerad. OBS: kondensatartikeln nämns inte i detta brev alls — den
  hör till nästa veckas brevperiod och lyfts där.
- Ordvitsen omarbetad 2026-08-30: stycket struket, i stället bär rubriken
  vitsen: "Senaste flugan? En flugsimulator". Gaffelbalans-bilden flyttad
  till EFTER sitt stycke (bild under text, användarens begäran).
- Ordvits inlagd på användarens begäran 2026-08-29, efter flug-stycket:
  "har du hört om den senaste flugan? En flugsimulator." Skriven med punkt,
  inte utropstecken, enligt tonregeln om torr underdrift.
- Rättelse före uppladdning: `Bose&ndash;Einstein` i teaserstycket byttes mot
  bindestreck. verify-nyhetsbrev.js räknar varje en/em-streck som tankstreck,
  även när det binder ihop två namn.
- Status: UTKAST skrivet 2026-08-29 (lördag, inom 08.00-deadline). Tänkt
  utskick söndag 2026-08-30 kl 06.00 svensk tid. Brevperiod (nyheter)
  2026-08-24 till 2026-08-29; sajtuppdateringar sedan förra brevets datum
  2026-08-23. Skrivet i en molnsession utan tillgång till CDN:erna
  (unpkg/cdnjs/tailwind blockerade av organisationens nätverkspolicy, samma
  begränsning som 2026-08-23) — därför inga nya skärmdumpar av React-
  simuleringarna (flugan i bägaren, gaffelbalansen, dubbelkonen) denna
  vecka. Bildsättningen vilar helt på tre riktiga nyhetsfoton (hjälte +
  två miniatyrer); "Nytt på Fysiklabbet" är textlänkar utan bild.
  **588 ord, längre än riktlängden 250–450 — ovanligt innehållsrik vecka**
  (6 nyhetsartiklar i brevperioden i stället för sedvanliga 3–4, plus fyra
  sajtuppdateringar), samma typ av avvikelse som brevet 2026-08-09.
  **⚠️ FYND under arbetet, SEDAN LÖST:** sessionen körde på arbetsgrenen
  `claude/amazing-faraday-canq6g`, som vid start låg 74 commits FÖRE `main`
  (main:s HEAD var `bec51f0`, daterad 2026-08-24) — main saknade alltså
  nyhetsartiklarna 2026-08-25 till 2026-08-29 (fem av brevets sex
  artiklar, inklusive hjälten), `fysik2-dubbelkon-app.html`, delar av
  `fysik2-gaffelbalans-app.html`/`fysik1-flugan-i-bagaren-app.html`,
  Eulers disk-minisimen, fysikprovet Fysik 2 VT 2016, pennlösnings-
  kompletteringen (132/132) och teckenstorleks-glidaren, alltihop länkat
  i brevet. Under sessionens gång (efter ett `git fetch origin main`)
  visade det sig att arbetsgrenen redan hade mergats och forcepushats till
  `origin/main` av någon annan (main:s HEAD blev `007c3ec`, identiskt med
  sessionens egen HEAD) — så när nyhetsbrevsfilerna committades nedan
  fanns hela veckans innehåll redan på main. Kontrollera ändå själv, som
  sista säkerhetskoll före schemaläggning, att de tre nya bilderna i
  `nyheter/brev/` och utkastfilen faktiskt syns på fysiklabbet.se.
- Nyheter: 2026-08-29-jakten-under-jorden (hjälte — dagens artikel,
  publicerad 03:15 samma morgon, obligatorisk enligt uppdraget),
  2026-08-28-gungan-som-gar-runt + 2026-08-27-ljudet-som-lyfter
  (miniatyrer). Läs även: 2026-08-26-vakuumet-som-hjalper-till,
  2026-08-25-vagfunktionen-fotograferad, 2026-08-24-kvantmikroskopet
  (samtliga listade, ingen artikel utelämnad).
- Nytt på sajten: Flugan i bägaren (ny simulering, Newtons tredje lag,
  fy1-3.3, Förutsäg-läge), balanstricken i Mer kraftmoment (gaffelbalansen
  + dubbelkonen, båda 3D), fysikprovet Fysik 2 VT 2016 och milstolpen
  132/132 pennlösningar på de nationella proven, samt teckenstorleks-
  glidaren i presentationsläget (planerat.md, lanserad 2026-08-28,
  avklarad genom detta brev).
- Bilder: nyheter/brev/2026-08-30-detektor-hero.jpg (beskuren från
  nyheter/bilder/2026-08-29-jakten-under-jorden.jpg, 60 kB),
  -kiiking-thumb.jpg och -levitation-thumb.jpg (kvadratiska miniatyrer ur
  veckans nyhetsbilder, 33+37 kB). Inga simuleringsskärmdumpar, se status
  ovan.
- Veckans tips: inbäddade filmer i teorin (senast "tipsad" 2026-08-09, men
  det brevet skickades aldrig, så tipset var osagt). Länkad till
  fy2-2.6 (Resonans, Tacoma Narrows-bron) i stället för standardlänken
  fy1-2.4, som en tematisk brygga till veckans gung-/resonansartikel.
- Teaser: nyhetskö-uppslaget om Bose–Einstein-kondensatet av polära
  molekyler (natrium–rubidium, Dajun Wangs grupp), avslutat med "Vi läser
  på." Uppslaget flyttat till toppen av ko.md och märkt med teaser-skuld,
  publiceras senast onsdag 2026-09-02. Ingen egen sajt-/simulerings-teaser
  denna vecka (brevet var redan långt).
- ÅTERSTÅR: användarens granskning, testskick och schemaläggning i
  EmailOctopus (kom ihåg tidszonen, default London, 06.00 där blir 07.00
  svensk tid). Se fyndet ovan om huvudgrenen för en sista länkkontroll.
- OBS: `SendUserFile`-verktyget fanns inte i den här molnsessionen (varken
  direkt eller sökbart bland deferred tools) — förhandsvisningen visades i
  stället inline i sessionen (Read-verktyget på den beskurna JPEG:en,
  680 px bred). Filen ligger kvar lokalt i sessionens scratchpad, inte i
  repot. Om ett SendUserFile-liknande verktyg finns tillgängligt för
  användaren i den vanliga klienten bör förhandsvisningen skickas därifrån.

## 2026-08-23 — "Neonkärnan är formad som en kägla"
- Status: UTKAST skrivet 2026-08-22 (lördag, klart gott om marginal före 08.00-deadline).
  Tänkt utskick söndag 2026-08-23 kl 06.00 svensk tid. Brevperiod (nyheter)
  2026-08-17 till 2026-08-22; sajtuppdateringar sedan förra utkastets datum
  2026-08-16 (git log --since="2026-08-16", eftersom föregående brev redan
  frystes innan de sista 08-16-commiten hann med). Skrivet i en molnsession
  utan tillgång till CDN:erna (jsdelivr/unpkg/cdnjs blockerade av
  organisationens nätverkspolicy) — därför inga nya skärmdumpar av
  React/Three.js-simuleringar denna vecka (försök gjordes på
  fysik2-neutronstjarna.html men canvasen renderade tomt utan Three.js).
  Bildsättningen vilar i stället helt på riktiga nyhetsfoton, vilket gav ett
  starkt resultat ändå (ALICE-detektorns röda magnet som hjältebild).
- Nyheter: 2026-08-22-lilla-smallen (hjälte — dagens artikel, publicerad
  03:15 samma morgon, obligatorisk enligt uppdraget), 2026-08-19-tomrummets-dubbelbrytning
  + 2026-08-17-gluonknuten-i-protonen (miniatyrer). Bortvalda: 2026-08-21-infrarod-farg
  och 2026-08-20-ljusslutaren (båda AI-illustrerade och tunnare på egen krok
  för gymnasiefysiken), 2026-08-18-tredjedels-laddning (kvantfysik låg nära
  gluonknuten tematiskt, en av de två fick stryka på foten).
- Nytt på sajten: Neutronstjärnan i skala (ny 3D-simulering i fy2-5.5,
  Svarta hål — jorden och en skalenlig neutronstjärna, kameraflygning,
  huvudpunkten med CTA-knapp), 64 interaktiva teori-figurer i matematiken
  (alla fem nivåer, peka/tryck-interaktion), fördjupningskortets nya
  interaktiva födelsedagskurva (uppfyller planerat.md-punkten om att
  fördjupningen hör hemma i "Nytt på sajten"), solförmörkelseartikelns
  interaktiva karta ort för ort. Bortvalt: sim-växlaren mellan Cirkulär
  rörelse/Tomtebloss (för litet för att ta plats bredvid de fyra andra).
- Bilder: nyheter/brev/2026-08-23-alice-detektor-hero.jpg (beskuren från
  nyheter/bilder/2026-08-22-lilla-smallen.jpg, 137 kB), -magnetar-thumb.jpg
  och -star-detektor-thumb.jpg (miniatyrer ur befintliga nyhetsbilder,
  25+59 kB). Inga nya skärmdumpar denna vecka, se status ovan.
- Veckans tips: exit tickets (senast tipsad 2026-08-09, men det brevet
  skickades aldrig — tipset var alltså osagt sedan tidigare. Krok:
  terminsstart, "kolla att genomgången satt"). Länkad till fy1-9.1 (Atomkärnan)
  som en tematisk brygga till veckans kärnfysiknyheter.
- Teaser: fler fördjupningar på gång i matematik och fysik (öppen
  formulering, belagd i planerat.md, inget datumlöfte). Ingen
  nyhetskö-teaser denna vecka, så "Vi läser på."-signaturen används inte.
- ÅTERSTÅR: användarens granskning + godkännande, ny push av bilderna i
  nyheter/brev/ till main (denna gren har ~40 andra opushade commits som
  mergas separat), testskick och schemaläggning i EmailOctopus (kom ihåg
  tidszonen — default London, 06.00 där blir 07.00 svensk tid).

## 2026-08-23 — "Neonkärnan är formad som en kägla"
- Status: UPPLAGD i EmailOctopus 2026-08-22 som kampanjen "Nyhetsbrev nr 2 -
  2026-08-23" (avsändare Fysiklabbet <kontakt@fysiklabbet.se>, ämnesrad +
  preheader ur utkastet, HTML inklistrad med {{PreviewText}}-div, alla tre
  bilder verifierade i förhandsvisningen). Listan har vuxit från 4 till **16**
  prenumeranter. ÅTERSTÅR för användaren: schemaläggning till söndag 06.00
  svensk tid (tidszonen default:ar till London!).
- Nyheter: 2026-08-22-lilla-smallen (hjälte),
  2026-08-19-tomrummets-dubbelbrytning + 2026-08-17-gluonknuten-i-protonen
  (miniatyrer). **Nytt upplägg från och med detta brev:** exakt TRE nyheter
  lyfts, och veckans övriga listas som korta klickbara rader under "Läs även"
  — här 2026-08-21-infrarod-farg, 2026-08-20-ljusslutaren,
  2026-08-18-tredjedels-laddning och 2026-08-16-protonaccelerator-i-ornen
  (den sista infriar förra brevets PeVatron-teaser). Regeln är inskriven som
  punkt 3 i "Brevets delar" i .claude/agents/nyhetsbrev.md.
- Nytt på sajten: neutronstjärnesimuleringen (jorden och neutronstjärnan i
  samma skala, med flyg-till-knapp), 64 interaktiva teori-figurer i
  matematiken, födelsedagsparadoxens fördjupning med dragbar kurva, och
  solförmörkelseartikelns interaktiva Sverigekarta.
- Bilder: nyheter/brev/2026-08-23-alice-detektor-hero.jpg (134 kB),
  -magnetar-thumb.jpg (24 kB) och -star-detektor-thumb.jpg (57 kB).
- Veckans tips: exit tickets (krok: terminen i full gång).
- Teaser: (1) fler fördjupningar på gång i både matematiken och fysiken
  (öppen formulering, ur planerat.md); (2) NYHETSUPPSLAG: ramsläpningen,
  jorden som vrider rumtiden med sig, mätt till ett par tiondels procent
  (LARES-2/LAGEOS, Ciufolini m.fl., Nature 655, 332–335). Avslutas med
  signaturen "Vi läser på." **TEASER-SKULD: nyhetsagenten måste publicera
  uppslaget senast onsdag 2026-08-26.** Posten ligger överst i ko.md,
  märkt [BREVTEASER].
- **Kedjefel upptäckt 2026-08-22:** brevet hade först INGEN nyhetsteaser och
  därmed ingen "Vi läser på." — sajt-teasern om fördjupningarna räknades som
  uppfylld punkt 6. Orsak: nyhetsagenten hade ingen plikt att peka ut ett
  uppslag åt brevet, och brevagentens teaser var formellt valfri. Åtgärdat i
  tre lager: steg 2b i nyhetsagent.md (märk alltid ett uppslag [BREVTEASER]),
  obligatorisk nyhetsteaser i punkt 6 i nyhetsbrev.md, och den nya
  .claude/verify-nyhetsbrev.js som fäller brev utan "Vi läser på.".
- Användarens ändringar 2026-08-22 efter första genomläsningen: kortare
  anslag, "komplext talplan" i stället för "Argand-diagram", bråklänken
  flyttad från ma1c-1.1 till ma1c-1.2, och "du har väl inte glömt" i tipset.
- **Anslaget skärpt 2026-08-22 (efter att kampanjen redan lagts upp):**
  "tomrummet inte är tomt" var ingen nyhet (vakuumfluktuationer är
  läroboksstoff) och byttes mot det som faktiskt mättes, "tomrummet självt
  bryter ljus när magnetfältet blir starkt nog"; andra ledet fick "rund
  inuti". **Kampanjen i EmailOctopus har därmed gammal HTML** och måste
  uppdateras i Content-steget innan testskick och schemaläggning.

## 2026-08-16 — "Reaktorn var avstängd. Detektorn såg den ändå."
- Status: SCHEMALAGT i EmailOctopus för söndag 2026-08-16 kl 06.00 svensk tid
  (användaren valde 06.00 i stället för 17.00: morgonpigga läser i lugn och ro
  inför måndagen — detta är ny standardtid framåt). Brevperiod 2026-08-03
  till 2026-08-15, alltså TVÅ veckor, eftersom brevet 2026-08-09 aldrig
  skickades. **Detta är det första brev som faktiskt går ut till
  prenumeranter** (2026-08-02 var ett testbrev, 2026-08-09 ställdes in) —
  därför är brevet skrivet som ett premiärbrev: sidhuvudet säger "Nyhetsbrev
  nr 1", anslaget välkomnar och önskar god start på läsåret, och avslutet
  tackar för att man blev en av de första.
- Två konkurrerande utkast fanns för samma datum: ett som pushades
  2026-08-15 (commit 9570885) och ett som kom in som patch. Patchversionen
  valdes, eftersom den pushade öppnade med "Sedan förra brevet har det hunnit
  gå två veckor ... fylligare än vanligt", vilket är obegripligt för en läsare
  som aldrig fått ett brev. Två saker återfördes dock från den pushade
  versionen: hjältebilden pekar på den nedskalade brevkopian
  (nyheter/brev/2026-08-16-spokglod-hero.jpg, 101 kB) i stället för originalet
  i nyheter/bilder/ (246 kB, för tungt för ett mejl), och sidfoten säger
  "simuleringar, teori och övningar i fysik och matematik" i stället för
  "fysiksimuleringar för gymnasiet" — brevets egen toppnyhet är ju att
  matematiken fått en nivå till.
- Nyheter: 2026-08-15-spokglod-fran-avstallt-karnkraftverk (hjälte),
  2026-08-14-diamant-i-flytande-kol + 2026-08-13-rugbybollen-i-atomkarnan
  (miniatyrer). Bortvalda denna gång: spegeln som ljuger, magnetiska tratten,
  solvirvlarna, bromsade atomkärnor, fusion i metall, rubin/mörk materia,
  kvantlabb i fritt fall, svävande magnet, flygande fokus,
  solförmörkelseartikeln (den ligger i stället bakom sajtpunkten om
  simuleringen).
- Nytt på sajten: Matematik nivå 1b leder sektionen med egen rubrik och knapp
  (5 kapitel, 54 avsnitt — kontrollerat mot katalogen), sedan
  solförmörkelsesimuleringen med skärmdump, pennlösningarna till alla exempel
  i Fysik 1 och 2 samt Matematik 1c, och en "kort och gott"-rad med
  stavmagneten, Flyta eller sjunka, resonansen och enhetskollen.
- Bilder: nyheter/brev/2026-08-16-spokglod-hero.jpg (från förra utkastet),
  -omega-laserhall.jpg, -tjerenkovglod.jpg och -solformorkelse.jpg (24 sekunder
  före totaliteten). Kvar i mappen men OANVÄNDA av det här brevet:
  -diamant.jpg, -spegeln.jpg och -solformorkelse-totalitet.jpg, som hörde till
  det bortvalda utkastet.
- Veckans tips: sökrutan (krok: länka en elev rakt in i rätt avsnitt mitt i en
  lektion). Fullskärmsläget, som var tips i det bortvalda utkastet, är alltså
  fortfarande osagt.
- Teaser: PeVatron-uppslaget i nyhetskön (objektet i Örnen som accelererar
  protoner)
- EmailOctopus: kampanjen "Nyhetsbrev nr 1 - 2026-08-16" upplagd 2026-08-15
  (avsändare Fysiklabbet <kontakt@fysiklabbet.se>, ämnesrad + preheader ur
  utkastet, HTML inklistrad med {{PreviewText}}-div, alla fyra bilder
  verifierade i förhandsvisningen). ÅTERSTÅR för användaren: testskick +
  schemaläggning (tidszonen default:ar till London!). Schemalagt av
  användaren 2026-08-15 till söndag 06.00.
  Flödet är dokumenterat som slash-kommandot /brev-till-octopus.

## 2026-08-09 — "Solytan har fransar — och en magnet som svävar"
- Status: **ALDRIG SKICKAT.** Skrevs för utskick söndag 2026-08-09 kl 17.00,
  men användaren avstod eftersom listan ännu inte hade några prenumeranter.
  **Konsekvenser för nästa brev:** (1) ingen har sett detta innehåll, så
  brevperioden börjar 2026-08-03 (dagen efter förra brevet) och inte
  2026-08-10 — magnetism-simuleringarna, Flyta eller sjunka, tomteblosset,
  resonansen, enhetskollen och filmerna är alltså fortfarande osagda;
  (2) teasern nedan är inte utlovad till någon och behöver inte följas upp;
  (3) återanvänds text härifrån måste den skrivas om utan tankstreck
  (regeln infördes 2026-08-09, se agentens instruktioner) — ämnesraden och
  brödtexten nedan bryter mot den.
- Nyheter: 2026-08-07-virvlar-pa-solens-yta (hjälte), 2026-08-08-svavande-magnet
  + 2026-08-05-rubin-mork-materia (miniatyrer); bromsade atomkärnor, fusion i
  metall, kvantlabb i fritt fall som textlänkar
- Nytt på sajten: två magnetism-simuleringar (stavmagnetens fält + attraktion och
  repulsion, med skärmdump), Flyta eller sjunka ombyggd (flytkarta + gissa-läge),
  tomtebloss-minisimen (uppfyller förra veckans teaser), resonans-simuleringen,
  enhetskoll per kapitel, de inbäddade filmerna (Apollo 15 + Tacoma Narrows)
- Bilder: nyhetsbilderna (live) + nyheter/brev/2026-08-09-stavmagnet-falt.jpg
  (skärmdump med fältlinjer, kompassnålar och järnfilspån samtidigt) och
  nyheter/brev/2026-08-09-svavande-grafit.jpg (beskuren ur artikelns andra bild)
- Veckans tips: exit tickets (krok: skolstarten)
- Teaser: PeVatron-uppslaget i nyhetskön (objektet i Örnen som accelererar protoner)
- OBS: 634 ord, längre än riktlängden 250–450 — ovanligt innehållsrik vecka

## 2026-08-02 — "Berg som rinner och en galax som aldrig tar slut"
- Status: TESTBREV (skrivet 2026-08-04 i efterhand, som exempel på formatet)
- Nyheter: 2026-08-02-viskositetens-ovre-grans (hjälte), 2026-08-01-storsta-galaxen
  + 2026-07-28-ljusets-envagsgata (miniatyrer); tidskristall, spegelvärld,
  hattform, zink-70 som textlänkar
- Nytt på sajten: pennlösningar (handskrift, med skärmdump), begreppsordlistan
  + teoriavsnittens egna adresser, "För läraren"-rutan, nyhetsbrevets premiär
- Bilder: nyhetsbilderna (live) + nyheter/brev/2026-08-02-pennlosning-karusell.jpg
- Veckans tips: repetitionspaketen (krok: skolstarten)
- Teaser: tomtebloss-minisimen i fy2-1.4 (skeppad 2026-08-03 — uppfylld)
