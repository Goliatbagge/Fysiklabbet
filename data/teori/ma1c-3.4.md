---
id: ma1c-3.4
title: Sparande och ränteberäkningar
course: Matematik nivå 1c
chapter: Procentuella förändringar
chapterNumber: 3
section: '3.4'
---

# Sparande och ränteberäkningar

När du sätter in pengar på ett konto lånar du ut dina pengar till banken
(som i sin tur lånar ut dina pengar till andra och tjänar på
mellanskillnaden). Som betalning för lånet kan
banken betala dig en viss avgift som kallas **ränta**. Räntan anges i kronor eller i
procent av det som du har på kontot. **Årsräntan** anger med hur många procent beloppet på kontot
växer varje år. Står det bara ”ränta” i en uppgift menas *årsräntan*. Beloppet som finns på kontot kallas **behållning**.

Om vi snabbt vill ta reda på behållningen på ett konto varje år kan vi
använda ett **kalkylblad**, till exempel Google Kalkylark eller Microsoft Excel.

Ett kalkylblad byggs upp av rutor som kallas **celler**. Varje cell har
ett namn som består av en bokstav och ett tal. Varje cell som ligger i
kolumn A börjar med bokstaven A och varje cell som ligger på rad 1 slutar
på talet 1. Cellen i kolumn A på rad 1 heter alltså A1. Cellen i kolumn C
på rad 5 heter C5.

