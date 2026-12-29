---
id: ma1c-1.10
title: Prioriteringsregler
course: Matematik nivå 1c
chapter: Aritmetik
chapterNumber: 1
section: '1.10'
---

# Prioriteringsregler

::: video
ankare: genomgang-film
titel: Genomgång: Prioriteringsregler
youtube: 8R7Hdz9qQLw
:::

::: härledning "Introduktion"
Beräkningen $5 + 2 \cdot 3$ ger olika svar beroende på i vilken ordning man
räknar.

Om vi först räknar ut $5 + 2$ får vi

$$
\mathbf{5 + 2} \cdot 3 = \mathbf{7} \cdot 3 = 21
$$

Om vi i stället räknar ut $2 \cdot 3$ först får vi

$$
5 + \mathbf{2 \cdot 3} = 5 + 6 = 11
$$

Eftersom svaren blir olika spelar ordningen på räkneoperationerna roll.
:::

Regler för vilka beräkningar man ska utföra först kallas
**prioriteringsregler**.

::: formel "Prioriteringsregler"
1. **Parenteser**: ( )
2. **Potenser**: $a^b$
3. **Multiplikation och division**: $\cdot$ och /
4. **Addition och subtraktion**: + och −

Räknesätt på samma rad har samma prioritet. De beräknas från **vänster till
höger**.
:::

I exemplet ovan ska multiplikationen alltså beräknas före additionen:

$$
5 + 2 \cdot 3 = 5 + 6 = 11
$$

::: kuriosa "Mattedjävulen"
”Mattedjävulen” är en bild för att komma ihåg prioriteringsreglerna. Läs
den uppifrån och ner!

