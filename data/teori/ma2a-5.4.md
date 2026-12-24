---
id: ma2a-5.4
title: Normalfördelning
course: Matematik nivå 2a
chapter: Statistik
chapterNumber: 5
section: '5.4'
---

# Normalfördelning

I början av kapitlet ritade vi ett histogram över vikten hos 40 ägg. Figuren visar det igen. Under det
visas vikten hos 1 000 ägg med smalare klasser. Då följer staplarna en jämn kurva, formad som en klocka.

::: figur
<svg viewBox="-4 -126 230 306" width="334" height="444" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två histogram över vikten hos ägg. Det övre visar 40 ägg i klasser på 5 gram. Det undre visar 1 000 ägg i klasser på 1 gram, och staplarna följer en klockformad kurva med toppen vid 62 gram.">
<text x="0" y="-112" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">40 ägg, klasser på 5 g</text>
<rect x="29.5" y="-26" width="29.5" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="1.4"/>
<rect x="59" y="-65" width="29.5" height="65" fill="#cfe0f3" stroke="#1f5fae" stroke-width="1.4"/>
<rect x="88.5" y="-91" width="29.5" height="91" fill="#cfe0f3" stroke="#1f5fae" stroke-width="1.4"/>
<rect x="118" y="-52" width="29.5" height="52" fill="#cfe0f3" stroke="#1f5fae" stroke-width="1.4"/>
<rect x="147.5" y="-26" width="29.5" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="1.4"/>
<line x1="0" y1="0" x2="214" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="222,0 213,-4.5 213,4.5" fill="#2b3a4a"/>
<line x1="29.5" y1="0" x2="29.5" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="29.5" y="20" font-size="14" text-anchor="middle" fill="#1d2733">50</text>
<line x1="59" y1="0" x2="59" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="59" y="20" font-size="14" text-anchor="middle" fill="#1d2733">55</text>
<line x1="88.5" y1="0" x2="88.5" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="88.5" y="20" font-size="14" text-anchor="middle" fill="#1d2733">60</text>
<line x1="118" y1="0" x2="118" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="118" y="20" font-size="14" text-anchor="middle" fill="#1d2733">65</text>
<line x1="147.5" y1="0" x2="147.5" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="147.5" y="20" font-size="14" text-anchor="middle" fill="#1d2733">70</text>
<line x1="177" y1="0" x2="177" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="177" y="20" font-size="14" text-anchor="middle" fill="#1d2733">75</text>
<text x="222" y="-9" font-size="14" text-anchor="end" fill="#1d2733">vikt</text>
<text x="222" y="20" font-size="14" text-anchor="end" fill="#1d2733">g</text>
<text x="0" y="44" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">1 000 ägg, klasser på 1 g</text>
<rect x="11.8" y="150.8" width="5.9" height="5.2" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="17.7" y="154.7" width="5.9" height="1.3" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="23.6" y="148.1" width="5.9" height="7.9" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="29.5" y="141.6" width="5.9" height="14.4" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="35.4" y="142.9" width="5.9" height="13.1" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="41.3" y="132.4" width="5.9" height="23.6" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="47.2" y="128.5" width="5.9" height="27.5" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="53.1" y="114.1" width="5.9" height="41.9" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="59" y="112.8" width="5.9" height="43.2" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="64.9" y="97" width="5.9" height="59" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="70.8" y="85.2" width="5.9" height="70.8" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="76.7" y="81.3" width="5.9" height="74.7" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="82.6" y="66.9" width="5.9" height="89.1" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="88.5" y="65.6" width="5.9" height="90.4" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="94.4" y="64.3" width="5.9" height="91.7" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="100.3" y="59" width="5.9" height="97" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="106.2" y="63" width="5.9" height="93" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="112.1" y="74.8" width="5.9" height="81.2" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="118" y="76.1" width="5.9" height="79.9" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="123.9" y="89.2" width="5.9" height="66.8" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="129.8" y="94.4" width="5.9" height="61.6" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="135.7" y="111.4" width="5.9" height="44.6" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="141.6" y="116.7" width="5.9" height="39.3" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="147.5" y="124.6" width="5.9" height="31.4" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="153.4" y="139" width="5.9" height="17" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="159.3" y="139" width="5.9" height="17" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="165.2" y="146.8" width="5.9" height="9.2" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="171.1" y="146.8" width="5.9" height="9.2" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="177" y="153.4" width="5.9" height="2.6" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="182.9" y="152.1" width="5.9" height="3.9" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<rect x="188.8" y="153.4" width="5.9" height="2.6" fill="#cfe0f3" stroke="#1f5fae" stroke-width="0.7"/>
<path d="M 3,154.9 L 4.9,154.7 L 6.9,154.5 L 8.9,154.2 L 10.9,153.9 L 12.9,153.5 L 14.9,153 L 16.9,152.5 L 18.9,151.9 L 20.9,151.2 L 22.9,150.5 L 24.9,149.6 L 26.9,148.6 L 28.9,147.5 L 30.9,146.3 L 32.9,145 L 34.9,143.5 L 36.9,141.9 L 38.9,140.1 L 40.9,138.2 L 42.9,136.1 L 44.9,133.8 L 46.9,131.4 L 48.9,128.9 L 50.9,126.1 L 52.9,123.3 L 54.9,120.2 L 56.9,117.1 L 58.9,113.8 L 60.9,110.5 L 62.9,107 L 64.9,103.5 L 66.9,100 L 68.9,96.5 L 70.9,92.9 L 72.9,89.4 L 74.9,86 L 76.9,82.7 L 78.9,79.5 L 80.9,76.5 L 82.9,73.7 L 84.9,71.1 L 86.9,68.7 L 88.9,66.7 L 90.9,64.9 L 92.9,63.4 L 94.9,62.3 L 96.9,61.5 L 98.9,61.1 L 100.9,61 L 102.9,61.3 L 104.9,62 L 106.9,63 L 108.9,64.3 L 110.9,66 L 112.9,67.9 L 114.9,70.2 L 116.9,72.7 L 118.9,75.4 L 120.9,78.4 L 122.9,81.5 L 124.9,84.8 L 126.9,88.1 L 128.9,91.6 L 130.9,95.1 L 132.9,98.7 L 134.9,102.2 L 136.9,105.7 L 138.9,109.2 L 140.9,112.6 L 142.9,115.9 L 144.9,119.1 L 146.9,122.1 L 148.9,125.1 L 150.9,127.8 L 152.9,130.5 L 154.9,132.9 L 156.9,135.3 L 158.9,137.4 L 160.9,139.4 L 162.9,141.2 L 164.9,142.9 L 166.9,144.4 L 168.9,145.8 L 170.9,147.1 L 172.9,148.2 L 174.9,149.2 L 176.9,150.1 L 178.9,150.9 L 180.9,151.7 L 182.9,152.3 L 184.9,152.8 L 186.9,153.3 L 188.9,153.7 L 190.9,154.1 L 192.9,154.4 L 194.9,154.6 L 196.9,154.9 L 198.9,155.1 L 200.9,155.2" fill="none" stroke="#c2410c" stroke-width="2" stroke-linejoin="round"/>
<line x1="0" y1="156" x2="214" y2="156" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="222,156 213,151.5 213,160.5" fill="#2b3a4a"/>
<line x1="29.5" y1="156" x2="29.5" y2="161" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="29.5" y="176" font-size="14" text-anchor="middle" fill="#1d2733">50</text>
<line x1="59" y1="156" x2="59" y2="161" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="59" y="176" font-size="14" text-anchor="middle" fill="#1d2733">55</text>
<line x1="88.5" y1="156" x2="88.5" y2="161" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="88.5" y="176" font-size="14" text-anchor="middle" fill="#1d2733">60</text>
<line x1="118" y1="156" x2="118" y2="161" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="118" y="176" font-size="14" text-anchor="middle" fill="#1d2733">65</text>
<line x1="147.5" y1="156" x2="147.5" y2="161" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="147.5" y="176" font-size="14" text-anchor="middle" fill="#1d2733">70</text>
<line x1="177" y1="156" x2="177" y2="161" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="177" y="176" font-size="14" text-anchor="middle" fill="#1d2733">75</text>
<text x="222" y="147" font-size="14" text-anchor="end" fill="#1d2733">vikt</text>
<text x="222" y="176" font-size="14" text-anchor="end" fill="#1d2733">g</text>
</svg>
:::

De flesta äggen väger nära medelvärdet. Ju längre från medelvärdet, desto färre ägg. Mycket fungerar så, till
exempel människors längd eller vikten hos förpackningar från en maskin. Det kallas **normalfördelat**, och
kurvan heter **normalfördelningskurva**.

## Procentsatserna

Kurvan bestäms av två tal: medelvärdet, som skrivs $\mu$ (my), och standardavvikelsen $\sigma$ (sigma). Toppen
ligger vid medelvärdet, och kurvan är symmetrisk kring det.

Arean under kurvan visar hur stor andel av värdena som ligger där. Hela arean är 100 %. Om vi går en
standardavvikelse i taget från medelvärdet är andelarna alltid desamma:

::: figur
<svg viewBox="0 10 266.6 144" width="352" height="190" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En normalfördelningskurva med markerade intervall: 34,1 procent mellan medelvärdet och en standardavvikelse åt vardera hållet, 13,6 procent mellan en och två standardavvikelser åt vardera hållet och 2,3 procent bortom två standardavvikelser åt vardera hållet."><style>.m65-s{cursor:pointer;outline:none}.m65-s .m65-om,.m65-s .m65-lbl{opacity:0;transition:opacity .18s ease;pointer-events:none}.m65-s:hover .m65-om,.m65-s:focus .m65-om{opacity:.5}.m65-s:hover .m65-lbl,.m65-s:focus .m65-lbl{opacity:1}.m65-s:hover .m65-pc,.m65-s:focus .m65-pc{font-weight:600}</style><line x1="2" y1="132" x2="256.6" y2="132" stroke="#1f2530" stroke-width="1.4"/><polygon points="264.6,132 255.60000000000002,128 255.60000000000002,136" fill="#1f2530"/><path d="M 6,125.5 L 8,124.9 L 10,124.2 L 12,123.5 L 14,122.7 L 16,121.9 L 18,121 L 20,120 L 22,119 L 24,117.9 L 26,116.8 L 28,115.6 L 30,114.3 L 32,112.9 L 34,111.5 L 36,110 L 38,108.4 L 40,106.7 L 42,105 L 44,103.2 L 46,101.3 L 48,99.3 L 50,97.3 L 52,95.2 L 54,93 L 56,90.8 L 58,88.5 L 60,86.1 L 62,83.7 L 64,81.2 L 66,78.6 L 68,76.1 L 70,73.4 L 72,70.8 L 74,68.1 L 76,65.4 L 78,62.7 L 80,60 L 82,57.3 L 84,54.6 L 86,52 L 88,49.3 L 90,46.7 L 92,44.2 L 94,41.7 L 96,39.3 L 98,36.9 L 100,34.7 L 102,32.5 L 104,30.4 L 106,28.5 L 108,26.6 L 110,24.9 L 112,23.3 L 114,21.9 L 116,20.6 L 118,19.5 L 120,18.5 L 122,17.6 L 124,17 L 126,16.5 L 128,16.2 L 130,16 L 132,16 L 134,16.2 L 136,16.6 L 138,17.1 L 140,17.8 L 142,18.7 L 144,19.7 L 146,20.9 L 148,22.2 L 150,23.6 L 152,25.3 L 154,27 L 156,28.9 L 158,30.8 L 160,32.9 L 162,35.1 L 164,37.4 L 166,39.8 L 168,42.2 L 170,44.7 L 172,47.2 L 174,49.9 L 176,52.5 L 178,55.2 L 180,57.9 L 182,60.6 L 184,63.3 L 186,66 L 188,68.7 L 190,71.3 L 192,74 L 194,76.6 L 196,79.1 L 198,81.7 L 200,84.1 L 202,86.6 L 204,88.9 L 206,91.2 L 208,93.5 L 210,95.6 L 212,97.7 L 214,99.7 L 216,101.7 L 218,103.6 L 220,105.4 L 222,107.1 L 224,108.7 L 226,110.3 L 228,111.8 L 230,113.2 L 232,114.5 L 234,115.8 L 236,117 L 238,118.1 L 240,119.2 L 242,120.2 L 244,121.2 L 246,122 L 248,122.9 L 250,123.6 L 252,124.3 L 254,125 L 255.6,125.5" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="26.8" y1="116.3" x2="26.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="78.8" y1="61.6" x2="78.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="130.8" y1="16" x2="130.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="182.8" y1="61.6" x2="182.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="234.8" y1="116.3" x2="234.8" y2="132" stroke="#1f2530" stroke-width="1"/><g class="m65-s" tabindex="0"><rect x="0" y="12" width="26.8" height="120" fill="transparent"/><g class="m65-om"><path d="M 6,132 L 6,125.5 L 8,124.9 L 10,124.2 L 12,123.5 L 14,122.7 L 16,121.9 L 18,121 L 20,120 L 22,119 L 24,117.9 L 26,116.8 L 26.8,116.3 L 26.8,132 Z" fill="#8fb8d8" fill-opacity="1"/><path d="M 234.8,132 L 234.8,116.3 L 236.8,117.5 L 238.8,118.6 L 240.8,119.6 L 242.8,120.6 L 244.8,121.5 L 246.8,122.4 L 248.8,123.2 L 250.8,123.9 L 252.8,124.6 L 254.8,125.2 L 255.6,125.5 L 255.6,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="23.2" y="97" font-size="15" text-anchor="middle" fill="#1f2530" class="m65-pc">2,3 %</text><g class="m65-lbl"><text x="2" y="26" font-size="15" text-anchor="start" fill="#1f2530">Utanför</text><text x="2" y="43" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>:</text><text x="2" y="60" font-size="15" text-anchor="start" fill="#1f2530" font-weight="600">4,6 %</text></g></g><g class="m65-s" tabindex="0"><rect x="26.8" y="12" width="52" height="120" fill="transparent"/><g class="m65-om"><path d="M 26.8,132 L 26.8,116.3 L 28.8,115.1 L 30.8,113.7 L 32.8,112.4 L 34.8,110.9 L 36.8,109.4 L 38.8,107.7 L 40.8,106.1 L 42.8,104.3 L 44.8,102.5 L 46.8,100.5 L 48.8,98.5 L 50.8,96.5 L 52.8,94.3 L 54.8,92.1 L 56.8,89.9 L 58.8,87.5 L 60.8,85.1 L 62.8,82.7 L 64.8,80.2 L 66.8,77.6 L 68.8,75 L 70.8,72.4 L 72.8,69.7 L 74.8,67 L 76.8,64.3 L 78.8,61.6 L 80.8,58.9 L 82.8,56.2 L 84.8,53.6 L 86.8,50.9 L 88.8,48.3 L 90.8,45.7 L 92.8,43.2 L 94.8,40.7 L 96.8,38.3 L 98.8,36 L 100.8,33.8 L 102.8,31.7 L 104.8,29.6 L 106.8,27.7 L 108.8,25.9 L 110.8,24.3 L 112.8,22.7 L 114.8,21.4 L 116.8,20.1 L 118.8,19 L 120.8,18.1 L 122.8,17.4 L 124.8,16.8 L 126.8,16.3 L 128.8,16.1 L 130.8,16 L 132.8,16.1 L 134.8,16.3 L 136.8,16.8 L 138.8,17.4 L 140.8,18.1 L 142.8,19 L 144.8,20.1 L 146.8,21.4 L 148.8,22.7 L 150.8,24.3 L 152.8,25.9 L 154.8,27.7 L 156.8,29.6 L 158.8,31.7 L 160.8,33.8 L 162.8,36 L 164.8,38.3 L 166.8,40.7 L 168.8,43.2 L 170.8,45.7 L 172.8,48.3 L 174.8,50.9 L 176.8,53.6 L 178.8,56.2 L 180.8,58.9 L 182.8,61.6 L 184.8,64.3 L 186.8,67 L 188.8,69.7 L 190.8,72.4 L 192.8,75 L 194.8,77.6 L 196.8,80.2 L 198.8,82.7 L 200.8,85.1 L 202.8,87.5 L 204.8,89.9 L 206.8,92.1 L 208.8,94.3 L 210.8,96.5 L 212.8,98.5 L 214.8,100.5 L 216.8,102.5 L 218.8,104.3 L 220.8,106.1 L 222.8,107.7 L 224.8,109.4 L 226.8,110.9 L 228.8,112.4 L 230.8,113.7 L 232.8,115.1 L 234.8,116.3 L 234.8,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="52.8" y="128" font-size="15" text-anchor="middle" fill="#1f2530" class="m65-pc">13,6 %</text><g class="m65-lbl"><text x="2" y="26" font-size="15" text-anchor="start" fill="#1f2530">Inom</text><text x="2" y="43" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>:</text><text x="2" y="60" font-size="15" text-anchor="start" fill="#1f2530" font-weight="600">95,4 %</text></g></g><g class="m65-s" tabindex="0"><rect x="78.8" y="12" width="52" height="120" fill="transparent"/><g class="m65-om"><path d="M 78.8,132 L 78.8,61.6 L 80.8,58.9 L 82.8,56.2 L 84.8,53.6 L 86.8,50.9 L 88.8,48.3 L 90.8,45.7 L 92.8,43.2 L 94.8,40.7 L 96.8,38.3 L 98.8,36 L 100.8,33.8 L 102.8,31.7 L 104.8,29.6 L 106.8,27.7 L 108.8,25.9 L 110.8,24.3 L 112.8,22.7 L 114.8,21.4 L 116.8,20.1 L 118.8,19 L 120.8,18.1 L 122.8,17.4 L 124.8,16.8 L 126.8,16.3 L 128.8,16.1 L 130.8,16 L 132.8,16.1 L 134.8,16.3 L 136.8,16.8 L 138.8,17.4 L 140.8,18.1 L 142.8,19 L 144.8,20.1 L 146.8,21.4 L 148.8,22.7 L 150.8,24.3 L 152.8,25.9 L 154.8,27.7 L 156.8,29.6 L 158.8,31.7 L 160.8,33.8 L 162.8,36 L 164.8,38.3 L 166.8,40.7 L 168.8,43.2 L 170.8,45.7 L 172.8,48.3 L 174.8,50.9 L 176.8,53.6 L 178.8,56.2 L 180.8,58.9 L 182.8,61.6 L 182.8,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="104.8" y="98" font-size="15" text-anchor="middle" fill="#1f2530" class="m65-pc">34,1 %</text><g class="m65-lbl"><text x="2" y="26" font-size="15" text-anchor="start" fill="#1f2530">Inom</text><text x="2" y="43" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± <tspan font-style="italic">σ</tspan>:</text><text x="2" y="60" font-size="15" text-anchor="start" fill="#1f2530" font-weight="600">68,2 %</text></g></g><g class="m65-s" tabindex="0"><rect x="130.8" y="12" width="52" height="120" fill="transparent"/><g class="m65-om"><path d="M 78.8,132 L 78.8,61.6 L 80.8,58.9 L 82.8,56.2 L 84.8,53.6 L 86.8,50.9 L 88.8,48.3 L 90.8,45.7 L 92.8,43.2 L 94.8,40.7 L 96.8,38.3 L 98.8,36 L 100.8,33.8 L 102.8,31.7 L 104.8,29.6 L 106.8,27.7 L 108.8,25.9 L 110.8,24.3 L 112.8,22.7 L 114.8,21.4 L 116.8,20.1 L 118.8,19 L 120.8,18.1 L 122.8,17.4 L 124.8,16.8 L 126.8,16.3 L 128.8,16.1 L 130.8,16 L 132.8,16.1 L 134.8,16.3 L 136.8,16.8 L 138.8,17.4 L 140.8,18.1 L 142.8,19 L 144.8,20.1 L 146.8,21.4 L 148.8,22.7 L 150.8,24.3 L 152.8,25.9 L 154.8,27.7 L 156.8,29.6 L 158.8,31.7 L 160.8,33.8 L 162.8,36 L 164.8,38.3 L 166.8,40.7 L 168.8,43.2 L 170.8,45.7 L 172.8,48.3 L 174.8,50.9 L 176.8,53.6 L 178.8,56.2 L 180.8,58.9 L 182.8,61.6 L 182.8,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="156.8" y="98" font-size="15" text-anchor="middle" fill="#1f2530" class="m65-pc">34,1 %</text><g class="m65-lbl"><text x="264.6" y="26" font-size="15" text-anchor="end" fill="#1f2530">Inom</text><text x="264.6" y="43" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± <tspan font-style="italic">σ</tspan>:</text><text x="264.6" y="60" font-size="15" text-anchor="end" fill="#1f2530" font-weight="600">68,2 %</text></g></g><g class="m65-s" tabindex="0"><rect x="182.8" y="12" width="52" height="120" fill="transparent"/><g class="m65-om"><path d="M 26.8,132 L 26.8,116.3 L 28.8,115.1 L 30.8,113.7 L 32.8,112.4 L 34.8,110.9 L 36.8,109.4 L 38.8,107.7 L 40.8,106.1 L 42.8,104.3 L 44.8,102.5 L 46.8,100.5 L 48.8,98.5 L 50.8,96.5 L 52.8,94.3 L 54.8,92.1 L 56.8,89.9 L 58.8,87.5 L 60.8,85.1 L 62.8,82.7 L 64.8,80.2 L 66.8,77.6 L 68.8,75 L 70.8,72.4 L 72.8,69.7 L 74.8,67 L 76.8,64.3 L 78.8,61.6 L 80.8,58.9 L 82.8,56.2 L 84.8,53.6 L 86.8,50.9 L 88.8,48.3 L 90.8,45.7 L 92.8,43.2 L 94.8,40.7 L 96.8,38.3 L 98.8,36 L 100.8,33.8 L 102.8,31.7 L 104.8,29.6 L 106.8,27.7 L 108.8,25.9 L 110.8,24.3 L 112.8,22.7 L 114.8,21.4 L 116.8,20.1 L 118.8,19 L 120.8,18.1 L 122.8,17.4 L 124.8,16.8 L 126.8,16.3 L 128.8,16.1 L 130.8,16 L 132.8,16.1 L 134.8,16.3 L 136.8,16.8 L 138.8,17.4 L 140.8,18.1 L 142.8,19 L 144.8,20.1 L 146.8,21.4 L 148.8,22.7 L 150.8,24.3 L 152.8,25.9 L 154.8,27.7 L 156.8,29.6 L 158.8,31.7 L 160.8,33.8 L 162.8,36 L 164.8,38.3 L 166.8,40.7 L 168.8,43.2 L 170.8,45.7 L 172.8,48.3 L 174.8,50.9 L 176.8,53.6 L 178.8,56.2 L 180.8,58.9 L 182.8,61.6 L 184.8,64.3 L 186.8,67 L 188.8,69.7 L 190.8,72.4 L 192.8,75 L 194.8,77.6 L 196.8,80.2 L 198.8,82.7 L 200.8,85.1 L 202.8,87.5 L 204.8,89.9 L 206.8,92.1 L 208.8,94.3 L 210.8,96.5 L 212.8,98.5 L 214.8,100.5 L 216.8,102.5 L 218.8,104.3 L 220.8,106.1 L 222.8,107.7 L 224.8,109.4 L 226.8,110.9 L 228.8,112.4 L 230.8,113.7 L 232.8,115.1 L 234.8,116.3 L 234.8,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="208.8" y="128" font-size="15" text-anchor="middle" fill="#1f2530" class="m65-pc">13,6 %</text><g class="m65-lbl"><text x="264.6" y="26" font-size="15" text-anchor="end" fill="#1f2530">Inom</text><text x="264.6" y="43" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>:</text><text x="264.6" y="60" font-size="15" text-anchor="end" fill="#1f2530" font-weight="600">95,4 %</text></g></g><g class="m65-s" tabindex="0"><rect x="234.8" y="12" width="31.8" height="120" fill="transparent"/><g class="m65-om"><path d="M 6,132 L 6,125.5 L 8,124.9 L 10,124.2 L 12,123.5 L 14,122.7 L 16,121.9 L 18,121 L 20,120 L 22,119 L 24,117.9 L 26,116.8 L 26.8,116.3 L 26.8,132 Z" fill="#8fb8d8" fill-opacity="1"/><path d="M 234.8,132 L 234.8,116.3 L 236.8,117.5 L 238.8,118.6 L 240.8,119.6 L 242.8,120.6 L 244.8,121.5 L 246.8,122.4 L 248.8,123.2 L 250.8,123.9 L 252.8,124.6 L 254.8,125.2 L 255.6,125.5 L 255.6,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="238.4" y="97" font-size="15" text-anchor="middle" fill="#1f2530" class="m65-pc">2,3 %</text><g class="m65-lbl"><text x="264.6" y="26" font-size="15" text-anchor="end" fill="#1f2530">Utanför</text><text x="264.6" y="43" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>:</text><text x="264.6" y="60" font-size="15" text-anchor="end" fill="#1f2530" font-weight="600">4,6 %</text></g></g><text x="26.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> − 2<tspan font-style="italic">σ</tspan></text><text x="78.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> − <tspan font-style="italic">σ</tspan></text><text x="130.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan></text><text x="182.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> + <tspan font-style="italic">σ</tspan></text><text x="234.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> + 2<tspan font-style="italic">σ</tspan></text></svg>