::: figur
<svg viewBox="0 1 248 229" width="337" height="311" font-family="Poppins, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ett kalkylblad med kolumnerna A till C och raderna 1 till 5. Varje cell har sitt namn utskrivet. Kolumn C och rad 5 är markerade, och cellen där de möts heter C5.">
  <rect x="52" y="32" width="194" height="168" fill="#ffffff"/>
  <rect x="52" y="32" width="194" height="28" fill="#f1f3f4"/>
  <rect x="52" y="32" width="26" height="168" fill="#f1f3f4"/>
  <rect x="190" y="60" width="56" height="140" fill="#1a73e8" fill-opacity="0.12"/>
  <rect x="78" y="172" width="168" height="28" fill="#e37400" fill-opacity="0.14"/>
  <rect x="190" y="32" width="56" height="28" fill="#d3e3fd"/>
  <rect x="52" y="172" width="26" height="28" fill="#fde3c4"/>
  <line x1="52" y1="32" x2="52" y2="200" stroke="#b6b9bc" stroke-width="1"/>
  <line x1="78" y1="32" x2="78" y2="200" stroke="#b6b9bc" stroke-width="1"/>
  <line x1="134" y1="32" x2="134" y2="200" stroke="#b6b9bc" stroke-width="1"/>
  <line x1="190" y1="32" x2="190" y2="200" stroke="#b6b9bc" stroke-width="1"/>
  <line x1="246" y1="32" x2="246" y2="200" stroke="#b6b9bc" stroke-width="1"/>
  <line x1="52" y1="32" x2="246" y2="32" stroke="#b6b9bc" stroke-width="1"/>
  <line x1="52" y1="60" x2="246" y2="60" stroke="#b6b9bc" stroke-width="1"/>
  <line x1="52" y1="88" x2="246" y2="88" stroke="#b6b9bc" stroke-width="1"/>
  <line x1="52" y1="116" x2="246" y2="116" stroke="#b6b9bc" stroke-width="1"/>
  <line x1="52" y1="144" x2="246" y2="144" stroke="#b6b9bc" stroke-width="1"/>
  <line x1="52" y1="172" x2="246" y2="172" stroke="#b6b9bc" stroke-width="1"/>
  <line x1="52" y1="200" x2="246" y2="200" stroke="#b6b9bc" stroke-width="1"/>
  <text x="106" y="51" font-size="14" text-anchor="middle" fill="#5f6368">A</text>
  <text x="106" y="79" font-size="14" text-anchor="middle" fill="#5f6368">A1</text>
  <text x="106" y="107" font-size="14" text-anchor="middle" fill="#5f6368">A2</text>
  <text x="106" y="135" font-size="14" text-anchor="middle" fill="#5f6368">A3</text>
  <text x="106" y="163" font-size="14" text-anchor="middle" fill="#5f6368">A4</text>
  <text x="106" y="191" font-size="14" text-anchor="middle" fill="#5f6368">A5</text>
  <text x="162" y="51" font-size="14" text-anchor="middle" fill="#5f6368">B</text>
  <text x="162" y="79" font-size="14" text-anchor="middle" fill="#5f6368">B1</text>
  <text x="162" y="107" font-size="14" text-anchor="middle" fill="#5f6368">B2</text>
  <text x="162" y="135" font-size="14" text-anchor="middle" fill="#5f6368">B3</text>
  <text x="162" y="163" font-size="14" text-anchor="middle" fill="#5f6368">B4</text>
  <text x="162" y="191" font-size="14" text-anchor="middle" fill="#5f6368">B5</text>
  <text x="218" y="51" font-size="14" text-anchor="middle" fill="#0b57d0" font-weight="700">C</text>
  <text x="218" y="79" font-size="14" text-anchor="middle" fill="#5f6368">C1</text>
  <text x="218" y="107" font-size="14" text-anchor="middle" fill="#5f6368">C2</text>
  <text x="218" y="135" font-size="14" text-anchor="middle" fill="#5f6368">C3</text>
  <text x="218" y="163" font-size="14" text-anchor="middle" fill="#5f6368">C4</text>
  <text x="218" y="191" font-size="14" text-anchor="middle" fill="currentColor" font-weight="700">C5</text>
  <text x="65" y="79" font-size="14" text-anchor="middle" fill="#5f6368">1</text>
  <text x="65" y="107" font-size="14" text-anchor="middle" fill="#5f6368">2</text>
  <text x="65" y="135" font-size="14" text-anchor="middle" fill="#5f6368">3</text>
  <text x="65" y="163" font-size="14" text-anchor="middle" fill="#5f6368">4</text>
  <text x="65" y="191" font-size="14" text-anchor="middle" fill="#a14f00" font-weight="700">5</text>
  <rect x="190" y="172" width="56" height="28" fill="none" stroke="#1a73e8" stroke-width="2.5"/>
  <line x1="218" y1="19" x2="218" y2="31" stroke="currentColor" stroke-width="1.2"/>
  <text x="246" y="14" font-size="14" text-anchor="end" fill="currentColor">Kolumn C</text>
  <line x1="44" y1="186" x2="51" y2="186" stroke="currentColor" stroke-width="1.2"/>
  <text x="41" y="191" font-size="14" text-anchor="end" fill="currentColor">Rad 5</text>
  <line x1="218" y1="202" x2="218" y2="211" stroke="currentColor" stroke-width="1.2"/>
  <text x="246" y="225" font-size="14" text-anchor="end" fill="currentColor">Cellen C5</text>
</svg>

Kolumnerna betecknas med bokstäver och raderna med tal. Cellen där kolumn C och rad 5 möts heter C5.
:::

Om vi ska skriva in beräkningar i en cell inleds formeln i cellen alltid
med ett likhetstecken, =.

::: exempel "Exempel 1 — Sparkonto i kalkylblad (Mellan)"
hjälpmedel: kalkylblad
**Du sätter in pengar på ett konto. Använd ett kalkylark och beräkna
behållningen på kontot varje år till och med år 8 om du<br>
a) sätter in 30 000 kr med räntan 3,5 %<br>
b) sätter in 40 000 kr med räntan 3,5 %<br>
c) sätter in 40 000 kr med räntan 4,5 %**

::: textlosning
**a)** Vi öppnar ett kalkylark och gör beräkningen i tre steg. Klicka
fram stegen ett i taget i kalkylbladet nedan. Under bladet förklaras vad som händer i varje steg.