::: figur
<svg class="dia-bred" viewBox="0 0 240 376" width="300" height="470" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Mattedjävulen: ett rött djävulsansikte där delarna är räknesymboler. Hornen är parenteser, ögonbrynen är upphöjt-tecken, ögonen är en multiplikationspunkt och ett divisionsstreck, näsan är ett plustecken och munnen ett minustecken. Under ansiktet listas ordningen: parenteser, potenser, multiplikation och division, addition och subtraktion. Peka eller tryck på en ansiktsdel så framhävs dess rad i listan."><style>.mdj-g{cursor:pointer;outline:none}.mdj-p{transition:transform .18s ease;transform-box:fill-box;transform-origin:center}.mdj-g:hover .mdj-p,.mdj-g:focus .mdj-p{transform:scale(1.14)}.mdj-r{transition:fill .18s ease}.mdj-g:hover .mdj-r,.mdj-g:focus .mdj-r{fill:#a92a2a;font-weight:600}.mdj-g:hover .mdj-b,.mdj-g:focus .mdj-b{fill:#2a1118}</style><defs><radialGradient id="mdj-a" cx="42%" cy="34%" r="75%"><stop offset="0" stop-color="#f47c66"/><stop offset="0.55" stop-color="#dc4a3f"/><stop offset="1" stop-color="#b32d2d"/></radialGradient></defs><path d="M56,120 C40,104 24,98 8,100 C14,126 32,148 58,152 Z" fill="#c23a33"/><path d="M52,128 C42,116 32,110 21,109 C27,125 38,138 54,143 Z" fill="#8f2224"/><g transform="translate(240 0) scale(-1 1)"><path d="M56,120 C40,104 24,98 8,100 C14,126 32,148 58,152 Z" fill="#c23a33"/><path d="M52,128 C42,116 32,110 21,109 C27,125 38,138 54,143 Z" fill="#8f2224"/></g><g class="mdj-g" tabindex="0"><g class="mdj-p"><path d="M90,72 C54,62 44,30 70,4 C62,30 72,50 102,60 Z" fill="#2a1118"/><path d="M61,24 C57,40 64,54 78,62" fill="none" stroke="#8d5560" stroke-width="2.4" stroke-linecap="round"/></g><g class="mdj-p"><g transform="translate(240 0) scale(-1 1)"><path d="M90,72 C54,62 44,30 70,4 C62,30 72,50 102,60 Z" fill="#2a1118"/><path d="M61,24 C57,40 64,54 78,62" fill="none" stroke="#8d5560" stroke-width="2.4" stroke-linecap="round"/></g></g><rect x="0" y="263" width="240" height="26" fill="transparent"/><circle class="mdj-b" cx="24" cy="276" r="10.5" fill="#a92a2a"/><text x="24" y="281" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">1</text><text class="mdj-r" x="43" y="281.5" font-size="15" fill="#1f2530">Parenteser</text></g><path d="M106,208 C108,226 114,240 124,252 C124,238 132,226 134,208 Z" fill="#7d1a1e"/><path d="M120,56 C168,56 193,90 191,130 C189,174 154,211 120,221 C86,211 51,174 49,130 C47,90 72,56 120,56 Z" fill="url(#mdj-a)"/><path d="M62,92 C76,72 104,64 120,90 C136,64 164,72 178,92 C166,68 146,56 120,56 C94,56 74,68 62,92 Z" fill="#7d1a1e"/><ellipse cx="74" cy="166" rx="12" ry="7" fill="#f79a84" opacity="0.55"/><ellipse cx="166" cy="166" rx="12" ry="7" fill="#f79a84" opacity="0.55"/><ellipse cx="87" cy="135" rx="18.5" ry="15" fill="#fffaf0" stroke="#7d1a1e" stroke-width="1.6"/><ellipse cx="153" cy="135" rx="18.5" ry="15" fill="#fffaf0" stroke="#7d1a1e" stroke-width="1.6"/><path d="M100,190 L112,190 L106,203 Z M128,190 L140,190 L134,203 Z" fill="#fffaf0"/><g class="mdj-g" tabindex="0"><g class="mdj-p"><path d="M69,114 L87,99 L105,114" fill="none" stroke="#2a1118" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g><g class="mdj-p"><path d="M135,114 L153,99 L171,114" fill="none" stroke="#2a1118" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="0" y="291" width="240" height="26" fill="transparent"/><circle class="mdj-b" cx="24" cy="304" r="10.5" fill="#a92a2a"/><text x="24" y="309" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">2</text><text class="mdj-r" x="43" y="309.5" font-size="15" fill="#1f2530">Potenser</text></g><g class="mdj-g" tabindex="0"><g class="mdj-p"><circle cx="87" cy="135" r="6.5" fill="#2a1118"/></g><g class="mdj-p"><path d="M147,145 L159,125" fill="none" stroke="#2a1118" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="0" y="319" width="240" height="26" fill="transparent"/><circle class="mdj-b" cx="24" cy="332" r="10.5" fill="#a92a2a"/><text x="24" y="337" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">3</text><text class="mdj-r" x="43" y="337.5" font-size="15" fill="#1f2530">Multiplikation och division</text></g><g class="mdj-g" tabindex="0"><g class="mdj-p"><path d="M120,151 L120,175 M108,163 L132,163" fill="none" stroke="#2a1118" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g><g class="mdj-p"><path d="M96,189 L144,189" fill="none" stroke="#2a1118" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="0" y="347" width="240" height="26" fill="transparent"/><circle class="mdj-b" cx="24" cy="360" r="10.5" fill="#a92a2a"/><text x="24" y="365" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">4</text><text class="mdj-r" x="43" y="365.5" font-size="15" fill="#1f2530">Addition och subtraktion</text></g></svg><svg class="dia-smal" viewBox="0 0 240 376" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Mattedjävulen: ett rött djävulsansikte där delarna är räknesymboler. Hornen är parenteser, ögonbrynen är upphöjt-tecken, ögonen är en multiplikationspunkt och ett divisionsstreck, näsan är ett plustecken och munnen ett minustecken. Under ansiktet listas ordningen: parenteser, potenser, multiplikation och division, addition och subtraktion. Peka eller tryck på en ansiktsdel så framhävs dess rad i listan." style="max-width:400px;width:100%;height:auto;display:none"><style>.mdj-g{cursor:pointer;outline:none}.mdj-p{transition:transform .18s ease;transform-box:fill-box;transform-origin:center}.mdj-g:hover .mdj-p,.mdj-g:focus .mdj-p{transform:scale(1.14)}.mdj-r{transition:fill .18s ease}.mdj-g:hover .mdj-r,.mdj-g:focus .mdj-r{fill:#a92a2a;font-weight:600}.mdj-g:hover .mdj-b,.mdj-g:focus .mdj-b{fill:#2a1118}</style><defs><radialGradient id="mdj-a-s" cx="42%" cy="34%" r="75%"><stop offset="0" stop-color="#f47c66"></stop><stop offset="0.55" stop-color="#dc4a3f"></stop><stop offset="1" stop-color="#b32d2d"></stop></radialGradient></defs><path d="M56,120 C40,104 24,98 8,100 C14,126 32,148 58,152 Z" fill="#c23a33"/><path d="M52,128 C42,116 32,110 21,109 C27,125 38,138 54,143 Z" fill="#8f2224"/><g transform="translate(240 0) scale(-1 1)"><path d="M56,120 C40,104 24,98 8,100 C14,126 32,148 58,152 Z" fill="#c23a33"/><path d="M52,128 C42,116 32,110 21,109 C27,125 38,138 54,143 Z" fill="#8f2224"/></g><g class="mdj-g" tabindex="0"><g class="mdj-p"><path d="M90,72 C54,62 44,30 70,4 C62,30 72,50 102,60 Z" fill="#2a1118"/><path d="M61,24 C57,40 64,54 78,62" fill="none" stroke="#8d5560" stroke-width="2.4" stroke-linecap="round"/></g><g class="mdj-p"><g transform="translate(240 0) scale(-1 1)"><path d="M90,72 C54,62 44,30 70,4 C62,30 72,50 102,60 Z" fill="#2a1118"/><path d="M61,24 C57,40 64,54 78,62" fill="none" stroke="#8d5560" stroke-width="2.4" stroke-linecap="round"/></g></g><rect x="0" y="263" width="240" height="26" fill="transparent"/><circle class="mdj-b" cx="24" cy="276" r="10.5" fill="#a92a2a"/><text x="24" y="281.9" font-size="15.5" font-weight="600" text-anchor="middle" fill="#fff">1</text><text class="mdj-r" x="43" y="281.7" font-size="15.5" fill="#1f2530">Parenteser</text></g><path d="M106,208 C108,226 114,240 124,252 C124,238 132,226 134,208 Z" fill="#7d1a1e"/><path d="M120,56 C168,56 193,90 191,130 C189,174 154,211 120,221 C86,211 51,174 49,130 C47,90 72,56 120,56 Z" fill="url(#mdj-a-s)"/><path d="M62,92 C76,72 104,64 120,90 C136,64 164,72 178,92 C166,68 146,56 120,56 C94,56 74,68 62,92 Z" fill="#7d1a1e"/><ellipse cx="74" cy="166" rx="12" ry="7" fill="#f79a84" opacity="0.55"/><ellipse cx="166" cy="166" rx="12" ry="7" fill="#f79a84" opacity="0.55"/><ellipse cx="87" cy="135" rx="18.5" ry="15" fill="#fffaf0" stroke="#7d1a1e" stroke-width="1.6"/><ellipse cx="153" cy="135" rx="18.5" ry="15" fill="#fffaf0" stroke="#7d1a1e" stroke-width="1.6"/><path d="M100,190 L112,190 L106,203 Z M128,190 L140,190 L134,203 Z" fill="#fffaf0"/><g class="mdj-g" tabindex="0"><g class="mdj-p"><path d="M69,114 L87,99 L105,114" fill="none" stroke="#2a1118" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g><g class="mdj-p"><path d="M135,114 L153,99 L171,114" fill="none" stroke="#2a1118" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="0" y="291" width="240" height="26" fill="transparent"/><circle class="mdj-b" cx="24" cy="304" r="10.5" fill="#a92a2a"/><text x="24" y="309.9" font-size="15.5" font-weight="600" text-anchor="middle" fill="#fff">2</text><text class="mdj-r" x="43" y="309.7" font-size="15.5" fill="#1f2530">Potenser</text></g><g class="mdj-g" tabindex="0"><g class="mdj-p"><circle cx="87" cy="135" r="6.5" fill="#2a1118"/></g><g class="mdj-p"><path d="M147,145 L159,125" fill="none" stroke="#2a1118" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="0" y="319" width="240" height="26" fill="transparent"/><circle class="mdj-b" cx="24" cy="332" r="10.5" fill="#a92a2a"/><text x="24" y="337.9" font-size="15.5" font-weight="600" text-anchor="middle" fill="#fff">3</text><text class="mdj-r" x="43" y="337.7" font-size="15.5" fill="#1f2530">Multiplikation och division</text></g><g class="mdj-g" tabindex="0"><g class="mdj-p"><path d="M120,151 L120,175 M108,163 L132,163" fill="none" stroke="#2a1118" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g><g class="mdj-p"><path d="M96,189 L144,189" fill="none" stroke="#2a1118" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="0" y="347" width="240" height="26" fill="transparent"/><circle class="mdj-b" cx="24" cy="360" r="10.5" fill="#a92a2a"/><text x="24" y="365.9" font-size="15.5" font-weight="600" text-anchor="middle" fill="#fff">4</text><text class="mdj-r" x="43" y="365.7" font-size="15.5" fill="#1f2530">Addition och subtraktion</text></g></svg>

