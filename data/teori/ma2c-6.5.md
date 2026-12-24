---
id: ma2c-6.5
title: Normalfördelning
course: Matematik nivå 2c
chapter: Statistik
chapterNumber: 6
section: '6.5'
---

# Normalfördelning

Mät längden hos många vuxna kvinnor. De flesta är ungefär medellånga, och
ju längre bort från medelvärdet man kommer, desto färre är det. Det är
dessutom lika vanligt att vara 10 cm längre än medelvärdet som 10 cm
kortare. Mycket statistiskt material ser ut så här. Det kallas
**normalfördelat**, och kurvan som beskriver det heter
**normalfördelningskurva**.

Kurvan bestäms av medelvärdet $\mu$ och standardavvikelsen $\sigma$. Arean
under kurvan mellan två värden visar hur stor andel av materialet som ligger
där, och hela arean är 100 %. I alla normalfördelade material gäller samma
procentsatser:

::: figur
<svg viewBox="0 10 266.6 144" width="352" height="190" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En normalfördelningskurva med markerade intervall: 34,1 procent mellan medelvärdet och en standardavvikelse åt vardera hållet, 13,6 procent mellan en och två standardavvikelser åt vardera hållet och 2,3 procent bortom två standardavvikelser åt vardera hållet."><style>.m65-s{cursor:pointer;outline:none}.m65-s .m65-om,.m65-s .m65-lbl{opacity:0;transition:opacity .18s ease;pointer-events:none}.m65-s:hover .m65-om,.m65-s:focus .m65-om{opacity:.5}.m65-s:hover .m65-lbl,.m65-s:focus .m65-lbl{opacity:1}.m65-s:hover .m65-pc,.m65-s:focus .m65-pc{font-weight:600}</style><line x1="2" y1="132" x2="256.6" y2="132" stroke="#1f2530" stroke-width="1.4"/><polygon points="264.6,132 255.60000000000002,128 255.60000000000002,136" fill="#1f2530"/><path d="M 6,125.5 L 8,124.9 L 10,124.2 L 12,123.5 L 14,122.7 L 16,121.9 L 18,121 L 20,120 L 22,119 L 24,117.9 L 26,116.8 L 28,115.6 L 30,114.3 L 32,112.9 L 34,111.5 L 36,110 L 38,108.4 L 40,106.7 L 42,105 L 44,103.2 L 46,101.3 L 48,99.3 L 50,97.3 L 52,95.2 L 54,93 L 56,90.8 L 58,88.5 L 60,86.1 L 62,83.7 L 64,81.2 L 66,78.6 L 68,76.1 L 70,73.4 L 72,70.8 L 74,68.1 L 76,65.4 L 78,62.7 L 80,60 L 82,57.3 L 84,54.6 L 86,52 L 88,49.3 L 90,46.7 L 92,44.2 L 94,41.7 L 96,39.3 L 98,36.9 L 100,34.7 L 102,32.5 L 104,30.4 L 106,28.5 L 108,26.6 L 110,24.9 L 112,23.3 L 114,21.9 L 116,20.6 L 118,19.5 L 120,18.5 L 122,17.6 L 124,17 L 126,16.5 L 128,16.2 L 130,16 L 132,16 L 134,16.2 L 136,16.6 L 138,17.1 L 140,17.8 L 142,18.7 L 144,19.7 L 146,20.9 L 148,22.2 L 150,23.6 L 152,25.3 L 154,27 L 156,28.9 L 158,30.8 L 160,32.9 L 162,35.1 L 164,37.4 L 166,39.8 L 168,42.2 L 170,44.7 L 172,47.2 L 174,49.9 L 176,52.5 L 178,55.2 L 180,57.9 L 182,60.6 L 184,63.3 L 186,66 L 188,68.7 L 190,71.3 L 192,74 L 194,76.6 L 196,79.1 L 198,81.7 L 200,84.1 L 202,86.6 L 204,88.9 L 206,91.2 L 208,93.5 L 210,95.6 L 212,97.7 L 214,99.7 L 216,101.7 L 218,103.6 L 220,105.4 L 222,107.1 L 224,108.7 L 226,110.3 L 228,111.8 L 230,113.2 L 232,114.5 L 234,115.8 L 236,117 L 238,118.1 L 240,119.2 L 242,120.2 L 244,121.2 L 246,122 L 248,122.9 L 250,123.6 L 252,124.3 L 254,125 L 255.6,125.5" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="26.8" y1="116.3" x2="26.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="78.8" y1="61.6" x2="78.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="130.8" y1="16" x2="130.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="182.8" y1="61.6" x2="182.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="234.8" y1="116.3" x2="234.8" y2="132" stroke="#1f2530" stroke-width="1"/><g class="m65-s" tabindex="0"><rect x="0" y="12" width="26.8" height="120" fill="transparent"/><g class="m65-om"><path d="M 6,132 L 6,125.5 L 8,124.9 L 10,124.2 L 12,123.5 L 14,122.7 L 16,121.9 L 18,121 L 20,120 L 22,119 L 24,117.9 L 26,116.8 L 26.8,116.3 L 26.8,132 Z" fill="#8fb8d8" fill-opacity="1"/><path d="M 234.8,132 L 234.8,116.3 L 236.8,117.5 L 238.8,118.6 L 240.8,119.6 L 242.8,120.6 L 244.8,121.5 L 246.8,122.4 L 248.8,123.2 L 250.8,123.9 L 252.8,124.6 L 254.8,125.2 L 255.6,125.5 L 255.6,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="23.2" y="97" font-size="15" text-anchor="middle" fill="#1f2530" class="m65-pc">2,3 %</text><g class="m65-lbl"><text x="2" y="26" font-size="15" text-anchor="start" fill="#1f2530">Utanför</text><text x="2" y="43" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>:</text><text x="2" y="60" font-size="15" text-anchor="start" fill="#1f2530" font-weight="600">4,6 %</text></g></g><g class="m65-s" tabindex="0"><rect x="26.8" y="12" width="52" height="120" fill="transparent"/><g class="m65-om"><path d="M 26.8,132 L 26.8,116.3 L 28.8,115.1 L 30.8,113.7 L 32.8,112.4 L 34.8,110.9 L 36.8,109.4 L 38.8,107.7 L 40.8,106.1 L 42.8,104.3 L 44.8,102.5 L 46.8,100.5 L 48.8,98.5 L 50.8,96.5 L 52.8,94.3 L 54.8,92.1 L 56.8,89.9 L 58.8,87.5 L 60.8,85.1 L 62.8,82.7 L 64.8,80.2 L 66.8,77.6 L 68.8,75 L 70.8,72.4 L 72.8,69.7 L 74.8,67 L 76.8,64.3 L 78.8,61.6 L 80.8,58.9 L 82.8,56.2 L 84.8,53.6 L 86.8,50.9 L 88.8,48.3 L 90.8,45.7 L 92.8,43.2 L 94.8,40.7 L 96.8,38.3 L 98.8,36 L 100.8,33.8 L 102.8,31.7 L 104.8,29.6 L 106.8,27.7 L 108.8,25.9 L 110.8,24.3 L 112.8,22.7 L 114.8,21.4 L 116.8,20.1 L 118.8,19 L 120.8,18.1 L 122.8,17.4 L 124.8,16.8 L 126.8,16.3 L 128.8,16.1 L 130.8,16 L 132.8,16.1 L 134.8,16.3 L 136.8,16.8 L 138.8,17.4 L 140.8,18.1 L 142.8,19 L 144.8,20.1 L 146.8,21.4 L 148.8,22.7 L 150.8,24.3 L 152.8,25.9 L 154.8,27.7 L 156.8,29.6 L 158.8,31.7 L 160.8,33.8 L 162.8,36 L 164.8,38.3 L 166.8,40.7 L 168.8,43.2 L 170.8,45.7 L 172.8,48.3 L 174.8,50.9 L 176.8,53.6 L 178.8,56.2 L 180.8,58.9 L 182.8,61.6 L 184.8,64.3 L 186.8,67 L 188.8,69.7 L 190.8,72.4 L 192.8,75 L 194.8,77.6 L 196.8,80.2 L 198.8,82.7 L 200.8,85.1 L 202.8,87.5 L 204.8,89.9 L 206.8,92.1 L 208.8,94.3 L 210.8,96.5 L 212.8,98.5 L 214.8,100.5 L 216.8,102.5 L 218.8,104.3 L 220.8,106.1 L 222.8,107.7 L 224.8,109.4 L 226.8,110.9 L 228.8,112.4 L 230.8,113.7 L 232.8,115.1 L 234.8,116.3 L 234.8,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="52.8" y="128" font-size="15" text-anchor="middle" fill="#1f2530" class="m65-pc">13,6 %</text><g class="m65-lbl"><text x="2" y="26" font-size="15" text-anchor="start" fill="#1f2530">Inom</text><text x="2" y="43" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>:</text><text x="2" y="60" font-size="15" text-anchor="start" fill="#1f2530" font-weight="600">95,4 %</text></g></g><g class="m65-s" tabindex="0"><rect x="78.8" y="12" width="52" height="120" fill="transparent"/><g class="m65-om"><path d="M 78.8,132 L 78.8,61.6 L 80.8,58.9 L 82.8,56.2 L 84.8,53.6 L 86.8,50.9 L 88.8,48.3 L 90.8,45.7 L 92.8,43.2 L 94.8,40.7 L 96.8,38.3 L 98.8,36 L 100.8,33.8 L 102.8,31.7 L 104.8,29.6 L 106.8,27.7 L 108.8,25.9 L 110.8,24.3 L 112.8,22.7 L 114.8,21.4 L 116.8,20.1 L 118.8,19 L 120.8,18.1 L 122.8,17.4 L 124.8,16.8 L 126.8,16.3 L 128.8,16.1 L 130.8,16 L 132.8,16.1 L 134.8,16.3 L 136.8,16.8 L 138.8,17.4 L 140.8,18.1 L 142.8,19 L 144.8,20.1 L 146.8,21.4 L 148.8,22.7 L 150.8,24.3 L 152.8,25.9 L 154.8,27.7 L 156.8,29.6 L 158.8,31.7 L 160.8,33.8 L 162.8,36 L 164.8,38.3 L 166.8,40.7 L 168.8,43.2 L 170.8,45.7 L 172.8,48.3 L 174.8,50.9 L 176.8,53.6 L 178.8,56.2 L 180.8,58.9 L 182.8,61.6 L 182.8,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="104.8" y="98" font-size="15" text-anchor="middle" fill="#1f2530" class="m65-pc">34,1 %</text><g class="m65-lbl"><text x="2" y="26" font-size="15" text-anchor="start" fill="#1f2530">Inom</text><text x="2" y="43" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± <tspan font-style="italic">σ</tspan>:</text><text x="2" y="60" font-size="15" text-anchor="start" fill="#1f2530" font-weight="600">68,2 %</text></g></g><g class="m65-s" tabindex="0"><rect x="130.8" y="12" width="52" height="120" fill="transparent"/><g class="m65-om"><path d="M 78.8,132 L 78.8,61.6 L 80.8,58.9 L 82.8,56.2 L 84.8,53.6 L 86.8,50.9 L 88.8,48.3 L 90.8,45.7 L 92.8,43.2 L 94.8,40.7 L 96.8,38.3 L 98.8,36 L 100.8,33.8 L 102.8,31.7 L 104.8,29.6 L 106.8,27.7 L 108.8,25.9 L 110.8,24.3 L 112.8,22.7 L 114.8,21.4 L 116.8,20.1 L 118.8,19 L 120.8,18.1 L 122.8,17.4 L 124.8,16.8 L 126.8,16.3 L 128.8,16.1 L 130.8,16 L 132.8,16.1 L 134.8,16.3 L 136.8,16.8 L 138.8,17.4 L 140.8,18.1 L 142.8,19 L 144.8,20.1 L 146.8,21.4 L 148.8,22.7 L 150.8,24.3 L 152.8,25.9 L 154.8,27.7 L 156.8,29.6 L 158.8,31.7 L 160.8,33.8 L 162.8,36 L 164.8,38.3 L 166.8,40.7 L 168.8,43.2 L 170.8,45.7 L 172.8,48.3 L 174.8,50.9 L 176.8,53.6 L 178.8,56.2 L 180.8,58.9 L 182.8,61.6 L 182.8,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="156.8" y="98" font-size="15" text-anchor="middle" fill="#1f2530" class="m65-pc">34,1 %</text><g class="m65-lbl"><text x="264.6" y="26" font-size="15" text-anchor="end" fill="#1f2530">Inom</text><text x="264.6" y="43" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± <tspan font-style="italic">σ</tspan>:</text><text x="264.6" y="60" font-size="15" text-anchor="end" fill="#1f2530" font-weight="600">68,2 %</text></g></g><g class="m65-s" tabindex="0"><rect x="182.8" y="12" width="52" height="120" fill="transparent"/><g class="m65-om"><path d="M 26.8,132 L 26.8,116.3 L 28.8,115.1 L 30.8,113.7 L 32.8,112.4 L 34.8,110.9 L 36.8,109.4 L 38.8,107.7 L 40.8,106.1 L 42.8,104.3 L 44.8,102.5 L 46.8,100.5 L 48.8,98.5 L 50.8,96.5 L 52.8,94.3 L 54.8,92.1 L 56.8,89.9 L 58.8,87.5 L 60.8,85.1 L 62.8,82.7 L 64.8,80.2 L 66.8,77.6 L 68.8,75 L 70.8,72.4 L 72.8,69.7 L 74.8,67 L 76.8,64.3 L 78.8,61.6 L 80.8,58.9 L 82.8,56.2 L 84.8,53.6 L 86.8,50.9 L 88.8,48.3 L 90.8,45.7 L 92.8,43.2 L 94.8,40.7 L 96.8,38.3 L 98.8,36 L 100.8,33.8 L 102.8,31.7 L 104.8,29.6 L 106.8,27.7 L 108.8,25.9 L 110.8,24.3 L 112.8,22.7 L 114.8,21.4 L 116.8,20.1 L 118.8,19 L 120.8,18.1 L 122.8,17.4 L 124.8,16.8 L 126.8,16.3 L 128.8,16.1 L 130.8,16 L 132.8,16.1 L 134.8,16.3 L 136.8,16.8 L 138.8,17.4 L 140.8,18.1 L 142.8,19 L 144.8,20.1 L 146.8,21.4 L 148.8,22.7 L 150.8,24.3 L 152.8,25.9 L 154.8,27.7 L 156.8,29.6 L 158.8,31.7 L 160.8,33.8 L 162.8,36 L 164.8,38.3 L 166.8,40.7 L 168.8,43.2 L 170.8,45.7 L 172.8,48.3 L 174.8,50.9 L 176.8,53.6 L 178.8,56.2 L 180.8,58.9 L 182.8,61.6 L 184.8,64.3 L 186.8,67 L 188.8,69.7 L 190.8,72.4 L 192.8,75 L 194.8,77.6 L 196.8,80.2 L 198.8,82.7 L 200.8,85.1 L 202.8,87.5 L 204.8,89.9 L 206.8,92.1 L 208.8,94.3 L 210.8,96.5 L 212.8,98.5 L 214.8,100.5 L 216.8,102.5 L 218.8,104.3 L 220.8,106.1 L 222.8,107.7 L 224.8,109.4 L 226.8,110.9 L 228.8,112.4 L 230.8,113.7 L 232.8,115.1 L 234.8,116.3 L 234.8,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="208.8" y="128" font-size="15" text-anchor="middle" fill="#1f2530" class="m65-pc">13,6 %</text><g class="m65-lbl"><text x="264.6" y="26" font-size="15" text-anchor="end" fill="#1f2530">Inom</text><text x="264.6" y="43" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>:</text><text x="264.6" y="60" font-size="15" text-anchor="end" fill="#1f2530" font-weight="600">95,4 %</text></g></g><g class="m65-s" tabindex="0"><rect x="234.8" y="12" width="31.8" height="120" fill="transparent"/><g class="m65-om"><path d="M 6,132 L 6,125.5 L 8,124.9 L 10,124.2 L 12,123.5 L 14,122.7 L 16,121.9 L 18,121 L 20,120 L 22,119 L 24,117.9 L 26,116.8 L 26.8,116.3 L 26.8,132 Z" fill="#8fb8d8" fill-opacity="1"/><path d="M 234.8,132 L 234.8,116.3 L 236.8,117.5 L 238.8,118.6 L 240.8,119.6 L 242.8,120.6 L 244.8,121.5 L 246.8,122.4 L 248.8,123.2 L 250.8,123.9 L 252.8,124.6 L 254.8,125.2 L 255.6,125.5 L 255.6,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="238.4" y="97" font-size="15" text-anchor="middle" fill="#1f2530" class="m65-pc">2,3 %</text><g class="m65-lbl"><text x="264.6" y="26" font-size="15" text-anchor="end" fill="#1f2530">Utanför</text><text x="264.6" y="43" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>:</text><text x="264.6" y="60" font-size="15" text-anchor="end" fill="#1f2530" font-weight="600">4,6 %</text></g></g><text x="26.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> − 2<tspan font-style="italic">σ</tspan></text><text x="78.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> − <tspan font-style="italic">σ</tspan></text><text x="130.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan></text><text x="182.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> + <tspan font-style="italic">σ</tspan></text><text x="234.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> + 2<tspan font-style="italic">σ</tspan></text></svg>

