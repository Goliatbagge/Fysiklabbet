---
id: ma1c-2.5
title: Ekvationslösningens grunder
course: Matematik nivå 1c
chapter: Algebra och ekvationer
chapterNumber: 2
section: '2.5'
---

# Ekvationslösningens grunder

När vi har ett uttryck som ska vara lika med ett annat uttryck har vi en
**ekvation**. En ekvation innehåller alltså alltid någon variabel, till exempel
$x$, och ett likhetstecken, =. Uttrycket till vänster om likhetstecknet kallas
**vänsterledet** (VL) och uttrycket till höger kallas **högerledet** (HL).

Vid ekvationslösning ska vi bestämma värdet på variabeln. Det gör vi genom att
**lösa ut** variabeln, så att den står ensam i det ena ledet.

::: formel "Rot, förstagradsekvation och andragradsekvation"
En **rot** är en lösning till en ekvation. Orden betyder samma sak: roten
till ekvationen $3x + 2 = 23$ är $x = 7$.

Ekvationer sorteras efter den **högsta exponent** som variabeln har:

- **Förstagradsekvation**: den högsta variabelexponenten är 1, till exempel
  $3x + 2 = 23$. Att $x$ betyder $x^1$ ser man inte, eftersom exponenten 1
  aldrig skrivs ut. Det är sådana ekvationer det här avsnittet handlar om.
- **Andragradsekvation**: den högsta variabelexponenten är 2, till exempel
  $x^2 - 5x + 4 = 0$. Hur de löses kommer i ett senare avsnitt.
:::

En ekvation fungerar som en balansvåg i jämvikt. Vänsterledet ligger på den
vänstra vågskålen och högerledet på den högra. Gör vi samma sak på båda
skålarna är vågen fortfarande i jämvikt. **Grundprincipen är därför att det vi
gör i det ena ledet måste vi också göra i det andra.** I figuren nedan löses
ekvationen $2x + 3 = 11$ på det sättet. Varje påse väger $x$ och varje vikt
väger 1.