Hornen är parenteser, ögonbrynen potenser, ögonen multiplikation och
division, näsan addition och munnen subtraktion. Peka eller tryck på en
ansiktsdel så framhävs dess rad i listan.
:::
:::

Talen i en beräkning har olika namn beroende på räknesättet, och det har
svaret också. Orden används i hela kursen, så lär dig dem utantill.

::: formel "Räknesättens delar"
| Räknesätt | Delarna och svaret |
| --- | --- |
| Addition<br>$3 + 2 = 5$ | term + term<br>= **summa** |
| Subtraktion<br>$5 - 2 = 3$ | term − term<br>= **differens** |
| Multiplikation<br>$3 \cdot 4 = 12$ | faktor · faktor<br>= **produkt** |
| Division<br>$\dfrac{12}{4} = 3$ | $\dfrac{\text{täljare}}{\text{nämnare}}$<br>= **kvot** |
:::

::: exempel "Exempel 1 — Räkna i rätt ordning (Grund)"
hjälpmedel: utan
**Beräkna<br>a)&nbsp;$5 \cdot (3 + 6)$&emsp;&emsp;b)&nbsp;$8 \cdot 10 - (4 \cdot 2 - 3)$&emsp;&emsp;c)&nbsp;$9 \cdot 5 - (10 - 7)^2$&emsp;&emsp;d)&nbsp;$\dfrac{15}{5 - 2}$**

