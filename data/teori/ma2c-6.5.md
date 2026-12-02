---
id: ma2c-6.5
title: Normalfördelning
course: Matematik nivå 2c
chapter: Statistik
chapterNumber: 6
section: '6.5'
---

# Normalfördelning

Mycket statistiskt material fördelas jämnt kring medelvärdet. En sådan
fördelning kallas **normalfördelning**. I ett normalfördelat material
fördelas värdena med samma procentsatser inom vissa givna intervall som
bygger på medelvärdet $\mu$ och standardavvikelsen $\sigma$, enligt
nedanstående normalfördelningskurva:

::: figur
<svg viewBox="4 22 286 134" width="515" height="241" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En normalfördelningskurva med markerade intervall: 34,1 procent mellan medelvärdet och en standardavvikelse åt vardera håll, 13,6 procent mellan en och två standardavvikelser och 2,3 procent utanför två standardavvikelser. Peka eller tryck på ett intervall så färgas området och den samlade andelen visas." style="overflow:visible"><style>.m65-s{cursor:pointer;outline:none}.m65-s .m65-om{fill:#8fb8d8;opacity:0;transition:opacity .18s ease}.m65-s:hover .m65-om,.m65-s:focus .m65-om{opacity:.45}.m65-s .m65-pc{transition:fill .18s ease}.m65-s:hover .m65-pc,.m65-s:focus .m65-pc{fill:#c8324a;font-weight:600}.m65-s .m65-lbl{opacity:0;transition:opacity .18s ease;pointer-events:none}.m65-s:hover .m65-lbl,.m65-s:focus .m65-lbl{opacity:1}</style><line x1="10" y1="130" x2="270" y2="130" stroke="#1f2530" stroke-width="1.4"/><polygon points="278,130 269,126 269,134" fill="#1f2530"/><path d="M 20,128.9 L 22,128.7 L 24,128.5 L 26,128.3 L 28,128 L 30,127.7 L 32,127.4 L 34,127 L 36,126.6 L 38,126.1 L 40,125.6 L 42,125 L 44,124.4 L 46,123.7 L 48,122.9 L 50,122 L 52,121.1 L 54,120.1 L 56,119 L 58,117.8 L 60,116.5 L 62,115.1 L 64,113.6 L 66,111.9 L 68,110.2 L 70,108.4 L 72,106.4 L 74,104.4 L 76,102.2 L 78,99.9 L 80,97.5 L 82,95 L 84,92.5 L 86,89.8 L 88,87 L 90,84.2 L 92,81.3 L 94,78.4 L 96,75.4 L 98,72.4 L 100,69.3 L 102,66.3 L 104,63.3 L 106,60.3 L 108,57.4 L 110,54.5 L 112,51.7 L 114,49 L 116,46.5 L 118,44 L 120,41.8 L 122,39.6 L 124,37.7 L 126,35.9 L 128,34.4 L 130,33.1 L 132,32 L 134,31.1 L 136,30.5 L 138,30.1 L 140,30 L 142,30.1 L 144,30.5 L 146,31.1 L 148,32 L 150,33.1 L 152,34.4 L 154,35.9 L 156,37.7 L 158,39.6 L 160,41.8 L 162,44 L 164,46.5 L 166,49 L 168,51.7 L 170,54.5 L 172,57.4 L 174,60.3 L 176,63.3 L 178,66.3 L 180,69.3 L 182,72.4 L 184,75.4 L 186,78.4 L 188,81.3 L 190,84.2 L 192,87 L 194,89.8 L 196,92.5 L 198,95 L 200,97.5 L 202,99.9 L 204,102.2 L 206,104.4 L 208,106.4 L 210,108.4 L 212,110.2 L 214,111.9 L 216,113.6 L 218,115.1 L 220,116.5 L 222,117.8 L 224,119 L 226,120.1 L 228,121.1 L 230,122 L 232,122.9 L 234,123.7 L 236,124.4 L 238,125 L 240,125.6 L 242,126.1 L 244,126.6 L 246,127 L 248,127.4 L 250,127.7 L 252,128 L 254,128.3 L 256,128.5 L 258,128.7 L 260,128.9" fill="none" stroke="#1f2530" stroke-width="1.8"/><line x1="60" y1="116.5" x2="60" y2="130" stroke="#1f2530" stroke-width="1"/><line x1="100" y1="69.4" x2="100" y2="130" stroke="#1f2530" stroke-width="1"/><line x1="140" y1="30" x2="140" y2="130" stroke="#1f2530" stroke-width="1"/><line x1="180" y1="69.4" x2="180" y2="130" stroke="#1f2530" stroke-width="1"/><line x1="220" y1="116.5" x2="220" y2="130" stroke="#1f2530" stroke-width="1"/><g class="m65-s" tabindex="0"><rect x="20" y="28" width="40" height="102" fill="transparent"/><polygon class="m65-om" points="20,130 20,128.9 30,127.7 40,125.6 50,122 60,116.5 60,130"/><text class="m65-pc" x="34" y="110" font-size="9" text-anchor="middle" fill="#1f2530">2,3 %</text><g class="m65-lbl"><rect x="4" y="30" width="112" height="15" rx="4" fill="#f3eee4"/><text x="60" y="41" font-size="10" text-anchor="middle" fill="#1f2530">Utanför <tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>: 4,6 %</text></g></g><g class="m65-s" tabindex="0"><rect x="60" y="28" width="40" height="102" fill="transparent"/><polygon class="m65-om" points="60,130 60,116.5 70,108.4 80,97.5 90,84.2 100,69.4 100,130"/><text class="m65-pc" x="80" y="124" font-size="9" text-anchor="middle" fill="#1f2530">13,6 %</text><g class="m65-lbl"><rect x="8" y="30" width="108" height="15" rx="4" fill="#f3eee4"/><text x="62" y="41" font-size="10" text-anchor="middle" fill="#1f2530">Inom <tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>: 95,4 %</text></g></g><g class="m65-s" tabindex="0"><rect x="100" y="28" width="40" height="102" fill="transparent"/><polygon class="m65-om" points="100,130 100,69.4 110,54.5 120,41.8 130,33.1 140,30 140,130"/><text class="m65-pc" x="120" y="84" font-size="10" text-anchor="middle" fill="#1f2530">34,1 %</text><g class="m65-lbl"><rect x="16" y="30" width="100" height="15" rx="4" fill="#f3eee4"/><text x="66" y="41" font-size="10" text-anchor="middle" fill="#1f2530">Inom <tspan font-style="italic">μ</tspan> ± <tspan font-style="italic">σ</tspan>: 68,2 %</text></g></g><g class="m65-s" tabindex="0"><rect x="140" y="28" width="40" height="102" fill="transparent"/><polygon class="m65-om" points="140,130 140,30 150,33.1 160,41.8 170,54.5 180,69.4 180,130"/><text class="m65-pc" x="160" y="84" font-size="10" text-anchor="middle" fill="#1f2530">34,1 %</text><g class="m65-lbl"><rect x="164" y="30" width="100" height="15" rx="4" fill="#f3eee4"/><text x="214" y="41" font-size="10" text-anchor="middle" fill="#1f2530">Inom <tspan font-style="italic">μ</tspan> ± <tspan font-style="italic">σ</tspan>: 68,2 %</text></g></g><g class="m65-s" tabindex="0"><rect x="180" y="28" width="40" height="102" fill="transparent"/><polygon class="m65-om" points="180,130 180,69.4 190,84.2 200,97.5 210,108.4 220,116.5 220,130"/><text class="m65-pc" x="200" y="124" font-size="9" text-anchor="middle" fill="#1f2530">13,6 %</text><g class="m65-lbl"><rect x="164" y="30" width="108" height="15" rx="4" fill="#f3eee4"/><text x="218" y="41" font-size="10" text-anchor="middle" fill="#1f2530">Inom <tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>: 95,4 %</text></g></g><g class="m65-s" tabindex="0"><rect x="220" y="28" width="40" height="102" fill="transparent"/><polygon class="m65-om" points="220,130 220,116.5 230,122 240,125.6 250,127.7 260,128.9 260,130"/><text class="m65-pc" x="246" y="110" font-size="9" text-anchor="middle" fill="#1f2530">2,3 %</text><g class="m65-lbl"><rect x="164" y="30" width="112" height="15" rx="4" fill="#f3eee4"/><text x="220" y="41" font-size="10" text-anchor="middle" fill="#1f2530">Utanför <tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>: 4,6 %</text></g></g><text x="60" y="146" font-size="10" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> − 2<tspan font-style="italic">σ</tspan></text><text x="100" y="146" font-size="10" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> − <tspan font-style="italic">σ</tspan></text><text x="140" y="146" font-size="10" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan></text><text x="180" y="146" font-size="10" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> + <tspan font-style="italic">σ</tspan></text><text x="220" y="146" font-size="10" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> + 2<tspan font-style="italic">σ</tspan></text></svg>