Peka eller tryck på ett område så visas den samlade andelen på båda sidor om medelvärdet.
:::

::: formel "Normalfördelning"
- Mellan $\mu$ och $\mu + \sigma$ ligger 34,1 %.
- Mellan $\mu + \sigma$ och $\mu + 2\sigma$ ligger 13,6 %.
- Över $\mu + 2\sigma$ ligger 2,3 %.

Andelarna är lika stora på andra sidan om medelvärdet.
:::

Hälften av värdena ligger på varje sida om medelvärdet: $34{,}1\ \% + 13{,}6\ \% + 2{,}3\ \% = 50\ \%$.

::: exempel "Exempel 1 — Använda procentsatserna (Grund)"
hjälpmedel: utan
::: variant standard
**Längden hos vuxna kvinnor i ett land är normalfördelad med medelvärdet 166 cm och standardavvikelsen 6 cm.<br>a) Hur stor andel av kvinnorna är mellan 160 och 178 cm långa?<br>b) Hur stor andel av kvinnorna är kortare än 160 cm?<br>c) Ungefär hur många av 400 kvinnor är kortare än 160 cm?**

::: handskrift
typ: ma2a-normalvariant
variant: standard
:::

::: textlosning
Vi ritar kurvan och skriver medelvärdet 166 under toppen. Sedan går vi ett steg på 6 cm i taget åt båda hållen.

::: figur
<svg viewBox="-1 -116 285 160" width="342" height="192" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Normalfördelningskurva med värdena 154, 160, 166, 172, 178 cm under kurvan. Området från 160 till 178 är blått och består av 34,1, 34,1 och 13,6 procent. Området under 160 är orange och består av 13,6 och 2,3 procent.">
<path d="M 78.8,0 L 78.8,-67.9 L 80.8,-70.5 L 82.8,-73.1 L 84.8,-75.7 L 86.8,-78.3 L 88.8,-80.8 L 90.8,-83.3 L 92.8,-85.8 L 94.8,-88.1 L 96.8,-90.4 L 98.8,-92.7 L 100.8,-94.8 L 102.8,-96.9 L 104.8,-98.8 L 106.8,-100.7 L 108.8,-102.4 L 110.8,-104 L 112.8,-105.5 L 114.8,-106.8 L 116.8,-108 L 118.8,-109.1 L 120.8,-109.9 L 122.8,-110.7 L 124.8,-111.3 L 126.8,-111.7 L 128.8,-111.9 L 130.8,-112 L 132.8,-111.9 L 134.8,-111.7 L 136.8,-111.3 L 138.8,-110.7 L 140.8,-109.9 L 142.8,-109.1 L 144.8,-108 L 146.8,-106.8 L 148.8,-105.5 L 150.8,-104 L 152.8,-102.4 L 154.8,-100.7 L 156.8,-98.8 L 158.8,-96.9 L 160.8,-94.8 L 162.8,-92.7 L 164.8,-90.4 L 166.8,-88.1 L 168.8,-85.8 L 170.8,-83.3 L 172.8,-80.8 L 174.8,-78.3 L 176.8,-75.7 L 178.8,-73.1 L 180.8,-70.5 L 182.8,-67.9 L 184.8,-65.3 L 186.8,-62.7 L 188.8,-60.1 L 190.8,-57.6 L 192.8,-55 L 194.8,-52.5 L 196.8,-50.1 L 198.8,-47.6 L 200.8,-45.3 L 202.8,-42.9 L 204.8,-40.7 L 206.8,-38.5 L 208.8,-36.4 L 210.8,-34.3 L 212.8,-32.3 L 214.8,-30.4 L 216.8,-28.5 L 218.8,-26.8 L 220.8,-25 L 222.8,-23.4 L 224.8,-21.9 L 226.8,-20.4 L 228.8,-19 L 230.8,-17.6 L 232.8,-16.4 L 234.8,-15.2 L 234.8,0 Z" fill="#8fb8d8" fill-opacity="0.55"/>
<path d="M 6,0 L 6,-6.3 L 8,-6.9 L 10,-7.6 L 12.1,-8.3 L 14.1,-9 L 16.1,-9.8 L 18.1,-10.7 L 20.2,-11.6 L 22.2,-12.6 L 24.2,-13.7 L 26.2,-14.8 L 28.2,-16 L 30.3,-17.3 L 32.3,-18.6 L 34.3,-20 L 36.3,-21.5 L 38.4,-23.1 L 40.4,-24.7 L 42.4,-26.4 L 44.4,-28.2 L 46.4,-30 L 48.5,-32 L 50.5,-34 L 52.5,-36.1 L 54.5,-38.2 L 56.6,-40.4 L 58.6,-42.7 L 60.6,-45 L 62.6,-47.4 L 64.6,-49.9 L 66.7,-52.3 L 68.7,-54.9 L 70.7,-57.4 L 72.7,-60 L 74.8,-62.7 L 76.8,-65.3 L 78.8,-67.9 L 78.8,0 Z" fill="#e9a07f" fill-opacity="0.55"/>
<line x1="26.8" y1="0" x2="26.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="26.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">154</text>
<line x1="78.8" y1="0" x2="78.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="78.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">160</text>
<line x1="130.8" y1="0" x2="130.8" y2="-112" stroke="#2b3a4a" stroke-width="1"/>
<text x="130.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">166</text>
<line x1="182.8" y1="0" x2="182.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="182.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">172</text>
<line x1="234.8" y1="0" x2="234.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="234.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">178</text>
<path d="M 6,-6.3 L 8,-6.9 L 10,-7.5 L 12,-8.2 L 14,-9 L 16,-9.8 L 18,-10.6 L 20,-11.6 L 22,-12.5 L 24,-13.6 L 26,-14.7 L 27.9,-15.8 L 29.9,-17.1 L 31.9,-18.4 L 33.9,-19.8 L 35.9,-21.2 L 37.9,-22.7 L 39.9,-24.3 L 41.9,-26 L 43.9,-27.7 L 45.9,-29.5 L 47.9,-31.4 L 49.9,-33.4 L 51.9,-35.4 L 53.9,-37.5 L 55.9,-39.7 L 57.9,-41.9 L 59.9,-44.2 L 61.9,-46.5 L 63.9,-48.9 L 65.9,-51.4 L 67.9,-53.8 L 69.9,-56.4 L 71.8,-58.9 L 73.8,-61.5 L 75.8,-64.1 L 77.8,-66.7 L 79.8,-69.3 L 81.8,-71.9 L 83.8,-74.5 L 85.8,-77 L 87.8,-79.6 L 89.8,-82.1 L 91.8,-84.5 L 93.8,-86.9 L 95.8,-89.3 L 97.8,-91.6 L 99.8,-93.7 L 101.8,-95.8 L 103.8,-97.8 L 105.8,-99.7 L 107.8,-101.5 L 109.8,-103.2 L 111.8,-104.7 L 113.7,-106.1 L 115.7,-107.4 L 117.7,-108.5 L 119.7,-109.5 L 121.7,-110.3 L 123.7,-111 L 125.7,-111.5 L 127.7,-111.8 L 129.7,-112 L 131.7,-112 L 133.7,-111.8 L 135.7,-111.5 L 137.7,-111 L 139.7,-110.4 L 141.7,-109.6 L 143.7,-108.6 L 145.7,-107.5 L 147.7,-106.3 L 149.7,-104.9 L 151.7,-103.3 L 153.7,-101.7 L 155.7,-99.9 L 157.6,-98 L 159.6,-96 L 161.6,-93.9 L 163.6,-91.8 L 165.6,-89.5 L 167.6,-87.2 L 169.6,-84.8 L 171.6,-82.3 L 173.6,-79.8 L 175.6,-77.3 L 177.6,-74.7 L 179.6,-72.1 L 181.6,-69.5 L 183.6,-66.9 L 185.6,-64.3 L 187.6,-61.7 L 189.6,-59.1 L 191.6,-56.6 L 193.6,-54.1 L 195.6,-51.6 L 197.6,-49.1 L 199.5,-46.7 L 201.5,-44.4 L 203.5,-42.1 L 205.5,-39.9 L 207.5,-37.7 L 209.5,-35.6 L 211.5,-33.6 L 213.5,-31.6 L 215.5,-29.7 L 217.5,-27.9 L 219.5,-26.1 L 221.5,-24.5 L 223.5,-22.9 L 225.5,-21.3 L 227.5,-19.9 L 229.5,-18.5 L 231.5,-17.2 L 233.5,-15.9 L 235.5,-14.8 L 237.5,-13.7 L 239.5,-12.6 L 241.5,-11.6 L 243.4,-10.7 L 245.4,-9.9 L 247.4,-9.1 L 249.4,-8.3 L 251.4,-7.6 L 253.4,-6.9 L 255.4,-6.3 L 257.4,-5.8 L 259.4,-5.3 L 261.4,-4.8 L 263.4,-4.3" fill="none" stroke="#1d2733" stroke-width="2" stroke-linejoin="round"/>
<line x1="2" y1="0" x2="274" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="282,0 273,-4.5 273,4.5" fill="#2b3a4a"/>
<text x="104.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="156.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="208.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="52.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="24" y="-36" font-size="16.2" text-anchor="middle" fill="#1d2733">2,3 %</text>
<line x1="20" y1="-31" x2="14" y2="-6" stroke="#2b3a4a" stroke-width="1"/>
<text x="282" y="-22" font-size="16.2" text-anchor="end" fill="#1d2733">längd</text>
<text x="282" y="38" font-size="16.2" text-anchor="end" fill="#1d2733">cm</text>
</svg>
:::

**a)** Området från 160 till 178 är blått i figuren. Det består av tre delar:

$$
34{,}1\ \% + 34{,}1\ \% + 13{,}6\ \% = 81{,}8\ \%
$$

**Svar:** 81,8 %

**b)** Området under 160 är orange i figuren. Det består av två delar:

$$
13{,}6\ \% + 2{,}3\ \% = 15{,}9\ \%
$$

**Svar:** 15,9 %

**c)** Andelen från b) är 15,9 %. I decimalform är det 0,159:

$$
0{,}159 \cdot 400 = 63{,}6 \approx 64
$$

**Svar:** Ungefär 64 kvinnor
:::
:::

::: variant barn
**Vikten hos nyfödda barn är normalfördelad med medelvärdet 3 500 g och standardavvikelsen 500 g.<br>a) Hur stor andel av barnen väger mellan 3 000 och 4 500 g?<br>b) Hur stor andel av barnen väger mindre än 3 000 g?<br>c) Ungefär hur många av 600 nyfödda barn väger mindre än 3 000 g?**

::: handskrift
typ: ma2a-normalvariant
variant: barn
:::

::: textlosning
Vi ritar kurvan och skriver medelvärdet 3 500 under toppen. Sedan går vi ett steg på 500 g i taget åt båda hållen.

::: figur
<svg viewBox="-1 -116 285 160" width="342" height="192" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Normalfördelningskurva med värdena 2 500, 3 000, 3 500, 4 000, 4 500 g under kurvan. Området från 3 000 till 4 500 är blått och består av 34,1, 34,1 och 13,6 procent. Området under 3 000 är orange och består av 13,6 och 2,3 procent.">
<path d="M 78.8,0 L 78.8,-67.9 L 80.8,-70.5 L 82.8,-73.1 L 84.8,-75.7 L 86.8,-78.3 L 88.8,-80.8 L 90.8,-83.3 L 92.8,-85.8 L 94.8,-88.1 L 96.8,-90.4 L 98.8,-92.7 L 100.8,-94.8 L 102.8,-96.9 L 104.8,-98.8 L 106.8,-100.7 L 108.8,-102.4 L 110.8,-104 L 112.8,-105.5 L 114.8,-106.8 L 116.8,-108 L 118.8,-109.1 L 120.8,-109.9 L 122.8,-110.7 L 124.8,-111.3 L 126.8,-111.7 L 128.8,-111.9 L 130.8,-112 L 132.8,-111.9 L 134.8,-111.7 L 136.8,-111.3 L 138.8,-110.7 L 140.8,-109.9 L 142.8,-109.1 L 144.8,-108 L 146.8,-106.8 L 148.8,-105.5 L 150.8,-104 L 152.8,-102.4 L 154.8,-100.7 L 156.8,-98.8 L 158.8,-96.9 L 160.8,-94.8 L 162.8,-92.7 L 164.8,-90.4 L 166.8,-88.1 L 168.8,-85.8 L 170.8,-83.3 L 172.8,-80.8 L 174.8,-78.3 L 176.8,-75.7 L 178.8,-73.1 L 180.8,-70.5 L 182.8,-67.9 L 184.8,-65.3 L 186.8,-62.7 L 188.8,-60.1 L 190.8,-57.6 L 192.8,-55 L 194.8,-52.5 L 196.8,-50.1 L 198.8,-47.6 L 200.8,-45.3 L 202.8,-42.9 L 204.8,-40.7 L 206.8,-38.5 L 208.8,-36.4 L 210.8,-34.3 L 212.8,-32.3 L 214.8,-30.4 L 216.8,-28.5 L 218.8,-26.8 L 220.8,-25 L 222.8,-23.4 L 224.8,-21.9 L 226.8,-20.4 L 228.8,-19 L 230.8,-17.6 L 232.8,-16.4 L 234.8,-15.2 L 234.8,0 Z" fill="#8fb8d8" fill-opacity="0.55"/>
<path d="M 6,0 L 6,-6.3 L 8,-6.9 L 10,-7.6 L 12.1,-8.3 L 14.1,-9 L 16.1,-9.8 L 18.1,-10.7 L 20.2,-11.6 L 22.2,-12.6 L 24.2,-13.7 L 26.2,-14.8 L 28.2,-16 L 30.3,-17.3 L 32.3,-18.6 L 34.3,-20 L 36.3,-21.5 L 38.4,-23.1 L 40.4,-24.7 L 42.4,-26.4 L 44.4,-28.2 L 46.4,-30 L 48.5,-32 L 50.5,-34 L 52.5,-36.1 L 54.5,-38.2 L 56.6,-40.4 L 58.6,-42.7 L 60.6,-45 L 62.6,-47.4 L 64.6,-49.9 L 66.7,-52.3 L 68.7,-54.9 L 70.7,-57.4 L 72.7,-60 L 74.8,-62.7 L 76.8,-65.3 L 78.8,-67.9 L 78.8,0 Z" fill="#e9a07f" fill-opacity="0.55"/>
<line x1="26.8" y1="0" x2="26.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="26.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">2 500</text>
<line x1="78.8" y1="0" x2="78.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="78.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">3 000</text>
<line x1="130.8" y1="0" x2="130.8" y2="-112" stroke="#2b3a4a" stroke-width="1"/>
<text x="130.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">3 500</text>
<line x1="182.8" y1="0" x2="182.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="182.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">4 000</text>
<line x1="234.8" y1="0" x2="234.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="234.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">4 500</text>
<path d="M 6,-6.3 L 8,-6.9 L 10,-7.5 L 12,-8.2 L 14,-9 L 16,-9.8 L 18,-10.6 L 20,-11.6 L 22,-12.5 L 24,-13.6 L 26,-14.7 L 27.9,-15.8 L 29.9,-17.1 L 31.9,-18.4 L 33.9,-19.8 L 35.9,-21.2 L 37.9,-22.7 L 39.9,-24.3 L 41.9,-26 L 43.9,-27.7 L 45.9,-29.5 L 47.9,-31.4 L 49.9,-33.4 L 51.9,-35.4 L 53.9,-37.5 L 55.9,-39.7 L 57.9,-41.9 L 59.9,-44.2 L 61.9,-46.5 L 63.9,-48.9 L 65.9,-51.4 L 67.9,-53.8 L 69.9,-56.4 L 71.8,-58.9 L 73.8,-61.5 L 75.8,-64.1 L 77.8,-66.7 L 79.8,-69.3 L 81.8,-71.9 L 83.8,-74.5 L 85.8,-77 L 87.8,-79.6 L 89.8,-82.1 L 91.8,-84.5 L 93.8,-86.9 L 95.8,-89.3 L 97.8,-91.6 L 99.8,-93.7 L 101.8,-95.8 L 103.8,-97.8 L 105.8,-99.7 L 107.8,-101.5 L 109.8,-103.2 L 111.8,-104.7 L 113.7,-106.1 L 115.7,-107.4 L 117.7,-108.5 L 119.7,-109.5 L 121.7,-110.3 L 123.7,-111 L 125.7,-111.5 L 127.7,-111.8 L 129.7,-112 L 131.7,-112 L 133.7,-111.8 L 135.7,-111.5 L 137.7,-111 L 139.7,-110.4 L 141.7,-109.6 L 143.7,-108.6 L 145.7,-107.5 L 147.7,-106.3 L 149.7,-104.9 L 151.7,-103.3 L 153.7,-101.7 L 155.7,-99.9 L 157.6,-98 L 159.6,-96 L 161.6,-93.9 L 163.6,-91.8 L 165.6,-89.5 L 167.6,-87.2 L 169.6,-84.8 L 171.6,-82.3 L 173.6,-79.8 L 175.6,-77.3 L 177.6,-74.7 L 179.6,-72.1 L 181.6,-69.5 L 183.6,-66.9 L 185.6,-64.3 L 187.6,-61.7 L 189.6,-59.1 L 191.6,-56.6 L 193.6,-54.1 L 195.6,-51.6 L 197.6,-49.1 L 199.5,-46.7 L 201.5,-44.4 L 203.5,-42.1 L 205.5,-39.9 L 207.5,-37.7 L 209.5,-35.6 L 211.5,-33.6 L 213.5,-31.6 L 215.5,-29.7 L 217.5,-27.9 L 219.5,-26.1 L 221.5,-24.5 L 223.5,-22.9 L 225.5,-21.3 L 227.5,-19.9 L 229.5,-18.5 L 231.5,-17.2 L 233.5,-15.9 L 235.5,-14.8 L 237.5,-13.7 L 239.5,-12.6 L 241.5,-11.6 L 243.4,-10.7 L 245.4,-9.9 L 247.4,-9.1 L 249.4,-8.3 L 251.4,-7.6 L 253.4,-6.9 L 255.4,-6.3 L 257.4,-5.8 L 259.4,-5.3 L 261.4,-4.8 L 263.4,-4.3" fill="none" stroke="#1d2733" stroke-width="2" stroke-linejoin="round"/>
<line x1="2" y1="0" x2="274" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="282,0 273,-4.5 273,4.5" fill="#2b3a4a"/>
<text x="104.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="156.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="208.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="52.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="24" y="-36" font-size="16.2" text-anchor="middle" fill="#1d2733">2,3 %</text>
<line x1="20" y1="-31" x2="14" y2="-6" stroke="#2b3a4a" stroke-width="1"/>
<text x="282" y="-22" font-size="16.2" text-anchor="end" fill="#1d2733">vikt</text>
<text x="282" y="38" font-size="16.2" text-anchor="end" fill="#1d2733">g</text>
</svg>
:::