::: handskrift
typ: prioritering
:::

::: textlosning
**a)** Beräkna parentesen först:

$$
5 \cdot (3 + 6) = 5 \cdot 9 = 45
$$

**Svar:** 45

**b)** Inne i parentesen gäller samma regler, så multiplikationen $4 \cdot 2$
beräknas allra först. Sedan kommer resten av parentesen, därefter $8 \cdot 10$
och till sist subtraktionen:

$$
\begin{aligned}
&8 \cdot 10 - (4 \cdot 2 - 3) \\
&= 8 \cdot 10 - (8 - 3) \\
&= 8 \cdot 10 - 5 \\
&= 80 - 5 = 75
\end{aligned}
$$

**Svar:** 75

**c)** Parentesen först, sedan potensen, sedan multiplikationen och till
sist subtraktionen:

$$
\begin{aligned}
&9 \cdot 5 - (10 - 7)^2 \\
&= 9 \cdot 5 - 3^2 \\
&= 9 \cdot 5 - 9 \\
&= 45 - 9 = 36
\end{aligned}
$$

**Svar:** 36

**d)** Ett bråkstreck fungerar som "osynliga" parenteser kring hela täljaren
och hela nämnaren. Här beräknas därför nämnaren före divisionen:

$$
\frac{15}{5 - 2} = \frac{15}{(5 - 2)} = \frac{15}{3} = 5
$$

**Svar:** 5
:::
:::

::: exempel "Exempel 2 — Från vänster till höger (Grund)"
hjälpmedel: utan
**Beräkna<br>a)&nbsp;$20 - 8 + 5$&emsp;&emsp;b)&nbsp;$24 / 6 \cdot 2$**

::: handskrift
typ: vanstertillhoger
:::

::: textlosning
**a)** Subtraktion och addition har samma prioritet. Vi räknar från vänster
till höger, så subtraktionen kommer först:

$$
20 - 8 + 5 = 12 + 5 = 17
$$

Den som börjar med $8 + 5$ räknar i stället ut $20 - (8 + 5) = 7$, som är ett
annat uttryck.

**Svar:** 17

**b)** Division och multiplikation har också samma prioritet. Divisionen står
längst till vänster och beräknas därför först:

$$
24 / 6 \cdot 2 = 4 \cdot 2 = 8
$$

**Svar:** 8
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Varför ordningen spelar roll"
- $5 + 2 \cdot 3$ ger 21 om man adderar först, men 11 om man
  multiplicerar först.
- Alla måste få samma svar, så det behövs regler. Rätt svar är 11.
:::

::: sampunkt "Prioriteringsreglerna"
1. **Parenteser**
2. **Potenser**
3. **Multiplikation och division**
4. **Addition och subtraktion**
- Samma prioritet: från **vänster till höger**. $24 / 6 \cdot 2 = 4 \cdot 2 = 8$.
:::

::: sampunkt "Räknesättens delar"
- **Addition**: term + term = **summa**.
- **Subtraktion**: term − term = **differens**.
- **Multiplikation**: faktor · faktor = **produkt**.
- **Division**: täljare genom nämnare = **kvot**.
:::

::: sampunkt "Bråkstrecket är en osynlig parentes"
- Ett bråkstreck grupperar hela täljaren och hela nämnaren.
- $\dfrac{5 + 3}{2}$ betyder $\dfrac{8}{2} = 4$, inte
  $5 + \dfrac{3}{2}$.
:::
:::