::: minisim
typ: kalkylblad
:::

**Svar:** Behållningen varje år står i kolumn B i kalkylbladet. Efter
8 år är den 39 504,27 kr.

**b)** Vi utgår från kalkylbladet i a) och klickar fram stegen.

::: minisim
typ: kalkylblad
scen: sparkonto-b
:::

**Svar:** Efter 8 år är behållningen 52 672,36 kr.

**c)** Vi utgår från kalkylbladet i b) och klickar fram stegen.

::: minisim
typ: kalkylblad
scen: sparkonto-c
:::

**Svar:** Efter 8 år är behållningen 56 884,02 kr.
:::
:::

Kalkylbladet visar behållningen varje år. Vill vi bara veta behållningen
efter det sista året räcker det med en enda beräkning. I a) multipliceras
30 000 kr med förändringsfaktorn 1,035 en gång per år, alltså åtta gånger:

$$
30\,000 \cdot 1{,}035^{8} = 39\,504{,}27\ \mathrm{kr}
$$

## Spara lite varje år

Den som sätter in pengar varje år får ränta olika länge på de olika
insättningarna. Figuren visar vad som händer när 5 000 kr sätts in i slutet
av varje år och räntan är 2,8 %.

::: figur
<svg viewBox="1 1 254 282" width="345" height="383" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre insättningar på 5 000 kronor i slutet av år 1, 2 och 3, med 2,8 procents ränta. Den första växer två gånger till 5 283,92 kronor, den andra en gång till 5 140 kronor och den tredje växer inte alls. Behållningen är 5 000 kronor efter år 1, 10 140 kronor efter år 2 och 15 423,92 kronor efter år 3."><text x="145" y="14" font-size="14" text-anchor="middle" fill="#1f2530">Insättning</text><text x="72" y="33" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="145" y="33" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="218" y="33" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="4" y="60" font-size="14" fill="#1f2530">År 1</text><rect x="38" y="42" width="68" height="26" rx="4" fill="#e8f0fe" stroke="#1d5fa8" stroke-width="1.4"/><text x="72" y="60" font-size="14" text-anchor="middle" fill="#1f2530">5&#160;000</text><line x1="72" y1="71" x2="72" y2="90" stroke="#1f2530" stroke-width="1.4"/><polygon points="72,97 68,89 76,89" fill="#1f2530"/><text x="80" y="88" font-size="14" fill="#1f2530">·&#160;1,028</text><text x="4" y="118" font-size="14" fill="#1f2530">År 2</text><rect x="38" y="100" width="68" height="26" rx="4" fill="#ffffff" stroke="#1d5fa8" stroke-width="1.4"/><text x="72" y="118" font-size="14" text-anchor="middle" fill="#1f2530">5&#160;140</text><line x1="72" y1="129" x2="72" y2="148" stroke="#1f2530" stroke-width="1.4"/><polygon points="72,155 68,147 76,147" fill="#1f2530"/><text x="80" y="146" font-size="14" fill="#1f2530">·&#160;1,028</text><rect x="111" y="100" width="68" height="26" rx="4" fill="#e8f0fe" stroke="#1d5fa8" stroke-width="1.4"/><text x="145" y="118" font-size="14" text-anchor="middle" fill="#1f2530">5&#160;000</text><line x1="145" y1="129" x2="145" y2="148" stroke="#1f2530" stroke-width="1.4"/><polygon points="145,155 141,147 149,147" fill="#1f2530"/><text x="153" y="146" font-size="14" fill="#1f2530">·&#160;1,028</text><text x="4" y="176" font-size="14" fill="#1f2530">År 3</text><rect x="38" y="158" width="68" height="26" rx="4" fill="#ffffff" stroke="#1d5fa8" stroke-width="1.4"/><text x="72" y="176" font-size="14" text-anchor="middle" fill="#1f2530">5&#160;283,92</text><rect x="111" y="158" width="68" height="26" rx="4" fill="#ffffff" stroke="#1d5fa8" stroke-width="1.4"/><text x="145" y="176" font-size="14" text-anchor="middle" fill="#1f2530">5&#160;140</text><rect x="184" y="158" width="68" height="26" rx="4" fill="#e8f0fe" stroke="#1d5fa8" stroke-width="1.4"/><text x="218" y="176" font-size="14" text-anchor="middle" fill="#1f2530">5&#160;000</text><line x1="4" y1="196" x2="252" y2="196" stroke="#1f2530" stroke-width="1.2"/><text x="4" y="215" font-size="14" font-weight="700" fill="#1f2530">Behållning i slutet av året</text><text x="4" y="236" font-size="14" fill="#1f2530">År 1</text><text x="252" y="236" font-size="14" text-anchor="end" font-weight="700" fill="#1f2530">5&#160;000&#160;kr</text><text x="4" y="256" font-size="14" fill="#1f2530">År 2</text><text x="252" y="256" font-size="14" text-anchor="end" font-weight="700" fill="#1f2530">10&#160;140&#160;kr</text><text x="4" y="276" font-size="14" fill="#1f2530">År 3</text><text x="252" y="276" font-size="14" text-anchor="end" font-weight="700" fill="#1f2530">15&#160;423,92&#160;kr</text></svg>

