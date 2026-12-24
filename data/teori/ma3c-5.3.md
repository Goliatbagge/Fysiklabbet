---
id: ma3c-5.3
title: Arean under en kurva
course: Matematik fortsättning nivå 1c
chapter: Integraler
chapterNumber: 5
section: '5.3'
---

# Arean under en kurva

Arean av en rektangel eller en triangel kan vi räkna ut med en formel. Men hur stor är
arean mellan $x$-axeln och en graf som är böjd?

Vi täcker området med smala rektanglar och lägger ihop deras areor. Det ger ett
ungefärligt värde. Med fler och smalare rektanglar blir värdet bättre, som i figuren:

::: figur
<svg class="dia-bred" viewBox="0 0 500 178" width="655" height="233" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Området under grafen till f mellan x = a och x = b, till vänster täckt av fyra breda rektanglar som sticker upp ovanför grafen, till höger av arton smala rektanglar som nästan följer grafen."><polygon points="66.4,149.2 66.4,125.1 68.9,124.5 71.4,123.8 73.9,123.1 76.4,122.3 78.9,121.5 81.4,120.6 83.8,119.7 86.3,118.8 88.8,117.8 91.3,116.8 93.8,115.7 96.3,114.6 98.8,113.4 101.3,112.2 103.8,111 106.3,109.7 108.8,108.4 111.3,107 113.8,105.6 116.2,104.1 118.7,102.6 121.2,101.1 123.7,99.5 126.2,97.9 128.7,96.2 131.2,94.5 133.7,92.7 136.2,90.9 138.7,89.1 141.2,87.2 143.7,85.3 146.2,83.3 148.6,81.3 151.1,79.2 153.6,77.1 156.1,75 158.6,72.8 161.1,70.5 163.6,68.3 166.1,66 168.6,63.6 171.1,61.2 173.6,58.7 176.1,56.3 178.6,53.7 181,51.2 183.5,48.5 186,45.9 188.5,43.2 191,40.4 193.5,37.6 196,34.8 196,149.2" fill="#2563c9" fill-opacity="0.2"/><rect x="66.4" y="113.4" width="32.4" height="35.8" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="98.8" y="94.5" width="32.4" height="54.7" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="131.2" y="68.3" width="32.4" height="80.9" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="163.6" y="34.8" width="32.4" height="114.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><line x1="16" y1="149.2" x2="224.8" y2="149.2" stroke="#1f2530" stroke-width="1.4"/><polygon points="232.8,149.2 224.8,153 224.8,145.4" fill="#1f2530"/><line x1="30.4" y1="157.6" x2="30.4" y2="12" stroke="#1f2530" stroke-width="1.4"/><polygon points="30.4,4 34.2,12 26.6,12" fill="#1f2530"/><text x="228.8" y="168.2" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="20.4" y="14" text-anchor="end" font-size="15" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="30.4,129.6 32.9,129.6 35.4,129.5 37.9,129.4 40.4,129.3 42.9,129.1 45.4,128.8 47.9,128.5 50.4,128.2 52.9,127.9 55.4,127.4 57.9,127 60.4,126.5 62.9,125.9 65.4,125.4 67.9,124.7 70.4,124.1 72.9,123.4 75.4,122.6 77.9,121.8 80.4,121 82.9,120.1 85.4,119.1 87.9,118.2 90.4,117.2 92.9,116.1 95.4,115 97.9,113.9 100.4,112.7 102.9,111.4 105.4,110.2 107.9,108.8 110.4,107.5 112.9,106.1 115.4,104.6 117.9,103.1 120.4,101.6 122.9,100 125.4,98.4 127.9,96.7 130.4,95 132.9,93.3 135.4,91.5 137.9,89.7 140.4,87.8 142.9,85.9 145.4,83.9 147.9,81.9 150.4,79.8 152.9,77.7 155.4,75.6 157.9,73.4 160.4,71.2 162.9,68.9 165.4,66.6 167.9,64.2 170.4,61.8 172.9,59.4 175.4,56.9 177.9,54.4 180.4,51.8 182.9,49.2 185.4,46.6 187.9,43.9 190.4,41.1 192.9,38.3 195.4,35.5 197.9,32.6 200.4,29.7 202.9,26.7 205.4,23.7 207.9,20.7 210.4,17.6" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><text x="66.4" y="168.2" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="196" y="168.2" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="104.2" y="27.4" text-anchor="middle" font-size="15" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><line x1="131.2" y1="158.2" x2="163.6" y2="158.2" stroke="#1f2530" stroke-width="1.2"/><line x1="131.2" y1="155.2" x2="131.2" y2="161.2" stroke="#1f2530" stroke-width="1.2"/><line x1="163.6" y1="155.2" x2="163.6" y2="161.2" stroke="#1f2530" stroke-width="1.2"/><text x="147.4" y="173.2" text-anchor="middle" font-size="15" fill="#1f2530">Δ<tspan font-style="italic">x</tspan></text><polygon points="327.2,149.2 327.2,125.1 329.7,124.5 332.2,123.8 334.7,123.1 337.2,122.3 339.7,121.5 342.2,120.6 344.6,119.7 347.1,118.8 349.6,117.8 352.1,116.8 354.6,115.7 357.1,114.6 359.6,113.4 362.1,112.2 364.6,111 367.1,109.7 369.6,108.4 372.1,107 374.6,105.6 377,104.1 379.5,102.6 382,101.1 384.5,99.5 387,97.9 389.5,96.2 392,94.5 394.5,92.7 397,90.9 399.5,89.1 402,87.2 404.5,85.3 407,83.3 409.4,81.3 411.9,79.2 414.4,77.1 416.9,75 419.4,72.8 421.9,70.5 424.4,68.3 426.9,66 429.4,63.6 431.9,61.2 434.4,58.7 436.9,56.3 439.4,53.7 441.8,51.2 444.3,48.5 446.8,45.9 449.3,43.2 451.8,40.4 454.3,37.6 456.8,34.8 456.8,149.2" fill="#2563c9" fill-opacity="0.2"/><rect x="327.2" y="123.1" width="7.2" height="26.1" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="334.4" y="120.8" width="7.2" height="28.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="341.6" y="118.1" width="7.2" height="31.1" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="348.8" y="115.1" width="7.2" height="34.1" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="356" y="111.7" width="7.2" height="37.5" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="363.2" y="107.9" width="7.2" height="41.3" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="370.4" y="103.8" width="7.2" height="45.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="377.6" y="99.3" width="7.2" height="49.9" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="384.8" y="94.5" width="7.2" height="54.7" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="392" y="89.3" width="7.2" height="59.9" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="399.2" y="83.7" width="7.2" height="65.5" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="406.4" y="77.8" width="7.2" height="71.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="413.6" y="71.5" width="7.2" height="77.7" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="420.8" y="64.9" width="7.2" height="84.3" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="428" y="57.9" width="7.2" height="91.3" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="435.2" y="50.6" width="7.2" height="98.6" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="442.4" y="42.9" width="7.2" height="106.3" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="449.6" y="34.8" width="7.2" height="114.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><line x1="276.8" y1="149.2" x2="485.6" y2="149.2" stroke="#1f2530" stroke-width="1.4"/><polygon points="493.6,149.2 485.6,153 485.6,145.4" fill="#1f2530"/><line x1="291.2" y1="157.6" x2="291.2" y2="12" stroke="#1f2530" stroke-width="1.4"/><polygon points="291.2,4 295,12 287.4,12" fill="#1f2530"/><text x="489.6" y="168.2" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="281.2" y="14" text-anchor="end" font-size="15" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="291.2,129.6 293.7,129.6 296.1,129.5 298.6,129.4 301.1,129.3 303.5,129.1 306,128.8 308.5,128.6 310.9,128.3 313.4,127.9 315.9,127.5 318.3,127.1 320.8,126.6 323.3,126 325.7,125.5 328.2,124.9 330.7,124.2 333.1,123.5 335.6,122.8 338,122 340.5,121.2 343,120.3 345.4,119.4 347.9,118.5 350.4,117.5 352.8,116.5 355.3,115.4 357.8,114.3 360.2,113.1 362.7,111.9 365.2,110.7 367.6,109.4 370.1,108.1 372.6,106.7 375,105.3 377.5,103.9 380,102.4 382.4,100.8 384.9,99.3 387.4,97.6 389.8,96 392.3,94.3 394.8,92.5 397.2,90.7 399.7,88.9 402.2,87 404.6,85.1 407.1,83.2 409.6,81.2 412,79.1 414.5,77.1 417,74.9 419.4,72.8 421.9,70.6 424.4,68.3 426.8,66 429.3,63.7 431.7,61.3 434.2,58.9 436.7,56.4 439.1,53.9 441.6,51.4 444.1,48.8 446.5,46.2 449,43.5 451.5,40.8 453.9,38 456.4,35.3 458.9,32.4 461.3,29.5 463.8,26.6 466.3,23.7 468.7,20.6 471.2,17.6" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><text x="327.2" y="168.2" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="456.8" y="168.2" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="365" y="27.4" text-anchor="middle" font-size="15" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text></svg><svg class="dia-smal" viewBox="0 0 239 372" width="311" height="484" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" style="display:none" role="img" aria-label="Området under grafen till f mellan x = a och x = b, till vänster täckt av fyra breda rektanglar som sticker upp ovanför grafen, till höger av arton smala rektanglar som nästan följer grafen."><polygon points="66.4,149.2 66.4,125.1 68.9,124.5 71.4,123.8 73.9,123.1 76.4,122.3 78.9,121.5 81.4,120.6 83.8,119.7 86.3,118.8 88.8,117.8 91.3,116.8 93.8,115.7 96.3,114.6 98.8,113.4 101.3,112.2 103.8,111 106.3,109.7 108.8,108.4 111.3,107 113.8,105.6 116.2,104.1 118.7,102.6 121.2,101.1 123.7,99.5 126.2,97.9 128.7,96.2 131.2,94.5 133.7,92.7 136.2,90.9 138.7,89.1 141.2,87.2 143.7,85.3 146.2,83.3 148.6,81.3 151.1,79.2 153.6,77.1 156.1,75 158.6,72.8 161.1,70.5 163.6,68.3 166.1,66 168.6,63.6 171.1,61.2 173.6,58.7 176.1,56.3 178.6,53.7 181,51.2 183.5,48.5 186,45.9 188.5,43.2 191,40.4 193.5,37.6 196,34.8 196,149.2" fill="#2563c9" fill-opacity="0.2"/><rect x="66.4" y="113.4" width="32.4" height="35.8" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="98.8" y="94.5" width="32.4" height="54.7" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="131.2" y="68.3" width="32.4" height="80.9" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="163.6" y="34.8" width="32.4" height="114.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><line x1="16" y1="149.2" x2="224.8" y2="149.2" stroke="#1f2530" stroke-width="1.4"/><polygon points="232.8,149.2 224.8,153 224.8,145.4" fill="#1f2530"/><line x1="30.4" y1="157.6" x2="30.4" y2="12" stroke="#1f2530" stroke-width="1.4"/><polygon points="30.4,4 34.2,12 26.6,12" fill="#1f2530"/><text x="228.8" y="168.2" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="20.4" y="14" text-anchor="end" font-size="15" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="30.4,129.6 32.9,129.6 35.4,129.5 37.9,129.4 40.4,129.3 42.9,129.1 45.4,128.8 47.9,128.5 50.4,128.2 52.9,127.9 55.4,127.4 57.9,127 60.4,126.5 62.9,125.9 65.4,125.4 67.9,124.7 70.4,124.1 72.9,123.4 75.4,122.6 77.9,121.8 80.4,121 82.9,120.1 85.4,119.1 87.9,118.2 90.4,117.2 92.9,116.1 95.4,115 97.9,113.9 100.4,112.7 102.9,111.4 105.4,110.2 107.9,108.8 110.4,107.5 112.9,106.1 115.4,104.6 117.9,103.1 120.4,101.6 122.9,100 125.4,98.4 127.9,96.7 130.4,95 132.9,93.3 135.4,91.5 137.9,89.7 140.4,87.8 142.9,85.9 145.4,83.9 147.9,81.9 150.4,79.8 152.9,77.7 155.4,75.6 157.9,73.4 160.4,71.2 162.9,68.9 165.4,66.6 167.9,64.2 170.4,61.8 172.9,59.4 175.4,56.9 177.9,54.4 180.4,51.8 182.9,49.2 185.4,46.6 187.9,43.9 190.4,41.1 192.9,38.3 195.4,35.5 197.9,32.6 200.4,29.7 202.9,26.7 205.4,23.7 207.9,20.7 210.4,17.6" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><text x="66.4" y="168.2" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="196" y="168.2" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="104.2" y="27.4" text-anchor="middle" font-size="15" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><line x1="131.2" y1="158.2" x2="163.6" y2="158.2" stroke="#1f2530" stroke-width="1.2"/><line x1="131.2" y1="155.2" x2="131.2" y2="161.2" stroke="#1f2530" stroke-width="1.2"/><line x1="163.6" y1="155.2" x2="163.6" y2="161.2" stroke="#1f2530" stroke-width="1.2"/><text x="147.4" y="173.2" text-anchor="middle" font-size="15" fill="#1f2530">Δ<tspan font-style="italic">x</tspan></text><polygon points="66.4,342.8 66.4,318.7 68.9,318.1 71.4,317.4 73.9,316.7 76.4,315.9 78.9,315.1 81.4,314.2 83.8,313.3 86.3,312.4 88.8,311.4 91.3,310.4 93.8,309.3 96.3,308.2 98.8,307 101.3,305.8 103.8,304.6 106.3,303.3 108.8,302 111.3,300.6 113.8,299.2 116.2,297.7 118.7,296.2 121.2,294.7 123.7,293.1 126.2,291.5 128.7,289.8 131.2,288.1 133.7,286.3 136.2,284.5 138.7,282.7 141.2,280.8 143.7,278.9 146.2,276.9 148.6,274.9 151.1,272.8 153.6,270.7 156.1,268.6 158.6,266.4 161.1,264.1 163.6,261.9 166.1,259.6 168.6,257.2 171.1,254.8 173.6,252.3 176.1,249.9 178.6,247.3 181,244.8 183.5,242.1 186,239.5 188.5,236.8 191,234 193.5,231.2 196,228.4 196,342.8" fill="#2563c9" fill-opacity="0.2"/><rect x="66.4" y="316.7" width="7.2" height="26.1" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="73.6" y="314.4" width="7.2" height="28.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="80.8" y="311.7" width="7.2" height="31.1" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="88" y="308.7" width="7.2" height="34.1" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="95.2" y="305.3" width="7.2" height="37.5" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="102.4" y="301.5" width="7.2" height="41.3" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="109.6" y="297.4" width="7.2" height="45.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="116.8" y="292.9" width="7.2" height="49.9" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="124" y="288.1" width="7.2" height="54.7" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="131.2" y="282.9" width="7.2" height="59.9" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="138.4" y="277.3" width="7.2" height="65.5" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="145.6" y="271.4" width="7.2" height="71.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="152.8" y="265.1" width="7.2" height="77.7" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="160" y="258.5" width="7.2" height="84.3" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="167.2" y="251.5" width="7.2" height="91.3" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="174.4" y="244.2" width="7.2" height="98.6" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="181.6" y="236.5" width="7.2" height="106.3" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="188.8" y="228.4" width="7.2" height="114.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><line x1="16" y1="342.8" x2="224.8" y2="342.8" stroke="#1f2530" stroke-width="1.4"/><polygon points="232.8,342.8 224.8,346.6 224.8,339" fill="#1f2530"/><line x1="30.4" y1="351.2" x2="30.4" y2="205.6" stroke="#1f2530" stroke-width="1.4"/><polygon points="30.4,197.6 34.2,205.6 26.6,205.6" fill="#1f2530"/><text x="228.8" y="361.8" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="20.4" y="207.6" text-anchor="end" font-size="15" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="30.4,323.2 32.9,323.2 35.4,323.1 37.9,323 40.4,322.9 42.9,322.7 45.4,322.4 47.9,322.1 50.4,321.8 52.9,321.4 55.4,321 57.9,320.6 60.4,320.1 62.9,319.5 65.4,319 67.9,318.3 70.4,317.7 72.9,317 75.4,316.2 77.9,315.4 80.4,314.6 82.9,313.7 85.4,312.7 87.9,311.8 90.4,310.8 92.9,309.7 95.4,308.6 97.9,307.4 100.4,306.3 102.9,305 105.4,303.8 107.9,302.4 110.4,301.1 112.9,299.7 115.4,298.2 117.9,296.7 120.4,295.2 122.9,293.6 125.4,292 127.9,290.3 130.4,288.6 132.9,286.9 135.4,285.1 137.9,283.3 140.4,281.4 142.9,279.4 145.4,277.5 147.9,275.5 150.4,273.4 152.9,271.3 155.4,269.2 157.9,267 160.4,264.8 162.9,262.5 165.4,260.2 167.9,257.8 170.4,255.4 172.9,253 175.4,250.5 177.9,248 180.4,245.4 182.9,242.8 185.4,240.2 187.9,237.4 190.4,234.7 192.9,231.9 195.4,229.1 197.9,226.2 200.4,223.3 202.9,220.3 205.4,217.3 207.9,214.3 210.4,211.2" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><text x="66.4" y="361.8" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="196" y="361.8" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="104.2" y="221" text-anchor="middle" font-size="15" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text></svg>
:::

