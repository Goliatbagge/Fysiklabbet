---
id: ma2a-5.S
title: Sammanfattning
course: Matematik nivå 2a
chapter: Statistik
chapterNumber: 5
section: '5.S'
---

# Sammanfattning: Statistik

Kapitlet började med att beskriva en datamängd med ett enda tal, ett
lägesmått. Sedan beskrev vi hur utspridda värdena är, med variationsbredd,
kvartiler, lådagram och standardavvikelse. Med medelvärdet och
standardavvikelsen kunde vi räkna på normalfördelade material. Till sist
använde vi kunskaperna för att granska statistik som andra har gjort.

## Begrepp att kunna

- **lägesmått**: medelvärde, median och typvärde.
- **extremvärde**: ett värde som avviker mycket från de andra.
- **spridningsmått**: variationsbredd, kvartilavstånd och
  standardavvikelse.
- **kvartiler**: $Q_1$, medianen och $Q_3$ delar värdena i fyra lika stora
  delar.
- **percentil**: den 90:e percentilen är det värde som 90 % av värdena är
  lägre än.
- **lådagram**: ritas ur lägsta värdet, $Q_1$, medianen, $Q_3$ och högsta
  värdet.
- **standardavvikelse**: hur mycket värdena i genomsnitt avviker från
  medelvärdet. $\sigma$ vid totalundersökning, $s$ vid stickprov.
- **normalfördelning**: klockformad och symmetrisk kring medelvärdet $\mu$.
- **population** och **stickprov**: hela gruppen, och den del av den som
  undersöks.

## Formler och regler

::: formel "Kapitlets formler"
**Lägesmått och spridningsmått**

$$
\bar{x} = \dfrac{\text{summan av alla värden}}{\text{antalet värden}}
$$

$$
\text{variationsbredd} = \text{högsta värdet} - \text{lägsta värdet}
$$

$$
\text{kvartilavstånd} = Q_3 - Q_1
$$

**Normalfördelning**