::: figur
<svg class="dia-bred" viewBox="12 2 276 390" width="304" height="429" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre balansvågar i jämvikt, en för varje steg i lösningen. Först två påsar märkta x och tre vikter till vänster och elva vikter till höger, 2x + 3 = 11. Sedan två påsar och åtta vikter, 2x = 8. Sist en påse och fyra vikter, x = 4."><line x1="40" y1="86" x2="260" y2="86" stroke="#0f1620" stroke-width="1.6"/><polygon points="150,63 134,86 166,86" fill="#d9cdb8" stroke="#0f1620" stroke-width="1.4" stroke-linejoin="round"/><rect x="62" y="56" width="176" height="7" rx="2" fill="#8a6d4b" stroke="#0f1620" stroke-width="1.3"/><rect x="73" y="49" width="6" height="7" rx="0" fill="#8a6d4b" stroke="#0f1620" stroke-width="1.1"/><rect x="221" y="49" width="6" height="7" rx="0" fill="#8a6d4b" stroke="#0f1620" stroke-width="1.1"/><rect x="18" y="44" width="116" height="5" rx="2" fill="#b9c1c9" stroke="#0f1620" stroke-width="1.3"/><rect x="166" y="44" width="116" height="5" rx="2" fill="#b9c1c9" stroke="#0f1620" stroke-width="1.3"/><path d="M24,44 v-26 q0,-7 7,-8 h10 q7,1 7,8 v26 Z" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.3"/><path d="M32,10 l2,-6 h4 l2,6" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.2" stroke-linejoin="round"/><text x="36" y="33" font-size="16" font-style="italic" text-anchor="middle" fill="#0f1620">x</text><path d="M50,44 v-26 q0,-7 7,-8 h10 q7,1 7,8 v26 Z" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.3"/><path d="M58,10 l2,-6 h4 l2,6" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.2" stroke-linejoin="round"/><text x="62" y="33" font-size="16" font-style="italic" text-anchor="middle" fill="#0f1620">x</text><rect x="80" y="29" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="87.5" y="40.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="96" y="29" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="103.5" y="40.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="112" y="29" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="119.5" y="40.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="176" y="29" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="183.5" y="40.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="192" y="29" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="199.5" y="40.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="208" y="29" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="215.5" y="40.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="224" y="29" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="231.5" y="40.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="240" y="29" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="247.5" y="40.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="256" y="29" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="263.5" y="40.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="184" y="14" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="191.5" y="25.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="200" y="14" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="207.5" y="25.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="216" y="14" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="223.5" y="25.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="232" y="14" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="239.5" y="25.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="248" y="14" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="255.5" y="25.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><text x="150" y="107" font-size="17" text-anchor="middle" fill="#0f1620">2<tspan font-style="italic">x</tspan> + 3 = 11</text><text x="150" y="131" font-size="14.5" text-anchor="middle" fill="#1d4ed8">Ta bort 3 från båda skålarna</text><line x1="40" y1="226" x2="260" y2="226" stroke="#0f1620" stroke-width="1.6"/><polygon points="150,203 134,226 166,226" fill="#d9cdb8" stroke="#0f1620" stroke-width="1.4" stroke-linejoin="round"/><rect x="62" y="196" width="176" height="7" rx="2" fill="#8a6d4b" stroke="#0f1620" stroke-width="1.3"/><rect x="73" y="189" width="6" height="7" rx="0" fill="#8a6d4b" stroke="#0f1620" stroke-width="1.1"/><rect x="221" y="189" width="6" height="7" rx="0" fill="#8a6d4b" stroke="#0f1620" stroke-width="1.1"/><rect x="18" y="184" width="116" height="5" rx="2" fill="#b9c1c9" stroke="#0f1620" stroke-width="1.3"/><rect x="166" y="184" width="116" height="5" rx="2" fill="#b9c1c9" stroke="#0f1620" stroke-width="1.3"/><path d="M50,184 v-26 q0,-7 7,-8 h10 q7,1 7,8 v26 Z" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.3"/><path d="M58,150 l2,-6 h4 l2,6" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.2" stroke-linejoin="round"/><text x="62" y="173" font-size="16" font-style="italic" text-anchor="middle" fill="#0f1620">x</text><path d="M76,184 v-26 q0,-7 7,-8 h10 q7,1 7,8 v26 Z" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.3"/><path d="M84,150 l2,-6 h4 l2,6" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.2" stroke-linejoin="round"/><text x="88" y="173" font-size="16" font-style="italic" text-anchor="middle" fill="#0f1620">x</text><rect x="192" y="169" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="199.5" y="180.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="208" y="169" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="215.5" y="180.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="224" y="169" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="231.5" y="180.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="240" y="169" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="247.5" y="180.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="192" y="154" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="199.5" y="165.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="208" y="154" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="215.5" y="165.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="224" y="154" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="231.5" y="165.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="240" y="154" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="247.5" y="165.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><text x="150" y="247" font-size="17" text-anchor="middle" fill="#0f1620">2<tspan font-style="italic">x</tspan> = 8</text><text x="150" y="271" font-size="14.5" text-anchor="middle" fill="#1d4ed8">Behåll hälften på båda skålarna</text><line x1="40" y1="366" x2="260" y2="366" stroke="#0f1620" stroke-width="1.6"/><polygon points="150,343 134,366 166,366" fill="#d9cdb8" stroke="#0f1620" stroke-width="1.4" stroke-linejoin="round"/><rect x="62" y="336" width="176" height="7" rx="2" fill="#8a6d4b" stroke="#0f1620" stroke-width="1.3"/><rect x="73" y="329" width="6" height="7" rx="0" fill="#8a6d4b" stroke="#0f1620" stroke-width="1.1"/><rect x="221" y="329" width="6" height="7" rx="0" fill="#8a6d4b" stroke="#0f1620" stroke-width="1.1"/><rect x="18" y="324" width="116" height="5" rx="2" fill="#b9c1c9" stroke="#0f1620" stroke-width="1.3"/><rect x="166" y="324" width="116" height="5" rx="2" fill="#b9c1c9" stroke="#0f1620" stroke-width="1.3"/><path d="M63,324 v-26 q0,-7 7,-8 h10 q7,1 7,8 v26 Z" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.3"/><path d="M71,290 l2,-6 h4 l2,6" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.2" stroke-linejoin="round"/><text x="75" y="313" font-size="16" font-style="italic" text-anchor="middle" fill="#0f1620">x</text><rect x="192" y="309" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="199.5" y="320.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="208" y="309" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="215.5" y="320.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="224" y="309" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="231.5" y="320.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><rect x="240" y="309" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="247.5" y="320.4" font-size="11" text-anchor="middle" fill="#f3eee4">1</text><text x="150" y="387" font-size="17" text-anchor="middle" fill="#0f1620"><tspan font-style="italic">x</tspan> = 4</text></svg><svg class="dia-smal" viewBox="12 2 276 390" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre balansvågar i jämvikt, en för varje steg i lösningen. Först två påsar märkta x och tre vikter till vänster och elva vikter till höger, 2x + 3 = 11. Sedan två påsar och åtta vikter, 2x = 8. Sist en påse och fyra vikter, x = 4." style="max-width:400px;width:100%;height:auto;display:none"><line x1="40" y1="86" x2="260" y2="86" stroke="#0f1620" stroke-width="1.6"/><polygon points="150,63 134,86 166,86" fill="#d9cdb8" stroke="#0f1620" stroke-width="1.4" stroke-linejoin="round"/><rect x="62" y="56" width="176" height="7" rx="2" fill="#8a6d4b" stroke="#0f1620" stroke-width="1.3"/><rect x="73" y="49" width="6" height="7" rx="0" fill="#8a6d4b" stroke="#0f1620" stroke-width="1.1"/><rect x="221" y="49" width="6" height="7" rx="0" fill="#8a6d4b" stroke="#0f1620" stroke-width="1.1"/><rect x="18" y="44" width="116" height="5" rx="2" fill="#b9c1c9" stroke="#0f1620" stroke-width="1.3"/><rect x="166" y="44" width="116" height="5" rx="2" fill="#b9c1c9" stroke="#0f1620" stroke-width="1.3"/><path d="M24,44 v-26 q0,-7 7,-8 h10 q7,1 7,8 v26 Z" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.3"/><path d="M32,10 l2,-6 h4 l2,6" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.2" stroke-linejoin="round"/><text x="36" y="33" font-size="16" font-style="italic" text-anchor="middle" fill="#0f1620">x</text><path d="M50,44 v-26 q0,-7 7,-8 h10 q7,1 7,8 v26 Z" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.3"/><path d="M58,10 l2,-6 h4 l2,6" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.2" stroke-linejoin="round"/><text x="62" y="33" font-size="16" font-style="italic" text-anchor="middle" fill="#0f1620">x</text><rect x="80" y="29" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="87.5" y="41.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="96" y="29" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="103.5" y="41.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="112" y="29" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="119.5" y="41.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="176" y="29" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="183.5" y="41.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="192" y="29" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="199.5" y="41.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="208" y="29" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="215.5" y="41.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="224" y="29" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="231.5" y="41.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="240" y="29" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="247.5" y="41.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="256" y="29" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="263.5" y="41.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="184" y="14" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="191.5" y="26.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="200" y="14" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="207.5" y="26.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="216" y="14" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="223.5" y="26.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="232" y="14" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="239.5" y="26.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="248" y="14" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="255.5" y="26.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><text x="150" y="107" font-size="17" text-anchor="middle" fill="#0f1620">2<tspan font-style="italic">x</tspan> + 3 = 11</text><text x="150" y="131" font-size="14.5" text-anchor="middle" fill="#1d4ed8">Ta bort 3 från båda skålarna</text><line x1="40" y1="226" x2="260" y2="226" stroke="#0f1620" stroke-width="1.6"/><polygon points="150,203 134,226 166,226" fill="#d9cdb8" stroke="#0f1620" stroke-width="1.4" stroke-linejoin="round"/><rect x="62" y="196" width="176" height="7" rx="2" fill="#8a6d4b" stroke="#0f1620" stroke-width="1.3"/><rect x="73" y="189" width="6" height="7" rx="0" fill="#8a6d4b" stroke="#0f1620" stroke-width="1.1"/><rect x="221" y="189" width="6" height="7" rx="0" fill="#8a6d4b" stroke="#0f1620" stroke-width="1.1"/><rect x="18" y="184" width="116" height="5" rx="2" fill="#b9c1c9" stroke="#0f1620" stroke-width="1.3"/><rect x="166" y="184" width="116" height="5" rx="2" fill="#b9c1c9" stroke="#0f1620" stroke-width="1.3"/><path d="M50,184 v-26 q0,-7 7,-8 h10 q7,1 7,8 v26 Z" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.3"/><path d="M58,150 l2,-6 h4 l2,6" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.2" stroke-linejoin="round"/><text x="62" y="173" font-size="16" font-style="italic" text-anchor="middle" fill="#0f1620">x</text><path d="M76,184 v-26 q0,-7 7,-8 h10 q7,1 7,8 v26 Z" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.3"/><path d="M84,150 l2,-6 h4 l2,6" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.2" stroke-linejoin="round"/><text x="88" y="173" font-size="16" font-style="italic" text-anchor="middle" fill="#0f1620">x</text><rect x="192" y="169" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="199.5" y="181.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="208" y="169" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="215.5" y="181.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="224" y="169" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="231.5" y="181.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="240" y="169" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="247.5" y="181.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="192" y="154" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="199.5" y="166.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="208" y="154" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="215.5" y="166.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="224" y="154" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="231.5" y="166.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="240" y="154" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="247.5" y="166.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><text x="150" y="247" font-size="17" text-anchor="middle" fill="#0f1620">2<tspan font-style="italic">x</tspan> = 8</text><text x="150" y="271" font-size="14.5" text-anchor="middle" fill="#1d4ed8">Behåll hälften på båda skålarna</text><line x1="40" y1="366" x2="260" y2="366" stroke="#0f1620" stroke-width="1.6"/><polygon points="150,343 134,366 166,366" fill="#d9cdb8" stroke="#0f1620" stroke-width="1.4" stroke-linejoin="round"/><rect x="62" y="336" width="176" height="7" rx="2" fill="#8a6d4b" stroke="#0f1620" stroke-width="1.3"/><rect x="73" y="329" width="6" height="7" rx="0" fill="#8a6d4b" stroke="#0f1620" stroke-width="1.1"/><rect x="221" y="329" width="6" height="7" rx="0" fill="#8a6d4b" stroke="#0f1620" stroke-width="1.1"/><rect x="18" y="324" width="116" height="5" rx="2" fill="#b9c1c9" stroke="#0f1620" stroke-width="1.3"/><rect x="166" y="324" width="116" height="5" rx="2" fill="#b9c1c9" stroke="#0f1620" stroke-width="1.3"/><path d="M63,324 v-26 q0,-7 7,-8 h10 q7,1 7,8 v26 Z" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.3"/><path d="M71,290 l2,-6 h4 l2,6" fill="#e8d3a9" stroke="#0f1620" stroke-width="1.2" stroke-linejoin="round"/><text x="75" y="313" font-size="16" font-style="italic" text-anchor="middle" fill="#0f1620">x</text><rect x="192" y="309" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="199.5" y="321.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="208" y="309" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="215.5" y="321.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="224" y="309" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="231.5" y="321.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><rect x="240" y="309" width="15" height="15" rx="2" fill="#5c6670" stroke="#0f1620" stroke-width="1.1"/><text x="247.5" y="321.6" font-size="14.3" text-anchor="middle" fill="#f3eee4">1</text><text x="150" y="387" font-size="17" text-anchor="middle" fill="#0f1620"><tspan font-style="italic">x</tspan> = 4</text></svg>
:::