Varje rektangel har bredden $\Delta x$. Höjden är funktionsvärdet $f(x)$ i rektangelns
högra kant. En rektangels area är alltså höjden gånger bredden:

$$
f(x) \cdot \Delta x
$$

Vi lägger ihop alla rektanglar från $x = a$ till $x = b$. Summatecknet $\Sigma$ är den
grekiska bokstaven för stort S och betyder summan av alla sådana areor:

$$
\text{Arean} \approx \sum f(x) \cdot \Delta x
$$

Låter vi $\Delta x$ gå mot 0 närmar sig summan den exakta arean. Vi skriver då $dx$ i
stället för $\Delta x$ och $\int$ i stället för $\Sigma$. Tecknet $\int$ är ett utdraget
S, som i ordet summa:

$$
\text{Arean} = \int_a^b f(x)\, dx
$$

Uttrycket kallas en **bestämd integral**. Vi läser det ”integralen från $a$ till $b$ av
$f(x)$ $dx$”.

::: formel "Bestämd integral"
$$
\int_a^b f(x)\, dx
$$

- $\int$ = integraltecknet
- $a$ = undre integrationsgräns, området börjar vid $x = a$
- $b$ = övre integrationsgräns, området slutar vid $x = b$
- $f(x)$ = integranden, den funktion vars graf begränsar området
- $dx$ = visar att variabeln är $x$
:::