::: figur
<svg viewBox="4 22 286 134" width="515" height="241" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En normalfördelningskurva med markerade intervall: 34,1 procent mellan medelvärdet och en standardavvikelse åt vardera håll, 13,6 procent mellan en och två standardavvikelser och 2,3 procent utanför två standardavvikelser. Peka eller tryck på ett intervall så färgas området och den samlade andelen visas." style="overflow:visible"><style>.m65-s{cursor:pointer;outline:none}.m65-s .m65-om{fill:#8fb8d8;opacity:0;transition:opacity .18s ease}.m65-s:hover .m65-om,.m65-s:focus .m65-om{opacity:.45}.m65-s .m65-pc{transition:fill .18s ease}.m65-s:hover .m65-pc,.m65-s:focus .m65-pc{fill:#c8324a;font-weight:600}.m65-s .m65-lbl{opacity:0;transition:opacity .18s ease;pointer-events:none}.m65-s:hover .m65-lbl,.m65-s:focus .m65-lbl{opacity:1}</style><line x1="10" y1="130" x2="270" y2="130" stroke="#1f2530" stroke-width="1.4"/><polygon points="278,130 269,126 269,134" fill="#1f2530"/><path d="M 20,128.9 L 22,128.7 L 24,128.5 L 26,128.3 L 28,128 L 30,127.7 L 32,127.4 L 34,127 L 36,126.6 L 38,126.1 L 40,125.6 L 42,125 L 44,124.4 L 46,123.7 L 48,122.9 L 50,122 L 52,121.1 L 54,120.1 L 56,119 L 58,117.8 L 60,116.5 L 62,115.1 L 64,113.6 L 66,111.9 L 68,110.2 L 70,108.4 L 72,106.4 L 74,104.4 L 76,102.2 L 78,99.9 L 80,97.5 L 82,95 L 84,92.5 L 86,89.8 L 88,87 L 90,84.2 L 92,81.3 L 94,78.4 L 96,75.4 L 98,72.4 L 100,69.3 L 102,66.3 L 104,63.3 L 106,60.3 L 108,57.4 L 110,54.5 L 112,51.7 L 114,49 L 116,46.5 L 118,44 L 120,41.8 L 122,39.6 L 124,37.7 L 126,35.9 L 128,34.4 L 130,33.1 L 132,32 L 134,31.1 L 136,30.5 L 138,30.1 L 140,30 L 142,30.1 L 144,30.5 L 146,31.1 L 148,32 L 150,33.1 L 152,34.4 L 154,35.9 L 156,37.7 L 158,39.6 L 160,41.8 L 162,44 L 164,46.5 L 166,49 L 168,51.7 L 170,54.5 L 172,57.4 L 174,60.3 L 176,63.3 L 178,66.3 L 180,69.3 L 182,72.4 L 184,75.4 L 186,78.4 L 188,81.3 L 190,84.2 L 192,87 L 194,89.8 L 196,92.5 L 198,95 L 200,97.5 L 202,99.9 L 204,102.2 L 206,104.4 L 208,106.4 L 210,108.4 L 212,110.2 L 214,111.9 L 216,113.6 L 218,115.1 L 220,116.5 L 222,117.8 L 224,119 L 226,120.1 L 228,121.1 L 230,122 L 232,122.9 L 234,123.7 L 236,124.4 L 238,125 L 240,125.6 L 242,126.1 L 244,126.6 L 246,127 L 248,127.4 L 250,127.7 L 252,128 L 254,128.3 L 256,128.5 L 258,128.7 L 260,128.9" fill="none" stroke="#1f2530" stroke-width="1.8"/><line x1="60" y1="116.5" x2="60" y2="130" stroke="#1f2530" stroke-width="1"/><line x1="100" y1="69.4" x2="100" y2="130" stroke="#1f2530" stroke-width="1"/><line x1="140" y1="30" x2="140" y2="130" stroke="#1f2530" stroke-width="1"/><line x1="180" y1="69.4" x2="180" y2="130" stroke="#1f2530" stroke-width="1"/><line x1="220" y1="116.5" x2="220" y2="130" stroke="#1f2530" stroke-width="1"/><g class="m65-s" tabindex="0"><rect x="20" y="28" width="40" height="102" fill="transparent"/><polygon class="m65-om" points="20,130 20,128.9 30,127.7 40,125.6 50,122 60,116.5 60,130"/><text class="m65-pc" x="34" y="110" font-size="9" text-anchor="middle" fill="#1f2530">2,3 %</text><g class="m65-lbl"><rect x="4" y="30" width="112" height="15" rx="4" fill="#f3eee4"/><text x="60" y="41" font-size="10" text-anchor="middle" fill="#1f2530">Utanför <tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>: 4,6 %</text></g></g><g class="m65-s" tabindex="0"><rect x="60" y="28" width="40" height="102" fill="transparent"/><polygon class="m65-om" points="60,130 60,116.5 70,108.4 80,97.5 90,84.2 100,69.4 100,130"/><text class="m65-pc" x="80" y="124" font-size="9" text-anchor="middle" fill="#1f2530">13,6 %</text><g class="m65-lbl"><rect x="8" y="30" width="108" height="15" rx="4" fill="#f3eee4"/><text x="62" y="41" font-size="10" text-anchor="middle" fill="#1f2530">Inom <tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>: 95,4 %</text></g></g><g class="m65-s" tabindex="0"><rect x="100" y="28" width="40" height="102" fill="transparent"/><polygon class="m65-om" points="100,130 100,69.4 110,54.5 120,41.8 130,33.1 140,30 140,130"/><text class="m65-pc" x="120" y="84" font-size="10" text-anchor="middle" fill="#1f2530">34,1 %</text><g class="m65-lbl"><rect x="16" y="30" width="100" height="15" rx="4" fill="#f3eee4"/><text x="66" y="41" font-size="10" text-anchor="middle" fill="#1f2530">Inom <tspan font-style="italic">μ</tspan> ± <tspan font-style="italic">σ</tspan>: 68,2 %</text></g></g><g class="m65-s" tabindex="0"><rect x="140" y="28" width="40" height="102" fill="transparent"/><polygon class="m65-om" points="140,130 140,30 150,33.1 160,41.8 170,54.5 180,69.4 180,130"/><text class="m65-pc" x="160" y="84" font-size="10" text-anchor="middle" fill="#1f2530">34,1 %</text><g class="m65-lbl"><rect x="164" y="30" width="100" height="15" rx="4" fill="#f3eee4"/><text x="214" y="41" font-size="10" text-anchor="middle" fill="#1f2530">Inom <tspan font-style="italic">μ</tspan> ± <tspan font-style="italic">σ</tspan>: 68,2 %</text></g></g><g class="m65-s" tabindex="0"><rect x="180" y="28" width="40" height="102" fill="transparent"/><polygon class="m65-om" points="180,130 180,69.4 190,84.2 200,97.5 210,108.4 220,116.5 220,130"/><text class="m65-pc" x="200" y="124" font-size="9" text-anchor="middle" fill="#1f2530">13,6 %</text><g class="m65-lbl"><rect x="164" y="30" width="108" height="15" rx="4" fill="#f3eee4"/><text x="218" y="41" font-size="10" text-anchor="middle" fill="#1f2530">Inom <tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>: 95,4 %</text></g></g><g class="m65-s" tabindex="0"><rect x="220" y="28" width="40" height="102" fill="transparent"/><polygon class="m65-om" points="220,130 220,116.5 230,122 240,125.6 250,127.7 260,128.9 260,130"/><text class="m65-pc" x="246" y="110" font-size="9" text-anchor="middle" fill="#1f2530">2,3 %</text><g class="m65-lbl"><rect x="164" y="30" width="112" height="15" rx="4" fill="#f3eee4"/><text x="220" y="41" font-size="10" text-anchor="middle" fill="#1f2530">Utanför <tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>: 4,6 %</text></g></g><text x="60" y="146" font-size="10" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> − 2<tspan font-style="italic">σ</tspan></text><text x="100" y="146" font-size="10" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> − <tspan font-style="italic">σ</tspan></text><text x="140" y="146" font-size="10" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan></text><text x="180" y="146" font-size="10" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> + <tspan font-style="italic">σ</tspan></text><text x="220" y="146" font-size="10" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> + 2<tspan font-style="italic">σ</tspan></text></svg>