Peka eller tryck på ett intervall så färgas området och den samlade
andelen visas.
:::

där $\mu$ = medelvärde och $\sigma$ = standardavvikelse.

::: demo "Testa själv: Galtonbrädan"
Varför fördelar sig så mycket på just det här sättet? Det går att se med en
**Galtonbräda**, som den brittiske forskaren Francis Galton konstruerade på
1870-talet. Kulor släpps ned genom rader av stift. Vid varje stift studsar
kulan åt vänster eller höger med lika stor sannolikhet, helt slumpmässigt.
Antalet steg åt höger avgör i vilket fack kulan hamnar.

En enskild kula kan hamna nästan var som helst, men när många kulor har
fallit bildar de tillsammans en klockform. Kryssa i *Visa
normalfördelningskurva* så ritas kurvan på glaset. Fastän varje kula bara
studsar slumpmässigt följer helheten normalfördelningskurvan. När många små
slumpmässiga bidrag läggs ihop blir resultatet normalfördelat, och därför är
till exempel människors längd ungefär normalfördelad.

Kryssa i *Visa 68–95-regeln* för att pröva procentsatserna i figuren ovan.
Med många kulor hamnar ungefär två tredjedelar av kulorna inom en
standardavvikelse från medelvärdet och ungefär 95 % inom två, nära
procentsatserna i normalfördelningskurvan. Helt exakt blir det inte,
eftersom brädan bara har ett begränsat antal rader.