Ligger grafen ovanför $x$-axeln är integralen lika med arean mellan grafen och $x$-axeln
från $x = a$ till $x = b$.

::: exempel "Exempel 1 — Skriv en area som en integral (Grund)"
hjälpmedel: utan
**Figuren visar grafen till $f(x) = 0{,}5x^2 + 1$. Skriv det skuggade områdets area som
en integral.**

::: figur
<svg viewBox="0 0 255 235" width="306" height="282" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till f(x) = 0,5x² + 1. Området mellan grafen och x-axeln från x = 1 till x = 4 är skuggat."><polygon points="73,209.2 73,183.7 75.5,182.7 77.9,181.6 80.4,180.4 82.9,179.2 85.4,178 87.8,176.6 90.3,175.3 92.8,173.8 95.2,172.3 97.7,170.8 100.2,169.1 102.6,167.5 105.1,165.7 107.6,163.9 110.1,162.1 112.5,160.2 115,158.2 117.5,156.2 119.9,154.1 122.4,151.9 124.9,149.7 127.4,147.5 129.8,145.1 132.3,142.8 134.8,140.3 137.2,137.8 139.7,135.3 142.2,132.6 144.6,130 147.1,127.2 149.6,124.4 152.1,121.6 154.5,118.7 157,115.7 159.5,112.7 161.9,109.6 164.4,106.4 166.9,103.2 169.4,100 171.8,96.6 174.3,93.3 176.8,89.8 179.2,86.3 181.7,82.8 184.2,79.1 186.6,75.5 189.1,71.7 191.6,67.9 194.1,64.1 196.5,60.2 199,56.2 199,209.2" fill="#2563c9" fill-opacity="0.2"/><line x1="73" y1="209.2" x2="73" y2="183.7" stroke="#2563c9" stroke-width="1.4"/><line x1="199" y1="209.2" x2="199" y2="56.2" stroke="#2563c9" stroke-width="1.4"/><line x1="10" y1="209.2" x2="241" y2="209.2" stroke="#1f2530" stroke-width="1.4"/><polygon points="249,209.2 241,213 241,205.4" fill="#1f2530"/><line x1="31" y1="222.8" x2="31" y2="12" stroke="#1f2530" stroke-width="1.4"/><polygon points="31,4 34.8,12 27.2,12" fill="#1f2530"/><text x="245" y="230.2" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="21" y="14" text-anchor="end" font-size="17" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="31,192.2 33.5,192.2 36,192.1 38.5,191.9 40.9,191.7 43.4,191.5 45.9,191.1 48.4,190.7 50.9,190.3 53.4,189.8 55.9,189.2 58.4,188.6 60.8,187.9 63.3,187.2 65.8,186.4 68.3,185.5 70.8,184.6 73.3,183.6 75.8,182.5 78.3,181.4 80.7,180.3 83.2,179.1 85.7,177.8 88.2,176.4 90.7,175 93.2,173.6 95.7,172.1 98.1,170.5 100.6,168.8 103.1,167.1 105.6,165.4 108.1,163.6 110.6,161.7 113.1,159.7 115.6,157.8 118,155.7 120.5,153.6 123,151.4 125.5,149.2 128,146.9 130.5,144.5 133,142.1 135.4,139.6 137.9,137.1 140.4,134.5 142.9,131.9 145.4,129.1 147.9,126.4 150.4,123.5 152.9,120.7 155.3,117.7 157.8,114.7 160.3,111.6 162.8,108.5 165.3,105.3 167.8,102.1 170.3,98.7 172.8,95.4 175.2,92 177.7,88.5 180.2,84.9 182.7,81.3 185.2,77.6 187.7,73.9 190.2,70.1 192.6,66.3 195.1,62.4 197.6,58.4 200.1,54.4 202.6,50.3 205.1,46.2 207.6,42 210.1,37.7 212.5,33.4 215,29 217.5,24.6 220,20.1" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="73" y1="206.2" x2="73" y2="212.2" stroke="#1f2530" stroke-width="1.4"/><text x="73" y="230.2" text-anchor="middle" font-size="17" fill="#1f2530">1</text><line x1="115" y1="206.2" x2="115" y2="212.2" stroke="#1f2530" stroke-width="1.4"/><text x="115" y="230.2" text-anchor="middle" font-size="17" fill="#1f2530">2</text><line x1="157" y1="206.2" x2="157" y2="212.2" stroke="#1f2530" stroke-width="1.4"/><text x="157" y="230.2" text-anchor="middle" font-size="17" fill="#1f2530">3</text><line x1="199" y1="206.2" x2="199" y2="212.2" stroke="#1f2530" stroke-width="1.4"/><text x="199" y="230.2" text-anchor="middle" font-size="17" fill="#1f2530">4</text><text x="54.1" y="46" text-anchor="start" font-size="17" fill="#2563c9"><tspan font-style="italic">y</tspan> = 0,5<tspan font-style="italic">x</tspan>² + 1</text></svg>
:::