**a)** Området från 3 000 till 4 500 är blått i figuren. Det består av tre delar:

$$
34{,}1\ \% + 34{,}1\ \% + 13{,}6\ \% = 81{,}8\ \%
$$

**Svar:** 81,8 %

**b)** Området under 3 000 är orange i figuren. Det består av två delar:

$$
13{,}6\ \% + 2{,}3\ \% = 15{,}9\ \%
$$

**Svar:** 15,9 %

**c)** Andelen från b) är 15,9 %. I decimalform är det 0,159:

$$
0{,}159 \cdot 600 = 95{,}4 \approx 95
$$

**Svar:** Ungefär 95 barn
:::
:::

::: variant bygg
**Längden hos reglar från en kapsåg är normalfördelad med medelvärdet 3 000 mm och standardavvikelsen 4 mm.<br>a) Hur stor andel av reglarna är mellan 2 996 och 3 008 mm långa?<br>b) Hur stor andel av reglarna är kortare än 2 996 mm?<br>c) Ungefär hur många av 200 reglar är kortare än 2 996 mm?**

::: handskrift
typ: ma2a-normalvariant
variant: bygg
:::

::: textlosning
Vi ritar kurvan och skriver medelvärdet 3 000 under toppen. Sedan går vi ett steg på 4 mm i taget åt båda hållen.

::: figur
<svg viewBox="-1 -116 285 160" width="342" height="192" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Normalfördelningskurva med värdena 2 992, 2 996, 3 000, 3 004, 3 008 mm under kurvan. Området från 2 996 till 3 008 är blått och består av 34,1, 34,1 och 13,6 procent. Området under 2 996 är orange och består av 13,6 och 2,3 procent.">
<path d="M 78.8,0 L 78.8,-67.9 L 80.8,-70.5 L 82.8,-73.1 L 84.8,-75.7 L 86.8,-78.3 L 88.8,-80.8 L 90.8,-83.3 L 92.8,-85.8 L 94.8,-88.1 L 96.8,-90.4 L 98.8,-92.7 L 100.8,-94.8 L 102.8,-96.9 L 104.8,-98.8 L 106.8,-100.7 L 108.8,-102.4 L 110.8,-104 L 112.8,-105.5 L 114.8,-106.8 L 116.8,-108 L 118.8,-109.1 L 120.8,-109.9 L 122.8,-110.7 L 124.8,-111.3 L 126.8,-111.7 L 128.8,-111.9 L 130.8,-112 L 132.8,-111.9 L 134.8,-111.7 L 136.8,-111.3 L 138.8,-110.7 L 140.8,-109.9 L 142.8,-109.1 L 144.8,-108 L 146.8,-106.8 L 148.8,-105.5 L 150.8,-104 L 152.8,-102.4 L 154.8,-100.7 L 156.8,-98.8 L 158.8,-96.9 L 160.8,-94.8 L 162.8,-92.7 L 164.8,-90.4 L 166.8,-88.1 L 168.8,-85.8 L 170.8,-83.3 L 172.8,-80.8 L 174.8,-78.3 L 176.8,-75.7 L 178.8,-73.1 L 180.8,-70.5 L 182.8,-67.9 L 184.8,-65.3 L 186.8,-62.7 L 188.8,-60.1 L 190.8,-57.6 L 192.8,-55 L 194.8,-52.5 L 196.8,-50.1 L 198.8,-47.6 L 200.8,-45.3 L 202.8,-42.9 L 204.8,-40.7 L 206.8,-38.5 L 208.8,-36.4 L 210.8,-34.3 L 212.8,-32.3 L 214.8,-30.4 L 216.8,-28.5 L 218.8,-26.8 L 220.8,-25 L 222.8,-23.4 L 224.8,-21.9 L 226.8,-20.4 L 228.8,-19 L 230.8,-17.6 L 232.8,-16.4 L 234.8,-15.2 L 234.8,0 Z" fill="#8fb8d8" fill-opacity="0.55"/>
<path d="M 6,0 L 6,-6.3 L 8,-6.9 L 10,-7.6 L 12.1,-8.3 L 14.1,-9 L 16.1,-9.8 L 18.1,-10.7 L 20.2,-11.6 L 22.2,-12.6 L 24.2,-13.7 L 26.2,-14.8 L 28.2,-16 L 30.3,-17.3 L 32.3,-18.6 L 34.3,-20 L 36.3,-21.5 L 38.4,-23.1 L 40.4,-24.7 L 42.4,-26.4 L 44.4,-28.2 L 46.4,-30 L 48.5,-32 L 50.5,-34 L 52.5,-36.1 L 54.5,-38.2 L 56.6,-40.4 L 58.6,-42.7 L 60.6,-45 L 62.6,-47.4 L 64.6,-49.9 L 66.7,-52.3 L 68.7,-54.9 L 70.7,-57.4 L 72.7,-60 L 74.8,-62.7 L 76.8,-65.3 L 78.8,-67.9 L 78.8,0 Z" fill="#e9a07f" fill-opacity="0.55"/>
<line x1="26.8" y1="0" x2="26.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="26.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">2 992</text>
<line x1="78.8" y1="0" x2="78.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="78.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">2 996</text>
<line x1="130.8" y1="0" x2="130.8" y2="-112" stroke="#2b3a4a" stroke-width="1"/>
<text x="130.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">3 000</text>
<line x1="182.8" y1="0" x2="182.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="182.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">3 004</text>
<line x1="234.8" y1="0" x2="234.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="234.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">3 008</text>
<path d="M 6,-6.3 L 8,-6.9 L 10,-7.5 L 12,-8.2 L 14,-9 L 16,-9.8 L 18,-10.6 L 20,-11.6 L 22,-12.5 L 24,-13.6 L 26,-14.7 L 27.9,-15.8 L 29.9,-17.1 L 31.9,-18.4 L 33.9,-19.8 L 35.9,-21.2 L 37.9,-22.7 L 39.9,-24.3 L 41.9,-26 L 43.9,-27.7 L 45.9,-29.5 L 47.9,-31.4 L 49.9,-33.4 L 51.9,-35.4 L 53.9,-37.5 L 55.9,-39.7 L 57.9,-41.9 L 59.9,-44.2 L 61.9,-46.5 L 63.9,-48.9 L 65.9,-51.4 L 67.9,-53.8 L 69.9,-56.4 L 71.8,-58.9 L 73.8,-61.5 L 75.8,-64.1 L 77.8,-66.7 L 79.8,-69.3 L 81.8,-71.9 L 83.8,-74.5 L 85.8,-77 L 87.8,-79.6 L 89.8,-82.1 L 91.8,-84.5 L 93.8,-86.9 L 95.8,-89.3 L 97.8,-91.6 L 99.8,-93.7 L 101.8,-95.8 L 103.8,-97.8 L 105.8,-99.7 L 107.8,-101.5 L 109.8,-103.2 L 111.8,-104.7 L 113.7,-106.1 L 115.7,-107.4 L 117.7,-108.5 L 119.7,-109.5 L 121.7,-110.3 L 123.7,-111 L 125.7,-111.5 L 127.7,-111.8 L 129.7,-112 L 131.7,-112 L 133.7,-111.8 L 135.7,-111.5 L 137.7,-111 L 139.7,-110.4 L 141.7,-109.6 L 143.7,-108.6 L 145.7,-107.5 L 147.7,-106.3 L 149.7,-104.9 L 151.7,-103.3 L 153.7,-101.7 L 155.7,-99.9 L 157.6,-98 L 159.6,-96 L 161.6,-93.9 L 163.6,-91.8 L 165.6,-89.5 L 167.6,-87.2 L 169.6,-84.8 L 171.6,-82.3 L 173.6,-79.8 L 175.6,-77.3 L 177.6,-74.7 L 179.6,-72.1 L 181.6,-69.5 L 183.6,-66.9 L 185.6,-64.3 L 187.6,-61.7 L 189.6,-59.1 L 191.6,-56.6 L 193.6,-54.1 L 195.6,-51.6 L 197.6,-49.1 L 199.5,-46.7 L 201.5,-44.4 L 203.5,-42.1 L 205.5,-39.9 L 207.5,-37.7 L 209.5,-35.6 L 211.5,-33.6 L 213.5,-31.6 L 215.5,-29.7 L 217.5,-27.9 L 219.5,-26.1 L 221.5,-24.5 L 223.5,-22.9 L 225.5,-21.3 L 227.5,-19.9 L 229.5,-18.5 L 231.5,-17.2 L 233.5,-15.9 L 235.5,-14.8 L 237.5,-13.7 L 239.5,-12.6 L 241.5,-11.6 L 243.4,-10.7 L 245.4,-9.9 L 247.4,-9.1 L 249.4,-8.3 L 251.4,-7.6 L 253.4,-6.9 L 255.4,-6.3 L 257.4,-5.8 L 259.4,-5.3 L 261.4,-4.8 L 263.4,-4.3" fill="none" stroke="#1d2733" stroke-width="2" stroke-linejoin="round"/>
<line x1="2" y1="0" x2="274" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="282,0 273,-4.5 273,4.5" fill="#2b3a4a"/>
<text x="104.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="156.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="208.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="52.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="24" y="-36" font-size="16.2" text-anchor="middle" fill="#1d2733">2,3 %</text>
<line x1="20" y1="-31" x2="14" y2="-6" stroke="#2b3a4a" stroke-width="1"/>
<text x="282" y="-22" font-size="16.2" text-anchor="end" fill="#1d2733">längd</text>
<text x="282" y="38" font-size="16.2" text-anchor="end" fill="#1d2733">mm</text>
</svg>
:::

**a)** Området från 2 996 till 3 008 är blått i figuren. Det består av tre delar:

$$
34{,}1\ \% + 34{,}1\ \% + 13{,}6\ \% = 81{,}8\ \%
$$

**Svar:** 81,8 %

**b)** Området under 2 996 är orange i figuren. Det består av två delar:

$$
13{,}6\ \% + 2{,}3\ \% = 15{,}9\ \%
$$

**Svar:** 15,9 %

**c)** Andelen från b) är 15,9 %. I decimalform är det 0,159:

$$
0{,}159 \cdot 200 = 31{,}8 \approx 32
$$

**Svar:** Ungefär 32 reglar
:::
:::

::: variant el
**Laddtiden för en sorts elcykelbatteri är normalfördelad med medelvärdet 240 min och standardavvikelsen 15 min.<br>a) Hur stor andel av batterierna laddas på mellan 225 och 270 min?<br>b) Hur stor andel av batterierna laddas på mindre än 225 min?<br>c) Ungefär hur många av 300 batterier laddas på mindre än 225 min?**

::: handskrift
typ: ma2a-normalvariant
variant: el
:::

::: textlosning
Vi ritar kurvan och skriver medelvärdet 240 under toppen. Sedan går vi ett steg på 15 min i taget åt båda hållen.

::: figur
<svg viewBox="-1 -116 285 160" width="342" height="192" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Normalfördelningskurva med värdena 210, 225, 240, 255, 270 min under kurvan. Området från 225 till 270 är blått och består av 34,1, 34,1 och 13,6 procent. Området under 225 är orange och består av 13,6 och 2,3 procent.">
<path d="M 78.8,0 L 78.8,-67.9 L 80.8,-70.5 L 82.8,-73.1 L 84.8,-75.7 L 86.8,-78.3 L 88.8,-80.8 L 90.8,-83.3 L 92.8,-85.8 L 94.8,-88.1 L 96.8,-90.4 L 98.8,-92.7 L 100.8,-94.8 L 102.8,-96.9 L 104.8,-98.8 L 106.8,-100.7 L 108.8,-102.4 L 110.8,-104 L 112.8,-105.5 L 114.8,-106.8 L 116.8,-108 L 118.8,-109.1 L 120.8,-109.9 L 122.8,-110.7 L 124.8,-111.3 L 126.8,-111.7 L 128.8,-111.9 L 130.8,-112 L 132.8,-111.9 L 134.8,-111.7 L 136.8,-111.3 L 138.8,-110.7 L 140.8,-109.9 L 142.8,-109.1 L 144.8,-108 L 146.8,-106.8 L 148.8,-105.5 L 150.8,-104 L 152.8,-102.4 L 154.8,-100.7 L 156.8,-98.8 L 158.8,-96.9 L 160.8,-94.8 L 162.8,-92.7 L 164.8,-90.4 L 166.8,-88.1 L 168.8,-85.8 L 170.8,-83.3 L 172.8,-80.8 L 174.8,-78.3 L 176.8,-75.7 L 178.8,-73.1 L 180.8,-70.5 L 182.8,-67.9 L 184.8,-65.3 L 186.8,-62.7 L 188.8,-60.1 L 190.8,-57.6 L 192.8,-55 L 194.8,-52.5 L 196.8,-50.1 L 198.8,-47.6 L 200.8,-45.3 L 202.8,-42.9 L 204.8,-40.7 L 206.8,-38.5 L 208.8,-36.4 L 210.8,-34.3 L 212.8,-32.3 L 214.8,-30.4 L 216.8,-28.5 L 218.8,-26.8 L 220.8,-25 L 222.8,-23.4 L 224.8,-21.9 L 226.8,-20.4 L 228.8,-19 L 230.8,-17.6 L 232.8,-16.4 L 234.8,-15.2 L 234.8,0 Z" fill="#8fb8d8" fill-opacity="0.55"/>
<path d="M 6,0 L 6,-6.3 L 8,-6.9 L 10,-7.6 L 12.1,-8.3 L 14.1,-9 L 16.1,-9.8 L 18.1,-10.7 L 20.2,-11.6 L 22.2,-12.6 L 24.2,-13.7 L 26.2,-14.8 L 28.2,-16 L 30.3,-17.3 L 32.3,-18.6 L 34.3,-20 L 36.3,-21.5 L 38.4,-23.1 L 40.4,-24.7 L 42.4,-26.4 L 44.4,-28.2 L 46.4,-30 L 48.5,-32 L 50.5,-34 L 52.5,-36.1 L 54.5,-38.2 L 56.6,-40.4 L 58.6,-42.7 L 60.6,-45 L 62.6,-47.4 L 64.6,-49.9 L 66.7,-52.3 L 68.7,-54.9 L 70.7,-57.4 L 72.7,-60 L 74.8,-62.7 L 76.8,-65.3 L 78.8,-67.9 L 78.8,0 Z" fill="#e9a07f" fill-opacity="0.55"/>
<line x1="26.8" y1="0" x2="26.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="26.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">210</text>
<line x1="78.8" y1="0" x2="78.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="78.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">225</text>
<line x1="130.8" y1="0" x2="130.8" y2="-112" stroke="#2b3a4a" stroke-width="1"/>
<text x="130.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">240</text>
<line x1="182.8" y1="0" x2="182.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="182.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">255</text>
<line x1="234.8" y1="0" x2="234.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="234.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">270</text>
<path d="M 6,-6.3 L 8,-6.9 L 10,-7.5 L 12,-8.2 L 14,-9 L 16,-9.8 L 18,-10.6 L 20,-11.6 L 22,-12.5 L 24,-13.6 L 26,-14.7 L 27.9,-15.8 L 29.9,-17.1 L 31.9,-18.4 L 33.9,-19.8 L 35.9,-21.2 L 37.9,-22.7 L 39.9,-24.3 L 41.9,-26 L 43.9,-27.7 L 45.9,-29.5 L 47.9,-31.4 L 49.9,-33.4 L 51.9,-35.4 L 53.9,-37.5 L 55.9,-39.7 L 57.9,-41.9 L 59.9,-44.2 L 61.9,-46.5 L 63.9,-48.9 L 65.9,-51.4 L 67.9,-53.8 L 69.9,-56.4 L 71.8,-58.9 L 73.8,-61.5 L 75.8,-64.1 L 77.8,-66.7 L 79.8,-69.3 L 81.8,-71.9 L 83.8,-74.5 L 85.8,-77 L 87.8,-79.6 L 89.8,-82.1 L 91.8,-84.5 L 93.8,-86.9 L 95.8,-89.3 L 97.8,-91.6 L 99.8,-93.7 L 101.8,-95.8 L 103.8,-97.8 L 105.8,-99.7 L 107.8,-101.5 L 109.8,-103.2 L 111.8,-104.7 L 113.7,-106.1 L 115.7,-107.4 L 117.7,-108.5 L 119.7,-109.5 L 121.7,-110.3 L 123.7,-111 L 125.7,-111.5 L 127.7,-111.8 L 129.7,-112 L 131.7,-112 L 133.7,-111.8 L 135.7,-111.5 L 137.7,-111 L 139.7,-110.4 L 141.7,-109.6 L 143.7,-108.6 L 145.7,-107.5 L 147.7,-106.3 L 149.7,-104.9 L 151.7,-103.3 L 153.7,-101.7 L 155.7,-99.9 L 157.6,-98 L 159.6,-96 L 161.6,-93.9 L 163.6,-91.8 L 165.6,-89.5 L 167.6,-87.2 L 169.6,-84.8 L 171.6,-82.3 L 173.6,-79.8 L 175.6,-77.3 L 177.6,-74.7 L 179.6,-72.1 L 181.6,-69.5 L 183.6,-66.9 L 185.6,-64.3 L 187.6,-61.7 L 189.6,-59.1 L 191.6,-56.6 L 193.6,-54.1 L 195.6,-51.6 L 197.6,-49.1 L 199.5,-46.7 L 201.5,-44.4 L 203.5,-42.1 L 205.5,-39.9 L 207.5,-37.7 L 209.5,-35.6 L 211.5,-33.6 L 213.5,-31.6 L 215.5,-29.7 L 217.5,-27.9 L 219.5,-26.1 L 221.5,-24.5 L 223.5,-22.9 L 225.5,-21.3 L 227.5,-19.9 L 229.5,-18.5 L 231.5,-17.2 L 233.5,-15.9 L 235.5,-14.8 L 237.5,-13.7 L 239.5,-12.6 L 241.5,-11.6 L 243.4,-10.7 L 245.4,-9.9 L 247.4,-9.1 L 249.4,-8.3 L 251.4,-7.6 L 253.4,-6.9 L 255.4,-6.3 L 257.4,-5.8 L 259.4,-5.3 L 261.4,-4.8 L 263.4,-4.3" fill="none" stroke="#1d2733" stroke-width="2" stroke-linejoin="round"/>
<line x1="2" y1="0" x2="274" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="282,0 273,-4.5 273,4.5" fill="#2b3a4a"/>
<text x="104.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="156.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="208.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="52.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="24" y="-36" font-size="16.2" text-anchor="middle" fill="#1d2733">2,3 %</text>
<line x1="20" y1="-31" x2="14" y2="-6" stroke="#2b3a4a" stroke-width="1"/>
<text x="282" y="-22" font-size="16.2" text-anchor="end" fill="#1d2733">tid</text>
<text x="282" y="38" font-size="16.2" text-anchor="end" fill="#1d2733">min</text>
</svg>
:::

**a)** Området från 225 till 270 är blått i figuren. Det består av tre delar:

$$
34{,}1\ \% + 34{,}1\ \% + 13{,}6\ \% = 81{,}8\ \%
$$

**Svar:** 81,8 %

**b)** Området under 225 är orange i figuren. Det består av två delar:

$$
13{,}6\ \% + 2{,}3\ \% = 15{,}9\ \%
$$

**Svar:** 15,9 %

**c)** Andelen från b) är 15,9 %. I decimalform är det 0,159:

$$
0{,}159 \cdot 300 = 47{,}7 \approx 48
$$

**Svar:** Ungefär 48 batterier
:::
:::

::: variant fordon
**En sorts däck håller olika länge. Sträckan är normalfördelad med medelvärdet 4 500 mil och standardavvikelsen 500 mil.<br>a) Hur stor andel av däcken håller mellan 4 000 och 5 500 mil?<br>b) Hur stor andel av däcken håller mindre än 4 000 mil?<br>c) Ungefär hur många av 400 däck håller mindre än 4 000 mil?**

::: handskrift
typ: ma2a-normalvariant
variant: fordon
:::

::: textlosning
Vi ritar kurvan och skriver medelvärdet 4 500 under toppen. Sedan går vi ett steg på 500 mil i taget åt båda hållen.

::: figur
<svg viewBox="-1 -116 285 160" width="342" height="192" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Normalfördelningskurva med värdena 3 500, 4 000, 4 500, 5 000, 5 500 mil under kurvan. Området från 4 000 till 5 500 är blått och består av 34,1, 34,1 och 13,6 procent. Området under 4 000 är orange och består av 13,6 och 2,3 procent.">
<path d="M 78.8,0 L 78.8,-67.9 L 80.8,-70.5 L 82.8,-73.1 L 84.8,-75.7 L 86.8,-78.3 L 88.8,-80.8 L 90.8,-83.3 L 92.8,-85.8 L 94.8,-88.1 L 96.8,-90.4 L 98.8,-92.7 L 100.8,-94.8 L 102.8,-96.9 L 104.8,-98.8 L 106.8,-100.7 L 108.8,-102.4 L 110.8,-104 L 112.8,-105.5 L 114.8,-106.8 L 116.8,-108 L 118.8,-109.1 L 120.8,-109.9 L 122.8,-110.7 L 124.8,-111.3 L 126.8,-111.7 L 128.8,-111.9 L 130.8,-112 L 132.8,-111.9 L 134.8,-111.7 L 136.8,-111.3 L 138.8,-110.7 L 140.8,-109.9 L 142.8,-109.1 L 144.8,-108 L 146.8,-106.8 L 148.8,-105.5 L 150.8,-104 L 152.8,-102.4 L 154.8,-100.7 L 156.8,-98.8 L 158.8,-96.9 L 160.8,-94.8 L 162.8,-92.7 L 164.8,-90.4 L 166.8,-88.1 L 168.8,-85.8 L 170.8,-83.3 L 172.8,-80.8 L 174.8,-78.3 L 176.8,-75.7 L 178.8,-73.1 L 180.8,-70.5 L 182.8,-67.9 L 184.8,-65.3 L 186.8,-62.7 L 188.8,-60.1 L 190.8,-57.6 L 192.8,-55 L 194.8,-52.5 L 196.8,-50.1 L 198.8,-47.6 L 200.8,-45.3 L 202.8,-42.9 L 204.8,-40.7 L 206.8,-38.5 L 208.8,-36.4 L 210.8,-34.3 L 212.8,-32.3 L 214.8,-30.4 L 216.8,-28.5 L 218.8,-26.8 L 220.8,-25 L 222.8,-23.4 L 224.8,-21.9 L 226.8,-20.4 L 228.8,-19 L 230.8,-17.6 L 232.8,-16.4 L 234.8,-15.2 L 234.8,0 Z" fill="#8fb8d8" fill-opacity="0.55"/>
<path d="M 6,0 L 6,-6.3 L 8,-6.9 L 10,-7.6 L 12.1,-8.3 L 14.1,-9 L 16.1,-9.8 L 18.1,-10.7 L 20.2,-11.6 L 22.2,-12.6 L 24.2,-13.7 L 26.2,-14.8 L 28.2,-16 L 30.3,-17.3 L 32.3,-18.6 L 34.3,-20 L 36.3,-21.5 L 38.4,-23.1 L 40.4,-24.7 L 42.4,-26.4 L 44.4,-28.2 L 46.4,-30 L 48.5,-32 L 50.5,-34 L 52.5,-36.1 L 54.5,-38.2 L 56.6,-40.4 L 58.6,-42.7 L 60.6,-45 L 62.6,-47.4 L 64.6,-49.9 L 66.7,-52.3 L 68.7,-54.9 L 70.7,-57.4 L 72.7,-60 L 74.8,-62.7 L 76.8,-65.3 L 78.8,-67.9 L 78.8,0 Z" fill="#e9a07f" fill-opacity="0.55"/>
<line x1="26.8" y1="0" x2="26.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="26.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">3 500</text>
<line x1="78.8" y1="0" x2="78.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="78.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">4 000</text>
<line x1="130.8" y1="0" x2="130.8" y2="-112" stroke="#2b3a4a" stroke-width="1"/>
<text x="130.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">4 500</text>
<line x1="182.8" y1="0" x2="182.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="182.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">5 000</text>
<line x1="234.8" y1="0" x2="234.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="234.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">5 500</text>
<path d="M 6,-6.3 L 8,-6.9 L 10,-7.5 L 12,-8.2 L 14,-9 L 16,-9.8 L 18,-10.6 L 20,-11.6 L 22,-12.5 L 24,-13.6 L 26,-14.7 L 27.9,-15.8 L 29.9,-17.1 L 31.9,-18.4 L 33.9,-19.8 L 35.9,-21.2 L 37.9,-22.7 L 39.9,-24.3 L 41.9,-26 L 43.9,-27.7 L 45.9,-29.5 L 47.9,-31.4 L 49.9,-33.4 L 51.9,-35.4 L 53.9,-37.5 L 55.9,-39.7 L 57.9,-41.9 L 59.9,-44.2 L 61.9,-46.5 L 63.9,-48.9 L 65.9,-51.4 L 67.9,-53.8 L 69.9,-56.4 L 71.8,-58.9 L 73.8,-61.5 L 75.8,-64.1 L 77.8,-66.7 L 79.8,-69.3 L 81.8,-71.9 L 83.8,-74.5 L 85.8,-77 L 87.8,-79.6 L 89.8,-82.1 L 91.8,-84.5 L 93.8,-86.9 L 95.8,-89.3 L 97.8,-91.6 L 99.8,-93.7 L 101.8,-95.8 L 103.8,-97.8 L 105.8,-99.7 L 107.8,-101.5 L 109.8,-103.2 L 111.8,-104.7 L 113.7,-106.1 L 115.7,-107.4 L 117.7,-108.5 L 119.7,-109.5 L 121.7,-110.3 L 123.7,-111 L 125.7,-111.5 L 127.7,-111.8 L 129.7,-112 L 131.7,-112 L 133.7,-111.8 L 135.7,-111.5 L 137.7,-111 L 139.7,-110.4 L 141.7,-109.6 L 143.7,-108.6 L 145.7,-107.5 L 147.7,-106.3 L 149.7,-104.9 L 151.7,-103.3 L 153.7,-101.7 L 155.7,-99.9 L 157.6,-98 L 159.6,-96 L 161.6,-93.9 L 163.6,-91.8 L 165.6,-89.5 L 167.6,-87.2 L 169.6,-84.8 L 171.6,-82.3 L 173.6,-79.8 L 175.6,-77.3 L 177.6,-74.7 L 179.6,-72.1 L 181.6,-69.5 L 183.6,-66.9 L 185.6,-64.3 L 187.6,-61.7 L 189.6,-59.1 L 191.6,-56.6 L 193.6,-54.1 L 195.6,-51.6 L 197.6,-49.1 L 199.5,-46.7 L 201.5,-44.4 L 203.5,-42.1 L 205.5,-39.9 L 207.5,-37.7 L 209.5,-35.6 L 211.5,-33.6 L 213.5,-31.6 L 215.5,-29.7 L 217.5,-27.9 L 219.5,-26.1 L 221.5,-24.5 L 223.5,-22.9 L 225.5,-21.3 L 227.5,-19.9 L 229.5,-18.5 L 231.5,-17.2 L 233.5,-15.9 L 235.5,-14.8 L 237.5,-13.7 L 239.5,-12.6 L 241.5,-11.6 L 243.4,-10.7 L 245.4,-9.9 L 247.4,-9.1 L 249.4,-8.3 L 251.4,-7.6 L 253.4,-6.9 L 255.4,-6.3 L 257.4,-5.8 L 259.4,-5.3 L 261.4,-4.8 L 263.4,-4.3" fill="none" stroke="#1d2733" stroke-width="2" stroke-linejoin="round"/>
<line x1="2" y1="0" x2="274" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="282,0 273,-4.5 273,4.5" fill="#2b3a4a"/>
<text x="104.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="156.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="208.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="52.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="24" y="-36" font-size="16.2" text-anchor="middle" fill="#1d2733">2,3 %</text>
<line x1="20" y1="-31" x2="14" y2="-6" stroke="#2b3a4a" stroke-width="1"/>
<text x="282" y="-22" font-size="16.2" text-anchor="end" fill="#1d2733">sträcka</text>
<text x="282" y="38" font-size="16.2" text-anchor="end" fill="#1d2733">mil</text>
</svg>
:::

**a)** Området från 4 000 till 5 500 är blått i figuren. Det består av tre delar:

$$
34{,}1\ \% + 34{,}1\ \% + 13{,}6\ \% = 81{,}8\ \%
$$

**Svar:** 81,8 %

**b)** Området under 4 000 är orange i figuren. Det består av två delar:

$$
13{,}6\ \% + 2{,}3\ \% = 15{,}9\ \%
$$

**Svar:** 15,9 %

**c)** Andelen från b) är 15,9 %. I decimalform är det 0,159:

$$
0{,}159 \cdot 400 = 63{,}6 \approx 64
$$

**Svar:** Ungefär 64 däck
:::
:::

::: variant frisor
**Tiden för en hårfärgning på en salong är normalfördelad med medelvärdet 90 min och standardavvikelsen 10 min.<br>a) Hur stor andel av färgningarna tar mellan 80 och 110 min?<br>b) Hur stor andel av färgningarna tar mindre än 80 min?<br>c) Ungefär hur många av 200 färgningar tar mindre än 80 min?**

::: handskrift
typ: ma2a-normalvariant
variant: frisor
:::

::: textlosning
Vi ritar kurvan och skriver medelvärdet 90 under toppen. Sedan går vi ett steg på 10 min i taget åt båda hållen.

::: figur
<svg viewBox="-1 -116 285 160" width="342" height="192" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Normalfördelningskurva med värdena 70, 80, 90, 100, 110 min under kurvan. Området från 80 till 110 är blått och består av 34,1, 34,1 och 13,6 procent. Området under 80 är orange och består av 13,6 och 2,3 procent.">
<path d="M 78.8,0 L 78.8,-67.9 L 80.8,-70.5 L 82.8,-73.1 L 84.8,-75.7 L 86.8,-78.3 L 88.8,-80.8 L 90.8,-83.3 L 92.8,-85.8 L 94.8,-88.1 L 96.8,-90.4 L 98.8,-92.7 L 100.8,-94.8 L 102.8,-96.9 L 104.8,-98.8 L 106.8,-100.7 L 108.8,-102.4 L 110.8,-104 L 112.8,-105.5 L 114.8,-106.8 L 116.8,-108 L 118.8,-109.1 L 120.8,-109.9 L 122.8,-110.7 L 124.8,-111.3 L 126.8,-111.7 L 128.8,-111.9 L 130.8,-112 L 132.8,-111.9 L 134.8,-111.7 L 136.8,-111.3 L 138.8,-110.7 L 140.8,-109.9 L 142.8,-109.1 L 144.8,-108 L 146.8,-106.8 L 148.8,-105.5 L 150.8,-104 L 152.8,-102.4 L 154.8,-100.7 L 156.8,-98.8 L 158.8,-96.9 L 160.8,-94.8 L 162.8,-92.7 L 164.8,-90.4 L 166.8,-88.1 L 168.8,-85.8 L 170.8,-83.3 L 172.8,-80.8 L 174.8,-78.3 L 176.8,-75.7 L 178.8,-73.1 L 180.8,-70.5 L 182.8,-67.9 L 184.8,-65.3 L 186.8,-62.7 L 188.8,-60.1 L 190.8,-57.6 L 192.8,-55 L 194.8,-52.5 L 196.8,-50.1 L 198.8,-47.6 L 200.8,-45.3 L 202.8,-42.9 L 204.8,-40.7 L 206.8,-38.5 L 208.8,-36.4 L 210.8,-34.3 L 212.8,-32.3 L 214.8,-30.4 L 216.8,-28.5 L 218.8,-26.8 L 220.8,-25 L 222.8,-23.4 L 224.8,-21.9 L 226.8,-20.4 L 228.8,-19 L 230.8,-17.6 L 232.8,-16.4 L 234.8,-15.2 L 234.8,0 Z" fill="#8fb8d8" fill-opacity="0.55"/>
<path d="M 6,0 L 6,-6.3 L 8,-6.9 L 10,-7.6 L 12.1,-8.3 L 14.1,-9 L 16.1,-9.8 L 18.1,-10.7 L 20.2,-11.6 L 22.2,-12.6 L 24.2,-13.7 L 26.2,-14.8 L 28.2,-16 L 30.3,-17.3 L 32.3,-18.6 L 34.3,-20 L 36.3,-21.5 L 38.4,-23.1 L 40.4,-24.7 L 42.4,-26.4 L 44.4,-28.2 L 46.4,-30 L 48.5,-32 L 50.5,-34 L 52.5,-36.1 L 54.5,-38.2 L 56.6,-40.4 L 58.6,-42.7 L 60.6,-45 L 62.6,-47.4 L 64.6,-49.9 L 66.7,-52.3 L 68.7,-54.9 L 70.7,-57.4 L 72.7,-60 L 74.8,-62.7 L 76.8,-65.3 L 78.8,-67.9 L 78.8,0 Z" fill="#e9a07f" fill-opacity="0.55"/>
<line x1="26.8" y1="0" x2="26.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="26.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">70</text>
<line x1="78.8" y1="0" x2="78.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="78.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">80</text>
<line x1="130.8" y1="0" x2="130.8" y2="-112" stroke="#2b3a4a" stroke-width="1"/>
<text x="130.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">90</text>
<line x1="182.8" y1="0" x2="182.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="182.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">100</text>
<line x1="234.8" y1="0" x2="234.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="234.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">110</text>
<path d="M 6,-6.3 L 8,-6.9 L 10,-7.5 L 12,-8.2 L 14,-9 L 16,-9.8 L 18,-10.6 L 20,-11.6 L 22,-12.5 L 24,-13.6 L 26,-14.7 L 27.9,-15.8 L 29.9,-17.1 L 31.9,-18.4 L 33.9,-19.8 L 35.9,-21.2 L 37.9,-22.7 L 39.9,-24.3 L 41.9,-26 L 43.9,-27.7 L 45.9,-29.5 L 47.9,-31.4 L 49.9,-33.4 L 51.9,-35.4 L 53.9,-37.5 L 55.9,-39.7 L 57.9,-41.9 L 59.9,-44.2 L 61.9,-46.5 L 63.9,-48.9 L 65.9,-51.4 L 67.9,-53.8 L 69.9,-56.4 L 71.8,-58.9 L 73.8,-61.5 L 75.8,-64.1 L 77.8,-66.7 L 79.8,-69.3 L 81.8,-71.9 L 83.8,-74.5 L 85.8,-77 L 87.8,-79.6 L 89.8,-82.1 L 91.8,-84.5 L 93.8,-86.9 L 95.8,-89.3 L 97.8,-91.6 L 99.8,-93.7 L 101.8,-95.8 L 103.8,-97.8 L 105.8,-99.7 L 107.8,-101.5 L 109.8,-103.2 L 111.8,-104.7 L 113.7,-106.1 L 115.7,-107.4 L 117.7,-108.5 L 119.7,-109.5 L 121.7,-110.3 L 123.7,-111 L 125.7,-111.5 L 127.7,-111.8 L 129.7,-112 L 131.7,-112 L 133.7,-111.8 L 135.7,-111.5 L 137.7,-111 L 139.7,-110.4 L 141.7,-109.6 L 143.7,-108.6 L 145.7,-107.5 L 147.7,-106.3 L 149.7,-104.9 L 151.7,-103.3 L 153.7,-101.7 L 155.7,-99.9 L 157.6,-98 L 159.6,-96 L 161.6,-93.9 L 163.6,-91.8 L 165.6,-89.5 L 167.6,-87.2 L 169.6,-84.8 L 171.6,-82.3 L 173.6,-79.8 L 175.6,-77.3 L 177.6,-74.7 L 179.6,-72.1 L 181.6,-69.5 L 183.6,-66.9 L 185.6,-64.3 L 187.6,-61.7 L 189.6,-59.1 L 191.6,-56.6 L 193.6,-54.1 L 195.6,-51.6 L 197.6,-49.1 L 199.5,-46.7 L 201.5,-44.4 L 203.5,-42.1 L 205.5,-39.9 L 207.5,-37.7 L 209.5,-35.6 L 211.5,-33.6 L 213.5,-31.6 L 215.5,-29.7 L 217.5,-27.9 L 219.5,-26.1 L 221.5,-24.5 L 223.5,-22.9 L 225.5,-21.3 L 227.5,-19.9 L 229.5,-18.5 L 231.5,-17.2 L 233.5,-15.9 L 235.5,-14.8 L 237.5,-13.7 L 239.5,-12.6 L 241.5,-11.6 L 243.4,-10.7 L 245.4,-9.9 L 247.4,-9.1 L 249.4,-8.3 L 251.4,-7.6 L 253.4,-6.9 L 255.4,-6.3 L 257.4,-5.8 L 259.4,-5.3 L 261.4,-4.8 L 263.4,-4.3" fill="none" stroke="#1d2733" stroke-width="2" stroke-linejoin="round"/>
<line x1="2" y1="0" x2="274" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="282,0 273,-4.5 273,4.5" fill="#2b3a4a"/>
<text x="104.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="156.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="208.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="52.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="24" y="-36" font-size="16.2" text-anchor="middle" fill="#1d2733">2,3 %</text>
<line x1="20" y1="-31" x2="14" y2="-6" stroke="#2b3a4a" stroke-width="1"/>
<text x="282" y="-22" font-size="16.2" text-anchor="end" fill="#1d2733">tid</text>
<text x="282" y="38" font-size="16.2" text-anchor="end" fill="#1d2733">min</text>
</svg>
:::

**a)** Området från 80 till 110 är blått i figuren. Det består av tre delar:

$$
34{,}1\ \% + 34{,}1\ \% + 13{,}6\ \% = 81{,}8\ \%
$$

**Svar:** 81,8 %

**b)** Området under 80 är orange i figuren. Det består av två delar:

$$
13{,}6\ \% + 2{,}3\ \% = 15{,}9\ \%
$$

**Svar:** 15,9 %

**c)** Andelen från b) är 15,9 %. I decimalform är det 0,159:

$$
0{,}159 \cdot 200 = 31{,}8 \approx 32
$$

**Svar:** Ungefär 32 färgningar
:::
:::

::: variant handel
**Antalet kunder per dag i en butik är ungefär normalfördelat med medelvärdet 320 kunder och standardavvikelsen 30 kunder.<br>a) Hur stor andel av dagarna kommer mellan 290 och 380 kunder?<br>b) Hur stor andel av dagarna kommer färre än 290 kunder?<br>c) Ungefär hur många av 300 dagar kommer färre än 290 kunder?**

::: handskrift
typ: ma2a-normalvariant
variant: handel
:::

::: textlosning
Vi ritar kurvan och skriver medelvärdet 320 under toppen. Sedan går vi ett steg på 30 kunder i taget åt båda hållen.