Vilken operation vi ska göra beror på vilket räknesätt vi vill få bort.

::: formel "Ekvationslösningens grunder"
**Addition:** En term som adderas får vi bort genom att *subtrahera* den från
båda led.

$$
x + 36 = 53
\qquad
x + 36 \mathbin{\mathbf{-}} \mathbf{36} = 53 \mathbin{\mathbf{-}} \mathbf{36}
\qquad
x = 17
$$

**Subtraktion:** En term som subtraheras får vi bort genom att *addera* den till
båda led.

$$
x - 24 = 72
\qquad
x - 24 \mathbin{\mathbf{+}} \mathbf{24} = 72 \mathbin{\mathbf{+}} \mathbf{24}
\qquad
x = 96
$$

**Multiplikation:** En faktor som multipliceras får vi bort genom att *dividera*
båda led med den.

$$
7x = 84
\qquad
\frac{7x}{\mathbf{7}} = \frac{84}{\mathbf{7}}
\qquad
x = 12
$$

**Division:** En nämnare får vi bort genom att *multiplicera* båda led med den.

$$
\frac{x}{13} = 6
\qquad
\frac{x}{13} \mathbin{\boldsymbol{\cdot}} \mathbf{13} = 6 \mathbin{\boldsymbol{\cdot}} \mathbf{13}
\qquad
x = 78
$$
:::