Peka eller tryck på ett område så visas den samlade andelen på båda sidor om
medelvärdet.
:::

Kurvan är symmetrisk. Hälften av materialet ligger under medelvärdet och
hälften över, och därför är $34{,}1\ \% + 13{,}6\ \% + 2{,}3\ \% = 50\ \%$.

Hur hög kurvan blir beror på spridningen. Vid liten spridning ligger värdena
samlade, och kurvan blir hög och smal. Vid stor spridning ligger värdena
utspridda, och kurvan blir låg och bred. Arean är alltid densamma, 100 %.

::: figur
<svg viewBox="0 10 272 144" width="359" height="190" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre normalfördelningskurvor med samma medelvärde och samma area: en hög och smal kurva med liten spridning, en lägre och bredare kurva med större spridning och en låg och bred kurva med störst spridning."><line x1="2" y1="132" x2="262" y2="132" stroke="#1f2530" stroke-width="1.4"/><polygon points="270,132 261,128 261,136" fill="#1f2530"/><path d="M 6,129.5 L 8,129.3 L 10,129 L 12,128.8 L 14,128.5 L 16,128.1 L 18,127.8 L 20,127.4 L 22,127 L 24,126.6 L 26,126.2 L 28,125.7 L 30,125.2 L 32,124.7 L 34,124.1 L 36,123.5 L 38,122.9 L 40,122.3 L 42,121.6 L 44,120.9 L 46,120.1 L 48,119.4 L 50,118.6 L 52,117.7 L 54,116.9 L 56,116 L 58,115.1 L 60,114.2 L 62,113.2 L 64,112.2 L 66,111.2 L 68,110.2 L 70,109.1 L 72,108.1 L 74,107 L 76,105.9 L 78,104.9 L 80,103.8 L 82,102.7 L 84,101.6 L 86,100.5 L 88,99.5 L 90,98.4 L 92,97.4 L 94,96.4 L 96,95.4 L 98,94.4 L 100,93.5 L 102,92.6 L 104,91.7 L 106,90.9 L 108,90.2 L 110,89.4 L 112,88.8 L 114,88.2 L 116,87.6 L 118,87.1 L 120,86.7 L 122,86.3 L 124,86 L 126,85.8 L 128,85.6 L 130,85.5 L 132,85.5 L 134,85.5 L 136,85.6 L 138,85.8 L 140,86 L 142,86.3 L 144,86.7 L 146,87.1 L 148,87.6 L 150,88.2 L 152,88.8 L 154,89.4 L 156,90.2 L 158,90.9 L 160,91.7 L 162,92.6 L 164,93.5 L 166,94.4 L 168,95.4 L 170,96.4 L 172,97.4 L 174,98.4 L 176,99.5 L 178,100.5 L 180,101.6 L 182,102.7 L 184,103.8 L 186,104.9 L 188,105.9 L 190,107 L 192,108.1 L 194,109.1 L 196,110.2 L 198,111.2 L 200,112.2 L 202,113.2 L 204,114.2 L 206,115.1 L 208,116 L 210,116.9 L 212,117.7 L 214,118.6 L 216,119.4 L 218,120.1 L 220,120.9 L 222,121.6 L 224,122.3 L 226,122.9 L 228,123.5 L 230,124.1 L 232,124.7 L 234,125.2 L 236,125.7 L 238,126.2 L 240,126.6 L 242,127 L 244,127.4 L 246,127.8 L 248,128.1 L 250,128.5 L 252,128.8 L 254,129 L 256,129.3 L 258,129.5" fill="none" stroke="#c8324a" stroke-width="1.8" stroke-linejoin="round"/><path d="M 30,131.4 L 32,131.3 L 34,131.1 L 36,130.9 L 38,130.7 L 40,130.5 L 42,130.2 L 44,129.9 L 46,129.5 L 48,129.1 L 50,128.7 L 52,128.1 L 54,127.5 L 56,126.8 L 58,126.1 L 60,125.2 L 62,124.3 L 64,123.2 L 66,122.1 L 68,120.8 L 70,119.4 L 72,118 L 74,116.3 L 76,114.6 L 78,112.8 L 80,110.8 L 82,108.7 L 84,106.5 L 86,104.2 L 88,101.9 L 90,99.4 L 92,96.8 L 94,94.2 L 96,91.6 L 98,88.9 L 100,86.2 L 102,83.5 L 104,80.8 L 106,78.2 L 108,75.7 L 110,73.3 L 112,71 L 114,68.8 L 116,66.8 L 118,65 L 120,63.4 L 122,62 L 124,60.8 L 126,59.9 L 128,59.2 L 130,58.8 L 132,58.7 L 134,58.8 L 136,59.2 L 138,59.9 L 140,60.8 L 142,62 L 144,63.4 L 146,65 L 148,66.8 L 150,68.8 L 152,71 L 154,73.3 L 156,75.7 L 158,78.2 L 160,80.8 L 162,83.5 L 164,86.2 L 166,88.9 L 168,91.6 L 170,94.2 L 172,96.8 L 174,99.4 L 176,101.9 L 178,104.2 L 180,106.5 L 182,108.7 L 184,110.8 L 186,112.8 L 188,114.6 L 190,116.3 L 192,118 L 194,119.4 L 196,120.8 L 198,122.1 L 200,123.2 L 202,124.3 L 204,125.2 L 206,126.1 L 208,126.8 L 210,127.5 L 212,128.1 L 214,128.7 L 216,129.1 L 218,129.5 L 220,129.9 L 222,130.2 L 224,130.5 L 226,130.7 L 228,130.9 L 230,131.1 L 232,131.3 L 234,131.4" fill="none" stroke="#2563c9" stroke-width="1.8" stroke-linejoin="round"/><path d="M 62,131.6 L 64,131.4 L 66,131.2 L 68,130.9 L 70,130.5 L 72,130.1 L 74,129.5 L 76,128.7 L 78,127.8 L 80,126.6 L 82,125.2 L 84,123.5 L 86,121.5 L 88,119.2 L 90,116.4 L 92,113.2 L 94,109.6 L 96,105.5 L 98,100.9 L 100,95.9 L 102,90.5 L 104,84.6 L 106,78.5 L 108,72 L 110,65.4 L 112,58.8 L 114,52.2 L 116,45.8 L 118,39.7 L 120,34.1 L 122,29.1 L 124,24.8 L 126,21.4 L 128,18.8 L 130,17.3 L 132,16.8 L 134,17.3 L 136,18.8 L 138,21.4 L 140,24.8 L 142,29.1 L 144,34.1 L 146,39.7 L 148,45.8 L 150,52.2 L 152,58.8 L 154,65.4 L 156,72 L 158,78.5 L 160,84.6 L 162,90.5 L 164,95.9 L 166,100.9 L 168,105.5 L 170,109.6 L 172,113.2 L 174,116.4 L 176,119.2 L 178,121.5 L 180,123.5 L 182,125.2 L 184,126.6 L 186,127.8 L 188,128.7 L 190,129.5 L 192,130.1 L 194,130.5 L 196,130.9 L 198,131.2 L 200,131.4 L 202,131.6" fill="none" stroke="#4a7d3a" stroke-width="1.8" stroke-linejoin="round"/><line x1="132" y1="129" x2="132" y2="135" stroke="#1f2530" stroke-width="1"/><text x="132" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan></text><text x="154" y="36" font-size="15" text-anchor="start" fill="#4a7d3a">liten spridning</text><text x="168" y="65" font-size="15" text-anchor="start" fill="#2563c9">större</text><text x="200" y="96" font-size="15" text-anchor="start" fill="#c8324a">störst</text></svg>
:::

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