::: minisim
typ: galton
:::
:::

Om man ska bestämma andelar som inte ligger vid jämna
standardavvikelser får man ta hjälp av digitala verktyg, till exempel
Geogebra eller Fysiklabbets
[sannolikhetskalkylator](sannolikhetskalkylator.html), där decimaltal
skrivs med kommatecken och frågan ställs i ord.

För att beräkna procentsatser vid normalfördelningar i Geogebra klickar
vi på knappen "Växla till sannolikhetskalkylator", fyller i medelvärde
($\mu$) och standardavvikelse ($\sigma$), klickar på den knapp som
motsvarar det intervall vi är intresserade av och fyller i värdena.

| Intervalltyp | Exempelformulering |
| --- | --- |
| Öppet åt vänster | "Hur många procent är mindre än $x$?" |
| Intervall | "Hur många procent ligger mellan $x$ och $y$?" |
| Intervallkomplement | "Hur många procent är mindre än $x$ eller större än $y$?" |
| Öppet åt höger | "Hur många procent är större än $x$?" |

Hur hög normalfördelningskurvan blir beror på spridningen. Vid liten
spridning ligger värdena samlade och kurvan blir högre och smalare. Vid
stor spridning ligger värdena mer utspridda och kurvan blir lägre och
bredare.

::: figur
<svg viewBox="8 22 280 136" width="504" height="245" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre normalfördelningskurvor med samma medelvärde: en hög och smal grön kurva med liten spridning, en blå mellankurva och en låg och bred röd kurva med stor spridning."><line x1="14" y1="140" x2="272" y2="140" stroke="#1f2530" stroke-width="1.4"/><polygon points="280,140 271,136 271,144" fill="#1f2530"/><path d="M 75,139.3 L 77,139.1 L 79,138.8 L 81,138.4 L 83,137.9 L 85,137.3 L 87,136.6 L 89,135.7 L 91,134.6 L 93,133.3 L 95,131.7 L 97,129.8 L 99,127.6 L 101,125.1 L 103,122.2 L 105,118.9 L 107,115.3 L 109,111.2 L 111,106.7 L 113,101.8 L 115,96.6 L 117,91.1 L 119,85.3 L 121,79.3 L 123,73.3 L 125,67.2 L 127,61.3 L 129,55.6 L 131,50.2 L 133,45.2 L 135,40.8 L 137,37 L 139,34 L 141,31.8 L 143,30.5 L 145,30 L 147,30.5 L 149,31.8 L 151,34 L 153,37 L 155,40.8 L 157,45.2 L 159,50.2 L 161,55.6 L 163,61.3 L 165,67.2 L 167,73.3 L 169,79.3 L 171,85.3 L 173,91.1 L 175,96.6 L 177,101.8 L 179,106.7 L 181,111.2 L 183,115.3 L 185,118.9 L 187,122.2 L 189,125.1 L 191,127.6 L 193,129.8 L 195,131.7 L 197,133.3 L 199,134.6 L 201,135.7 L 203,136.6 L 205,137.3 L 207,137.9 L 209,138.4 L 211,138.8 L 213,139.1 L 215,139.3" fill="none" stroke="#4a7d3a" stroke-width="1.8"/><path d="M 33,139.6 L 35,139.5 L 37,139.4 L 39,139.3 L 41,139.2 L 43,139 L 45,138.8 L 47,138.6 L 49,138.4 L 51,138.1 L 53,137.8 L 55,137.5 L 57,137.1 L 59,136.6 L 61,136.1 L 63,135.6 L 65,134.9 L 67,134.2 L 69,133.5 L 71,132.6 L 73,131.7 L 75,130.6 L 77,129.5 L 79,128.3 L 81,127 L 83,125.6 L 85,124.1 L 87,122.5 L 89,120.8 L 91,119 L 93,117.1 L 95,115.1 L 97,113 L 99,110.8 L 101,108.6 L 103,106.3 L 105,104 L 107,101.6 L 109,99.3 L 111,96.9 L 113,94.5 L 115,92.1 L 117,89.8 L 119,87.5 L 121,85.3 L 123,83.3 L 125,81.3 L 127,79.4 L 129,77.7 L 131,76.2 L 133,74.8 L 135,73.6 L 137,72.6 L 139,71.9 L 141,71.3 L 143,71 L 145,70.9 L 147,71 L 149,71.3 L 151,71.9 L 153,72.6 L 155,73.6 L 157,74.8 L 159,76.2 L 161,77.7 L 163,79.4 L 165,81.3 L 167,83.3 L 169,85.3 L 171,87.5 L 173,89.8 L 175,92.1 L 177,94.5 L 179,96.9 L 181,99.3 L 183,101.6 L 185,104 L 187,106.3 L 189,108.6 L 191,110.8 L 193,113 L 195,115.1 L 197,117.1 L 199,119 L 201,120.8 L 203,122.5 L 205,124.1 L 207,125.6 L 209,127 L 211,128.3 L 213,129.5 L 215,130.6 L 217,131.7 L 219,132.6 L 221,133.5 L 223,134.2 L 225,134.9 L 227,135.6 L 229,136.1 L 231,136.6 L 233,137.1 L 235,137.5 L 237,137.8 L 239,138.1 L 241,138.4 L 243,138.6 L 245,138.8 L 247,139 L 249,139.2 L 251,139.3 L 253,139.4 L 255,139.5 L 257,139.6" fill="none" stroke="#2563c9" stroke-width="1.8"/><path d="M 12,138.2 L 14,138.1 L 16,137.9 L 18,137.6 L 20,137.4 L 22,137.2 L 24,136.9 L 26,136.6 L 28,136.3 L 30,136 L 32,135.6 L 34,135.2 L 36,134.8 L 38,134.4 L 40,133.9 L 42,133.5 L 44,132.9 L 46,132.4 L 48,131.8 L 50,131.2 L 52,130.6 L 54,129.9 L 56,129.2 L 58,128.5 L 60,127.8 L 62,127 L 64,126.2 L 66,125.3 L 68,124.5 L 70,123.6 L 72,122.6 L 74,121.7 L 76,120.7 L 78,119.7 L 80,118.7 L 82,117.7 L 84,116.6 L 86,115.6 L 88,114.5 L 90,113.4 L 92,112.3 L 94,111.2 L 96,110.1 L 98,109.1 L 100,108 L 102,106.9 L 104,105.9 L 106,104.9 L 108,103.9 L 110,102.9 L 112,101.9 L 114,101 L 116,100.2 L 118,99.3 L 120,98.5 L 122,97.8 L 124,97.1 L 126,96.5 L 128,95.9 L 130,95.4 L 132,94.9 L 134,94.5 L 136,94.2 L 138,93.9 L 140,93.7 L 142,93.5 L 144,93.5 L 146,93.5 L 148,93.5 L 150,93.7 L 152,93.9 L 154,94.2 L 156,94.5 L 158,94.9 L 160,95.4 L 162,95.9 L 164,96.5 L 166,97.1 L 168,97.8 L 170,98.5 L 172,99.3 L 174,100.2 L 176,101 L 178,101.9 L 180,102.9 L 182,103.9 L 184,104.9 L 186,105.9 L 188,106.9 L 190,108 L 192,109.1 L 194,110.1 L 196,111.2 L 198,112.3 L 200,113.4 L 202,114.5 L 204,115.6 L 206,116.6 L 208,117.7 L 210,118.7 L 212,119.7 L 214,120.7 L 216,121.7 L 218,122.6 L 220,123.6 L 222,124.5 L 224,125.3 L 226,126.2 L 228,127 L 230,127.8 L 232,128.5 L 234,129.2 L 236,129.9 L 238,130.6 L 240,131.2 L 242,131.8 L 244,132.4 L 246,132.9 L 248,133.5 L 250,133.9 L 252,134.4 L 254,134.8 L 256,135.2 L 258,135.6 L 260,136 L 262,136.3 L 264,136.6 L 266,136.9 L 268,137.2 L 270,137.4 L 272,137.6 L 274,137.9 L 276,138.1" fill="none" stroke="#c8324a" stroke-width="1.8"/><line x1="145" y1="137" x2="145" y2="143" stroke="#1f2530" stroke-width="1.2"/><text x="145" y="156" font-size="10" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan></text><text x="168" y="38" font-size="10" text-anchor="start" fill="#4a7d3a">liten spridning</text><text x="196" y="82" font-size="10" text-anchor="start" fill="#2563c9">mellanstor</text><text x="228" y="112" font-size="10" text-anchor="start" fill="#c8324a">stor spridning</text></svg>
:::