::: handskrift
typ: areaintegral
:::

::: textlosning
Området börjar vid $x = 1$ och slutar vid $x = 4$. Den undre gränsen är alltså 1 och den
övre 4.

Området ligger mellan $x$-axeln och grafen till $f(x) = 0{,}5x^2 + 1$. Det är
integranden:

$$
\int_1^4 (0{,}5x^2 + 1)\, dx
$$

**Svar:** $\displaystyle\int_1^4 (0{,}5x^2 + 1)\, dx$
:::
:::

## Beräkna en integral med hjälp av grafen

Består området av rektanglar och trianglar kan vi räkna ut arean, och därmed integralen,
med de vanliga areaformlerna.

En area mäts i areaenheter, som förkortas a.e. En integral är ett tal, och svaret skrivs
därför utan enhet.

::: exempel "Exempel 2 — Beräkna en integral ur grafen (Grund)"
hjälpmedel: utan
**Figuren visar grafen till $f(x) = 0{,}5x + 2$.<br>a) Beräkna det skuggade områdets area.<br>b) Bestäm $\displaystyle\int_2^6 (0{,}5x + 2)\, dx$.**

::: figur
<svg viewBox="0 0 278 258" width="334" height="310" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till f(x) = 0,5x + 2 i ett rutat koordinatsystem. Området mellan grafen och x-axeln från x = 2 till x = 6 är skuggat."><line x1="59.2" y1="12" x2="59.2" y2="252" stroke="#d5dae2" stroke-width="1"/><line x1="91.2" y1="12" x2="91.2" y2="252" stroke="#d5dae2" stroke-width="1"/><line x1="123.2" y1="12" x2="123.2" y2="252" stroke="#d5dae2" stroke-width="1"/><line x1="155.2" y1="12" x2="155.2" y2="252" stroke="#d5dae2" stroke-width="1"/><line x1="187.2" y1="12" x2="187.2" y2="252" stroke="#d5dae2" stroke-width="1"/><line x1="219.2" y1="12" x2="219.2" y2="252" stroke="#d5dae2" stroke-width="1"/><line x1="251.2" y1="12" x2="251.2" y2="252" stroke="#d5dae2" stroke-width="1"/><line x1="8" y1="197.6" x2="264" y2="197.6" stroke="#d5dae2" stroke-width="1"/><line x1="8" y1="165.6" x2="264" y2="165.6" stroke="#d5dae2" stroke-width="1"/><line x1="8" y1="133.6" x2="264" y2="133.6" stroke="#d5dae2" stroke-width="1"/><line x1="8" y1="101.6" x2="264" y2="101.6" stroke="#d5dae2" stroke-width="1"/><line x1="8" y1="69.6" x2="264" y2="69.6" stroke="#d5dae2" stroke-width="1"/><line x1="8" y1="37.6" x2="264" y2="37.6" stroke="#d5dae2" stroke-width="1"/><polygon points="91.2,229.6 91.2,133.6 93.7,132.4 96.1,131.1 98.6,129.9 101,128.7 103.5,127.4 106,126.2 108.4,125 110.9,123.8 113.4,122.5 115.8,121.3 118.3,120.1 120.7,118.8 123.2,117.6 125.7,116.4 128.1,115.1 130.6,113.9 133,112.7 135.5,111.4 138,110.2 140.4,109 142.9,107.8 145.4,106.5 147.8,105.3 150.3,104.1 152.7,102.8 155.2,101.6 157.7,100.4 160.1,99.1 162.6,97.9 165,96.7 167.5,95.4 170,94.2 172.4,93 174.9,91.8 177.4,90.5 179.8,89.3 182.3,88.1 184.7,86.8 187.2,85.6 189.7,84.4 192.1,83.1 194.6,81.9 197,80.7 199.5,79.4 202,78.2 204.4,77 206.9,75.8 209.4,74.5 211.8,73.3 214.3,72.1 216.7,70.8 219.2,69.6 219.2,229.6" fill="#2563c9" fill-opacity="0.2"/><line x1="91.2" y1="229.6" x2="91.2" y2="133.6" stroke="#2563c9" stroke-width="1.4"/><line x1="219.2" y1="229.6" x2="219.2" y2="69.6" stroke="#2563c9" stroke-width="1.4"/><line x1="8" y1="229.6" x2="264" y2="229.6" stroke="#1f2530" stroke-width="1.4"/><polygon points="272,229.6 264,233.4 264,225.8" fill="#1f2530"/><line x1="27.2" y1="252" x2="27.2" y2="12" stroke="#1f2530" stroke-width="1.4"/><polygon points="27.2,4 31,12 23.4,12" fill="#1f2530"/><text x="268" y="250.6" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="17.2" y="14" text-anchor="end" font-size="17" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="27.2,165.6 29.7,164.4 32.2,163.1 34.7,161.9 37.2,160.6 39.6,159.4 42.1,158.1 44.6,156.9 47.1,155.6 49.6,154.4 52.1,153.2 54.6,151.9 57.1,150.7 59.6,149.4 62,148.2 64.5,146.9 67,145.7 69.5,144.4 72,143.2 74.5,142 77,140.7 79.5,139.5 82,138.2 84.4,137 86.9,135.7 89.4,134.5 91.9,133.2 94.4,132 96.9,130.8 99.4,129.5 101.9,128.3 104.4,127 106.8,125.8 109.3,124.5 111.8,123.3 114.3,122 116.8,120.8 119.3,119.6 121.8,118.3 124.3,117.1 126.8,115.8 129.2,114.6 131.7,113.3 134.2,112.1 136.7,110.8 139.2,109.6 141.7,108.4 144.2,107.1 146.7,105.9 149.2,104.6 151.6,103.4 154.1,102.1 156.6,100.9 159.1,99.6 161.6,98.4 164.1,97.2 166.6,95.9 169.1,94.7 171.6,93.4 174,92.2 176.5,90.9 179,89.7 181.5,88.4 184,87.2 186.5,86 189,84.7 191.5,83.5 194,82.2 196.4,81 198.9,79.7 201.4,78.5 203.9,77.2 206.4,76 208.9,74.8 211.4,73.5 213.9,72.3 216.4,71 218.8,69.8 221.3,68.5 223.8,67.3 226.3,66 228.8,64.8 231.3,63.6 233.8,62.3 236.3,61.1 238.8,59.8 241.2,58.6 243.7,57.3 246.2,56.1 248.7,54.8 251.2,53.6" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="59.2" y1="226.6" x2="59.2" y2="232.6" stroke="#1f2530" stroke-width="1.4"/><text x="59.2" y="250.6" text-anchor="middle" font-size="17" fill="#1f2530">1</text><line x1="91.2" y1="226.6" x2="91.2" y2="232.6" stroke="#1f2530" stroke-width="1.4"/><text x="91.2" y="250.6" text-anchor="middle" font-size="17" fill="#1f2530">2</text><line x1="123.2" y1="226.6" x2="123.2" y2="232.6" stroke="#1f2530" stroke-width="1.4"/><text x="123.2" y="250.6" text-anchor="middle" font-size="17" fill="#1f2530">3</text><line x1="155.2" y1="226.6" x2="155.2" y2="232.6" stroke="#1f2530" stroke-width="1.4"/><text x="155.2" y="250.6" text-anchor="middle" font-size="17" fill="#1f2530">4</text><line x1="187.2" y1="226.6" x2="187.2" y2="232.6" stroke="#1f2530" stroke-width="1.4"/><text x="187.2" y="250.6" text-anchor="middle" font-size="17" fill="#1f2530">5</text><line x1="219.2" y1="226.6" x2="219.2" y2="232.6" stroke="#1f2530" stroke-width="1.4"/><text x="219.2" y="250.6" text-anchor="middle" font-size="17" fill="#1f2530">6</text><line x1="251.2" y1="226.6" x2="251.2" y2="232.6" stroke="#1f2530" stroke-width="1.4"/><text x="251.2" y="250.6" text-anchor="middle" font-size="17" fill="#1f2530">7</text><line x1="24.2" y1="197.6" x2="30.2" y2="197.6" stroke="#1f2530" stroke-width="1.4"/><text x="20.2" y="202.6" text-anchor="end" font-size="17" fill="#1f2530">1</text><line x1="24.2" y1="165.6" x2="30.2" y2="165.6" stroke="#1f2530" stroke-width="1.4"/><text x="20.2" y="170.6" text-anchor="end" font-size="17" fill="#1f2530">2</text><line x1="24.2" y1="133.6" x2="30.2" y2="133.6" stroke="#1f2530" stroke-width="1.4"/><text x="20.2" y="138.6" text-anchor="end" font-size="17" fill="#1f2530">3</text><line x1="24.2" y1="101.6" x2="30.2" y2="101.6" stroke="#1f2530" stroke-width="1.4"/><text x="20.2" y="106.6" text-anchor="end" font-size="17" fill="#1f2530">4</text><line x1="24.2" y1="69.6" x2="30.2" y2="69.6" stroke="#1f2530" stroke-width="1.4"/><text x="20.2" y="74.6" text-anchor="end" font-size="17" fill="#1f2530">5</text><line x1="24.2" y1="37.6" x2="30.2" y2="37.6" stroke="#1f2530" stroke-width="1.4"/><text x="20.2" y="42.6" text-anchor="end" font-size="17" fill="#1f2530">6</text><text x="62.4" y="87.4" text-anchor="start" font-size="17" fill="#2563c9"><tspan font-style="italic">y</tspan> = 0,5<tspan font-style="italic">x</tspan> + 2</text></svg>
:::