Släpp kulorna och se kurvan växa fram:

::: minisim
typ: galton
:::
:::

::: exempel "Exempel 1 — Längden hos vuxna män (Mellan)"
hjälpmedel: utan
**Anta att längden hos vuxna män är normalfördelad med medellängden 181 cm
och standardavvikelsen 8 cm. Hur stor andel av männen är<br>a) mellan 173 cm
och 189 cm långa?&emsp;&emsp;b) längre än 197 cm?**

::: handskrift
typ: normalfordelning
:::

::: textlosning
Vi ritar en normalfördelningskurva och skriver medelvärdet 181 rakt under
toppen. Sedan går vi en standardavvikelse, 8 cm, i taget åt båda hållen:

- Åt höger: $181 + 8 = 189$ och $189 + 8 = 197$.
- Åt vänster: $181 - 8 = 173$ och $173 - 8 = 165$.

::: figur
<svg class="dia-bred" viewBox="0 10 284.6 144" width="376" height="190" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Normalfördelningskurva med medelvärdet 181 centimeter. Området mellan 173 och 189 centimeter är blått och består av två delar på 34,1 procent var. Området över 197 centimeter är rött och omfattar 2,3 procent."><path d="M 78.8,132 L 78.8,61.6 L 80.8,58.9 L 82.8,56.2 L 84.8,53.6 L 86.8,50.9 L 88.8,48.3 L 90.8,45.7 L 92.8,43.2 L 94.8,40.7 L 96.8,38.3 L 98.8,36 L 100.8,33.8 L 102.8,31.7 L 104.8,29.6 L 106.8,27.7 L 108.8,25.9 L 110.8,24.3 L 112.8,22.7 L 114.8,21.4 L 116.8,20.1 L 118.8,19 L 120.8,18.1 L 122.8,17.4 L 124.8,16.8 L 126.8,16.3 L 128.8,16.1 L 130.8,16 L 132.8,16.1 L 134.8,16.3 L 136.8,16.8 L 138.8,17.4 L 140.8,18.1 L 142.8,19 L 144.8,20.1 L 146.8,21.4 L 148.8,22.7 L 150.8,24.3 L 152.8,25.9 L 154.8,27.7 L 156.8,29.6 L 158.8,31.7 L 160.8,33.8 L 162.8,36 L 164.8,38.3 L 166.8,40.7 L 168.8,43.2 L 170.8,45.7 L 172.8,48.3 L 174.8,50.9 L 176.8,53.6 L 178.8,56.2 L 180.8,58.9 L 182.8,61.6 L 182.8,132 Z" fill="#8fb8d8" fill-opacity="0.6"/><path d="M 234.8,132 L 234.8,116.3 L 236.8,117.5 L 238.8,118.6 L 240.8,119.6 L 242.8,120.6 L 244.8,121.5 L 246.8,122.4 L 248.8,123.2 L 250.8,123.9 L 252.8,124.6 L 254.8,125.2 L 255.6,125.5 L 255.6,132 Z" fill="#c8324a" fill-opacity="0.35"/><line x1="2" y1="132" x2="272.6" y2="132" stroke="#1f2530" stroke-width="1.4"/><polygon points="280.6,132 271.6,128 271.6,136" fill="#1f2530"/><path d="M 6,125.5 L 8,124.9 L 10,124.2 L 12,123.5 L 14,122.7 L 16,121.9 L 18,121 L 20,120 L 22,119 L 24,117.9 L 26,116.8 L 28,115.6 L 30,114.3 L 32,112.9 L 34,111.5 L 36,110 L 38,108.4 L 40,106.7 L 42,105 L 44,103.2 L 46,101.3 L 48,99.3 L 50,97.3 L 52,95.2 L 54,93 L 56,90.8 L 58,88.5 L 60,86.1 L 62,83.7 L 64,81.2 L 66,78.6 L 68,76.1 L 70,73.4 L 72,70.8 L 74,68.1 L 76,65.4 L 78,62.7 L 80,60 L 82,57.3 L 84,54.6 L 86,52 L 88,49.3 L 90,46.7 L 92,44.2 L 94,41.7 L 96,39.3 L 98,36.9 L 100,34.7 L 102,32.5 L 104,30.4 L 106,28.5 L 108,26.6 L 110,24.9 L 112,23.3 L 114,21.9 L 116,20.6 L 118,19.5 L 120,18.5 L 122,17.6 L 124,17 L 126,16.5 L 128,16.2 L 130,16 L 132,16 L 134,16.2 L 136,16.6 L 138,17.1 L 140,17.8 L 142,18.7 L 144,19.7 L 146,20.9 L 148,22.2 L 150,23.6 L 152,25.3 L 154,27 L 156,28.9 L 158,30.8 L 160,32.9 L 162,35.1 L 164,37.4 L 166,39.8 L 168,42.2 L 170,44.7 L 172,47.2 L 174,49.9 L 176,52.5 L 178,55.2 L 180,57.9 L 182,60.6 L 184,63.3 L 186,66 L 188,68.7 L 190,71.3 L 192,74 L 194,76.6 L 196,79.1 L 198,81.7 L 200,84.1 L 202,86.6 L 204,88.9 L 206,91.2 L 208,93.5 L 210,95.6 L 212,97.7 L 214,99.7 L 216,101.7 L 218,103.6 L 220,105.4 L 222,107.1 L 224,108.7 L 226,110.3 L 228,111.8 L 230,113.2 L 232,114.5 L 234,115.8 L 236,117 L 238,118.1 L 240,119.2 L 242,120.2 L 244,121.2 L 246,122 L 248,122.9 L 250,123.6 L 252,124.3 L 254,125 L 255.6,125.5" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="26.8" y1="116.3" x2="26.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="78.8" y1="61.6" x2="78.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="130.8" y1="16" x2="130.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="182.8" y1="61.6" x2="182.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="234.8" y1="116.3" x2="234.8" y2="132" stroke="#1f2530" stroke-width="1"/><text x="104.8" y="98" font-size="15" text-anchor="middle" fill="#1f2530">34,1 %</text><text x="156.8" y="98" font-size="15" text-anchor="middle" fill="#1f2530">34,1 %</text><text x="238.4" y="97" font-size="15" text-anchor="middle" fill="#1f2530">2,3 %</text><text x="26.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530">165</text><text x="78.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530">173</text><text x="130.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530">181</text><text x="182.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530">189</text><text x="234.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530">197</text><text x="284.6" y="149" font-size="15" text-anchor="end" fill="#1f2530">cm</text></svg><svg class="dia-smal" viewBox="0 10 263.4 146" width="290" height="161" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Normalfördelningskurva med medelvärdet 181 centimeter. Området mellan 173 och 189 centimeter är blått och består av två delar på 34,1 procent var. Området över 197 centimeter är rött och omfattar 2,3 procent." style="display:none"><path d="M 73.2,132 L 73.2,64.1 L 75.2,61.2 L 77.2,58.4 L 79.2,55.6 L 81.2,52.9 L 83.2,50.1 L 85.2,47.5 L 87.2,44.8 L 89.2,42.3 L 91.2,39.9 L 93.2,37.5 L 95.2,35.3 L 97.2,33.2 L 99.2,31.2 L 101.2,29.3 L 103.2,27.6 L 105.2,26.1 L 107.2,24.7 L 109.2,23.4 L 111.2,22.4 L 113.2,21.5 L 115.2,20.9 L 117.2,20.4 L 119.2,20.1 L 121.2,20 L 123.2,20.1 L 125.2,20.4 L 127.2,20.9 L 129.2,21.5 L 131.2,22.4 L 133.2,23.4 L 135.2,24.7 L 137.2,26.1 L 139.2,27.6 L 141.2,29.3 L 143.2,31.2 L 145.2,33.2 L 147.2,35.3 L 149.2,37.5 L 151.2,39.9 L 153.2,42.3 L 155.2,44.8 L 157.2,47.5 L 159.2,50.1 L 161.2,52.9 L 163.2,55.6 L 165.2,58.4 L 167.2,61.2 L 169.2,64.1 L 169.2,132 Z" fill="#8fb8d8" fill-opacity="0.6"/><path d="M 217.2,132 L 217.2,116.8 L 219.2,118.1 L 221.2,119.2 L 223.2,120.3 L 225.2,121.3 L 227.2,122.2 L 229.2,123.1 L 231.2,123.9 L 233.2,124.6 L 235.2,125.3 L 236.4,125.7 L 236.4,132 Z" fill="#c8324a" fill-opacity="0.35"/><line x1="2" y1="132" x2="252.39999999999998" y2="132" stroke="#1f2530" stroke-width="1.4"/><polygon points="260.4,132 251.39999999999998,128 251.39999999999998,136" fill="#1f2530"/><path d="M 6,125.7 L 8,125.1 L 10,124.3 L 12,123.6 L 14,122.8 L 16,121.9 L 18,120.9 L 20,119.9 L 22,118.8 L 24,117.6 L 26,116.3 L 28,115 L 30,113.6 L 32,112.1 L 34,110.5 L 36,108.8 L 38,107.1 L 40,105.2 L 42,103.3 L 44,101.3 L 46,99.2 L 48,97 L 50,94.7 L 52,92.4 L 54,90 L 56,87.5 L 58,84.9 L 60,82.3 L 62,79.7 L 64,76.9 L 66,74.2 L 68,71.4 L 70,68.6 L 72,65.8 L 74,62.9 L 76,60.1 L 78,57.3 L 80,54.5 L 82,51.8 L 84,49.1 L 86,46.4 L 88,43.8 L 90,41.3 L 92,38.9 L 94,36.6 L 96,34.4 L 98,32.3 L 100,30.4 L 102,28.6 L 104,27 L 106,25.5 L 108,24.2 L 110,23 L 112,22 L 114,21.3 L 116,20.7 L 118,20.2 L 120,20 L 122,20 L 124,20.2 L 126,20.6 L 128,21.1 L 130,21.9 L 132,22.8 L 134,23.9 L 136,25.2 L 138,26.7 L 140,28.3 L 142,30 L 144,31.9 L 146,34 L 148,36.2 L 150,38.4 L 152,40.8 L 154,43.3 L 156,45.9 L 158,48.5 L 160,51.2 L 162,54 L 164,56.7 L 166,59.5 L 168,62.4 L 170,65.2 L 172,68 L 174,70.8 L 176,73.6 L 178,76.4 L 180,79.1 L 182,81.8 L 184,84.4 L 186,87 L 188,89.5 L 190,91.9 L 192,94.3 L 194,96.5 L 196,98.7 L 198,100.9 L 200,102.9 L 202,104.8 L 204,106.7 L 206,108.5 L 208,110.2 L 210,111.8 L 212,113.3 L 214,114.7 L 216,116.1 L 218,117.3 L 220,118.5 L 222,119.7 L 224,120.7 L 226,121.7 L 228,122.6 L 230,123.4 L 232,124.2 L 234,124.9 L 236,125.6 L 236.4,125.7" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="25.2" y1="116.8" x2="25.2" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="73.2" y1="64.1" x2="73.2" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="121.2" y1="20" x2="121.2" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="169.2" y1="64.1" x2="169.2" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="217.2" y1="116.8" x2="217.2" y2="132" stroke="#1f2530" stroke-width="1"/><text x="25.2" y="151" font-size="17" text-anchor="middle" fill="#1f2530">165</text><text x="73.2" y="151" font-size="17" text-anchor="middle" fill="#1f2530">173</text><text x="121.2" y="151" font-size="17" text-anchor="middle" fill="#1f2530">181</text><text x="169.2" y="151" font-size="17" text-anchor="middle" fill="#1f2530">189</text><text x="217.2" y="151" font-size="17" text-anchor="middle" fill="#1f2530">197</text><text x="28" y="50" font-size="17" text-anchor="middle" fill="#1f2530">34,1 %</text><line x1="44" y1="56" x2="94.8" y2="82" stroke="#1f2530" stroke-width="1"/><text x="214.4" y="50" font-size="17" text-anchor="middle" fill="#1f2530">34,1 %</text><line x1="198.4" y1="56" x2="147.6" y2="82" stroke="#1f2530" stroke-width="1"/><text x="224.4" y="92" font-size="17" text-anchor="middle" fill="#1f2530">2,3 %</text><line x1="224.4" y1="96" x2="224.4" y2="127" stroke="#1f2530" stroke-width="1"/><text x="261.4" y="119" font-size="17" text-anchor="end" fill="#1f2530">cm</text></svg>
:::