::: exempel "Exempel 1 — Längden hos vuxna män (Mellan)"
hjälpmedel: utan
**Anta att längden hos vuxna män är normalfördelad med medellängden
181 cm och standardavvikelsen 8 cm.**

::: handskrift
typ: normalfordelning
:::

::: textlosning
Vi ritar en normalfördelningskurva och fyller i värdena. Rakt
under toppen skriver vi in medelvärdet 181. I nästa steg åt höger
skriver vi in "medelvärdet + en standardavvikelse", alltså
$181 + 8 = 189$. Ytterligare ett steg åt höger skriver vi in
"medelvärdet + två standardavvikelser", alltså $181 + 8 + 8 = 197$.

Ett steg åt vänster från medelvärdet skriver vi in "medelvärdet − en
standardavvikelse" = $181 - 8 = 173$. Och till sist, vid ytterligare
ett steg åt vänster skriver vi in "medelvärdet − två
standardavvikelser" = $181 - 8 - 8 = 165$. Vi markerar området mellan
173 cm och 189 cm och jämför med normalfördelningskurvan:

::: figur
<svg viewBox="6 22 280 134" width="504" height="241" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En normalfördelningskurva för mäns längder med markerat område mellan 173 och 189 centimeter, som täcker 68,2 procent."><path d="M 100,130 L 100,69.3 L 102,66.3 L 104,63.3 L 106,60.3 L 108,57.4 L 110,54.5 L 112,51.7 L 114,49 L 116,46.5 L 118,44 L 120,41.8 L 122,39.6 L 124,37.7 L 126,35.9 L 128,34.4 L 130,33.1 L 132,32 L 134,31.1 L 136,30.5 L 138,30.1 L 140,30 L 142,30.1 L 144,30.5 L 146,31.1 L 148,32 L 150,33.1 L 152,34.4 L 154,35.9 L 156,37.7 L 158,39.6 L 160,41.8 L 162,44 L 164,46.5 L 166,49 L 168,51.7 L 170,54.5 L 172,57.4 L 174,60.3 L 176,63.3 L 178,66.3 L 180,69.3 L 180,130 Z" fill="#8fb8d8" opacity="0.6"/><line x1="10" y1="130" x2="270" y2="130" stroke="#1f2530" stroke-width="1.4"/><polygon points="278,130 269,126 269,134" fill="#1f2530"/><path d="M 20,128.9 L 22,128.7 L 24,128.5 L 26,128.3 L 28,128 L 30,127.7 L 32,127.4 L 34,127 L 36,126.6 L 38,126.1 L 40,125.6 L 42,125 L 44,124.4 L 46,123.7 L 48,122.9 L 50,122 L 52,121.1 L 54,120.1 L 56,119 L 58,117.8 L 60,116.5 L 62,115.1 L 64,113.6 L 66,111.9 L 68,110.2 L 70,108.4 L 72,106.4 L 74,104.4 L 76,102.2 L 78,99.9 L 80,97.5 L 82,95 L 84,92.5 L 86,89.8 L 88,87 L 90,84.2 L 92,81.3 L 94,78.4 L 96,75.4 L 98,72.4 L 100,69.3 L 102,66.3 L 104,63.3 L 106,60.3 L 108,57.4 L 110,54.5 L 112,51.7 L 114,49 L 116,46.5 L 118,44 L 120,41.8 L 122,39.6 L 124,37.7 L 126,35.9 L 128,34.4 L 130,33.1 L 132,32 L 134,31.1 L 136,30.5 L 138,30.1 L 140,30 L 142,30.1 L 144,30.5 L 146,31.1 L 148,32 L 150,33.1 L 152,34.4 L 154,35.9 L 156,37.7 L 158,39.6 L 160,41.8 L 162,44 L 164,46.5 L 166,49 L 168,51.7 L 170,54.5 L 172,57.4 L 174,60.3 L 176,63.3 L 178,66.3 L 180,69.3 L 182,72.4 L 184,75.4 L 186,78.4 L 188,81.3 L 190,84.2 L 192,87 L 194,89.8 L 196,92.5 L 198,95 L 200,97.5 L 202,99.9 L 204,102.2 L 206,104.4 L 208,106.4 L 210,108.4 L 212,110.2 L 214,111.9 L 216,113.6 L 218,115.1 L 220,116.5 L 222,117.8 L 224,119 L 226,120.1 L 228,121.1 L 230,122 L 232,122.9 L 234,123.7 L 236,124.4 L 238,125 L 240,125.6 L 242,126.1 L 244,126.6 L 246,127 L 248,127.4 L 250,127.7 L 252,128 L 254,128.3 L 256,128.5 L 258,128.7 L 260,128.9" fill="none" stroke="#1f2530" stroke-width="1.8"/><text x="60" y="146" font-size="10" text-anchor="middle" fill="#1f2530">165</text><text x="100" y="146" font-size="10" text-anchor="middle" fill="#1f2530">173</text><text x="140" y="146" font-size="10" text-anchor="middle" fill="#1f2530">181</text><text x="180" y="146" font-size="10" text-anchor="middle" fill="#1f2530">189</text><text x="220" y="146" font-size="10" text-anchor="middle" fill="#1f2530">197</text><text x="284" y="146" font-size="10" text-anchor="end" fill="#1f2530">(cm)</text></svg>
:::