Ofta behövs flera steg. Då tar vi i regel bort termerna först, och sedan
faktorn eller nämnaren som hör till $x$.

När ekvationen är löst kan vi alltid **kontrollera** svaret genom att sätta in
det i den ursprungliga ekvationen och se att båda leden blir lika. Kontrollen
är inte samma sak som **prövning**, som betyder att man testar sig fram till en
lösning. **VIKTIGT! Prövning är inte tillåtet vid ekvationslösning!**

::: exempel "Exempel 1 — Lös ekvationerna (Grund)"
hjälpmedel: utan
**Lös<br>a)&nbsp;$4x + 7 = 35$&emsp;&emsp;b)&nbsp;$\dfrac{7x}{6} - 15 = -11$**

::: handskrift
typ: ekvgrund
:::

::: textlosning
**a)** Vi subtraherar först 7 från båda led:

$$
4x + 7 \mathbin{\mathbf{-}} \mathbf{7} = 35 \mathbin{\mathbf{-}} \mathbf{7}
$$

$$
4x = 28
$$

Därefter dividerar vi med 4 i båda led:

$$
\frac{4x}{\mathbf{4}} = \frac{28}{\mathbf{4}}
$$

$$
x = 7
$$

**Kontroll:** Vi kontrollerar att $x = 7$ är en lösning till ekvationen
genom att byta ut $x$ mot 7 i den ursprungliga ekvationen $4x + 7 = 35$:

$$
\mathrm{VL} = 4 \cdot 7 + 7 = 28 + 7 = 35
$$

$$
\mathrm{HL} = 35
$$

$\mathrm{VL} = \mathrm{HL}$ ⟹ Stämmer!

**Svar:** $x = 7$

**b)** Vi adderar först 15 till båda led:

$$
\frac{7x}{6} - 15 \mathbin{\mathbf{+}} \mathbf{15} = -11 \mathbin{\mathbf{+}} \mathbf{15}
$$

$$
\frac{7x}{6} = 4
$$

Därefter multiplicerar vi med 6 i båda led:

$$
\frac{7x}{6} \mathbin{\boldsymbol{\cdot}} \mathbf{6} = 4 \mathbin{\boldsymbol{\cdot}} \mathbf{6}
$$

$$
7x = 24
$$

Till sist dividerar vi med 7 i båda led:

$$
\frac{7x}{\mathbf{7}} = \frac{24}{\mathbf{7}}
$$

$$
x = \frac{24}{7}
$$

**Svar:** $x = \dfrac{24}{7}$ (avrunda inte!)
:::
:::

::: härledning "OBS — Avrunda eller inte?"
I **ren matematik**, när uppgiften bara är en ekvation som ska lösas,
avrundar vi **aldrig**. Svaret lämnas exakt, som $x = \dfrac{24}{7}$ i
exempel 1 b). Ett avrundat tal är inte längre en lösning till ekvationen:
sätter vi in $x = 3{,}4$ stämmer likheten inte exakt.