**a)** Området mellan 173 cm och 189 cm är blått i figuren. Det sträcker sig
en standardavvikelse åt vardera hållet från medelvärdet, och på varje sida
ligger 34,1 %:

$$
34{,}1\ \% + 34{,}1\ \% = 68{,}2\ \%
$$

**Svar:** 68,2 %

**b)** Området över 197 cm är rött i figuren. 197 cm är medelvärdet plus två
standardavvikelser, och ovanför den gränsen ligger 2,3 %.

**Svar:** 2,3 %
:::
:::

## Andelar med digitala verktyg

Procentsatserna i figuren räcker bara när gränserna ligger på hela
standardavvikelser från medelvärdet. För andra gränser behövs ett digitalt
verktyg, till exempel GeoGebra eller Fysiklabbets
<a class="artikel-lank" href="sannolikhetskalkylator.html">sannolikhetskalkylator</a>, där frågan ställs i
ord.

Så här gör du i GeoGebra:

1. Öppna menyn och välj *Perspektiv* och sedan *Sannolikhet*.
2. Fyll i medelvärdet ($\mu$) och standardavvikelsen ($\sigma$).
3. Klicka på den knapp som motsvarar intervallet du är intresserad av.
4. Fyll i gränserna, så visas andelen. Vet du i stället andelen fyller du i
   den, så visas gränsen.