::: figur
<svg viewBox="-1 -116 285 160" width="342" height="192" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Normalfördelningskurva med värdena 260, 290, 320, 350, 380 kunder under kurvan. Området från 290 till 380 är blått och består av 34,1, 34,1 och 13,6 procent. Området under 290 är orange och består av 13,6 och 2,3 procent.">
<path d="M 78.8,0 L 78.8,-67.9 L 80.8,-70.5 L 82.8,-73.1 L 84.8,-75.7 L 86.8,-78.3 L 88.8,-80.8 L 90.8,-83.3 L 92.8,-85.8 L 94.8,-88.1 L 96.8,-90.4 L 98.8,-92.7 L 100.8,-94.8 L 102.8,-96.9 L 104.8,-98.8 L 106.8,-100.7 L 108.8,-102.4 L 110.8,-104 L 112.8,-105.5 L 114.8,-106.8 L 116.8,-108 L 118.8,-109.1 L 120.8,-109.9 L 122.8,-110.7 L 124.8,-111.3 L 126.8,-111.7 L 128.8,-111.9 L 130.8,-112 L 132.8,-111.9 L 134.8,-111.7 L 136.8,-111.3 L 138.8,-110.7 L 140.8,-109.9 L 142.8,-109.1 L 144.8,-108 L 146.8,-106.8 L 148.8,-105.5 L 150.8,-104 L 152.8,-102.4 L 154.8,-100.7 L 156.8,-98.8 L 158.8,-96.9 L 160.8,-94.8 L 162.8,-92.7 L 164.8,-90.4 L 166.8,-88.1 L 168.8,-85.8 L 170.8,-83.3 L 172.8,-80.8 L 174.8,-78.3 L 176.8,-75.7 L 178.8,-73.1 L 180.8,-70.5 L 182.8,-67.9 L 184.8,-65.3 L 186.8,-62.7 L 188.8,-60.1 L 190.8,-57.6 L 192.8,-55 L 194.8,-52.5 L 196.8,-50.1 L 198.8,-47.6 L 200.8,-45.3 L 202.8,-42.9 L 204.8,-40.7 L 206.8,-38.5 L 208.8,-36.4 L 210.8,-34.3 L 212.8,-32.3 L 214.8,-30.4 L 216.8,-28.5 L 218.8,-26.8 L 220.8,-25 L 222.8,-23.4 L 224.8,-21.9 L 226.8,-20.4 L 228.8,-19 L 230.8,-17.6 L 232.8,-16.4 L 234.8,-15.2 L 234.8,0 Z" fill="#8fb8d8" fill-opacity="0.55"/>
<path d="M 6,0 L 6,-6.3 L 8,-6.9 L 10,-7.6 L 12.1,-8.3 L 14.1,-9 L 16.1,-9.8 L 18.1,-10.7 L 20.2,-11.6 L 22.2,-12.6 L 24.2,-13.7 L 26.2,-14.8 L 28.2,-16 L 30.3,-17.3 L 32.3,-18.6 L 34.3,-20 L 36.3,-21.5 L 38.4,-23.1 L 40.4,-24.7 L 42.4,-26.4 L 44.4,-28.2 L 46.4,-30 L 48.5,-32 L 50.5,-34 L 52.5,-36.1 L 54.5,-38.2 L 56.6,-40.4 L 58.6,-42.7 L 60.6,-45 L 62.6,-47.4 L 64.6,-49.9 L 66.7,-52.3 L 68.7,-54.9 L 70.7,-57.4 L 72.7,-60 L 74.8,-62.7 L 76.8,-65.3 L 78.8,-67.9 L 78.8,0 Z" fill="#e9a07f" fill-opacity="0.55"/>
<line x1="26.8" y1="0" x2="26.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="26.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">260</text>
<line x1="78.8" y1="0" x2="78.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="78.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">290</text>
<line x1="130.8" y1="0" x2="130.8" y2="-112" stroke="#2b3a4a" stroke-width="1"/>
<text x="130.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">320</text>
<line x1="182.8" y1="0" x2="182.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="182.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">350</text>
<line x1="234.8" y1="0" x2="234.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="234.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">380</text>
<path d="M 6,-6.3 L 8,-6.9 L 10,-7.5 L 12,-8.2 L 14,-9 L 16,-9.8 L 18,-10.6 L 20,-11.6 L 22,-12.5 L 24,-13.6 L 26,-14.7 L 27.9,-15.8 L 29.9,-17.1 L 31.9,-18.4 L 33.9,-19.8 L 35.9,-21.2 L 37.9,-22.7 L 39.9,-24.3 L 41.9,-26 L 43.9,-27.7 L 45.9,-29.5 L 47.9,-31.4 L 49.9,-33.4 L 51.9,-35.4 L 53.9,-37.5 L 55.9,-39.7 L 57.9,-41.9 L 59.9,-44.2 L 61.9,-46.5 L 63.9,-48.9 L 65.9,-51.4 L 67.9,-53.8 L 69.9,-56.4 L 71.8,-58.9 L 73.8,-61.5 L 75.8,-64.1 L 77.8,-66.7 L 79.8,-69.3 L 81.8,-71.9 L 83.8,-74.5 L 85.8,-77 L 87.8,-79.6 L 89.8,-82.1 L 91.8,-84.5 L 93.8,-86.9 L 95.8,-89.3 L 97.8,-91.6 L 99.8,-93.7 L 101.8,-95.8 L 103.8,-97.8 L 105.8,-99.7 L 107.8,-101.5 L 109.8,-103.2 L 111.8,-104.7 L 113.7,-106.1 L 115.7,-107.4 L 117.7,-108.5 L 119.7,-109.5 L 121.7,-110.3 L 123.7,-111 L 125.7,-111.5 L 127.7,-111.8 L 129.7,-112 L 131.7,-112 L 133.7,-111.8 L 135.7,-111.5 L 137.7,-111 L 139.7,-110.4 L 141.7,-109.6 L 143.7,-108.6 L 145.7,-107.5 L 147.7,-106.3 L 149.7,-104.9 L 151.7,-103.3 L 153.7,-101.7 L 155.7,-99.9 L 157.6,-98 L 159.6,-96 L 161.6,-93.9 L 163.6,-91.8 L 165.6,-89.5 L 167.6,-87.2 L 169.6,-84.8 L 171.6,-82.3 L 173.6,-79.8 L 175.6,-77.3 L 177.6,-74.7 L 179.6,-72.1 L 181.6,-69.5 L 183.6,-66.9 L 185.6,-64.3 L 187.6,-61.7 L 189.6,-59.1 L 191.6,-56.6 L 193.6,-54.1 L 195.6,-51.6 L 197.6,-49.1 L 199.5,-46.7 L 201.5,-44.4 L 203.5,-42.1 L 205.5,-39.9 L 207.5,-37.7 L 209.5,-35.6 L 211.5,-33.6 L 213.5,-31.6 L 215.5,-29.7 L 217.5,-27.9 L 219.5,-26.1 L 221.5,-24.5 L 223.5,-22.9 L 225.5,-21.3 L 227.5,-19.9 L 229.5,-18.5 L 231.5,-17.2 L 233.5,-15.9 L 235.5,-14.8 L 237.5,-13.7 L 239.5,-12.6 L 241.5,-11.6 L 243.4,-10.7 L 245.4,-9.9 L 247.4,-9.1 L 249.4,-8.3 L 251.4,-7.6 L 253.4,-6.9 L 255.4,-6.3 L 257.4,-5.8 L 259.4,-5.3 L 261.4,-4.8 L 263.4,-4.3" fill="none" stroke="#1d2733" stroke-width="2" stroke-linejoin="round"/>
<line x1="2" y1="0" x2="274" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="282,0 273,-4.5 273,4.5" fill="#2b3a4a"/>
<text x="104.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="156.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="208.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="52.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="24" y="-36" font-size="16.2" text-anchor="middle" fill="#1d2733">2,3 %</text>
<line x1="20" y1="-31" x2="14" y2="-6" stroke="#2b3a4a" stroke-width="1"/>
<text x="282" y="-22" font-size="16.2" text-anchor="end" fill="#1d2733">antal</text>
<text x="282" y="38" font-size="16.2" text-anchor="end" fill="#1d2733">kunder</text>
</svg>
:::

**a)** Området från 290 till 380 är blått i figuren. Det består av tre delar:

$$
34{,}1\ \% + 34{,}1\ \% + 13{,}6\ \% = 81{,}8\ \%
$$

**Svar:** 81,8 %

**b)** Området under 290 är orange i figuren. Det består av två delar:

$$
13{,}6\ \% + 2{,}3\ \% = 15{,}9\ \%
$$

**Svar:** 15,9 %

**c)** Andelen från b) är 15,9 %. I decimalform är det 0,159:

$$
0{,}159 \cdot 300 = 47{,}7 \approx 48
$$

**Svar:** Ungefär 48 dagar
:::
:::

::: variant hotell
**Antalet gäster per dag på ett hotell är ungefär normalfördelat med medelvärdet 180 gäster och standardavvikelsen 20 gäster.<br>a) Hur stor andel av dagarna bor mellan 160 och 220 gäster på hotellet?<br>b) Hur stor andel av dagarna bor färre än 160 gäster på hotellet?<br>c) Ungefär hur många av 300 dagar bor färre än 160 gäster på hotellet?**

::: handskrift
typ: ma2a-normalvariant
variant: hotell
:::

::: textlosning
Vi ritar kurvan och skriver medelvärdet 180 under toppen. Sedan går vi ett steg på 20 gäster i taget åt båda hållen.

::: figur
<svg viewBox="-1 -116 285 160" width="342" height="192" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Normalfördelningskurva med värdena 140, 160, 180, 200, 220 gäster under kurvan. Området från 160 till 220 är blått och består av 34,1, 34,1 och 13,6 procent. Området under 160 är orange och består av 13,6 och 2,3 procent.">
<path d="M 78.8,0 L 78.8,-67.9 L 80.8,-70.5 L 82.8,-73.1 L 84.8,-75.7 L 86.8,-78.3 L 88.8,-80.8 L 90.8,-83.3 L 92.8,-85.8 L 94.8,-88.1 L 96.8,-90.4 L 98.8,-92.7 L 100.8,-94.8 L 102.8,-96.9 L 104.8,-98.8 L 106.8,-100.7 L 108.8,-102.4 L 110.8,-104 L 112.8,-105.5 L 114.8,-106.8 L 116.8,-108 L 118.8,-109.1 L 120.8,-109.9 L 122.8,-110.7 L 124.8,-111.3 L 126.8,-111.7 L 128.8,-111.9 L 130.8,-112 L 132.8,-111.9 L 134.8,-111.7 L 136.8,-111.3 L 138.8,-110.7 L 140.8,-109.9 L 142.8,-109.1 L 144.8,-108 L 146.8,-106.8 L 148.8,-105.5 L 150.8,-104 L 152.8,-102.4 L 154.8,-100.7 L 156.8,-98.8 L 158.8,-96.9 L 160.8,-94.8 L 162.8,-92.7 L 164.8,-90.4 L 166.8,-88.1 L 168.8,-85.8 L 170.8,-83.3 L 172.8,-80.8 L 174.8,-78.3 L 176.8,-75.7 L 178.8,-73.1 L 180.8,-70.5 L 182.8,-67.9 L 184.8,-65.3 L 186.8,-62.7 L 188.8,-60.1 L 190.8,-57.6 L 192.8,-55 L 194.8,-52.5 L 196.8,-50.1 L 198.8,-47.6 L 200.8,-45.3 L 202.8,-42.9 L 204.8,-40.7 L 206.8,-38.5 L 208.8,-36.4 L 210.8,-34.3 L 212.8,-32.3 L 214.8,-30.4 L 216.8,-28.5 L 218.8,-26.8 L 220.8,-25 L 222.8,-23.4 L 224.8,-21.9 L 226.8,-20.4 L 228.8,-19 L 230.8,-17.6 L 232.8,-16.4 L 234.8,-15.2 L 234.8,0 Z" fill="#8fb8d8" fill-opacity="0.55"/>
<path d="M 6,0 L 6,-6.3 L 8,-6.9 L 10,-7.6 L 12.1,-8.3 L 14.1,-9 L 16.1,-9.8 L 18.1,-10.7 L 20.2,-11.6 L 22.2,-12.6 L 24.2,-13.7 L 26.2,-14.8 L 28.2,-16 L 30.3,-17.3 L 32.3,-18.6 L 34.3,-20 L 36.3,-21.5 L 38.4,-23.1 L 40.4,-24.7 L 42.4,-26.4 L 44.4,-28.2 L 46.4,-30 L 48.5,-32 L 50.5,-34 L 52.5,-36.1 L 54.5,-38.2 L 56.6,-40.4 L 58.6,-42.7 L 60.6,-45 L 62.6,-47.4 L 64.6,-49.9 L 66.7,-52.3 L 68.7,-54.9 L 70.7,-57.4 L 72.7,-60 L 74.8,-62.7 L 76.8,-65.3 L 78.8,-67.9 L 78.8,0 Z" fill="#e9a07f" fill-opacity="0.55"/>
<line x1="26.8" y1="0" x2="26.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="26.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">140</text>
<line x1="78.8" y1="0" x2="78.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="78.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">160</text>
<line x1="130.8" y1="0" x2="130.8" y2="-112" stroke="#2b3a4a" stroke-width="1"/>
<text x="130.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">180</text>
<line x1="182.8" y1="0" x2="182.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="182.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">200</text>
<line x1="234.8" y1="0" x2="234.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="234.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">220</text>
<path d="M 6,-6.3 L 8,-6.9 L 10,-7.5 L 12,-8.2 L 14,-9 L 16,-9.8 L 18,-10.6 L 20,-11.6 L 22,-12.5 L 24,-13.6 L 26,-14.7 L 27.9,-15.8 L 29.9,-17.1 L 31.9,-18.4 L 33.9,-19.8 L 35.9,-21.2 L 37.9,-22.7 L 39.9,-24.3 L 41.9,-26 L 43.9,-27.7 L 45.9,-29.5 L 47.9,-31.4 L 49.9,-33.4 L 51.9,-35.4 L 53.9,-37.5 L 55.9,-39.7 L 57.9,-41.9 L 59.9,-44.2 L 61.9,-46.5 L 63.9,-48.9 L 65.9,-51.4 L 67.9,-53.8 L 69.9,-56.4 L 71.8,-58.9 L 73.8,-61.5 L 75.8,-64.1 L 77.8,-66.7 L 79.8,-69.3 L 81.8,-71.9 L 83.8,-74.5 L 85.8,-77 L 87.8,-79.6 L 89.8,-82.1 L 91.8,-84.5 L 93.8,-86.9 L 95.8,-89.3 L 97.8,-91.6 L 99.8,-93.7 L 101.8,-95.8 L 103.8,-97.8 L 105.8,-99.7 L 107.8,-101.5 L 109.8,-103.2 L 111.8,-104.7 L 113.7,-106.1 L 115.7,-107.4 L 117.7,-108.5 L 119.7,-109.5 L 121.7,-110.3 L 123.7,-111 L 125.7,-111.5 L 127.7,-111.8 L 129.7,-112 L 131.7,-112 L 133.7,-111.8 L 135.7,-111.5 L 137.7,-111 L 139.7,-110.4 L 141.7,-109.6 L 143.7,-108.6 L 145.7,-107.5 L 147.7,-106.3 L 149.7,-104.9 L 151.7,-103.3 L 153.7,-101.7 L 155.7,-99.9 L 157.6,-98 L 159.6,-96 L 161.6,-93.9 L 163.6,-91.8 L 165.6,-89.5 L 167.6,-87.2 L 169.6,-84.8 L 171.6,-82.3 L 173.6,-79.8 L 175.6,-77.3 L 177.6,-74.7 L 179.6,-72.1 L 181.6,-69.5 L 183.6,-66.9 L 185.6,-64.3 L 187.6,-61.7 L 189.6,-59.1 L 191.6,-56.6 L 193.6,-54.1 L 195.6,-51.6 L 197.6,-49.1 L 199.5,-46.7 L 201.5,-44.4 L 203.5,-42.1 L 205.5,-39.9 L 207.5,-37.7 L 209.5,-35.6 L 211.5,-33.6 L 213.5,-31.6 L 215.5,-29.7 L 217.5,-27.9 L 219.5,-26.1 L 221.5,-24.5 L 223.5,-22.9 L 225.5,-21.3 L 227.5,-19.9 L 229.5,-18.5 L 231.5,-17.2 L 233.5,-15.9 L 235.5,-14.8 L 237.5,-13.7 L 239.5,-12.6 L 241.5,-11.6 L 243.4,-10.7 L 245.4,-9.9 L 247.4,-9.1 L 249.4,-8.3 L 251.4,-7.6 L 253.4,-6.9 L 255.4,-6.3 L 257.4,-5.8 L 259.4,-5.3 L 261.4,-4.8 L 263.4,-4.3" fill="none" stroke="#1d2733" stroke-width="2" stroke-linejoin="round"/>
<line x1="2" y1="0" x2="274" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="282,0 273,-4.5 273,4.5" fill="#2b3a4a"/>
<text x="104.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="156.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="208.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="52.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="24" y="-36" font-size="16.2" text-anchor="middle" fill="#1d2733">2,3 %</text>
<line x1="20" y1="-31" x2="14" y2="-6" stroke="#2b3a4a" stroke-width="1"/>
<text x="282" y="-22" font-size="16.2" text-anchor="end" fill="#1d2733">antal</text>
<text x="282" y="38" font-size="16.2" text-anchor="end" fill="#1d2733">gäster</text>
</svg>
:::

**a)** Området från 160 till 220 är blått i figuren. Det består av tre delar:

$$
34{,}1\ \% + 34{,}1\ \% + 13{,}6\ \% = 81{,}8\ \%
$$

**Svar:** 81,8 %

**b)** Området under 160 är orange i figuren. Det består av två delar:

$$
13{,}6\ \% + 2{,}3\ \% = 15{,}9\ \%
$$

**Svar:** 15,9 %

**c)** Andelen från b) är 15,9 %. I decimalform är det 0,159:

$$
0{,}159 \cdot 300 = 47{,}7 \approx 48
$$

**Svar:** Ungefär 48 dagar
:::
:::

::: variant industri
**En maskin fyller påsar med skruv. Vikten är normalfördelad med medelvärdet 500 g och standardavvikelsen 5 g.<br>a) Hur stor andel av påsarna väger mellan 495 och 510 g?<br>b) Hur stor andel av påsarna väger mindre än 495 g?<br>c) Ungefär hur många av 1 000 påsar väger mindre än 495 g?**

::: handskrift
typ: ma2a-normalvariant
variant: industri
:::

::: textlosning
Vi ritar kurvan och skriver medelvärdet 500 under toppen. Sedan går vi ett steg på 5 g i taget åt båda hållen.