**Hur stor andel är<br>a) mellan 173 cm och 189 cm?&emsp;&emsp;b) längre än 197 cm?**

**a)** Vi ser då att mellan 173 cm och 181 cm ligger 34,1 %. Mellan 181 cm
och 189 cm ligger också 34,1 %. Mellan 173 cm och 189 cm ligger alltså

$$
34{,}1\ \% + 34{,}1\ \% = 68{,}2\ \%
$$

**Svar:** 68,2 %

**b)** Vi markerar området över 197 cm och jämför med
normalfördelningskurvan. 197 cm motsvarar "medelvärdet + två
standardavvikelser" och över detta ligger 2,3 %.

**Svar:** 2,3 %
:::
:::

::: exempel "Exempel 2 — Längden hos vuxna kvinnor (Geogebra) (Mellan)"
hjälpmedel: geogebra
**Vuxna kvinnor har medellängden 165,5 cm med standardavvikelsen
6,15 cm. Hur<br>a) stor andel av kvinnorna är mellan 160 och 170 cm?<br>b) lång ska en kvinna vara för att vara längre än 99 % av alla kvinnor?**

::: handskrift
typ: normalgeogebra
:::

::: textlosning
**a)** Vi löser uppgiften med Geogebra.

1. Klicka på knappen "Växla till sannolikhetskalkylator" i menyraden
   överst.