I GeoGebra skrivs decimaltal med punkt: 165,5 skrivs `165.5`. I Fysiklabbets
kalkylator skrivs de med kommatecken som vanligt.

| Intervalltyp | Exempelformulering |
| --- | --- |
| Öppet åt vänster | "Hur många procent är mindre än $x$?" |
| Intervall | "Hur många procent ligger mellan $x$ och $y$?" |
| Intervallkomplement | "Hur många procent är mindre än $x$ eller större än $y$?" |
| Öppet åt höger | "Hur många procent är större än $x$?" |

Andelen skrivs med bokstaven $P$. Till exempel betyder
$P(160 \leq X \leq 170)$ andelen som ligger mellan 160 och 170.

::: exempel "Exempel 2 — Längden hos vuxna kvinnor (Mellan)"
hjälpmedel: geogebra
**Längden hos svenska kvinnor är normalfördelad med medellängden 165,5 cm
och standardavvikelsen 6,15 cm, enligt en undersökning av Statistiska
centralbyrån 1998–2000.<br>a) Hur stor andel av kvinnorna är mellan 160 cm
och 170 cm långa?<br>b) Hur lång måste en kvinna vara för att vara längre än
99 % av alla kvinnor?**

::: handskrift
typ: normalgeogebra
:::

::: textlosning
**a)** Från 165,5 cm till 160 cm är det 5,5 cm, alltså mindre än en
standardavvikelse. Procentsatserna i normalfördelningskurvan räcker därför
inte, och vi använder GeoGebra:

1. Öppna menyn och välj *Perspektiv* och sedan *Sannolikhet*.
2. Skriv medelvärdet `165.5` vid $\mu$ och standardavvikelsen `6.15` vid
   $\sigma$.
3. Välj intervalltypen intervall och skriv gränserna 160 och 170.

GeoGebra markerar området i kurvan och visar andelen:

$$
P(160 \leq X \leq 170) = 0{,}582\ldots \approx 58\ \%
$$

Lämplig redovisning (GG är kort för GeoGebra):<br>*$\mu = 165{,}5$ och
$\sigma = 6{,}15$ i GG med intervallet $160 \leq x \leq 170$ ger 58 %.*

Rimligt: inom en standardavvikelse, mellan 159 cm och 172 cm, ligger 68,2 %.
Vårt intervall är lite smalare.

**Svar:** Cirka 58 %

**b)** Nu är andelen känd, och vi söker gränsen. Den som är längre än 99 % av
alla kvinnor har 99 % av kvinnorna *under* sig. Då passar intervalltypen
öppet åt vänster.

Vi skriver andelen `0.99` i fältet efter likhetstecknet, och GeoGebra räknar
fram gränsen:

$$
P(X \leq 179{,}807\ldots) = 0{,}99
$$

Lämplig redovisning:<br>*$\mu = 165{,}5$ och $\sigma = 6{,}15$ i GG med
andelen 0,99 under gränsen ger gränsen 180 cm.*

Rimligt: 180 cm är drygt två standardavvikelser över medelvärdet, och där
ovanför ska bara någon procent ligga.

**Svar:** Cirka 180 cm
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Normalfördelning"
- De flesta värdena ligger nära medelvärdet, och kurvan är symmetrisk.
- Bestäms av medelvärdet $\mu$ och standardavvikelsen $\sigma$.
- Liten spridning ger en hög och smal kurva, stor spridning en låg och bred.
- Arean under kurvan är alltid 100 %.
:::

::: sampunkt "Procentsatserna"
- Mellan $\mu$ och $\mu \pm \sigma$: 34,1 % åt vardera hållet.
- Mellan $\mu \pm \sigma$ och $\mu \pm 2\sigma$: 13,6 % åt vardera hållet.
- Bortom $\mu \pm 2\sigma$: 2,3 % åt vardera hållet.
- På varje sida om $\mu$ blir det tillsammans 50 %.
:::