::: handskrift
typ: areageometriskt
:::

::: textlosning
**a)** Vi delar området med ett vågrätt streck i en rektangel och en triangel ovanpå.
Båda har basen $6 - 2 = 4$.

Vi läser av i grafen att $f(2) = 3$ och $f(6) = 5$.

Rektangelns höjd är 3:

$$
4 \cdot 3 = 12
$$

Triangelns höjd är skillnaden $5 - 3 = 2$:

$$
\frac{4 \cdot 2}{2} = 4
$$

Tillsammans är arean

$$
12 + 4 = 16
$$

**Svar:** $16$ a.e.

**b)** Integralen går från $x = 2$ till $x = 6$, precis som det skuggade området. Hela
området ligger ovanför $x$-axeln. Integralen är alltså lika med arean i a).

**Svar:** $16$
:::
:::

## Områden under $x$-axeln

Ligger grafen under $x$-axeln är funktionsvärdena negativa. Då blir varje term
$f(x) \cdot \Delta x$ negativ, och integralen får ett **negativt** värde.

En area är däremot aldrig negativ. Integralens värde är alltså arean med minustecken
framför.

::: formel "Integralens tecken"
- Området ligger **ovanför** $x$-axeln: integralen är lika med arean.
- Området ligger **under** $x$-axeln: integralen är arean med minustecken framför.
- Området har delar på **båda** sidor: integralen är arean ovanför minus arean under.
:::

::: exempel "Exempel 3 — Ett område under *x*-axeln (Mellan)"
hjälpmedel: utan
**Figuren visar grafen till $f(x) = 1 - x$. Bestäm<br>a) det skuggade områdets area&emsp;&emsp;b)&nbsp;$\displaystyle\int_1^6 (1 - x)\, dx$.**