::: figur
<svg viewBox="-1 -116 285 160" width="342" height="192" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Normalfördelningskurva med värdena 490, 495, 500, 505, 510 g under kurvan. Området från 495 till 510 är blått och består av 34,1, 34,1 och 13,6 procent. Området under 495 är orange och består av 13,6 och 2,3 procent.">
<path d="M 78.8,0 L 78.8,-67.9 L 80.8,-70.5 L 82.8,-73.1 L 84.8,-75.7 L 86.8,-78.3 L 88.8,-80.8 L 90.8,-83.3 L 92.8,-85.8 L 94.8,-88.1 L 96.8,-90.4 L 98.8,-92.7 L 100.8,-94.8 L 102.8,-96.9 L 104.8,-98.8 L 106.8,-100.7 L 108.8,-102.4 L 110.8,-104 L 112.8,-105.5 L 114.8,-106.8 L 116.8,-108 L 118.8,-109.1 L 120.8,-109.9 L 122.8,-110.7 L 124.8,-111.3 L 126.8,-111.7 L 128.8,-111.9 L 130.8,-112 L 132.8,-111.9 L 134.8,-111.7 L 136.8,-111.3 L 138.8,-110.7 L 140.8,-109.9 L 142.8,-109.1 L 144.8,-108 L 146.8,-106.8 L 148.8,-105.5 L 150.8,-104 L 152.8,-102.4 L 154.8,-100.7 L 156.8,-98.8 L 158.8,-96.9 L 160.8,-94.8 L 162.8,-92.7 L 164.8,-90.4 L 166.8,-88.1 L 168.8,-85.8 L 170.8,-83.3 L 172.8,-80.8 L 174.8,-78.3 L 176.8,-75.7 L 178.8,-73.1 L 180.8,-70.5 L 182.8,-67.9 L 184.8,-65.3 L 186.8,-62.7 L 188.8,-60.1 L 190.8,-57.6 L 192.8,-55 L 194.8,-52.5 L 196.8,-50.1 L 198.8,-47.6 L 200.8,-45.3 L 202.8,-42.9 L 204.8,-40.7 L 206.8,-38.5 L 208.8,-36.4 L 210.8,-34.3 L 212.8,-32.3 L 214.8,-30.4 L 216.8,-28.5 L 218.8,-26.8 L 220.8,-25 L 222.8,-23.4 L 224.8,-21.9 L 226.8,-20.4 L 228.8,-19 L 230.8,-17.6 L 232.8,-16.4 L 234.8,-15.2 L 234.8,0 Z" fill="#8fb8d8" fill-opacity="0.55"/>
<path d="M 6,0 L 6,-6.3 L 8,-6.9 L 10,-7.6 L 12.1,-8.3 L 14.1,-9 L 16.1,-9.8 L 18.1,-10.7 L 20.2,-11.6 L 22.2,-12.6 L 24.2,-13.7 L 26.2,-14.8 L 28.2,-16 L 30.3,-17.3 L 32.3,-18.6 L 34.3,-20 L 36.3,-21.5 L 38.4,-23.1 L 40.4,-24.7 L 42.4,-26.4 L 44.4,-28.2 L 46.4,-30 L 48.5,-32 L 50.5,-34 L 52.5,-36.1 L 54.5,-38.2 L 56.6,-40.4 L 58.6,-42.7 L 60.6,-45 L 62.6,-47.4 L 64.6,-49.9 L 66.7,-52.3 L 68.7,-54.9 L 70.7,-57.4 L 72.7,-60 L 74.8,-62.7 L 76.8,-65.3 L 78.8,-67.9 L 78.8,0 Z" fill="#e9a07f" fill-opacity="0.55"/>
<line x1="26.8" y1="0" x2="26.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="26.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">490</text>
<line x1="78.8" y1="0" x2="78.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="78.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">495</text>
<line x1="130.8" y1="0" x2="130.8" y2="-112" stroke="#2b3a4a" stroke-width="1"/>
<text x="130.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">500</text>
<line x1="182.8" y1="0" x2="182.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="182.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">505</text>
<line x1="234.8" y1="0" x2="234.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="234.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">510</text>
<path d="M 6,-6.3 L 8,-6.9 L 10,-7.5 L 12,-8.2 L 14,-9 L 16,-9.8 L 18,-10.6 L 20,-11.6 L 22,-12.5 L 24,-13.6 L 26,-14.7 L 27.9,-15.8 L 29.9,-17.1 L 31.9,-18.4 L 33.9,-19.8 L 35.9,-21.2 L 37.9,-22.7 L 39.9,-24.3 L 41.9,-26 L 43.9,-27.7 L 45.9,-29.5 L 47.9,-31.4 L 49.9,-33.4 L 51.9,-35.4 L 53.9,-37.5 L 55.9,-39.7 L 57.9,-41.9 L 59.9,-44.2 L 61.9,-46.5 L 63.9,-48.9 L 65.9,-51.4 L 67.9,-53.8 L 69.9,-56.4 L 71.8,-58.9 L 73.8,-61.5 L 75.8,-64.1 L 77.8,-66.7 L 79.8,-69.3 L 81.8,-71.9 L 83.8,-74.5 L 85.8,-77 L 87.8,-79.6 L 89.8,-82.1 L 91.8,-84.5 L 93.8,-86.9 L 95.8,-89.3 L 97.8,-91.6 L 99.8,-93.7 L 101.8,-95.8 L 103.8,-97.8 L 105.8,-99.7 L 107.8,-101.5 L 109.8,-103.2 L 111.8,-104.7 L 113.7,-106.1 L 115.7,-107.4 L 117.7,-108.5 L 119.7,-109.5 L 121.7,-110.3 L 123.7,-111 L 125.7,-111.5 L 127.7,-111.8 L 129.7,-112 L 131.7,-112 L 133.7,-111.8 L 135.7,-111.5 L 137.7,-111 L 139.7,-110.4 L 141.7,-109.6 L 143.7,-108.6 L 145.7,-107.5 L 147.7,-106.3 L 149.7,-104.9 L 151.7,-103.3 L 153.7,-101.7 L 155.7,-99.9 L 157.6,-98 L 159.6,-96 L 161.6,-93.9 L 163.6,-91.8 L 165.6,-89.5 L 167.6,-87.2 L 169.6,-84.8 L 171.6,-82.3 L 173.6,-79.8 L 175.6,-77.3 L 177.6,-74.7 L 179.6,-72.1 L 181.6,-69.5 L 183.6,-66.9 L 185.6,-64.3 L 187.6,-61.7 L 189.6,-59.1 L 191.6,-56.6 L 193.6,-54.1 L 195.6,-51.6 L 197.6,-49.1 L 199.5,-46.7 L 201.5,-44.4 L 203.5,-42.1 L 205.5,-39.9 L 207.5,-37.7 L 209.5,-35.6 L 211.5,-33.6 L 213.5,-31.6 L 215.5,-29.7 L 217.5,-27.9 L 219.5,-26.1 L 221.5,-24.5 L 223.5,-22.9 L 225.5,-21.3 L 227.5,-19.9 L 229.5,-18.5 L 231.5,-17.2 L 233.5,-15.9 L 235.5,-14.8 L 237.5,-13.7 L 239.5,-12.6 L 241.5,-11.6 L 243.4,-10.7 L 245.4,-9.9 L 247.4,-9.1 L 249.4,-8.3 L 251.4,-7.6 L 253.4,-6.9 L 255.4,-6.3 L 257.4,-5.8 L 259.4,-5.3 L 261.4,-4.8 L 263.4,-4.3" fill="none" stroke="#1d2733" stroke-width="2" stroke-linejoin="round"/>
<line x1="2" y1="0" x2="274" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="282,0 273,-4.5 273,4.5" fill="#2b3a4a"/>
<text x="104.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="156.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="208.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="52.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="24" y="-36" font-size="16.2" text-anchor="middle" fill="#1d2733">2,3 %</text>
<line x1="20" y1="-31" x2="14" y2="-6" stroke="#2b3a4a" stroke-width="1"/>
<text x="282" y="-22" font-size="16.2" text-anchor="end" fill="#1d2733">vikt</text>
<text x="282" y="38" font-size="16.2" text-anchor="end" fill="#1d2733">g</text>
</svg>
:::

**a)** Området från 495 till 510 är blått i figuren. Det består av tre delar:

$$
34{,}1\ \% + 34{,}1\ \% + 13{,}6\ \% = 81{,}8\ \%
$$

**Svar:** 81,8 %

**b)** Området under 495 är orange i figuren. Det består av två delar:

$$
13{,}6\ \% + 2{,}3\ \% = 15{,}9\ \%
$$

**Svar:** 15,9 %

**c)** Andelen från b) är 15,9 %. I decimalform är det 0,159:

$$
0{,}159 \cdot 1\,000 = 159
$$

**Svar:** Ungefär 159 påsar
:::
:::

::: variant natur
**Vikten hos nyfödda smågrisar är normalfördelad med medelvärdet 1 400 g och standardavvikelsen 200 g.<br>a) Hur stor andel av smågrisarna väger mellan 1 200 och 1 800 g?<br>b) Hur stor andel av smågrisarna väger mindre än 1 200 g?<br>c) Ungefär hur många av 400 smågrisar väger mindre än 1 200 g?**

::: handskrift
typ: ma2a-normalvariant
variant: natur
:::

::: textlosning
Vi ritar kurvan och skriver medelvärdet 1 400 under toppen. Sedan går vi ett steg på 200 g i taget åt båda hållen.

::: figur
<svg viewBox="-1 -116 285 160" width="342" height="192" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Normalfördelningskurva med värdena 1 000, 1 200, 1 400, 1 600, 1 800 g under kurvan. Området från 1 200 till 1 800 är blått och består av 34,1, 34,1 och 13,6 procent. Området under 1 200 är orange och består av 13,6 och 2,3 procent.">
<path d="M 78.8,0 L 78.8,-67.9 L 80.8,-70.5 L 82.8,-73.1 L 84.8,-75.7 L 86.8,-78.3 L 88.8,-80.8 L 90.8,-83.3 L 92.8,-85.8 L 94.8,-88.1 L 96.8,-90.4 L 98.8,-92.7 L 100.8,-94.8 L 102.8,-96.9 L 104.8,-98.8 L 106.8,-100.7 L 108.8,-102.4 L 110.8,-104 L 112.8,-105.5 L 114.8,-106.8 L 116.8,-108 L 118.8,-109.1 L 120.8,-109.9 L 122.8,-110.7 L 124.8,-111.3 L 126.8,-111.7 L 128.8,-111.9 L 130.8,-112 L 132.8,-111.9 L 134.8,-111.7 L 136.8,-111.3 L 138.8,-110.7 L 140.8,-109.9 L 142.8,-109.1 L 144.8,-108 L 146.8,-106.8 L 148.8,-105.5 L 150.8,-104 L 152.8,-102.4 L 154.8,-100.7 L 156.8,-98.8 L 158.8,-96.9 L 160.8,-94.8 L 162.8,-92.7 L 164.8,-90.4 L 166.8,-88.1 L 168.8,-85.8 L 170.8,-83.3 L 172.8,-80.8 L 174.8,-78.3 L 176.8,-75.7 L 178.8,-73.1 L 180.8,-70.5 L 182.8,-67.9 L 184.8,-65.3 L 186.8,-62.7 L 188.8,-60.1 L 190.8,-57.6 L 192.8,-55 L 194.8,-52.5 L 196.8,-50.1 L 198.8,-47.6 L 200.8,-45.3 L 202.8,-42.9 L 204.8,-40.7 L 206.8,-38.5 L 208.8,-36.4 L 210.8,-34.3 L 212.8,-32.3 L 214.8,-30.4 L 216.8,-28.5 L 218.8,-26.8 L 220.8,-25 L 222.8,-23.4 L 224.8,-21.9 L 226.8,-20.4 L 228.8,-19 L 230.8,-17.6 L 232.8,-16.4 L 234.8,-15.2 L 234.8,0 Z" fill="#8fb8d8" fill-opacity="0.55"/>
<path d="M 6,0 L 6,-6.3 L 8,-6.9 L 10,-7.6 L 12.1,-8.3 L 14.1,-9 L 16.1,-9.8 L 18.1,-10.7 L 20.2,-11.6 L 22.2,-12.6 L 24.2,-13.7 L 26.2,-14.8 L 28.2,-16 L 30.3,-17.3 L 32.3,-18.6 L 34.3,-20 L 36.3,-21.5 L 38.4,-23.1 L 40.4,-24.7 L 42.4,-26.4 L 44.4,-28.2 L 46.4,-30 L 48.5,-32 L 50.5,-34 L 52.5,-36.1 L 54.5,-38.2 L 56.6,-40.4 L 58.6,-42.7 L 60.6,-45 L 62.6,-47.4 L 64.6,-49.9 L 66.7,-52.3 L 68.7,-54.9 L 70.7,-57.4 L 72.7,-60 L 74.8,-62.7 L 76.8,-65.3 L 78.8,-67.9 L 78.8,0 Z" fill="#e9a07f" fill-opacity="0.55"/>
<line x1="26.8" y1="0" x2="26.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="26.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">1 000</text>
<line x1="78.8" y1="0" x2="78.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="78.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">1 200</text>
<line x1="130.8" y1="0" x2="130.8" y2="-112" stroke="#2b3a4a" stroke-width="1"/>
<text x="130.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">1 400</text>
<line x1="182.8" y1="0" x2="182.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="182.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">1 600</text>
<line x1="234.8" y1="0" x2="234.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="234.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">1 800</text>
<path d="M 6,-6.3 L 8,-6.9 L 10,-7.5 L 12,-8.2 L 14,-9 L 16,-9.8 L 18,-10.6 L 20,-11.6 L 22,-12.5 L 24,-13.6 L 26,-14.7 L 27.9,-15.8 L 29.9,-17.1 L 31.9,-18.4 L 33.9,-19.8 L 35.9,-21.2 L 37.9,-22.7 L 39.9,-24.3 L 41.9,-26 L 43.9,-27.7 L 45.9,-29.5 L 47.9,-31.4 L 49.9,-33.4 L 51.9,-35.4 L 53.9,-37.5 L 55.9,-39.7 L 57.9,-41.9 L 59.9,-44.2 L 61.9,-46.5 L 63.9,-48.9 L 65.9,-51.4 L 67.9,-53.8 L 69.9,-56.4 L 71.8,-58.9 L 73.8,-61.5 L 75.8,-64.1 L 77.8,-66.7 L 79.8,-69.3 L 81.8,-71.9 L 83.8,-74.5 L 85.8,-77 L 87.8,-79.6 L 89.8,-82.1 L 91.8,-84.5 L 93.8,-86.9 L 95.8,-89.3 L 97.8,-91.6 L 99.8,-93.7 L 101.8,-95.8 L 103.8,-97.8 L 105.8,-99.7 L 107.8,-101.5 L 109.8,-103.2 L 111.8,-104.7 L 113.7,-106.1 L 115.7,-107.4 L 117.7,-108.5 L 119.7,-109.5 L 121.7,-110.3 L 123.7,-111 L 125.7,-111.5 L 127.7,-111.8 L 129.7,-112 L 131.7,-112 L 133.7,-111.8 L 135.7,-111.5 L 137.7,-111 L 139.7,-110.4 L 141.7,-109.6 L 143.7,-108.6 L 145.7,-107.5 L 147.7,-106.3 L 149.7,-104.9 L 151.7,-103.3 L 153.7,-101.7 L 155.7,-99.9 L 157.6,-98 L 159.6,-96 L 161.6,-93.9 L 163.6,-91.8 L 165.6,-89.5 L 167.6,-87.2 L 169.6,-84.8 L 171.6,-82.3 L 173.6,-79.8 L 175.6,-77.3 L 177.6,-74.7 L 179.6,-72.1 L 181.6,-69.5 L 183.6,-66.9 L 185.6,-64.3 L 187.6,-61.7 L 189.6,-59.1 L 191.6,-56.6 L 193.6,-54.1 L 195.6,-51.6 L 197.6,-49.1 L 199.5,-46.7 L 201.5,-44.4 L 203.5,-42.1 L 205.5,-39.9 L 207.5,-37.7 L 209.5,-35.6 L 211.5,-33.6 L 213.5,-31.6 L 215.5,-29.7 L 217.5,-27.9 L 219.5,-26.1 L 221.5,-24.5 L 223.5,-22.9 L 225.5,-21.3 L 227.5,-19.9 L 229.5,-18.5 L 231.5,-17.2 L 233.5,-15.9 L 235.5,-14.8 L 237.5,-13.7 L 239.5,-12.6 L 241.5,-11.6 L 243.4,-10.7 L 245.4,-9.9 L 247.4,-9.1 L 249.4,-8.3 L 251.4,-7.6 L 253.4,-6.9 L 255.4,-6.3 L 257.4,-5.8 L 259.4,-5.3 L 261.4,-4.8 L 263.4,-4.3" fill="none" stroke="#1d2733" stroke-width="2" stroke-linejoin="round"/>
<line x1="2" y1="0" x2="274" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="282,0 273,-4.5 273,4.5" fill="#2b3a4a"/>
<text x="104.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="156.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="208.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="52.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="24" y="-36" font-size="16.2" text-anchor="middle" fill="#1d2733">2,3 %</text>
<line x1="20" y1="-31" x2="14" y2="-6" stroke="#2b3a4a" stroke-width="1"/>
<text x="282" y="-22" font-size="16.2" text-anchor="end" fill="#1d2733">vikt</text>
<text x="282" y="38" font-size="16.2" text-anchor="end" fill="#1d2733">g</text>
</svg>
:::

**a)** Området från 1 200 till 1 800 är blått i figuren. Det består av tre delar:

$$
34{,}1\ \% + 34{,}1\ \% + 13{,}6\ \% = 81{,}8\ \%
$$

**Svar:** 81,8 %

**b)** Området under 1 200 är orange i figuren. Det består av två delar:

$$
13{,}6\ \% + 2{,}3\ \% = 15{,}9\ \%
$$

**Svar:** 15,9 %

**c)** Andelen från b) är 15,9 %. I decimalform är det 0,159:

$$
0{,}159 \cdot 400 = 63{,}6 \approx 64
$$

**Svar:** Ungefär 64 smågrisar
:::
:::

::: variant restaurang
**På en restaurang formas hamburgare för hand. Vikten är normalfördelad med medelvärdet 150 g och standardavvikelsen 6 g.<br>a) Hur stor andel av hamburgarna väger mellan 144 och 162 g?<br>b) Hur stor andel av hamburgarna väger mindre än 144 g?<br>c) Ungefär hur många av 200 hamburgare väger mindre än 144 g?**

::: handskrift
typ: ma2a-normalvariant
variant: restaurang
:::

::: textlosning
Vi ritar kurvan och skriver medelvärdet 150 under toppen. Sedan går vi ett steg på 6 g i taget åt båda hållen.

::: figur
<svg viewBox="-1 -116 285 160" width="342" height="192" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Normalfördelningskurva med värdena 138, 144, 150, 156, 162 g under kurvan. Området från 144 till 162 är blått och består av 34,1, 34,1 och 13,6 procent. Området under 144 är orange och består av 13,6 och 2,3 procent.">
<path d="M 78.8,0 L 78.8,-67.9 L 80.8,-70.5 L 82.8,-73.1 L 84.8,-75.7 L 86.8,-78.3 L 88.8,-80.8 L 90.8,-83.3 L 92.8,-85.8 L 94.8,-88.1 L 96.8,-90.4 L 98.8,-92.7 L 100.8,-94.8 L 102.8,-96.9 L 104.8,-98.8 L 106.8,-100.7 L 108.8,-102.4 L 110.8,-104 L 112.8,-105.5 L 114.8,-106.8 L 116.8,-108 L 118.8,-109.1 L 120.8,-109.9 L 122.8,-110.7 L 124.8,-111.3 L 126.8,-111.7 L 128.8,-111.9 L 130.8,-112 L 132.8,-111.9 L 134.8,-111.7 L 136.8,-111.3 L 138.8,-110.7 L 140.8,-109.9 L 142.8,-109.1 L 144.8,-108 L 146.8,-106.8 L 148.8,-105.5 L 150.8,-104 L 152.8,-102.4 L 154.8,-100.7 L 156.8,-98.8 L 158.8,-96.9 L 160.8,-94.8 L 162.8,-92.7 L 164.8,-90.4 L 166.8,-88.1 L 168.8,-85.8 L 170.8,-83.3 L 172.8,-80.8 L 174.8,-78.3 L 176.8,-75.7 L 178.8,-73.1 L 180.8,-70.5 L 182.8,-67.9 L 184.8,-65.3 L 186.8,-62.7 L 188.8,-60.1 L 190.8,-57.6 L 192.8,-55 L 194.8,-52.5 L 196.8,-50.1 L 198.8,-47.6 L 200.8,-45.3 L 202.8,-42.9 L 204.8,-40.7 L 206.8,-38.5 L 208.8,-36.4 L 210.8,-34.3 L 212.8,-32.3 L 214.8,-30.4 L 216.8,-28.5 L 218.8,-26.8 L 220.8,-25 L 222.8,-23.4 L 224.8,-21.9 L 226.8,-20.4 L 228.8,-19 L 230.8,-17.6 L 232.8,-16.4 L 234.8,-15.2 L 234.8,0 Z" fill="#8fb8d8" fill-opacity="0.55"/>
<path d="M 6,0 L 6,-6.3 L 8,-6.9 L 10,-7.6 L 12.1,-8.3 L 14.1,-9 L 16.1,-9.8 L 18.1,-10.7 L 20.2,-11.6 L 22.2,-12.6 L 24.2,-13.7 L 26.2,-14.8 L 28.2,-16 L 30.3,-17.3 L 32.3,-18.6 L 34.3,-20 L 36.3,-21.5 L 38.4,-23.1 L 40.4,-24.7 L 42.4,-26.4 L 44.4,-28.2 L 46.4,-30 L 48.5,-32 L 50.5,-34 L 52.5,-36.1 L 54.5,-38.2 L 56.6,-40.4 L 58.6,-42.7 L 60.6,-45 L 62.6,-47.4 L 64.6,-49.9 L 66.7,-52.3 L 68.7,-54.9 L 70.7,-57.4 L 72.7,-60 L 74.8,-62.7 L 76.8,-65.3 L 78.8,-67.9 L 78.8,0 Z" fill="#e9a07f" fill-opacity="0.55"/>
<line x1="26.8" y1="0" x2="26.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="26.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">138</text>
<line x1="78.8" y1="0" x2="78.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="78.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">144</text>
<line x1="130.8" y1="0" x2="130.8" y2="-112" stroke="#2b3a4a" stroke-width="1"/>
<text x="130.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">150</text>
<line x1="182.8" y1="0" x2="182.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="182.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">156</text>
<line x1="234.8" y1="0" x2="234.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="234.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">162</text>
<path d="M 6,-6.3 L 8,-6.9 L 10,-7.5 L 12,-8.2 L 14,-9 L 16,-9.8 L 18,-10.6 L 20,-11.6 L 22,-12.5 L 24,-13.6 L 26,-14.7 L 27.9,-15.8 L 29.9,-17.1 L 31.9,-18.4 L 33.9,-19.8 L 35.9,-21.2 L 37.9,-22.7 L 39.9,-24.3 L 41.9,-26 L 43.9,-27.7 L 45.9,-29.5 L 47.9,-31.4 L 49.9,-33.4 L 51.9,-35.4 L 53.9,-37.5 L 55.9,-39.7 L 57.9,-41.9 L 59.9,-44.2 L 61.9,-46.5 L 63.9,-48.9 L 65.9,-51.4 L 67.9,-53.8 L 69.9,-56.4 L 71.8,-58.9 L 73.8,-61.5 L 75.8,-64.1 L 77.8,-66.7 L 79.8,-69.3 L 81.8,-71.9 L 83.8,-74.5 L 85.8,-77 L 87.8,-79.6 L 89.8,-82.1 L 91.8,-84.5 L 93.8,-86.9 L 95.8,-89.3 L 97.8,-91.6 L 99.8,-93.7 L 101.8,-95.8 L 103.8,-97.8 L 105.8,-99.7 L 107.8,-101.5 L 109.8,-103.2 L 111.8,-104.7 L 113.7,-106.1 L 115.7,-107.4 L 117.7,-108.5 L 119.7,-109.5 L 121.7,-110.3 L 123.7,-111 L 125.7,-111.5 L 127.7,-111.8 L 129.7,-112 L 131.7,-112 L 133.7,-111.8 L 135.7,-111.5 L 137.7,-111 L 139.7,-110.4 L 141.7,-109.6 L 143.7,-108.6 L 145.7,-107.5 L 147.7,-106.3 L 149.7,-104.9 L 151.7,-103.3 L 153.7,-101.7 L 155.7,-99.9 L 157.6,-98 L 159.6,-96 L 161.6,-93.9 L 163.6,-91.8 L 165.6,-89.5 L 167.6,-87.2 L 169.6,-84.8 L 171.6,-82.3 L 173.6,-79.8 L 175.6,-77.3 L 177.6,-74.7 L 179.6,-72.1 L 181.6,-69.5 L 183.6,-66.9 L 185.6,-64.3 L 187.6,-61.7 L 189.6,-59.1 L 191.6,-56.6 L 193.6,-54.1 L 195.6,-51.6 L 197.6,-49.1 L 199.5,-46.7 L 201.5,-44.4 L 203.5,-42.1 L 205.5,-39.9 L 207.5,-37.7 L 209.5,-35.6 L 211.5,-33.6 L 213.5,-31.6 L 215.5,-29.7 L 217.5,-27.9 L 219.5,-26.1 L 221.5,-24.5 L 223.5,-22.9 L 225.5,-21.3 L 227.5,-19.9 L 229.5,-18.5 L 231.5,-17.2 L 233.5,-15.9 L 235.5,-14.8 L 237.5,-13.7 L 239.5,-12.6 L 241.5,-11.6 L 243.4,-10.7 L 245.4,-9.9 L 247.4,-9.1 L 249.4,-8.3 L 251.4,-7.6 L 253.4,-6.9 L 255.4,-6.3 L 257.4,-5.8 L 259.4,-5.3 L 261.4,-4.8 L 263.4,-4.3" fill="none" stroke="#1d2733" stroke-width="2" stroke-linejoin="round"/>
<line x1="2" y1="0" x2="274" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="282,0 273,-4.5 273,4.5" fill="#2b3a4a"/>
<text x="104.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="156.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="208.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="52.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="24" y="-36" font-size="16.2" text-anchor="middle" fill="#1d2733">2,3 %</text>
<line x1="20" y1="-31" x2="14" y2="-6" stroke="#2b3a4a" stroke-width="1"/>
<text x="282" y="-22" font-size="16.2" text-anchor="end" fill="#1d2733">vikt</text>
<text x="282" y="38" font-size="16.2" text-anchor="end" fill="#1d2733">g</text>
</svg>
:::