2. Vi skriver in medelvärdet 165,5 vid $\mu$ och standardavvikelsen
   6,15 vid $\sigma$. OBS! Tänk på att decimaltal skrivs med punkt i
   stället för komma: 165,5 → 165.5.
3. Vi har nu ett "slutet intervall" mellan 160 till 170 cm som vi
   skriver in i fälten: $P(160 \leq X \leq 170) = 0{,}582\ldots$

Vi ser att andelen är ca 0,58 = 58 %, samtidigt som området markeras i
normalfördelningskurvan.

Lämplig redovisning: "$\mu = 165{,}5$ och $\sigma = 6{,}15$ i GG
[Geogebra] med intervallet $160 \leq x \leq 170$ ger 58 %."

**Svar:** 58 %

**b)** Vi skriver in medelvärde och standardavvikelse precis som i
a-uppgiften. Vi vill ta reda på vilken längd 99 % är MINDRE ÄN. Då har
vi ett så kallat "halvöppet intervall" som ska vara mindre än ett visst
värde — vi klickar på knappen "öppet åt vänster".

Vilket värdet är vet vi inte, men vi vill att andelen ska vara
99 % = 0,99. Vi skriver in 0,99 i fältet för andel:
$P(X \leq 179{,}807\ldots) = 0{,}99$.

Vi ser att längden där detta gäller är ca 180 cm.

Lämplig redovisning: "$\mu = 165{,}5$ och $\sigma = 6{,}15$ i GG med
andelen 0,99 som undre gräns ger 180 cm."

**Svar:** 180 cm
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Normalfördelning"
- **Normalfördelning:** värdena fördelas jämnt och symmetriskt kring medelvärdet.
- Kurvan bestäms helt av medelvärdet $\mu$ och standardavvikelsen $\sigma$.
- Liten spridning ger hög och smal kurva, stor spridning ger låg och bred kurva. Arean under kurvan är alltid densamma.
:::

::: sampunkt "Procentsatserna"
- Mellan $\mu$ och $\mu \pm \sigma$: 34,1 % åt vardera hållet.
- Mellan $\mu \pm \sigma$ och $\mu \pm 2\sigma$: 13,6 % åt vardera hållet.
- Utanför $\mu \pm 2\sigma$: 2,3 % åt vardera hållet.
- Inom en standardavvikelse ligger alltså 68,2 % av värdena.
:::