::: figur
<svg viewBox="0 0 301 228" width="361" height="274" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till f(x) = 1 − x i ett rutat koordinatsystem. Området mellan x-axeln och grafen från x = 1 till x = 6 är skuggat och ligger under x-axeln."><line x1="11.2" y1="12" x2="11.2" y2="222" stroke="#d5dae2" stroke-width="1"/><line x1="75.2" y1="12" x2="75.2" y2="222" stroke="#d5dae2" stroke-width="1"/><line x1="107.2" y1="12" x2="107.2" y2="222" stroke="#d5dae2" stroke-width="1"/><line x1="139.2" y1="12" x2="139.2" y2="222" stroke="#d5dae2" stroke-width="1"/><line x1="171.2" y1="12" x2="171.2" y2="222" stroke="#d5dae2" stroke-width="1"/><line x1="203.2" y1="12" x2="203.2" y2="222" stroke="#d5dae2" stroke-width="1"/><line x1="235.2" y1="12" x2="235.2" y2="222" stroke="#d5dae2" stroke-width="1"/><line x1="267.2" y1="12" x2="267.2" y2="222" stroke="#d5dae2" stroke-width="1"/><line x1="8" y1="205.2" x2="286.4" y2="205.2" stroke="#d5dae2" stroke-width="1"/><line x1="8" y1="177.2" x2="286.4" y2="177.2" stroke="#d5dae2" stroke-width="1"/><line x1="8" y1="149.2" x2="286.4" y2="149.2" stroke="#d5dae2" stroke-width="1"/><line x1="8" y1="121.2" x2="286.4" y2="121.2" stroke="#d5dae2" stroke-width="1"/><line x1="8" y1="93.2" x2="286.4" y2="93.2" stroke="#d5dae2" stroke-width="1"/><line x1="8" y1="37.2" x2="286.4" y2="37.2" stroke="#d5dae2" stroke-width="1"/><polygon points="75.2,65.2 75.2,65.2 77.7,67.4 80.2,69.6 82.7,71.8 85.2,73.9 87.7,76.1 90.2,78.3 92.7,80.5 95.2,82.7 97.7,84.9 100.2,87.1 102.7,89.3 105.2,91.5 107.7,93.6 110.2,95.8 112.7,98 115.2,100.2 117.7,102.4 120.2,104.6 122.7,106.8 125.2,109 127.7,111.1 130.2,113.3 132.7,115.5 135.2,117.7 137.7,119.9 140.2,122.1 142.7,124.3 145.2,126.5 147.7,128.6 150.2,130.8 152.7,133 155.2,135.2 157.7,137.4 160.2,139.6 162.7,141.8 165.2,144 167.7,146.1 170.2,148.3 172.7,150.5 175.2,152.7 177.7,154.9 180.2,157.1 182.7,159.3 185.2,161.5 187.7,163.6 190.2,165.8 192.7,168 195.2,170.2 197.7,172.4 200.2,174.6 202.7,176.8 205.2,179 207.7,181.1 210.2,183.3 212.7,185.5 215.2,187.7 217.7,189.9 220.2,192.1 222.7,194.3 225.2,196.5 227.7,198.6 230.2,200.8 232.7,203 235.2,205.2 235.2,65.2" fill="#2563c9" fill-opacity="0.2"/><line x1="235.2" y1="65.2" x2="235.2" y2="205.2" stroke="#2563c9" stroke-width="1.4"/><line x1="8" y1="65.2" x2="286.4" y2="65.2" stroke="#1f2530" stroke-width="1.4"/><polygon points="294.4,65.2 286.4,69 286.4,61.4" fill="#1f2530"/><line x1="43.2" y1="222" x2="43.2" y2="12" stroke="#1f2530" stroke-width="1.4"/><polygon points="43.2,4 47,12 39.4,12" fill="#1f2530"/><text x="290.4" y="56.2" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="33.2" y="14" text-anchor="end" font-size="17" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="28.8,24.6 31.3,26.8 33.8,29 36.3,31.2 38.8,33.3 41.3,35.5 43.8,37.7 46.3,39.9 48.8,42.1 51.3,44.3 53.8,46.5 56.3,48.7 58.8,50.8 61.3,53 63.8,55.2 66.3,57.4 68.8,59.6 71.3,61.8 73.8,64 76.3,66.1 78.8,68.3 81.3,70.5 83.8,72.7 86.3,74.9 88.8,77.1 91.3,79.3 93.8,81.4 96.3,83.6 98.8,85.8 101.3,88 103.8,90.2 106.3,92.4 108.8,94.6 111.3,96.8 113.8,98.9 116.3,101.1 118.8,103.3 121.3,105.5 123.8,107.7 126.3,109.9 128.8,112.1 131.3,114.2 133.8,116.4 136.3,118.6 138.8,120.8 141.2,123 143.7,125.2 146.2,127.4 148.7,129.6 151.2,131.7 153.7,133.9 156.2,136.1 158.7,138.3 161.2,140.5 163.7,142.7 166.2,144.9 168.7,147 171.2,149.2 173.7,151.4 176.2,153.6 178.7,155.8 181.2,158 183.7,160.2 186.2,162.4 188.7,164.5 191.2,166.7 193.7,168.9 196.2,171.1 198.7,173.3 201.2,175.5 203.7,177.7 206.2,179.8 208.7,182 211.2,184.2 213.7,186.4 216.2,188.6 218.7,190.8 221.2,193 223.7,195.1 226.2,197.3 228.7,199.5 231.2,201.7 233.7,203.9 236.2,206.1 238.7,208.3 241.2,210.5 243.7,212.6 246.2,214.8 248.7,217 251.2,219.2" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="107.2" y1="62.2" x2="107.2" y2="68.2" stroke="#1f2530" stroke-width="1.4"/><text x="107.2" y="57.2" text-anchor="middle" font-size="17" fill="#1f2530">2</text><line x1="139.2" y1="62.2" x2="139.2" y2="68.2" stroke="#1f2530" stroke-width="1.4"/><text x="139.2" y="57.2" text-anchor="middle" font-size="17" fill="#1f2530">3</text><line x1="171.2" y1="62.2" x2="171.2" y2="68.2" stroke="#1f2530" stroke-width="1.4"/><text x="171.2" y="57.2" text-anchor="middle" font-size="17" fill="#1f2530">4</text><line x1="203.2" y1="62.2" x2="203.2" y2="68.2" stroke="#1f2530" stroke-width="1.4"/><text x="203.2" y="57.2" text-anchor="middle" font-size="17" fill="#1f2530">5</text><line x1="235.2" y1="62.2" x2="235.2" y2="68.2" stroke="#1f2530" stroke-width="1.4"/><text x="235.2" y="57.2" text-anchor="middle" font-size="17" fill="#1f2530">6</text><line x1="267.2" y1="62.2" x2="267.2" y2="68.2" stroke="#1f2530" stroke-width="1.4"/><text x="267.2" y="57.2" text-anchor="middle" font-size="17" fill="#1f2530">7</text><line x1="75.2" y1="62.2" x2="75.2" y2="68.2" stroke="#1f2530" stroke-width="1.4"/><text x="75.2" y="56.2" text-anchor="middle" font-size="17" fill="#1f2530">1</text><line x1="40.2" y1="37.2" x2="46.2" y2="37.2" stroke="#1f2530" stroke-width="1.4"/><text x="36.2" y="42.2" text-anchor="end" font-size="17" fill="#1f2530">1</text><line x1="40.2" y1="93.2" x2="46.2" y2="93.2" stroke="#1f2530" stroke-width="1.4"/><text x="36.2" y="98.2" text-anchor="end" font-size="17" fill="#1f2530">−1</text><line x1="40.2" y1="121.2" x2="46.2" y2="121.2" stroke="#1f2530" stroke-width="1.4"/><text x="36.2" y="126.2" text-anchor="end" font-size="17" fill="#1f2530">−2</text><line x1="40.2" y1="149.2" x2="46.2" y2="149.2" stroke="#1f2530" stroke-width="1.4"/><text x="36.2" y="154.2" text-anchor="end" font-size="17" fill="#1f2530">−3</text><line x1="40.2" y1="177.2" x2="46.2" y2="177.2" stroke="#1f2530" stroke-width="1.4"/><text x="36.2" y="182.2" text-anchor="end" font-size="17" fill="#1f2530">−4</text><line x1="40.2" y1="205.2" x2="46.2" y2="205.2" stroke="#1f2530" stroke-width="1.4"/><text x="36.2" y="210.2" text-anchor="end" font-size="17" fill="#1f2530">−5</text><text x="80" y="193.4" text-anchor="start" font-size="17" fill="#2563c9"><tspan font-style="italic">y</tspan> = 1 − <tspan font-style="italic">x</tspan></text></svg>
:::