**a)** Området från 144 till 162 är blått i figuren. Det består av tre delar:

$$
34{,}1\ \% + 34{,}1\ \% + 13{,}6\ \% = 81{,}8\ \%
$$

**Svar:** 81,8 %

**b)** Området under 144 är orange i figuren. Det består av två delar:

$$
13{,}6\ \% + 2{,}3\ \% = 15{,}9\ \%
$$

**Svar:** 15,9 %

**c)** Andelen från b) är 15,9 %. I decimalform är det 0,159:

$$
0{,}159 \cdot 200 = 31{,}8 \approx 32
$$

**Svar:** Ungefär 32 hamburgare
:::
:::

::: variant vvs
**Temperaturen på varmvattnet från en beredare mäts många gånger. Den är normalfördelad med medelvärdet 58 °C och standardavvikelsen 2 °C.<br>a) Hur stor andel av mätningarna visar mellan 56 och 62 °C?<br>b) Hur stor andel av mätningarna visar mindre än 56 °C?<br>c) Ungefär hur många av 300 mätningar visar mindre än 56 °C?**

::: handskrift
typ: ma2a-normalvariant
variant: vvs
:::

::: textlosning
Vi ritar kurvan och skriver medelvärdet 58 under toppen. Sedan går vi ett steg på 2 °C i taget åt båda hållen.

::: figur
<svg viewBox="-1 -116 285 160" width="342" height="192" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Normalfördelningskurva med värdena 54, 56, 58, 60, 62 °C under kurvan. Området från 56 till 62 är blått och består av 34,1, 34,1 och 13,6 procent. Området under 56 är orange och består av 13,6 och 2,3 procent.">
<path d="M 78.8,0 L 78.8,-67.9 L 80.8,-70.5 L 82.8,-73.1 L 84.8,-75.7 L 86.8,-78.3 L 88.8,-80.8 L 90.8,-83.3 L 92.8,-85.8 L 94.8,-88.1 L 96.8,-90.4 L 98.8,-92.7 L 100.8,-94.8 L 102.8,-96.9 L 104.8,-98.8 L 106.8,-100.7 L 108.8,-102.4 L 110.8,-104 L 112.8,-105.5 L 114.8,-106.8 L 116.8,-108 L 118.8,-109.1 L 120.8,-109.9 L 122.8,-110.7 L 124.8,-111.3 L 126.8,-111.7 L 128.8,-111.9 L 130.8,-112 L 132.8,-111.9 L 134.8,-111.7 L 136.8,-111.3 L 138.8,-110.7 L 140.8,-109.9 L 142.8,-109.1 L 144.8,-108 L 146.8,-106.8 L 148.8,-105.5 L 150.8,-104 L 152.8,-102.4 L 154.8,-100.7 L 156.8,-98.8 L 158.8,-96.9 L 160.8,-94.8 L 162.8,-92.7 L 164.8,-90.4 L 166.8,-88.1 L 168.8,-85.8 L 170.8,-83.3 L 172.8,-80.8 L 174.8,-78.3 L 176.8,-75.7 L 178.8,-73.1 L 180.8,-70.5 L 182.8,-67.9 L 184.8,-65.3 L 186.8,-62.7 L 188.8,-60.1 L 190.8,-57.6 L 192.8,-55 L 194.8,-52.5 L 196.8,-50.1 L 198.8,-47.6 L 200.8,-45.3 L 202.8,-42.9 L 204.8,-40.7 L 206.8,-38.5 L 208.8,-36.4 L 210.8,-34.3 L 212.8,-32.3 L 214.8,-30.4 L 216.8,-28.5 L 218.8,-26.8 L 220.8,-25 L 222.8,-23.4 L 224.8,-21.9 L 226.8,-20.4 L 228.8,-19 L 230.8,-17.6 L 232.8,-16.4 L 234.8,-15.2 L 234.8,0 Z" fill="#8fb8d8" fill-opacity="0.55"/>
<path d="M 6,0 L 6,-6.3 L 8,-6.9 L 10,-7.6 L 12.1,-8.3 L 14.1,-9 L 16.1,-9.8 L 18.1,-10.7 L 20.2,-11.6 L 22.2,-12.6 L 24.2,-13.7 L 26.2,-14.8 L 28.2,-16 L 30.3,-17.3 L 32.3,-18.6 L 34.3,-20 L 36.3,-21.5 L 38.4,-23.1 L 40.4,-24.7 L 42.4,-26.4 L 44.4,-28.2 L 46.4,-30 L 48.5,-32 L 50.5,-34 L 52.5,-36.1 L 54.5,-38.2 L 56.6,-40.4 L 58.6,-42.7 L 60.6,-45 L 62.6,-47.4 L 64.6,-49.9 L 66.7,-52.3 L 68.7,-54.9 L 70.7,-57.4 L 72.7,-60 L 74.8,-62.7 L 76.8,-65.3 L 78.8,-67.9 L 78.8,0 Z" fill="#e9a07f" fill-opacity="0.55"/>
<line x1="26.8" y1="0" x2="26.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="26.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">54</text>
<line x1="78.8" y1="0" x2="78.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="78.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">56</text>
<line x1="130.8" y1="0" x2="130.8" y2="-112" stroke="#2b3a4a" stroke-width="1"/>
<text x="130.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">58</text>
<line x1="182.8" y1="0" x2="182.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="182.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">60</text>
<line x1="234.8" y1="0" x2="234.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="234.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">62</text>
<path d="M 6,-6.3 L 8,-6.9 L 10,-7.5 L 12,-8.2 L 14,-9 L 16,-9.8 L 18,-10.6 L 20,-11.6 L 22,-12.5 L 24,-13.6 L 26,-14.7 L 27.9,-15.8 L 29.9,-17.1 L 31.9,-18.4 L 33.9,-19.8 L 35.9,-21.2 L 37.9,-22.7 L 39.9,-24.3 L 41.9,-26 L 43.9,-27.7 L 45.9,-29.5 L 47.9,-31.4 L 49.9,-33.4 L 51.9,-35.4 L 53.9,-37.5 L 55.9,-39.7 L 57.9,-41.9 L 59.9,-44.2 L 61.9,-46.5 L 63.9,-48.9 L 65.9,-51.4 L 67.9,-53.8 L 69.9,-56.4 L 71.8,-58.9 L 73.8,-61.5 L 75.8,-64.1 L 77.8,-66.7 L 79.8,-69.3 L 81.8,-71.9 L 83.8,-74.5 L 85.8,-77 L 87.8,-79.6 L 89.8,-82.1 L 91.8,-84.5 L 93.8,-86.9 L 95.8,-89.3 L 97.8,-91.6 L 99.8,-93.7 L 101.8,-95.8 L 103.8,-97.8 L 105.8,-99.7 L 107.8,-101.5 L 109.8,-103.2 L 111.8,-104.7 L 113.7,-106.1 L 115.7,-107.4 L 117.7,-108.5 L 119.7,-109.5 L 121.7,-110.3 L 123.7,-111 L 125.7,-111.5 L 127.7,-111.8 L 129.7,-112 L 131.7,-112 L 133.7,-111.8 L 135.7,-111.5 L 137.7,-111 L 139.7,-110.4 L 141.7,-109.6 L 143.7,-108.6 L 145.7,-107.5 L 147.7,-106.3 L 149.7,-104.9 L 151.7,-103.3 L 153.7,-101.7 L 155.7,-99.9 L 157.6,-98 L 159.6,-96 L 161.6,-93.9 L 163.6,-91.8 L 165.6,-89.5 L 167.6,-87.2 L 169.6,-84.8 L 171.6,-82.3 L 173.6,-79.8 L 175.6,-77.3 L 177.6,-74.7 L 179.6,-72.1 L 181.6,-69.5 L 183.6,-66.9 L 185.6,-64.3 L 187.6,-61.7 L 189.6,-59.1 L 191.6,-56.6 L 193.6,-54.1 L 195.6,-51.6 L 197.6,-49.1 L 199.5,-46.7 L 201.5,-44.4 L 203.5,-42.1 L 205.5,-39.9 L 207.5,-37.7 L 209.5,-35.6 L 211.5,-33.6 L 213.5,-31.6 L 215.5,-29.7 L 217.5,-27.9 L 219.5,-26.1 L 221.5,-24.5 L 223.5,-22.9 L 225.5,-21.3 L 227.5,-19.9 L 229.5,-18.5 L 231.5,-17.2 L 233.5,-15.9 L 235.5,-14.8 L 237.5,-13.7 L 239.5,-12.6 L 241.5,-11.6 L 243.4,-10.7 L 245.4,-9.9 L 247.4,-9.1 L 249.4,-8.3 L 251.4,-7.6 L 253.4,-6.9 L 255.4,-6.3 L 257.4,-5.8 L 259.4,-5.3 L 261.4,-4.8 L 263.4,-4.3" fill="none" stroke="#1d2733" stroke-width="2" stroke-linejoin="round"/>
<line x1="2" y1="0" x2="274" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="282,0 273,-4.5 273,4.5" fill="#2b3a4a"/>
<text x="104.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="156.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="208.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="52.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="24" y="-36" font-size="16.2" text-anchor="middle" fill="#1d2733">2,3 %</text>
<line x1="20" y1="-31" x2="14" y2="-6" stroke="#2b3a4a" stroke-width="1"/>
<text x="282" y="-57" font-size="16.2" text-anchor="end" fill="#1d2733">temperatur</text>
<text x="282" y="38" font-size="16.2" text-anchor="end" fill="#1d2733">°C</text>
</svg>
:::

**a)** Området från 56 till 62 är blått i figuren. Det består av tre delar:

$$
34{,}1\ \% + 34{,}1\ \% + 13{,}6\ \% = 81{,}8\ \%
$$

**Svar:** 81,8 %

**b)** Området under 56 är orange i figuren. Det består av två delar:

$$
13{,}6\ \% + 2{,}3\ \% = 15{,}9\ \%
$$

**Svar:** 15,9 %

**c)** Andelen från b) är 15,9 %. I decimalform är det 0,159:

$$
0{,}159 \cdot 300 = 47{,}7 \approx 48
$$

**Svar:** Ungefär 48 mätningar
:::
:::

::: variant vard
**Det övre blodtrycket i en grupp friska vuxna är normalfördelat med medelvärdet 120 mmHg och standardavvikelsen 10 mmHg.<br>a) Hur stor andel av personerna har ett övre blodtryck mellan 110 och 140 mmHg?<br>b) Hur stor andel av personerna har ett övre blodtryck under 110 mmHg?<br>c) Ungefär hur många av 600 personer har ett övre blodtryck under 110 mmHg?**

::: handskrift
typ: ma2a-normalvariant
variant: vard
:::

::: textlosning
Vi ritar kurvan och skriver medelvärdet 120 under toppen. Sedan går vi ett steg på 10 mmHg i taget åt båda hållen.

::: figur
<svg viewBox="-1 -116 285 160" width="342" height="192" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Normalfördelningskurva med värdena 100, 110, 120, 130, 140 mmHg under kurvan. Området från 110 till 140 är blått och består av 34,1, 34,1 och 13,6 procent. Området under 110 är orange och består av 13,6 och 2,3 procent.">
<path d="M 78.8,0 L 78.8,-67.9 L 80.8,-70.5 L 82.8,-73.1 L 84.8,-75.7 L 86.8,-78.3 L 88.8,-80.8 L 90.8,-83.3 L 92.8,-85.8 L 94.8,-88.1 L 96.8,-90.4 L 98.8,-92.7 L 100.8,-94.8 L 102.8,-96.9 L 104.8,-98.8 L 106.8,-100.7 L 108.8,-102.4 L 110.8,-104 L 112.8,-105.5 L 114.8,-106.8 L 116.8,-108 L 118.8,-109.1 L 120.8,-109.9 L 122.8,-110.7 L 124.8,-111.3 L 126.8,-111.7 L 128.8,-111.9 L 130.8,-112 L 132.8,-111.9 L 134.8,-111.7 L 136.8,-111.3 L 138.8,-110.7 L 140.8,-109.9 L 142.8,-109.1 L 144.8,-108 L 146.8,-106.8 L 148.8,-105.5 L 150.8,-104 L 152.8,-102.4 L 154.8,-100.7 L 156.8,-98.8 L 158.8,-96.9 L 160.8,-94.8 L 162.8,-92.7 L 164.8,-90.4 L 166.8,-88.1 L 168.8,-85.8 L 170.8,-83.3 L 172.8,-80.8 L 174.8,-78.3 L 176.8,-75.7 L 178.8,-73.1 L 180.8,-70.5 L 182.8,-67.9 L 184.8,-65.3 L 186.8,-62.7 L 188.8,-60.1 L 190.8,-57.6 L 192.8,-55 L 194.8,-52.5 L 196.8,-50.1 L 198.8,-47.6 L 200.8,-45.3 L 202.8,-42.9 L 204.8,-40.7 L 206.8,-38.5 L 208.8,-36.4 L 210.8,-34.3 L 212.8,-32.3 L 214.8,-30.4 L 216.8,-28.5 L 218.8,-26.8 L 220.8,-25 L 222.8,-23.4 L 224.8,-21.9 L 226.8,-20.4 L 228.8,-19 L 230.8,-17.6 L 232.8,-16.4 L 234.8,-15.2 L 234.8,0 Z" fill="#8fb8d8" fill-opacity="0.55"/>
<path d="M 6,0 L 6,-6.3 L 8,-6.9 L 10,-7.6 L 12.1,-8.3 L 14.1,-9 L 16.1,-9.8 L 18.1,-10.7 L 20.2,-11.6 L 22.2,-12.6 L 24.2,-13.7 L 26.2,-14.8 L 28.2,-16 L 30.3,-17.3 L 32.3,-18.6 L 34.3,-20 L 36.3,-21.5 L 38.4,-23.1 L 40.4,-24.7 L 42.4,-26.4 L 44.4,-28.2 L 46.4,-30 L 48.5,-32 L 50.5,-34 L 52.5,-36.1 L 54.5,-38.2 L 56.6,-40.4 L 58.6,-42.7 L 60.6,-45 L 62.6,-47.4 L 64.6,-49.9 L 66.7,-52.3 L 68.7,-54.9 L 70.7,-57.4 L 72.7,-60 L 74.8,-62.7 L 76.8,-65.3 L 78.8,-67.9 L 78.8,0 Z" fill="#e9a07f" fill-opacity="0.55"/>
<line x1="26.8" y1="0" x2="26.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="26.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">100</text>
<line x1="78.8" y1="0" x2="78.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="78.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">110</text>
<line x1="130.8" y1="0" x2="130.8" y2="-112" stroke="#2b3a4a" stroke-width="1"/>
<text x="130.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">120</text>
<line x1="182.8" y1="0" x2="182.8" y2="-67.9" stroke="#2b3a4a" stroke-width="1"/>
<text x="182.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">130</text>
<line x1="234.8" y1="0" x2="234.8" y2="-15.2" stroke="#2b3a4a" stroke-width="1"/>
<text x="234.8" y="19" font-size="16.4" text-anchor="middle" fill="#1d2733">140</text>
<path d="M 6,-6.3 L 8,-6.9 L 10,-7.5 L 12,-8.2 L 14,-9 L 16,-9.8 L 18,-10.6 L 20,-11.6 L 22,-12.5 L 24,-13.6 L 26,-14.7 L 27.9,-15.8 L 29.9,-17.1 L 31.9,-18.4 L 33.9,-19.8 L 35.9,-21.2 L 37.9,-22.7 L 39.9,-24.3 L 41.9,-26 L 43.9,-27.7 L 45.9,-29.5 L 47.9,-31.4 L 49.9,-33.4 L 51.9,-35.4 L 53.9,-37.5 L 55.9,-39.7 L 57.9,-41.9 L 59.9,-44.2 L 61.9,-46.5 L 63.9,-48.9 L 65.9,-51.4 L 67.9,-53.8 L 69.9,-56.4 L 71.8,-58.9 L 73.8,-61.5 L 75.8,-64.1 L 77.8,-66.7 L 79.8,-69.3 L 81.8,-71.9 L 83.8,-74.5 L 85.8,-77 L 87.8,-79.6 L 89.8,-82.1 L 91.8,-84.5 L 93.8,-86.9 L 95.8,-89.3 L 97.8,-91.6 L 99.8,-93.7 L 101.8,-95.8 L 103.8,-97.8 L 105.8,-99.7 L 107.8,-101.5 L 109.8,-103.2 L 111.8,-104.7 L 113.7,-106.1 L 115.7,-107.4 L 117.7,-108.5 L 119.7,-109.5 L 121.7,-110.3 L 123.7,-111 L 125.7,-111.5 L 127.7,-111.8 L 129.7,-112 L 131.7,-112 L 133.7,-111.8 L 135.7,-111.5 L 137.7,-111 L 139.7,-110.4 L 141.7,-109.6 L 143.7,-108.6 L 145.7,-107.5 L 147.7,-106.3 L 149.7,-104.9 L 151.7,-103.3 L 153.7,-101.7 L 155.7,-99.9 L 157.6,-98 L 159.6,-96 L 161.6,-93.9 L 163.6,-91.8 L 165.6,-89.5 L 167.6,-87.2 L 169.6,-84.8 L 171.6,-82.3 L 173.6,-79.8 L 175.6,-77.3 L 177.6,-74.7 L 179.6,-72.1 L 181.6,-69.5 L 183.6,-66.9 L 185.6,-64.3 L 187.6,-61.7 L 189.6,-59.1 L 191.6,-56.6 L 193.6,-54.1 L 195.6,-51.6 L 197.6,-49.1 L 199.5,-46.7 L 201.5,-44.4 L 203.5,-42.1 L 205.5,-39.9 L 207.5,-37.7 L 209.5,-35.6 L 211.5,-33.6 L 213.5,-31.6 L 215.5,-29.7 L 217.5,-27.9 L 219.5,-26.1 L 221.5,-24.5 L 223.5,-22.9 L 225.5,-21.3 L 227.5,-19.9 L 229.5,-18.5 L 231.5,-17.2 L 233.5,-15.9 L 235.5,-14.8 L 237.5,-13.7 L 239.5,-12.6 L 241.5,-11.6 L 243.4,-10.7 L 245.4,-9.9 L 247.4,-9.1 L 249.4,-8.3 L 251.4,-7.6 L 253.4,-6.9 L 255.4,-6.3 L 257.4,-5.8 L 259.4,-5.3 L 261.4,-4.8 L 263.4,-4.3" fill="none" stroke="#1d2733" stroke-width="2" stroke-linejoin="round"/>
<line x1="2" y1="0" x2="274" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="282,0 273,-4.5 273,4.5" fill="#2b3a4a"/>
<text x="104.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="156.8" y="-34" font-size="16.2" text-anchor="middle" fill="#1d2733">34,1 %</text>
<text x="208.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="52.8" y="-4.5" font-size="16.2" text-anchor="middle" fill="#1d2733">13,6 %</text>
<text x="24" y="-36" font-size="16.2" text-anchor="middle" fill="#1d2733">2,3 %</text>
<line x1="20" y1="-31" x2="14" y2="-6" stroke="#2b3a4a" stroke-width="1"/>
<text x="282" y="-57" font-size="16.2" text-anchor="end" fill="#1d2733">blodtryck</text>
<text x="282" y="38" font-size="16.2" text-anchor="end" fill="#1d2733">mmHg</text>
</svg>
:::

**a)** Området från 110 till 140 är blått i figuren. Det består av tre delar:

$$
34{,}1\ \% + 34{,}1\ \% + 13{,}6\ \% = 81{,}8\ \%
$$

**Svar:** 81,8 %

**b)** Området under 110 är orange i figuren. Det består av två delar:

$$
13{,}6\ \% + 2{,}3\ \% = 15{,}9\ \%
$$

**Svar:** 15,9 %

**c)** Andelen från b) är 15,9 %. I decimalform är det 0,159:

$$
0{,}159 \cdot 600 = 95{,}4 \approx 95
$$

**Svar:** Ungefär 95 personer
:::
:::
:::

## Spridningen och kurvans form

Arean under kurvan är alltid 100 %. Är standardavvikelsen liten ligger värdena tätt, och kurvan blir hög och
smal. Är standardavvikelsen stor blir kurvan låg och bred.

::: figur
<svg viewBox="0 10 272 144" width="359" height="190" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre normalfördelningskurvor med samma medelvärde och samma area: en hög och smal kurva med liten spridning, en lägre och bredare kurva med större spridning och en låg och bred kurva med störst spridning."><line x1="2" y1="132" x2="262" y2="132" stroke="#1f2530" stroke-width="1.4"/><polygon points="270,132 261,128 261,136" fill="#1f2530"/><path d="M 6,129.5 L 8,129.3 L 10,129 L 12,128.8 L 14,128.5 L 16,128.1 L 18,127.8 L 20,127.4 L 22,127 L 24,126.6 L 26,126.2 L 28,125.7 L 30,125.2 L 32,124.7 L 34,124.1 L 36,123.5 L 38,122.9 L 40,122.3 L 42,121.6 L 44,120.9 L 46,120.1 L 48,119.4 L 50,118.6 L 52,117.7 L 54,116.9 L 56,116 L 58,115.1 L 60,114.2 L 62,113.2 L 64,112.2 L 66,111.2 L 68,110.2 L 70,109.1 L 72,108.1 L 74,107 L 76,105.9 L 78,104.9 L 80,103.8 L 82,102.7 L 84,101.6 L 86,100.5 L 88,99.5 L 90,98.4 L 92,97.4 L 94,96.4 L 96,95.4 L 98,94.4 L 100,93.5 L 102,92.6 L 104,91.7 L 106,90.9 L 108,90.2 L 110,89.4 L 112,88.8 L 114,88.2 L 116,87.6 L 118,87.1 L 120,86.7 L 122,86.3 L 124,86 L 126,85.8 L 128,85.6 L 130,85.5 L 132,85.5 L 134,85.5 L 136,85.6 L 138,85.8 L 140,86 L 142,86.3 L 144,86.7 L 146,87.1 L 148,87.6 L 150,88.2 L 152,88.8 L 154,89.4 L 156,90.2 L 158,90.9 L 160,91.7 L 162,92.6 L 164,93.5 L 166,94.4 L 168,95.4 L 170,96.4 L 172,97.4 L 174,98.4 L 176,99.5 L 178,100.5 L 180,101.6 L 182,102.7 L 184,103.8 L 186,104.9 L 188,105.9 L 190,107 L 192,108.1 L 194,109.1 L 196,110.2 L 198,111.2 L 200,112.2 L 202,113.2 L 204,114.2 L 206,115.1 L 208,116 L 210,116.9 L 212,117.7 L 214,118.6 L 216,119.4 L 218,120.1 L 220,120.9 L 222,121.6 L 224,122.3 L 226,122.9 L 228,123.5 L 230,124.1 L 232,124.7 L 234,125.2 L 236,125.7 L 238,126.2 L 240,126.6 L 242,127 L 244,127.4 L 246,127.8 L 248,128.1 L 250,128.5 L 252,128.8 L 254,129 L 256,129.3 L 258,129.5" fill="none" stroke="#c8324a" stroke-width="1.8" stroke-linejoin="round"/><path d="M 30,131.4 L 32,131.3 L 34,131.1 L 36,130.9 L 38,130.7 L 40,130.5 L 42,130.2 L 44,129.9 L 46,129.5 L 48,129.1 L 50,128.7 L 52,128.1 L 54,127.5 L 56,126.8 L 58,126.1 L 60,125.2 L 62,124.3 L 64,123.2 L 66,122.1 L 68,120.8 L 70,119.4 L 72,118 L 74,116.3 L 76,114.6 L 78,112.8 L 80,110.8 L 82,108.7 L 84,106.5 L 86,104.2 L 88,101.9 L 90,99.4 L 92,96.8 L 94,94.2 L 96,91.6 L 98,88.9 L 100,86.2 L 102,83.5 L 104,80.8 L 106,78.2 L 108,75.7 L 110,73.3 L 112,71 L 114,68.8 L 116,66.8 L 118,65 L 120,63.4 L 122,62 L 124,60.8 L 126,59.9 L 128,59.2 L 130,58.8 L 132,58.7 L 134,58.8 L 136,59.2 L 138,59.9 L 140,60.8 L 142,62 L 144,63.4 L 146,65 L 148,66.8 L 150,68.8 L 152,71 L 154,73.3 L 156,75.7 L 158,78.2 L 160,80.8 L 162,83.5 L 164,86.2 L 166,88.9 L 168,91.6 L 170,94.2 L 172,96.8 L 174,99.4 L 176,101.9 L 178,104.2 L 180,106.5 L 182,108.7 L 184,110.8 L 186,112.8 L 188,114.6 L 190,116.3 L 192,118 L 194,119.4 L 196,120.8 L 198,122.1 L 200,123.2 L 202,124.3 L 204,125.2 L 206,126.1 L 208,126.8 L 210,127.5 L 212,128.1 L 214,128.7 L 216,129.1 L 218,129.5 L 220,129.9 L 222,130.2 L 224,130.5 L 226,130.7 L 228,130.9 L 230,131.1 L 232,131.3 L 234,131.4" fill="none" stroke="#2563c9" stroke-width="1.8" stroke-linejoin="round"/><path d="M 62,131.6 L 64,131.4 L 66,131.2 L 68,130.9 L 70,130.5 L 72,130.1 L 74,129.5 L 76,128.7 L 78,127.8 L 80,126.6 L 82,125.2 L 84,123.5 L 86,121.5 L 88,119.2 L 90,116.4 L 92,113.2 L 94,109.6 L 96,105.5 L 98,100.9 L 100,95.9 L 102,90.5 L 104,84.6 L 106,78.5 L 108,72 L 110,65.4 L 112,58.8 L 114,52.2 L 116,45.8 L 118,39.7 L 120,34.1 L 122,29.1 L 124,24.8 L 126,21.4 L 128,18.8 L 130,17.3 L 132,16.8 L 134,17.3 L 136,18.8 L 138,21.4 L 140,24.8 L 142,29.1 L 144,34.1 L 146,39.7 L 148,45.8 L 150,52.2 L 152,58.8 L 154,65.4 L 156,72 L 158,78.5 L 160,84.6 L 162,90.5 L 164,95.9 L 166,100.9 L 168,105.5 L 170,109.6 L 172,113.2 L 174,116.4 L 176,119.2 L 178,121.5 L 180,123.5 L 182,125.2 L 184,126.6 L 186,127.8 L 188,128.7 L 190,129.5 L 192,130.1 L 194,130.5 L 196,130.9 L 198,131.2 L 200,131.4 L 202,131.6" fill="none" stroke="#4a7d3a" stroke-width="1.8" stroke-linejoin="round"/><line x1="132" y1="129" x2="132" y2="135" stroke="#1f2530" stroke-width="1"/><text x="132" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan></text><text x="154" y="36" font-size="15" text-anchor="start" fill="#4a7d3a">liten spridning</text><text x="168" y="65" font-size="15" text-anchor="start" fill="#2563c9">större</text><text x="200" y="96" font-size="15" text-anchor="start" fill="#c8324a">störst</text></svg>
:::

::: demo "Testa själv: Galtonbrädan"
I en **Galtonbräda** faller kulor genom rader av stift. Vid varje stift studsar kulan slumpmässigt åt vänster
eller höger. En enskild kula kan hamna nästan var som helst, men många kulor bildar tillsammans en klocka.

När många små slumpmässiga händelser läggs ihop blir resultatet ofta normalfördelat.

Släpp kulor i simuleringen nedan och kryssa i *Visa normalfördelningskurva*:

::: minisim
typ: galton
:::
:::

::: exempel "Exempel 2 — Två maskiner (Mellan)"
hjälpmedel: utan
**Två maskiner fyller påsar med nötter. Diagrammet visar hur påsarnas vikt är fördelad.<br>a) Bestäm medelvikten för varje maskin.<br>b) Vilken maskin har störst standardavvikelse? Motivera.<br>c) Maskin A har standardavvikelsen 3 g. Hur stor andel av påsarna från maskin A väger mer än 256 g?**

::: figur
<svg viewBox="-3 -118 256 143" width="348" height="194" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två normalfördelningskurvor över påsarnas vikt. Maskin A har en hög och smal kurva med toppen vid 250 gram. Maskin B har en hälften så hög och dubbelt så bred kurva med toppen vid 255 gram.">
<path d="M 20.8,-0.5 L 22.8,-0.7 L 24.8,-0.9 L 26.8,-1.2 L 28.8,-1.7 L 30.8,-2.2 L 32.8,-2.9 L 34.8,-3.8 L 36.9,-4.9 L 38.9,-6.3 L 40.9,-8 L 42.9,-10 L 44.9,-12.3 L 46.9,-15.2 L 48.9,-18.4 L 50.9,-22.2 L 52.9,-26.4 L 54.9,-31.1 L 57,-36.4 L 59,-42 L 61,-48.1 L 63,-54.5 L 65,-61.2 L 67,-67.9 L 69,-74.7 L 71,-81.3 L 73,-87.7 L 75,-93.6 L 77,-98.8 L 79.1,-103.4 L 81.1,-107.1 L 83.1,-109.8 L 85.1,-111.4 L 87.1,-112 L 89.1,-111.4 L 91.1,-109.8 L 93.1,-107.1 L 95.1,-103.4 L 97.2,-98.8 L 99.2,-93.6 L 101.2,-87.7 L 103.2,-81.3 L 105.2,-74.7 L 107.2,-67.9 L 109.2,-61.2 L 111.2,-54.5 L 113.2,-48.1 L 115.2,-42 L 117.3,-36.4 L 119.3,-31.1 L 121.3,-26.4 L 123.3,-22.2 L 125.3,-18.4 L 127.3,-15.2 L 129.3,-12.3 L 131.3,-10 L 133.3,-8 L 135.3,-6.3 L 137.3,-4.9 L 139.4,-3.8 L 141.4,-2.9 L 143.4,-2.2 L 145.4,-1.7 L 147.4,-1.2 L 149.4,-0.9 L 151.4,-0.7 L 153.4,-0.5 L 155.4,-0.3 L 157.5,-0.2 L 159.5,-0.2" fill="none" stroke="#1f5fae" stroke-width="2" stroke-linejoin="round"/>
<path d="M 4,-0.8 L 6,-1 L 8,-1.1 L 10,-1.3 L 12,-1.5 L 14,-1.7 L 16,-1.9 L 18,-2.2 L 20,-2.4 L 22,-2.8 L 23.9,-3.1 L 25.9,-3.5 L 27.9,-3.9 L 29.9,-4.4 L 31.9,-4.9 L 33.9,-5.5 L 35.9,-6.1 L 37.9,-6.7 L 39.9,-7.5 L 41.9,-8.2 L 43.9,-9.1 L 45.9,-9.9 L 47.9,-10.9 L 49.9,-11.9 L 51.8,-13 L 53.8,-14.1 L 55.8,-15.3 L 57.8,-16.5 L 59.8,-17.9 L 61.8,-19.2 L 63.8,-20.6 L 65.8,-22.1 L 67.8,-23.6 L 69.8,-25.2 L 71.8,-26.8 L 73.8,-28.4 L 75.8,-30.1 L 77.8,-31.7 L 79.7,-33.4 L 81.7,-35.1 L 83.7,-36.8 L 85.7,-38.4 L 87.7,-40.1 L 89.7,-41.7 L 91.7,-43.3 L 93.7,-44.8 L 95.7,-46.2 L 97.7,-47.6 L 99.7,-48.9 L 101.7,-50.1 L 103.7,-51.2 L 105.7,-52.3 L 107.6,-53.2 L 109.6,-54 L 111.6,-54.6 L 113.6,-55.2 L 115.6,-55.6 L 117.6,-55.8 L 119.6,-56 L 121.6,-56 L 123.6,-55.8 L 125.6,-55.6 L 127.6,-55.2 L 129.6,-54.6 L 131.6,-54 L 133.6,-53.2 L 135.5,-52.3 L 137.5,-51.2 L 139.5,-50.1 L 141.5,-48.9 L 143.5,-47.6 L 145.5,-46.2 L 147.5,-44.8 L 149.5,-43.3 L 151.5,-41.7 L 153.5,-40.1 L 155.5,-38.4 L 157.5,-36.8 L 159.5,-35.1 L 161.5,-33.4 L 163.4,-31.7 L 165.4,-30.1 L 167.4,-28.4 L 169.4,-26.8 L 171.4,-25.2 L 173.4,-23.6 L 175.4,-22.1 L 177.4,-20.6 L 179.4,-19.2 L 181.4,-17.9 L 183.4,-16.5 L 185.4,-15.3 L 187.4,-14.1 L 189.4,-13 L 191.3,-11.9 L 193.3,-10.9 L 195.3,-9.9 L 197.3,-9.1 L 199.3,-8.2 L 201.3,-7.5 L 203.3,-6.7 L 205.3,-6.1 L 207.3,-5.5 L 209.3,-4.9 L 211.3,-4.4 L 213.3,-3.9 L 215.3,-3.5 L 217.3,-3.1 L 219.2,-2.8 L 221.2,-2.4 L 223.2,-2.2 L 225.2,-1.9 L 227.2,-1.7 L 229.2,-1.5 L 231.2,-1.3 L 233.2,-1.1 L 235.2,-1 L 237.2,-0.8" fill="none" stroke="#c2410c" stroke-width="2" stroke-linejoin="round"/>
<text x="66" y="-88" font-size="14.6" text-anchor="end" fill="#1f5fae">Maskin A</text>
<text x="164.8" y="-48" font-size="14.6" text-anchor="start" fill="#c2410c">Maskin B</text>
<line x1="0" y1="0" x2="242" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="250,0 241,-4.5 241,4.5" fill="#2b3a4a"/>
<line x1="20.1" y1="-4" x2="20.1" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="20.1" y="20" font-size="14.6" text-anchor="middle" fill="#1d2733">240</text>
<line x1="53.6" y1="-4" x2="53.6" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="53.6" y="20" font-size="14.6" text-anchor="middle" fill="#1d2733">245</text>
<line x1="87.1" y1="-4" x2="87.1" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="87.1" y="20" font-size="14.6" text-anchor="middle" fill="#1d2733">250</text>
<line x1="120.6" y1="-4" x2="120.6" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="120.6" y="20" font-size="14.6" text-anchor="middle" fill="#1d2733">255</text>
<line x1="154.1" y1="-4" x2="154.1" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="154.1" y="20" font-size="14.6" text-anchor="middle" fill="#1d2733">260</text>
<line x1="187.6" y1="-4" x2="187.6" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="187.6" y="20" font-size="14.6" text-anchor="middle" fill="#1d2733">265</text>
<line x1="221.1" y1="-4" x2="221.1" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="221.1" y="20" font-size="14.6" text-anchor="middle" fill="#1d2733">270</text>
<text x="250" y="-9" font-size="14.6" text-anchor="end" fill="#1d2733">vikt</text>
<text x="250" y="20" font-size="14.6" text-anchor="end" fill="#1d2733">g</text>
</svg>
:::

::: handskrift
typ: ma2a-tvakurvor
:::

::: textlosning
**a)** Medelvärdet ligger rakt under kurvans topp.

**Svar:** 250 g för maskin A och 255 g för maskin B

**b)** Kurvan för maskin B är lägre och bredare. Vikterna är alltså mer utspridda.

**Svar:** Maskin B, eftersom kurvan är bredare.

**c)** Vi går en standardavvikelse, 3 g, i taget från medelvärdet:

$$
250 + 3 = 253
$$

$$
253 + 3 = 256
$$

Gränsen 256 g ligger två standardavvikelser över medelvärdet. Över $\mu + 2\sigma$ ligger 2,3 %.

**Svar:** 2,3 %
:::
:::

## Andra gränser

Ligger gränsen inte ett helt antal standardavvikelser från medelvärdet räcker inte procentsatserna. Då behövs
ett digitalt verktyg, till exempel GeoGebra eller Fysiklabbets
<a class="artikel-lank" href="sannolikhetskalkylator.html">sannolikhetskalkylator</a>.

::: tips "Normalfördelning i GeoGebra"
1. Öppna menyn och välj *Perspektiv* och sedan *Sannolikhet*.
2. Skriv medelvärdet vid $\mu$ och standardavvikelsen vid $\sigma$. Decimaltal skrivs med punkt.
3. Klicka på den knapp som passar frågan, se tabellen.
4. Skriv gränsen, så visas andelen. Vet du i stället andelen skriver du den efter likhetstecknet, så visas gränsen.
:::

| Intervall | Frågan |
|---|---|
| Öppet åt vänster | Hur stor andel är mindre än …? |
| Intervall | Hur stor andel ligger mellan … och …? |
| Intervallkomplement | Hur stor andel är mindre än … eller större än …? |
| Öppet åt höger | Hur stor andel är större än …? |

I GeoGebra står till exempel $P(X \leq 1\,005) = 0{,}1217$. Det betyder att 12,17 % av värdena är 1 005 eller
mindre. $P$ står för sannolikhet och $X$ för värdet.

::: exempel "Exempel 3 — Mjölkpaket (Mellan)"
hjälpmedel: geogebra
**Ett mejeri fyller mjölkpaket. Volymen är normalfördelad med medelvärdet 1 012 ml och standardavvikelsen 6 ml.<br>a) Hur stor andel av paketen innehåller mindre än 1 005 ml? Avrunda till hela procent.<br>b) 5 % av paketen innehåller mindre än en viss volym. Bestäm volymen. Avrunda till hela milliliter.**

::: handskrift
typ: ma2a-normalggb
:::

::: textlosning
**a)** En standardavvikelse under medelvärdet är $1\,012 - 6 = 1\,006$ ml. Gränsen 1 005 ml ligger inte på en hel standardavvikelse, så vi använder GeoGebra.

Vi skriver $\mu = 1\,012$ och $\sigma = 6$, väljer öppet åt vänster och skriver gränsen 1 005:

$$
P(X \leq 1\,005) \approx 0{,}1217
$$

Lämplig redovisning (GG är kort för GeoGebra):<br>*$\mu = 1\,012$ och $\sigma = 6$ i GG med intervallet $x \leq 1\,005$ ger 12 %.*

Rimligt: under 1 006 ml ligger 15,9 %, och 1 005 ml är lite mindre.

**Svar:** 12 %

**b)** Nu är andelen känd, 5 %, och vi söker gränsen. Vi väljer öppet åt vänster och skriver andelen 0,05 efter likhetstecknet:

$$
P(X \leq 1\,002{,}13\ldots) = 0{,}05
$$

Lämplig redovisning:<br>*$\mu = 1\,012$ och $\sigma = 6$ i GG med andelen 0,05 under gränsen ger gränsen 1 002 ml.*

**Svar:** 1 002 ml
:::
:::

::: exempel "Exempel 4 — Räkna baklänges (Avancerad)"
hjälpmedel: utan
**En maskin fyller påsar med spik. Vikten är normalfördelad med standardavvikelsen 4 g. 2,3 % av påsarna väger mindre än 500 g. Bestäm medelvärdet.**

::: handskrift
typ: ma2a-normalbak
:::

::: textlosning
Under $\mu - 2\sigma$ ligger 2,3 % av värdena. Gränsen 500 g ligger alltså två standardavvikelser under medelvärdet.

Vi går två steg på 4 g uppåt från 500 g:

$$
500 + 2 \cdot 4 = 508
$$

Kontroll: $508 - 4 - 4 = 500$.

**Svar:** 508 g
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Normalfördelning"
- De flesta värdena ligger nära medelvärdet $\mu$. Kurvan är symmetrisk.
- Arean under kurvan är 100 %.
- Liten $\sigma$: hög och smal kurva. Stor $\sigma$: låg och bred.
:::

::: sampunkt "Procentsatserna"
- $\mu$ till $\mu \pm \sigma$: 34,1 % åt vardera hållet.
- $\mu \pm \sigma$ till $\mu \pm 2\sigma$: 13,6 % åt vardera hållet.
- Bortom $\mu \pm 2\sigma$: 2,3 % åt vardera hållet.
:::

::: sampunkt "Så här gör du"
- Rita kurvan och skriv $\mu$ under toppen.
- Gå ett steg på $\sigma$ i taget åt båda hållen.
- Markera området och addera andelarna.
:::

::: sampunkt "Andra gränser"
- GeoGebra: *Perspektiv* och *Sannolikhet*.
- Skriv $\mu$ och $\sigma$, välj intervall och skriv gränsen.
- Söks gränsen: skriv in andelen.
:::
:::