::: figur
<svg class="dia-bred" viewBox="0 10 420 142" width="614" height="208" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En normalfördelningskurva. Mellan my och my plus eller minus sigma ligger 34,1 procent åt vardera hållet, mellan en och två sigma 13,6 procent och bortom två sigma 2,3 procent åt vardera hållet."><polygon points="150,63.3 152,61.1 154,58.8 156,56.6 158,54.4 160,52.3 162,50.1 164,48 166,45.9 168,43.9 170,41.9 172,40 174,38.1 176,36.3 178,34.6 180,32.9 182,31.3 184,29.9 186,28.5 188,27.2 190,25.9 192,24.8 194,23.8 196,23 198,22.2 200,21.5 202,21 204,20.5 206,20.2 208,20.1 210,20 212,20.1 214,20.2 216,20.5 218,21 220,21.5 222,22.2 224,23 226,23.8 228,24.8 230,25.9 232,27.2 234,28.5 236,29.9 238,31.3 240,32.9 242,34.6 244,36.3 246,38.1 248,40 250,41.9 252,43.9 254,45.9 256,48 258,50.1 260,52.3 262,54.4 264,56.6 266,58.8 268,61.1 270,63.3 270,130 150,130" fill="#2563c9" fill-opacity="0.3" stroke="none"/><polygon points="90,115.1 92,114.1 94,113 96,111.9 98,110.7 100,109.5 102,108.2 104,106.9 106,105.5 108,104.1 110,102.6 112,101 114,99.4 116,97.8 118,96 120,94.3 122,92.5 124,90.6 126,88.7 128,86.8 130,84.8 132,82.7 134,80.7 136,78.6 138,76.5 140,74.3 142,72.1 144,69.9 146,67.7 148,65.5 150,63.3 150,130 90,130" fill="#2563c9" fill-opacity="0.17" stroke="none"/><polygon points="270,63.3 272,65.5 274,67.7 276,69.9 278,72.1 280,74.3 282,76.5 284,78.6 286,80.7 288,82.7 290,84.8 292,86.8 294,88.7 296,90.6 298,92.5 300,94.3 302,96 304,97.8 306,99.4 308,101 310,102.6 312,104.1 314,105.5 316,106.9 318,108.2 320,109.5 322,110.7 324,111.9 326,113 328,114.1 330,115.1 330,130 270,130" fill="#2563c9" fill-opacity="0.17" stroke="none"/><polygon points="12,129.5 14,129.5 16,129.4 18,129.3 20,129.3 22,129.2 24,129.1 26,129 28,128.9 30,128.8 32,128.7 34,128.5 36,128.4 38,128.2 40,128 42,127.8 44,127.6 46,127.4 48,127.1 50,126.9 52,126.6 54,126.3 56,125.9 58,125.6 60,125.2 62,124.7 64,124.3 66,123.8 68,123.3 70,122.8 72,122.2 74,121.6 76,120.9 78,120.2 80,119.5 82,118.7 84,117.9 86,117 88,116.1 90,115.1 90,130 12,130" fill="#2563c9" fill-opacity="0.07" stroke="none"/><polygon points="330,115.1 332,116.1 334,117 336,117.9 338,118.7 340,119.5 342,120.2 344,120.9 346,121.6 348,122.2 350,122.8 352,123.3 354,123.8 356,124.3 358,124.7 360,125.2 362,125.6 364,125.9 366,126.3 368,126.6 370,126.9 372,127.1 374,127.4 376,127.6 378,127.8 380,128 382,128.2 384,128.4 386,128.5 388,128.7 390,128.8 392,128.9 394,129 396,129.1 398,129.2 400,129.3 402,129.3 404,129.4 406,129.5 408,129.5 408,130 330,130" fill="#2563c9" fill-opacity="0.07" stroke="none"/><line x1="90" y1="130" x2="90" y2="115.1" stroke="#1f2530" stroke-width="1.1"/><line x1="150" y1="130" x2="150" y2="63.3" stroke="#1f2530" stroke-width="1.1"/><line x1="210" y1="130" x2="210" y2="20" stroke="#1f2530" stroke-width="1.1"/><line x1="270" y1="130" x2="270" y2="63.3" stroke="#1f2530" stroke-width="1.1"/><line x1="330" y1="130" x2="330" y2="115.1" stroke="#1f2530" stroke-width="1.1"/><polyline points="12,129.5 14,129.5 16,129.4 17.9,129.3 19.9,129.3 21.9,129.2 23.9,129.1 25.9,129 27.8,128.9 29.8,128.8 31.8,128.7 33.8,128.5 35.8,128.4 37.7,128.2 39.7,128 41.7,127.8 43.7,127.6 45.7,127.4 47.6,127.2 49.6,126.9 51.6,126.6 53.6,126.3 55.6,126 57.5,125.6 59.5,125.3 61.5,124.9 63.5,124.4 65.5,124 67.4,123.5 69.4,122.9 71.4,122.4 73.4,121.8 75.4,121.1 77.3,120.5 79.3,119.7 81.3,119 83.3,118.2 85.3,117.3 87.2,116.4 89.2,115.5 91.2,114.5 93.2,113.5 95.2,112.4 97.1,111.2 99.1,110.1 101.1,108.8 103.1,107.5 105.1,106.2 107,104.8 109,103.3 111,101.8 113,100.2 115,98.6 116.9,97 118.9,95.2 120.9,93.5 122.9,91.7 124.9,89.8 126.8,87.9 128.8,86 130.8,84 132.8,81.9 134.8,79.9 136.7,77.8 138.7,75.7 140.7,73.5 142.7,71.4 144.7,69.2 146.6,67 148.6,64.8 150.6,62.6 152.6,60.4 154.6,58.2 156.5,56 158.5,53.9 160.5,51.7 162.5,49.6 164.5,47.5 166.4,45.5 168.4,43.5 170.4,41.5 172.4,39.6 174.4,37.8 176.3,36 178.3,34.3 180.3,32.7 182.3,31.1 184.3,29.7 186.2,28.3 188.2,27 190.2,25.8 192.2,24.7 194.2,23.8 196.1,22.9 198.1,22.1 200.1,21.5 202.1,21 204.1,20.5 206,20.2 208,20.1 210,20 212,20.1 214,20.2 215.9,20.5 217.9,21 219.9,21.5 221.9,22.1 223.9,22.9 225.8,23.8 227.8,24.7 229.8,25.8 231.8,27 233.8,28.3 235.7,29.7 237.7,31.1 239.7,32.7 241.7,34.3 243.7,36 245.6,37.8 247.6,39.6 249.6,41.5 251.6,43.5 253.6,45.5 255.5,47.5 257.5,49.6 259.5,51.7 261.5,53.9 263.5,56 265.4,58.2 267.4,60.4 269.4,62.6 271.4,64.8 273.4,67 275.3,69.2 277.3,71.4 279.3,73.5 281.3,75.7 283.3,77.8 285.2,79.9 287.2,81.9 289.2,84 291.2,86 293.2,87.9 295.1,89.8 297.1,91.7 299.1,93.5 301.1,95.2 303.1,97 305,98.6 307,100.2 309,101.8 311,103.3 313,104.8 314.9,106.2 316.9,107.5 318.9,108.8 320.9,110.1 322.9,111.2 324.8,112.4 326.8,113.5 328.8,114.5 330.8,115.5 332.8,116.4 334.7,117.3 336.7,118.2 338.7,119 340.7,119.7 342.7,120.5 344.6,121.1 346.6,121.8 348.6,122.4 350.6,122.9 352.6,123.5 354.5,124 356.5,124.4 358.5,124.9 360.5,125.3 362.5,125.6 364.4,126 366.4,126.3 368.4,126.6 370.4,126.9 372.4,127.2 374.3,127.4 376.3,127.6 378.3,127.8 380.3,128 382.3,128.2 384.2,128.4 386.2,128.5 388.2,128.7 390.2,128.8 392.2,128.9 394.1,129 396.1,129.1 398.1,129.2 400.1,129.3 402.1,129.3 404,129.4 406,129.5 408,129.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="6" y1="130" x2="414" y2="130" stroke="#1f2530" stroke-width="1.6"/><text x="180" y="69.5" font-size="13" text-anchor="middle" fill="#1f2530">34,1 %</text><text x="240" y="69.5" font-size="13" text-anchor="middle" fill="#1f2530">34,1 %</text><text x="123" y="123.6" font-size="13" text-anchor="middle" fill="#1f2530">13,6 %</text><text x="297" y="123.6" font-size="13" text-anchor="middle" fill="#1f2530">13,6 %</text><text x="42" y="118.8" font-size="13" text-anchor="middle" fill="#1f2530">2,3 %</text><text x="378" y="118.8" font-size="13" text-anchor="middle" fill="#1f2530">2,3 %</text><text x="90" y="147" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> − 2<tspan font-style="italic">σ</tspan></text><text x="150" y="147" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> − <tspan font-style="italic">σ</tspan></text><text x="210" y="147" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan></text><text x="270" y="147" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> + <tspan font-style="italic">σ</tspan></text><text x="330" y="147" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> + 2<tspan font-style="italic">σ</tspan></text></svg><svg class="dia-smal" style="--sam-fig-h: 9.6em;display:none" viewBox="0 10 200 155" width="240" height="186" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En normalfördelningskurva. Mellan my och my plus eller minus sigma ligger 34,1 procent åt vardera hållet, mellan en och två sigma 13,6 procent och bortom två sigma 2,3 procent åt vardera hållet."><path d="M 5.7,124 L 5.7,119.9 L 7.7,119.3 L 9.7,118.6 L 11.7,117.9 L 13.7,117 L 15.7,116.1 L 17.7,115.1 L 19.7,114 L 21.7,112.7 L 23.7,111.4 L 25.7,109.9 L 26,109.7 L 26,124 Z" fill="#2563c9" fill-opacity="0.07"/><path d="M 174,124 L 174,109.7 L 176,111.1 L 178,112.5 L 180,113.8 L 182,114.9 L 184,115.9 L 186,116.9 L 188,117.7 L 190,118.5 L 192,119.2 L 194,119.8 L 194.3,119.9 L 194.3,124 Z" fill="#2563c9" fill-opacity="0.07"/><path d="M 26,124 L 26,109.7 L 28,108 L 30,106.3 L 32,104.4 L 34,102.4 L 36,100.3 L 38,98 L 40,95.5 L 42,93 L 44,90.3 L 46,87.5 L 48,84.5 L 50,81.5 L 52,78.3 L 54,75.1 L 56,71.7 L 58,68.3 L 60,64.9 L 62,61.4 L 63,59.7 L 63,124 Z" fill="#2563c9" fill-opacity="0.17"/><path d="M 137,124 L 137,59.7 L 139,63.2 L 141,66.6 L 143,70 L 145,73.4 L 147,76.7 L 149,79.9 L 151,83 L 153,86 L 155,88.9 L 157,91.6 L 159,94.3 L 161,96.8 L 163,99.1 L 165,101.3 L 167,103.4 L 169,105.4 L 171,107.2 L 173,108.9 L 174,109.7 L 174,124 Z" fill="#2563c9" fill-opacity="0.17"/><path d="M 63,124 L 63,59.7 L 65,56.2 L 67,52.8 L 69,49.4 L 71,46 L 73,42.8 L 75,39.6 L 77,36.6 L 79,33.8 L 81,31.1 L 83,28.6 L 85,26.4 L 87,24.3 L 89,22.6 L 91,21.1 L 93,19.9 L 95,19 L 97,18.3 L 99,18 L 101,18 L 103,18.3 L 105,19 L 107,19.9 L 109,21.1 L 111,22.6 L 113,24.3 L 115,26.4 L 117,28.6 L 119,31.1 L 121,33.8 L 123,36.6 L 125,39.6 L 127,42.8 L 129,46 L 131,49.4 L 133,52.8 L 135,56.2 L 137,59.7 L 137,124 Z" fill="#2563c9" fill-opacity="0.3"/><line x1="2" y1="124" x2="198" y2="124" stroke="#1f2530" stroke-width="1.4"/><path d="M 5.7,119.9 L 7.7,119.3 L 9.7,118.6 L 11.7,117.9 L 13.7,117 L 15.7,116.1 L 17.7,115.1 L 19.7,114 L 21.7,112.7 L 23.7,111.4 L 25.7,109.9 L 27.7,108.3 L 29.7,106.6 L 31.7,104.8 L 33.7,102.8 L 35.7,100.6 L 37.7,98.4 L 39.7,96 L 41.7,93.4 L 43.7,90.8 L 45.7,88 L 47.7,85 L 49.7,82 L 51.7,78.9 L 53.7,75.6 L 55.7,72.3 L 57.7,68.9 L 59.7,65.5 L 61.7,62.1 L 63.7,58.6 L 65.7,55.1 L 67.7,51.7 L 69.7,48.3 L 71.7,45 L 73.7,41.7 L 75.7,38.6 L 77.7,35.7 L 79.7,32.9 L 81.7,30.3 L 83.7,27.9 L 85.7,25.7 L 87.7,23.7 L 89.7,22.1 L 91.7,20.7 L 93.7,19.5 L 95.7,18.7 L 97.7,18.2 L 99.7,18 L 101.7,18.1 L 103.7,18.5 L 105.7,19.2 L 107.7,20.2 L 109.7,21.5 L 111.7,23.1 L 113.7,25 L 115.7,27.1 L 117.7,29.4 L 119.7,31.9 L 121.7,34.7 L 123.7,37.6 L 125.7,40.6 L 127.7,43.8 L 129.7,47.1 L 131.7,50.5 L 133.7,53.9 L 135.7,57.4 L 137.7,60.8 L 139.7,64.3 L 141.7,67.7 L 143.7,71.1 L 145.7,74.5 L 147.7,77.7 L 149.7,80.9 L 151.7,84 L 153.7,87 L 155.7,89.8 L 157.7,92.5 L 159.7,95.1 L 161.7,97.5 L 163.7,99.9 L 165.7,102 L 167.7,104.1 L 169.7,106 L 171.7,107.7 L 173.7,109.4 L 175.7,110.9 L 177.7,112.3 L 179.7,113.6 L 181.7,114.7 L 183.7,115.8 L 185.7,116.7 L 187.7,117.6 L 189.7,118.4 L 191.7,119.1 L 193.7,119.7 L 194.3,119.9" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="26" y1="109.7" x2="26" y2="146" stroke="#1f2530" stroke-width="1"/><line x1="63" y1="59.7" x2="63" y2="124" stroke="#1f2530" stroke-width="1"/><line x1="100" y1="18" x2="100" y2="124" stroke="#1f2530" stroke-width="1"/><line x1="137" y1="59.7" x2="137" y2="124" stroke="#1f2530" stroke-width="1"/><line x1="174" y1="109.7" x2="174" y2="146" stroke="#1f2530" stroke-width="1"/><text x="26" y="24" font-size="14" text-anchor="middle" fill="#1f2530">34,1 %</text><line x1="44" y1="29" x2="80" y2="70" stroke="#1f2530" stroke-width="1"/><text x="24" y="60" font-size="14" text-anchor="middle" fill="#1f2530">13,6 %</text><line x1="34" y1="65" x2="47" y2="104" stroke="#1f2530" stroke-width="1"/><text x="17" y="90" font-size="14" text-anchor="middle" fill="#1f2530">2,3 %</text><line x1="16" y1="95" x2="18" y2="118" stroke="#1f2530" stroke-width="1"/><text x="174" y="24" font-size="14" text-anchor="middle" fill="#1f2530">34,1 %</text><line x1="156" y1="29" x2="120" y2="70" stroke="#1f2530" stroke-width="1"/><text x="176" y="60" font-size="14" text-anchor="middle" fill="#1f2530">13,6 %</text><line x1="166" y1="65" x2="153" y2="104" stroke="#1f2530" stroke-width="1"/><text x="183" y="90" font-size="14" text-anchor="middle" fill="#1f2530">2,3 %</text><line x1="184" y1="95" x2="182" y2="118" stroke="#1f2530" stroke-width="1"/><text x="100" y="141" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan></text><text x="63" y="141" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> − <tspan font-style="italic">σ</tspan></text><text x="137" y="141" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> + <tspan font-style="italic">σ</tspan></text><text x="26" y="160" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> − 2<tspan font-style="italic">σ</tspan></text><text x="174" y="160" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> + 2<tspan font-style="italic">σ</tspan></text></svg>
:::

::: sampunkt "Gränser på hela standardavvikelser"
1. Rita kurvan och skriv $\mu$ rakt under toppen.
2. Lägg till eller dra ifrån $\sigma$, ett steg i taget.
3. Markera området och addera procentsatserna.
- Med $\mu = 181$ och $\sigma = 8$ ligger 68,2 % mellan 173 och 189.
:::

::: sampunkt "Andra gränser: digitalt verktyg"
- Fyll i $\mu$ och $\sigma$, välj intervalltyp och skriv gränserna.
- Söks **gränsen**? Skriv in andelen i stället.
- Fyra typer: öppet åt vänster, intervall, intervallkomplement och öppet åt
  höger.
- Redovisa $\mu$, $\sigma$, intervallet och svaret.
:::

:::