::: handskrift
typ: negativintegral
:::

::: textlosning
**a)** Området är en triangel. Basen ligger på $x$-axeln, från $x = 1$ till $x = 6$, och
är $6 - 1 = 5$.

När $x = 6$ är funktionsvärdet

$$
f(6) = 1 - 6 = -5
$$

Grafen ligger där 5 steg under $x$-axeln, så triangelns höjd är 5:

$$
\frac{5 \cdot 5}{2} = 12{,}5
$$

**Svar:** $12{,}5$ a.e.

**b)** Integralen gäller samma område. Området ligger under $x$-axeln, så integralen är
arean med minustecken framför.

**Svar:** $-12{,}5$
:::
:::

::: exempel "Exempel 4 — Områden på båda sidor om *x*-axeln (Mellan)"
hjälpmedel: utan
**I figuren har området $A$ arean 3 a.e. och området $B$ arean 5 a.e. Bestäm<br>a)&nbsp;$\displaystyle\int_a^b f(x)\, dx$&emsp;&emsp;b) områdenas sammanlagda area.**

::: figur
<svg viewBox="0 0 282 198" width="338" height="238" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till f skär x-axeln i x = a, i en punkt till och i x = b. Området A ligger ovanför x-axeln och området B under den."><polygon points="49.6,87.6 49.6,87.6 52.1,79.1 54.6,71.4 57,64.4 59.5,58 62,52.3 64.5,47.2 67,42.7 69.4,38.8 71.9,35.5 74.4,32.8 76.9,30.6 79.4,28.9 81.9,27.7 84.3,26.9 86.8,26.7 89.3,26.9 91.8,27.5 94.3,28.4 96.7,29.8 99.2,31.6 101.7,33.6 104.2,36 106.7,38.7 109.1,41.7 111.6,45 114.1,48.5 116.6,52.2 119.1,56.1 121.6,60.2 124,64.5 126.5,68.9 129,73.4 131.5,78.1 134,82.8 136.4,87.6 136.4,87.6" fill="#2563c9" fill-opacity="0.2"/><polygon points="136.4,87.6 136.4,87.6 138.9,92.4 141.3,97.2 143.8,102 146.2,106.8 148.7,111.6 151.1,116.3 153.6,121 156,125.6 158.4,130.1 160.9,134.4 163.3,138.6 165.8,142.7 168.2,146.6 170.7,150.3 173.1,153.7 175.6,157 178,160 180.5,162.7 182.9,165.1 185.3,167.2 187.8,169 190.2,170.4 192.7,171.5 195.1,172.2 197.6,172.5 200,172.4 202.5,171.8 204.9,170.8 207.4,169.3 209.8,167.3 212.3,164.7 214.7,161.7 217.1,158.1 219.6,153.9 222,149.2 224.5,143.8 226.9,137.8 229.4,131.1 231.8,123.8 234.3,115.8 236.7,107.2 239.2,97.7 241.6,87.6 241.6,87.6" fill="#c8324a" fill-opacity="0.2"/><line x1="8" y1="87.6" x2="267.2" y2="87.6" stroke="#1f2530" stroke-width="1.4"/><polygon points="275.2,87.6 267.2,91.4 267.2,83.8" fill="#1f2530"/><line x1="24" y1="192" x2="24" y2="12" stroke="#1f2530" stroke-width="1.4"/><polygon points="24,4 27.8,12 20.2,12" fill="#1f2530"/><text x="271.2" y="108.6" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="14" y="14" text-anchor="end" font-size="17" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="43.8,110.1 46.3,99.9 48.8,90.6 51.3,81.9 53.7,74 56.2,66.7 58.7,60.1 61.1,54.2 63.6,48.9 66.1,44.2 68.5,40.2 71,36.7 73.5,33.7 76,31.3 78.4,29.4 80.9,28.1 83.4,27.2 85.8,26.7 88.3,26.7 90.8,27.2 93.2,28 95.7,29.2 98.2,30.8 100.7,32.7 103.1,35 105.6,37.5 108.1,40.4 110.5,43.5 113,46.9 115.5,50.5 117.9,54.3 120.4,58.3 122.9,62.5 125.4,66.8 127.8,71.3 130.3,75.9 132.8,80.5 135.2,85.3 137.7,90.1 140.2,94.9 142.6,99.8 145.1,104.7 147.6,109.5 150.1,114.3 152.5,119 155,123.7 157.5,128.3 159.9,132.7 162.4,137.1 164.9,141.2 167.4,145.2 169.8,149 172.3,152.6 174.8,155.9 177.2,159 179.7,161.9 182.2,164.4 184.6,166.6 187.1,168.5 189.6,170.1 192.1,171.3 194.5,172.1 197,172.5 199.5,172.4 201.9,172 204.4,171 206.9,169.6 209.3,167.7 211.8,165.2 214.3,162.2 216.8,158.7 219.2,154.6 221.7,149.8 224.2,144.5 226.6,138.5 229.1,131.9 231.6,124.6 234,116.6 236.5,107.9 239,98.4 241.5,88.2 243.9,77.2 246.4,65.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><text x="55.6" y="108.6" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="249.6" y="108.6" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="91.2" y="72.8" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="190.4" y="128.6" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="129.6" y="39" text-anchor="start" font-size="17" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text></svg>
:::