Peka eller tryck på ett intervall så färgas området och den samlade
andelen visas.
:::
:::

## Viktiga samband och metoder

- **Medianen** kräver att värdena står i storleksordning. Är antalet
  jämnt är medianen medelvärdet av de två mittersta.
- Ett extremvärde drar iväg medelvärdet och variationsbredden, men
  påverkar knappt medianen och kvartilavståndet.
- Är medelvärdet känt går det att räkna baklänges:
  summan = medelvärdet · antalet.
- Varje del i ett lådagram rymmer 25 % av värdena. En lång del betyder att
  värdena är utspridda, inte att de är fler.
- Standardavvikelsen tas fram med ett digitalt verktyg. Minst
  standardavvikelse betyder jämnast värden.
- I en normalfördelning: skriv $\mu$ under toppen, gå ett $\sigma$ i taget
  åt båda hållen och lägg ihop andelarna.
- Låg och bred kurva betyder stor standardavvikelse, hög och smal kurva
  liten.
- Granska statistik: urvalet, lägesmåttet, spridningen, procent av vad,
  och var axlarna börjar.

## Inför provet

- Kan du bestämma medelvärde, median och typvärde, också ur en
  frekvenstabell, och välja det lägesmått som passar?
- Kan du hitta ett okänt värde när medelvärdet, medianen eller
  variationsbredden är given?
- Kan du bestämma kvartiler, och läsa av och jämföra lådagram?
- Kan du förklara vad en percentil betyder?
- Kan du bestämma standardavvikelsen med GeoGebra och välja mellan
  $\sigma$ och $s$?
- Kan du räkna ut andelar i en normalfördelning, både med procentsatserna
  och med sannolikhetskalkylatorn?
- Kan du läsa av medelvärdet och jämföra spridningen i två
  normalfördelningskurvor?
- Kan du förklara varför ett diagram eller ett påstående med procent är
  missvisande?