I en **tillämpning**, när ekvationen beskriver en verklig situation (ett
pris, en sträcka, ett antal personer), avrundar vi nästan **alltid**.
Svaret ska vara ett tal som går att använda, till exempel 3,43 kr eller
24 personer, och hur många decimaler som är rimligt avgör situationen.
:::

Två saker är lätta att missa när en ekvation löses i flera steg:

- **Minustecknet hör till faktorn.** I $-3x$ är faktorn $-3$, så vi dividerar
  båda led med $-3$. I $-x$ är faktorn $-1$.
- **Är hela ledet ett bråk** tar vi bort nämnaren först. I
  $\dfrac{x - 2}{5} = 4$ är det hela differensen $x - 2$ som divideras med 5.

::: exempel "Exempel 2 — Negativ faktor och bråk (Mellan)"
hjälpmedel: utan
**Lös ekvationerna<br>a)&nbsp;$5 - 3x = 17$&emsp;&emsp;b)&nbsp;$\dfrac{x - 2}{5} = 4$**

::: handskrift
typ: ekvordning
:::

::: textlosning
**a)** Termen 5 adderas, även om den står först. Vi subtraherar därför 5 från
båda led:

$$
5 - 3x \mathbin{\mathbf{-}} \mathbf{5} = 17 \mathbin{\mathbf{-}} \mathbf{5}
$$

$$
-3x = 12
$$

Faktorn framför $x$ är $-3$. Vi dividerar båda led med $-3$:

$$
\frac{-3x}{\mathbf{-3}} = \frac{12}{\mathbf{-3}}
$$

$$
x = -4
$$

**Svar:** $x = -4$

**b)** Hela differensen $x - 2$ divideras med 5. Vi multiplicerar därför först
båda led med 5:

$$
\frac{x - 2}{5} \mathbin{\boldsymbol{\cdot}} \mathbf{5} = 4 \mathbin{\boldsymbol{\cdot}} \mathbf{5}
$$

$$
x - 2 = 20
$$

Därefter adderar vi 2 till båda led:

$$
x - 2 \mathbin{\mathbf{+}} \mathbf{2} = 20 \mathbin{\mathbf{+}} \mathbf{2}
$$

$$
x = 22
$$

**Svar:** $x = 22$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Vad en ekvation är"
- Två uttryck som ska vara **lika**: vänsterledet (VL) och högerledet (HL).
- Att lösa den betyder att få variabeln **ensam** på ena sidan. Lösningen
  kallas också **rot**.
- **Förstagradsekvation**: högsta variabelexponenten är 1, som
  $3x + 2 = 23$. **Andragradsekvation**: högsta exponenten är 2, som
  $x^2 - 5x + 4 = 0$.
:::

::: sampunkt "Grundprincipen"
- En ekvation är som en våg i jämvikt: **det du gör i det ena ledet måste du
  göra i det andra.**
- Ta i regel bort termerna först och faktorn eller nämnaren sedan.
- Är hela ledet ett bråk, som $\dfrac{x - 2}{5} = 4$, tar du bort nämnaren
  först.
- Minustecknet hör till faktorn: $-3x = 12$ divideras med $-3$.
:::

::: sampunkt "De fyra operationerna"
- Term som **adderas**: subtrahera den från båda led.
- Term som **subtraheras**: addera den till båda led.
- Faktor som **multipliceras**: dividera båda led med den.
- Nämnare som **divideras**: multiplicera båda led med den.
:::

::: sampunkt "Kontroll och regler"
- Sätt in ditt svar i den **ursprungliga** ekvationen och kontrollera.
- **Prövning, alltså att testa sig fram, är inte tillåtet** som
  lösningsmetod.
- I ren matematik avrundas svaret **aldrig**, lämna det som ett bråk:
  $x = \dfrac{24}{7}$. I en tillämpning på verkligheten avrundas det
  nästan alltid.
:::
:::