::: handskrift
typ: integraltecken
:::

::: textlosning
**a)** Området $A$ ligger ovanför $x$-axeln och bidrar med $+3$. Området $B$ ligger under
$x$-axeln och bidrar med $-5$:

$$
\int_a^b f(x)\, dx = 3 - 5 = -2
$$

Integralen är negativ, eftersom området under $x$-axeln är större än området ovanför.

**Svar:** $-2$

**b)** Areor är alltid positiva. Vi lägger ihop dem:

$$
3 + 5 = 8
$$

**Svar:** $8$ a.e.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Från rektanglar till integral"
- En smal rektangel har arean $f(x) \cdot \Delta x$.
- Summan av rektanglarna är ungefär arean under grafen: $\sum f(x) \cdot \Delta x$.
- När $\Delta x$ går mot 0 blir summan en integral, som ger den exakta arean.
:::

::: sampunkt "Bestämd integral"
- $\int_a^b f(x)\, dx$ är en **bestämd integral**.
- $a$ är den **undre** och $b$ den **övre integrationsgränsen**.
- $f(x)$ är **integranden**.

::: figur
<svg viewBox="6 0 260 112" width="312" height="134" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y = f(x) med det skuggade området mellan grafen och x-axeln från x = a till x = b. Områdets area är integralen från a till b."><polygon points="64,90 64,47.4 65.8,46.4 67.5,45.4 69.3,44.4 71,43.5 72.8,42.5 74.5,41.6 76.3,40.7 78,39.8 79.8,39 81.5,38.1 83.3,37.3 85,36.5 86.8,35.7 88.5,34.9 90.3,34.2 92,33.4 93.8,32.7 95.5,32 97.3,31.4 99,30.7 100.8,30.1 102.5,29.5 104.3,28.9 106,28.3 107.8,27.7 109.5,27.2 111.3,26.7 113,26.2 114.8,25.7 116.5,25.3 118.3,24.8 120,24.4 121.8,24 123.5,23.6 125.3,23.2 127,22.9 128.8,22.6 130.5,22.3 132.3,22 134,21.7 135.8,21.5 137.5,21.2 139.3,21 141,20.8 142.8,20.7 144.5,20.5 146.3,20.4 148,20.3 149.8,20.2 151.5,20.1 153.3,20.1 155,20 156.8,20 158.5,20 160.3,20 162,20.1 163.8,20.1 165.5,20.2 167.3,20.3 169,20.4 170.8,20.6 172.5,20.7 174.3,20.9 176,21.1 177.8,21.3 179.5,21.5 181.3,21.8 183,22.1 184.8,22.4 186.5,22.7 188.3,23 190,23.4 191.8,23.7 193.5,24.1 195.3,24.5 197,25 198.8,25.4 200.5,25.9 202.3,26.4 204,26.9 204,90" fill="#2563c9" fill-opacity="0.16"/><line x1="16" y1="90" x2="242" y2="90" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="250,90 242,93.6 242,86.4" fill="#1f2530"/><line x1="24" y1="98" x2="24" y2="14" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="24,6 27.6,14 20.4,14" fill="#1f2530"/><text x="248" y="107" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="18" y="14" text-anchor="end" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="64" y1="47.4" x2="64" y2="90" stroke="#1f2530" stroke-width="1.2"/><line x1="204" y1="26.9" x2="204" y2="90" stroke="#1f2530" stroke-width="1.2"/><polyline points="24,76 25.4,74.9 26.8,73.7 28.1,72.6 29.5,71.5 30.9,70.4 32.3,69.3 33.6,68.2 35,67.1 36.4,66.1 37.8,65 39.1,64 40.5,63 41.9,62 43.3,61 44.6,60 46,59 47.4,58.1 48.8,57.1 50.1,56.2 51.5,55.3 52.9,54.4 54.3,53.5 55.6,52.6 57,51.7 58.4,50.8 59.8,50 61.1,49.2 62.5,48.3 63.9,47.5 65.3,46.7 66.6,45.9 68,45.1 69.4,44.4 70.8,43.6 72.1,42.9 73.5,42.1 74.9,41.4 76.3,40.7 77.6,40 79,39.3 80.4,38.7 81.8,38 83.1,37.3 84.5,36.7 85.9,36.1 87.3,35.5 88.6,34.9 90,34.3 91.4,33.7 92.8,33.1 94.1,32.6 95.5,32 96.9,31.5 98.3,31 99.6,30.5 101,30 102.4,29.5 103.8,29 105.1,28.6 106.5,28.1 107.9,27.7 109.3,27.3 110.6,26.9 112,26.5 113.4,26.1 114.8,25.7 116.1,25.3 117.5,25 118.9,24.7 120.3,24.3 121.6,24 123,23.7 124.4,23.4 125.8,23.1 127.1,22.9 128.5,22.6 129.9,22.4 131.3,22.1 132.6,21.9 134,21.7 135.4,21.5 136.8,21.3 138.1,21.2 139.5,21 140.9,20.9 142.3,20.7 143.6,20.6 145,20.5 146.4,20.4 147.8,20.3 149.1,20.2 150.5,20.1 151.9,20.1 153.3,20.1 154.6,20 156,20 157.4,20 158.8,20 160.1,20 161.5,20.1 162.9,20.1 164.3,20.2 165.6,20.2 167,20.3 168.4,20.4 169.8,20.5 171.1,20.6 172.5,20.7 173.9,20.9 175.3,21 176.6,21.2 178,21.3 179.4,21.5 180.8,21.7 182.1,21.9 183.5,22.2 184.9,22.4 186.3,22.6 187.6,22.9 189,23.2 190.4,23.4 191.8,23.7 193.1,24 194.5,24.4 195.9,24.7 197.3,25 198.6,25.4 200,25.7 201.4,26.1 202.8,26.5 204.1,26.9 205.5,27.3 206.9,27.7 208.3,28.2 209.6,28.6 211,29.1 212.4,29.5 213.8,30 215.1,30.5 216.5,31 217.9,31.5 219.3,32.1 220.6,32.6 222,33.2 223.4,33.7 224.8,34.3 226.1,34.9 227.5,35.5 228.9,36.1 230.3,36.7 231.6,37.4 233,38 234.4,38.7 235.8,39.4 237.1,40.1 238.5,40.8 239.9,41.5 241.3,42.2 242.6,42.9 244,43.7" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><text x="64" y="107" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="204" y="107" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="32" y="18" text-anchor="start" font-size="16" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text></svg>
:::
:::

::: sampunkt "Integralens tecken"
- Ovanför $x$-axeln: integralen är lika med arean.
- Under $x$-axeln: arean med minustecken framför.
- På båda sidor: arean ovanför minus arean under.
- En area är aldrig negativ.
:::

::: sampunkt "Beräkna med grafen"
- Dela området i rektanglar och trianglar.
- Höjderna är funktionsvärden, till exempel $f(2) = 3$.
- En area skrivs med a.e., en integral utan enhet.
:::

:::