::: figur
<svg viewBox="0 10 420 142" width="614" height="208" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En normalfordelningskurva. Mellan my och my plus eller minus sigma ligger 34,1 procent at vardera hallet, mellan sigma och 2 sigma 13,6 procent och utanfor 2 sigma 2,3 procent at vardera hallet."><polygon points="150,63.3 152,61.1 154,58.8 156,56.6 158,54.4 160,52.3 162,50.1 164,48 166,45.9 168,43.9 170,41.9 172,40 174,38.1 176,36.3 178,34.6 180,32.9 182,31.3 184,29.9 186,28.5 188,27.2 190,25.9 192,24.8 194,23.8 196,23 198,22.2 200,21.5 202,21 204,20.5 206,20.2 208,20.1 210,20 212,20.1 214,20.2 216,20.5 218,21 220,21.5 222,22.2 224,23 226,23.8 228,24.8 230,25.9 232,27.2 234,28.5 236,29.9 238,31.3 240,32.9 242,34.6 244,36.3 246,38.1 248,40 250,41.9 252,43.9 254,45.9 256,48 258,50.1 260,52.3 262,54.4 264,56.6 266,58.8 268,61.1 270,63.3 270,130 150,130" fill="#2563c9" fill-opacity="0.3" stroke="none"/><polygon points="90,115.1 92,114.1 94,113 96,111.9 98,110.7 100,109.5 102,108.2 104,106.9 106,105.5 108,104.1 110,102.6 112,101 114,99.4 116,97.8 118,96 120,94.3 122,92.5 124,90.6 126,88.7 128,86.8 130,84.8 132,82.7 134,80.7 136,78.6 138,76.5 140,74.3 142,72.1 144,69.9 146,67.7 148,65.5 150,63.3 150,130 90,130" fill="#2563c9" fill-opacity="0.17" stroke="none"/><polygon points="270,63.3 272,65.5 274,67.7 276,69.9 278,72.1 280,74.3 282,76.5 284,78.6 286,80.7 288,82.7 290,84.8 292,86.8 294,88.7 296,90.6 298,92.5 300,94.3 302,96 304,97.8 306,99.4 308,101 310,102.6 312,104.1 314,105.5 316,106.9 318,108.2 320,109.5 322,110.7 324,111.9 326,113 328,114.1 330,115.1 330,130 270,130" fill="#2563c9" fill-opacity="0.17" stroke="none"/><polygon points="12,129.5 14,129.5 16,129.4 18,129.3 20,129.3 22,129.2 24,129.1 26,129 28,128.9 30,128.8 32,128.7 34,128.5 36,128.4 38,128.2 40,128 42,127.8 44,127.6 46,127.4 48,127.1 50,126.9 52,126.6 54,126.3 56,125.9 58,125.6 60,125.2 62,124.7 64,124.3 66,123.8 68,123.3 70,122.8 72,122.2 74,121.6 76,120.9 78,120.2 80,119.5 82,118.7 84,117.9 86,117 88,116.1 90,115.1 90,130 12,130" fill="#2563c9" fill-opacity="0.07" stroke="none"/><polygon points="330,115.1 332,116.1 334,117 336,117.9 338,118.7 340,119.5 342,120.2 344,120.9 346,121.6 348,122.2 350,122.8 352,123.3 354,123.8 356,124.3 358,124.7 360,125.2 362,125.6 364,125.9 366,126.3 368,126.6 370,126.9 372,127.1 374,127.4 376,127.6 378,127.8 380,128 382,128.2 384,128.4 386,128.5 388,128.7 390,128.8 392,128.9 394,129 396,129.1 398,129.2 400,129.3 402,129.3 404,129.4 406,129.5 408,129.5 408,130 330,130" fill="#2563c9" fill-opacity="0.07" stroke="none"/><line x1="90" y1="130" x2="90" y2="115.1" stroke="#1f2530" stroke-width="1.1"/><line x1="150" y1="130" x2="150" y2="63.3" stroke="#1f2530" stroke-width="1.1"/><line x1="210" y1="130" x2="210" y2="20" stroke="#1f2530" stroke-width="1.1"/><line x1="270" y1="130" x2="270" y2="63.3" stroke="#1f2530" stroke-width="1.1"/><line x1="330" y1="130" x2="330" y2="115.1" stroke="#1f2530" stroke-width="1.1"/><polyline points="12,129.5 14,129.5 16,129.4 17.9,129.3 19.9,129.3 21.9,129.2 23.9,129.1 25.9,129 27.8,128.9 29.8,128.8 31.8,128.7 33.8,128.5 35.8,128.4 37.7,128.2 39.7,128 41.7,127.8 43.7,127.6 45.7,127.4 47.6,127.2 49.6,126.9 51.6,126.6 53.6,126.3 55.6,126 57.5,125.6 59.5,125.3 61.5,124.9 63.5,124.4 65.5,124 67.4,123.5 69.4,122.9 71.4,122.4 73.4,121.8 75.4,121.1 77.3,120.5 79.3,119.7 81.3,119 83.3,118.2 85.3,117.3 87.2,116.4 89.2,115.5 91.2,114.5 93.2,113.5 95.2,112.4 97.1,111.2 99.1,110.1 101.1,108.8 103.1,107.5 105.1,106.2 107,104.8 109,103.3 111,101.8 113,100.2 115,98.6 116.9,97 118.9,95.2 120.9,93.5 122.9,91.7 124.9,89.8 126.8,87.9 128.8,86 130.8,84 132.8,81.9 134.8,79.9 136.7,77.8 138.7,75.7 140.7,73.5 142.7,71.4 144.7,69.2 146.6,67 148.6,64.8 150.6,62.6 152.6,60.4 154.6,58.2 156.5,56 158.5,53.9 160.5,51.7 162.5,49.6 164.5,47.5 166.4,45.5 168.4,43.5 170.4,41.5 172.4,39.6 174.4,37.8 176.3,36 178.3,34.3 180.3,32.7 182.3,31.1 184.3,29.7 186.2,28.3 188.2,27 190.2,25.8 192.2,24.7 194.2,23.8 196.1,22.9 198.1,22.1 200.1,21.5 202.1,21 204.1,20.5 206,20.2 208,20.1 210,20 212,20.1 214,20.2 215.9,20.5 217.9,21 219.9,21.5 221.9,22.1 223.9,22.9 225.8,23.8 227.8,24.7 229.8,25.8 231.8,27 233.8,28.3 235.7,29.7 237.7,31.1 239.7,32.7 241.7,34.3 243.7,36 245.6,37.8 247.6,39.6 249.6,41.5 251.6,43.5 253.6,45.5 255.5,47.5 257.5,49.6 259.5,51.7 261.5,53.9 263.5,56 265.4,58.2 267.4,60.4 269.4,62.6 271.4,64.8 273.4,67 275.3,69.2 277.3,71.4 279.3,73.5 281.3,75.7 283.3,77.8 285.2,79.9 287.2,81.9 289.2,84 291.2,86 293.2,87.9 295.1,89.8 297.1,91.7 299.1,93.5 301.1,95.2 303.1,97 305,98.6 307,100.2 309,101.8 311,103.3 313,104.8 314.9,106.2 316.9,107.5 318.9,108.8 320.9,110.1 322.9,111.2 324.8,112.4 326.8,113.5 328.8,114.5 330.8,115.5 332.8,116.4 334.7,117.3 336.7,118.2 338.7,119 340.7,119.7 342.7,120.5 344.6,121.1 346.6,121.8 348.6,122.4 350.6,122.9 352.6,123.5 354.5,124 356.5,124.4 358.5,124.9 360.5,125.3 362.5,125.6 364.4,126 366.4,126.3 368.4,126.6 370.4,126.9 372.4,127.2 374.3,127.4 376.3,127.6 378.3,127.8 380.3,128 382.3,128.2 384.2,128.4 386.2,128.5 388.2,128.7 390.2,128.8 392.2,128.9 394.1,129 396.1,129.1 398.1,129.2 400.1,129.3 402.1,129.3 404,129.4 406,129.5 408,129.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="6" y1="130" x2="414" y2="130" stroke="#1f2530" stroke-width="1.6"/><text x="180" y="69.5" font-size="13" text-anchor="middle" fill="#1f2530">34,1 %</text><text x="240" y="69.5" font-size="13" text-anchor="middle" fill="#1f2530">34,1 %</text><text x="123" y="123.6" font-size="13" text-anchor="middle" fill="#1f2530">13,6 %</text><text x="297" y="123.6" font-size="13" text-anchor="middle" fill="#1f2530">13,6 %</text><text x="42" y="118.8" font-size="13" text-anchor="middle" fill="#1f2530">2,3 %</text><text x="378" y="118.8" font-size="13" text-anchor="middle" fill="#1f2530">2,3 %</text><text x="90" y="147" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> − 2<tspan font-style="italic">σ</tspan></text><text x="150" y="147" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> − <tspan font-style="italic">σ</tspan></text><text x="210" y="147" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan></text><text x="270" y="147" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> + <tspan font-style="italic">σ</tspan></text><text x="330" y="147" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> + 2<tspan font-style="italic">σ</tspan></text></svg>
:::

::: sampunkt "Arbetsgång för hand"
1. Rita kurvan och skriv $\mu$ rakt under toppen.
2. Fyll i $\mu \pm \sigma$ och $\mu \pm 2\sigma$ stegvis åt båda håll.
3. Markera det efterfrågade området och addera procentsatserna.
- Med $\mu = 181$ och $\sigma = 8$ ligger 68,2 % mellan 173 och 189, och 2,3 % över 197.
:::

::: sampunkt "Sannolikhetskalkylatorn"
- Ojämna gränser kräver digitalt verktyg: knappen "Växla till sannolikhetskalkylator".
- Fyll i $\mu$ och $\sigma$, välj intervalltyp och skriv in gränserna. Decimaltal med punkt.
- Fyra intervalltyper: öppet åt vänster, slutet intervall, intervallkomplement och öppet åt höger.
- Söks en **gräns** i stället för en andel skrivs andelen in, till exempel 0,99 för att hitta längden som 99 % ligger under.
- Redovisa alltid vilka värden du matat in och vilket intervall du valt.
:::

:::