Den första insättningen har efter tre år hunnit växa två gånger. Den tredje har just gjorts och har inte fått någon ränta.
:::

Behållningen efter tre år går att räkna ut på två sätt. Vi kan lägga ihop
vad varje insättning är värd:

$$
5\,283{,}92 + 5\,140 + 5\,000 = 15\,423{,}92\ \mathrm{kr}
$$

Vi kan också utgå från förra årets behållning, multiplicera med
förändringsfaktorn och lägga till den nya insättningen:

$$
10\,140 \cdot 1{,}028 + 5\,000 = 15\,423{,}92\ \mathrm{kr}
$$

Det andra sättet passar bäst i ett kalkylblad, eftersom varje rad räknas ut
ur raden ovanför.

::: exempel "Exempel 2 — Årligt sparande (Mellan)"
hjälpmedel: kalkylblad
**Du sätter in 5 000 kr i slutet av varje år på ett konto med 2,8 %
ränta. Vad är behållningen på kontot direkt efter 10:e insättningen?**

::: textlosning
Vi öppnar ett kalkylark och gör beräkningen i tre steg. Klicka fram
stegen ett i taget i kalkylbladet nedan. Under bladet förklaras vad som händer i varje steg.

::: minisim
typ: kalkylblad
scen: arligt
:::

**Svar:** 56 794,24 kr
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Begreppen"
- **Ränta**: hur mycket pengarna växer.
- **Årsränta**: räntan per år. Står det bara ”ränta” menas **årsränta**.
- **Behållning**: beloppet som finns på kontot.
:::

::: sampunkt "Ett insatt belopp som växer"
- Använd förändringsfaktorn upphöjd till antalet år:
  $\text{behållning} = K \cdot \mathit{ff}^{\,n}$.
- $30\,000$ kr med 3,5 % ränta i 8 år blir
  $30\,000 \cdot 1{,}035^{8}$.
:::

::: sampunkt "Årligt sparande"
- Sätts ett belopp in **varje** år växer varje insättning olika länge.
- Den första insättningen hinner växa flest år, den sista ingen tid alls.
- I ett kalkylblad: förra behållningen gånger förändringsfaktorn, plus
  den nya insättningen.
:::

::: sampunkt "Kalkylblad"
- Ett kalkylblad byggs av **celler**, namngivna med kolumnbokstav och
  radnummer: A1, C5.
- En formel i en cell inleds **alltid med likhetstecken**.
- Skriv formeln en gång och dra nedåt. Dollartecken låser en cell som alla
  rader ska använda: `$B$12`.
:::
:::
