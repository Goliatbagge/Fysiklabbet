---
id: ma1a-8.5
title: 'Undersökningar: urval, felkällor, felmarginal och signifikans'
course: Matematik nivå 1a
chapter: Sannolikhet och statistik
chapterNumber: 8
section: '8.5'
---

# Undersökningar: urval, felkällor, felmarginal och signifikans

Hur nöjda är kunderna? Hur många detaljer i en leverans är felaktiga? Ofta går det inte
att fråga eller kontrollera alla. Då undersöker man några få. Här lär vi oss hur en
sådan undersökning görs och hur säkert resultatet är.

## Population och stickprov

Hela den grupp man vill veta något om kallas **populationen**. Det kan vara alla
invånare i en kommun, men också alla detaljer i en leverans. I en
**totalundersökning** undersöker man hela populationen.

Det är billigare och går snabbare att undersöka en del av populationen. Den delen
kallas ett **stickprov**. Figuren nedan visar ett stickprov på en skola:

::: figur
<svg viewBox="0 0 300 238" width="405" height="321" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="120 små figurer visar alla elever på en skola. 12 av dem, spridda över hela gruppen, är markerade och är stickprovet.">
<circle cx="12" cy="12" r="3.7" fill="#9aa7b8"/><path d="M6.6 25 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="31.7" cy="12" r="3.7" fill="#9aa7b8"/><path d="M26.3 25 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="51.4" cy="12" r="3.7" fill="#9aa7b8"/><path d="M46 25 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="71.1" cy="12" r="3.7" fill="#c2571a"/><path d="M65.7 25 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#c2571a"/>
<circle cx="90.8" cy="12" r="3.7" fill="#9aa7b8"/><path d="M85.4 25 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="110.5" cy="12" r="3.7" fill="#9aa7b8"/><path d="M105.1 25 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="130.2" cy="12" r="3.7" fill="#9aa7b8"/><path d="M124.8 25 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="149.9" cy="12" r="3.7" fill="#9aa7b8"/><path d="M144.5 25 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="169.6" cy="12" r="3.7" fill="#9aa7b8"/><path d="M164.2 25 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="189.3" cy="12" r="3.7" fill="#9aa7b8"/><path d="M183.9 25 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="209" cy="12" r="3.7" fill="#9aa7b8"/><path d="M203.6 25 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="228.7" cy="12" r="3.7" fill="#9aa7b8"/><path d="M223.3 25 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="248.4" cy="12" r="3.7" fill="#9aa7b8"/><path d="M243 25 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="268.1" cy="12" r="3.7" fill="#9aa7b8"/><path d="M262.7 25 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="287.8" cy="12" r="3.7" fill="#9aa7b8"/><path d="M282.4 25 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="12" cy="34" r="3.7" fill="#9aa7b8"/><path d="M6.6 47 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="31.7" cy="34" r="3.7" fill="#9aa7b8"/><path d="M26.3 47 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="51.4" cy="34" r="3.7" fill="#c2571a"/><path d="M46 47 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#c2571a"/>
<circle cx="71.1" cy="34" r="3.7" fill="#9aa7b8"/><path d="M65.7 47 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="90.8" cy="34" r="3.7" fill="#9aa7b8"/><path d="M85.4 47 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="110.5" cy="34" r="3.7" fill="#9aa7b8"/><path d="M105.1 47 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="130.2" cy="34" r="3.7" fill="#9aa7b8"/><path d="M124.8 47 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="149.9" cy="34" r="3.7" fill="#9aa7b8"/><path d="M144.5 47 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="169.6" cy="34" r="3.7" fill="#9aa7b8"/><path d="M164.2 47 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="189.3" cy="34" r="3.7" fill="#c2571a"/><path d="M183.9 47 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#c2571a"/>
<circle cx="209" cy="34" r="3.7" fill="#9aa7b8"/><path d="M203.6 47 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="228.7" cy="34" r="3.7" fill="#9aa7b8"/><path d="M223.3 47 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="248.4" cy="34" r="3.7" fill="#9aa7b8"/><path d="M243 47 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="268.1" cy="34" r="3.7" fill="#9aa7b8"/><path d="M262.7 47 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="287.8" cy="34" r="3.7" fill="#9aa7b8"/><path d="M282.4 47 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="12" cy="56" r="3.7" fill="#9aa7b8"/><path d="M6.6 69 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="31.7" cy="56" r="3.7" fill="#9aa7b8"/><path d="M26.3 69 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="51.4" cy="56" r="3.7" fill="#9aa7b8"/><path d="M46 69 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="71.1" cy="56" r="3.7" fill="#9aa7b8"/><path d="M65.7 69 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="90.8" cy="56" r="3.7" fill="#9aa7b8"/><path d="M85.4 69 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="110.5" cy="56" r="3.7" fill="#9aa7b8"/><path d="M105.1 69 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="130.2" cy="56" r="3.7" fill="#9aa7b8"/><path d="M124.8 69 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="149.9" cy="56" r="3.7" fill="#9aa7b8"/><path d="M144.5 69 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="169.6" cy="56" r="3.7" fill="#c2571a"/><path d="M164.2 69 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#c2571a"/>
<circle cx="189.3" cy="56" r="3.7" fill="#9aa7b8"/><path d="M183.9 69 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="209" cy="56" r="3.7" fill="#9aa7b8"/><path d="M203.6 69 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="228.7" cy="56" r="3.7" fill="#c2571a"/><path d="M223.3 69 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#c2571a"/>
<circle cx="248.4" cy="56" r="3.7" fill="#9aa7b8"/><path d="M243 69 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="268.1" cy="56" r="3.7" fill="#9aa7b8"/><path d="M262.7 69 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="287.8" cy="56" r="3.7" fill="#9aa7b8"/><path d="M282.4 69 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="12" cy="78" r="3.7" fill="#9aa7b8"/><path d="M6.6 91 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="31.7" cy="78" r="3.7" fill="#9aa7b8"/><path d="M26.3 91 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="51.4" cy="78" r="3.7" fill="#9aa7b8"/><path d="M46 91 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="71.1" cy="78" r="3.7" fill="#9aa7b8"/><path d="M65.7 91 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="90.8" cy="78" r="3.7" fill="#9aa7b8"/><path d="M85.4 91 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="110.5" cy="78" r="3.7" fill="#9aa7b8"/><path d="M105.1 91 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="130.2" cy="78" r="3.7" fill="#9aa7b8"/><path d="M124.8 91 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="149.9" cy="78" r="3.7" fill="#9aa7b8"/><path d="M144.5 91 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="169.6" cy="78" r="3.7" fill="#9aa7b8"/><path d="M164.2 91 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="189.3" cy="78" r="3.7" fill="#9aa7b8"/><path d="M183.9 91 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="209" cy="78" r="3.7" fill="#9aa7b8"/><path d="M203.6 91 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="228.7" cy="78" r="3.7" fill="#c2571a"/><path d="M223.3 91 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#c2571a"/>
<circle cx="248.4" cy="78" r="3.7" fill="#9aa7b8"/><path d="M243 91 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="268.1" cy="78" r="3.7" fill="#9aa7b8"/><path d="M262.7 91 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="287.8" cy="78" r="3.7" fill="#9aa7b8"/><path d="M282.4 91 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="12" cy="100" r="3.7" fill="#9aa7b8"/><path d="M6.6 113 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="31.7" cy="100" r="3.7" fill="#9aa7b8"/><path d="M26.3 113 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="51.4" cy="100" r="3.7" fill="#9aa7b8"/><path d="M46 113 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="71.1" cy="100" r="3.7" fill="#c2571a"/><path d="M65.7 113 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#c2571a"/>
<circle cx="90.8" cy="100" r="3.7" fill="#9aa7b8"/><path d="M85.4 113 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="110.5" cy="100" r="3.7" fill="#9aa7b8"/><path d="M105.1 113 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="130.2" cy="100" r="3.7" fill="#9aa7b8"/><path d="M124.8 113 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="149.9" cy="100" r="3.7" fill="#9aa7b8"/><path d="M144.5 113 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="169.6" cy="100" r="3.7" fill="#9aa7b8"/><path d="M164.2 113 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="189.3" cy="100" r="3.7" fill="#9aa7b8"/><path d="M183.9 113 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="209" cy="100" r="3.7" fill="#c2571a"/><path d="M203.6 113 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#c2571a"/>
<circle cx="228.7" cy="100" r="3.7" fill="#9aa7b8"/><path d="M223.3 113 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="248.4" cy="100" r="3.7" fill="#9aa7b8"/><path d="M243 113 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="268.1" cy="100" r="3.7" fill="#9aa7b8"/><path d="M262.7 113 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="287.8" cy="100" r="3.7" fill="#9aa7b8"/><path d="M282.4 113 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="12" cy="122" r="3.7" fill="#9aa7b8"/><path d="M6.6 135 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="31.7" cy="122" r="3.7" fill="#9aa7b8"/><path d="M26.3 135 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="51.4" cy="122" r="3.7" fill="#9aa7b8"/><path d="M46 135 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="71.1" cy="122" r="3.7" fill="#9aa7b8"/><path d="M65.7 135 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="90.8" cy="122" r="3.7" fill="#9aa7b8"/><path d="M85.4 135 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="110.5" cy="122" r="3.7" fill="#9aa7b8"/><path d="M105.1 135 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="130.2" cy="122" r="3.7" fill="#9aa7b8"/><path d="M124.8 135 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="149.9" cy="122" r="3.7" fill="#9aa7b8"/><path d="M144.5 135 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="169.6" cy="122" r="3.7" fill="#9aa7b8"/><path d="M164.2 135 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="189.3" cy="122" r="3.7" fill="#9aa7b8"/><path d="M183.9 135 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="209" cy="122" r="3.7" fill="#c2571a"/><path d="M203.6 135 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#c2571a"/>
<circle cx="228.7" cy="122" r="3.7" fill="#9aa7b8"/><path d="M223.3 135 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="248.4" cy="122" r="3.7" fill="#9aa7b8"/><path d="M243 135 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="268.1" cy="122" r="3.7" fill="#9aa7b8"/><path d="M262.7 135 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="287.8" cy="122" r="3.7" fill="#9aa7b8"/><path d="M282.4 135 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="12" cy="144" r="3.7" fill="#9aa7b8"/><path d="M6.6 157 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="31.7" cy="144" r="3.7" fill="#9aa7b8"/><path d="M26.3 157 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="51.4" cy="144" r="3.7" fill="#c2571a"/><path d="M46 157 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#c2571a"/>
<circle cx="71.1" cy="144" r="3.7" fill="#9aa7b8"/><path d="M65.7 157 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="90.8" cy="144" r="3.7" fill="#9aa7b8"/><path d="M85.4 157 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="110.5" cy="144" r="3.7" fill="#9aa7b8"/><path d="M105.1 157 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="130.2" cy="144" r="3.7" fill="#9aa7b8"/><path d="M124.8 157 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="149.9" cy="144" r="3.7" fill="#9aa7b8"/><path d="M144.5 157 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="169.6" cy="144" r="3.7" fill="#9aa7b8"/><path d="M164.2 157 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="189.3" cy="144" r="3.7" fill="#9aa7b8"/><path d="M183.9 157 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="209" cy="144" r="3.7" fill="#9aa7b8"/><path d="M203.6 157 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="228.7" cy="144" r="3.7" fill="#9aa7b8"/><path d="M223.3 157 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="248.4" cy="144" r="3.7" fill="#9aa7b8"/><path d="M243 157 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="268.1" cy="144" r="3.7" fill="#9aa7b8"/><path d="M262.7 157 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="287.8" cy="144" r="3.7" fill="#c2571a"/><path d="M282.4 157 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#c2571a"/>
<circle cx="12" cy="166" r="3.7" fill="#9aa7b8"/><path d="M6.6 179 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="31.7" cy="166" r="3.7" fill="#9aa7b8"/><path d="M26.3 179 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="51.4" cy="166" r="3.7" fill="#9aa7b8"/><path d="M46 179 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="71.1" cy="166" r="3.7" fill="#9aa7b8"/><path d="M65.7 179 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="90.8" cy="166" r="3.7" fill="#9aa7b8"/><path d="M85.4 179 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="110.5" cy="166" r="3.7" fill="#9aa7b8"/><path d="M105.1 179 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="130.2" cy="166" r="3.7" fill="#9aa7b8"/><path d="M124.8 179 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="149.9" cy="166" r="3.7" fill="#9aa7b8"/><path d="M144.5 179 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="169.6" cy="166" r="3.7" fill="#c2571a"/><path d="M164.2 179 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#c2571a"/>
<circle cx="189.3" cy="166" r="3.7" fill="#9aa7b8"/><path d="M183.9 179 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="209" cy="166" r="3.7" fill="#9aa7b8"/><path d="M203.6 179 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="228.7" cy="166" r="3.7" fill="#9aa7b8"/><path d="M223.3 179 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="248.4" cy="166" r="3.7" fill="#9aa7b8"/><path d="M243 179 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="268.1" cy="166" r="3.7" fill="#9aa7b8"/><path d="M262.7 179 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="287.8" cy="166" r="3.7" fill="#9aa7b8"/><path d="M282.4 179 v-3.4 a5.4 5 0 0 1 10.8 0 v3.4 z" fill="#9aa7b8"/>
<circle cx="24" cy="202" r="6" fill="#9aa7b8"/>
<text x="36" y="207" font-size="15" text-anchor="start" fill="#1d2733">alla 120 elever: populationen</text>
<circle cx="24" cy="225" r="6" fill="#c2571a"/>
<text x="36" y="230" font-size="15" text-anchor="start" fill="#1d2733">12 utvalda: stickprovet</text>
</svg>

Slumpen har valt ut 12 av skolans 120 elever.
:::

Hur man väljer stickprovet kallas **urval**. Vid ett **slumpmässigt urval** har alla
samma chans att komma med. Man kan till exempel lotta. Då brukar stickprovet likna
populationen.

::: formel "Från stickprov till population"
I stickprovet på skolan cyklar 3 av 12 elever. Hur många av alla 120 elever cyklar?

1. **Räkna ut andelen i stickprovet.** $\dfrac{3}{12} = 0{,}25$
2. **Multiplicera med hela populationen.** $0{,}25 \cdot 120 = 30$

Cirka 30 elever cyklar. Det är en uppskattning.
:::

## Felkällor

Det som kan göra att resultatet blir fel kallas **felkällor**.

- **Urvalsfel**: stickprovet liknar inte populationen. Den som bara frågar folk på ett
  bibliotek får med för många som läser böcker.
- **Mätfel**: svaret eller mätvärdet blir fel. En våg kan visa fel, och en **ledande
  fråga** styr svaret. ”Visst är vår service bra?” är ledande. ”Vad tycker du om vår
  service?” är det inte.
- **Bortfall**: några svarar inte. De kanske tycker annorlunda än de som svarar.

::: formel "Räkna med bortfallet"
En enkät skickas till 200 personer. 160 svarar, och 72 av dem svarar ja.

1. **Räkna ut bortfallet.** $200 - 160 = 40$ personer svarade inte. Det är
   $\dfrac{40}{200} = 20\ \%$.
2. **Tänk att alla i bortfallet hade svarat nej.** Då hade 72 av 200 svarat ja, alltså
   $\dfrac{72}{200} = 36\ \%$.
3. **Tänk att alla i bortfallet hade svarat ja.** Då hade $72 + 40 = 112$ svarat ja,
   alltså $\dfrac{112}{200} = 56\ \%$.

Andelen ja bland alla 200 ligger någonstans från 36 % till 56 %. Ett stort bortfall gör
resultatet osäkert.
:::

::: exempel "Exempel 1 — Granska en undersökning (Grund)"
hjälpmedel: utan
**En skola vill veta vad eleverna tycker om skolmaten. Man frågar 60 elever som sitter och äter i matsalen: ”Skolmaten är väl god?”<br>a) Vilken är populationen?<br>b) Ange två felkällor i undersökningen.**

::: handskrift
typ: ma1a-felkallor
:::

::: textlosning
**a)** Skolan vill veta vad alla elever tycker, inte bara de 60 som får frågan.

**Svar:** Skolans elever

**b)** De elever som inte tycker om maten kanske inte äter i matsalen. De får inte
frågan. Stickprovet liknar alltså inte populationen, och det är ett urvalsfel.

Frågan börjar med ”Skolmaten är väl”. Den styr svaret mot ja och är en ledande fråga.

**Svar:** Urvalsfel och en ledande fråga
:::
:::

## Felmarginal

Tänk dig att 1 000 slumpvis utvalda personer får en fråga och att 45 % svarar ja. Hade
slumpen valt ut 1 000 andra personer hade det kanske blivit 44 % eller 47 %. Resultatet
är alltså lite osäkert, även om undersökningen är väl gjord.

**Felmarginalen** säger hur stor den osäkerheten är. Här är den 3,1 procentenheter. Vi
räknar 3,1 åt varje håll från 45 %, som i figuren nedan:

::: figur
<svg viewBox="0 0 300 124" width="435" height="180" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En tallinje från 40 till 50 procent. Resultatet 45 procent är markerat, och intervallet går från 41,9 till 48,1 procent, 3,1 åt varje håll.">
<rect x="70.5" y="62" width="151.9" height="10" fill="#2b5ca8" opacity="0.28"/>
<path d="M70.5 58 v18 M222.5 58 v18" stroke="#2b5ca8" stroke-width="2.2"/>
<circle cx="146.5" cy="67" r="5" fill="#2b5ca8"/>
<text x="146.5" y="46" font-size="15" text-anchor="middle" fill="#2b5ca8">45 %</text>
<text x="70.5" y="46" font-size="15" text-anchor="middle" fill="#2b5ca8">41,9 %</text>
<text x="222.5" y="46" font-size="15" text-anchor="middle" fill="#2b5ca8">48,1 %</text>
<path d="M74.5 26 H142.5 M150.5 26 H218.5" stroke="#4b5563" stroke-width="1.4"/>
<text x="108.5" y="19" font-size="15" text-anchor="middle" fill="#4b5563">3,1</text>
<text x="184.5" y="19" font-size="15" text-anchor="middle" fill="#4b5563">3,1</text>
<line x1="10" y1="94" x2="284" y2="94" stroke="#1f2530" stroke-width="1.6"/>
<polygon points="294,94 284,89.5 284,98.5" fill="#1f2530"/>
<line x1="24" y1="89" x2="24" y2="99" stroke="#1f2530" stroke-width="1.4"/>
<text x="24" y="116" font-size="14" text-anchor="middle" fill="#1d2733">40 %</text>
<line x1="146.5" y1="89" x2="146.5" y2="99" stroke="#1f2530" stroke-width="1.4"/>
<text x="146.5" y="116" font-size="14" text-anchor="middle" fill="#1d2733">45 %</text>
<line x1="269" y1="89" x2="269" y2="99" stroke="#1f2530" stroke-width="1.4"/>
<text x="269" y="116" font-size="14" text-anchor="middle" fill="#1d2733">50 %</text>
</svg>

$45 - 3{,}1 = 41{,}9$ och $45 + 3{,}1 = 48{,}1$
:::

Intervallet från 41,9 % till 48,1 % kallas ett **konfidensintervall**. Vi säger att
andelen i hela populationen ligger där med 95 % säkerhet. Det betyder att metoden ger
ett intervall som stämmer i 95 av 100 sådana undersökningar.

Hela intervallet ligger under 50 %. Därför kan vi med 95 % säkerhet säga att mindre än
hälften i populationen tycker ja. Hade 50 % legat i intervallet hade vi inte kunnat
säga det.

::: formel "Felmarginal"
$$
f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}}
$$

$f$ = felmarginal i procentenheter

$p$ = andel i procent

$n$ = antal i stickprovet

För 45 % av 1 000 personer blir det

$$
f = 1{,}96 \cdot \sqrt{\dfrac{45 \cdot 55}{1\,000}} = 1{,}96 \cdot \sqrt{2{,}475} \approx 3{,}1
$$
:::

Formeln gäller när urvalet är slumpmässigt. Den räknar bara med slumpen. Urvalsfel,
mätfel och bortfall syns inte i felmarginalen.

Ju fler som svarar, desto mindre blir felmarginalen. Tabellen visar felmarginalen när
20 % har svarat ja:

| Antal i stickprovet | Felmarginal (procentenheter) |
|:---:|:---:|
| 100 | 7,84 |
| 400 | 3,92 |
| 1 600 | 1,96 |

Fyra gånger så många svar ger hälften så stor felmarginal.

::: exempel "Exempel 2 — Hur säkert är resultatet? (Mellan)"
hjälpmedel: räknare
::: variant standard
**Kommunen frågade 400 slumpvis utvalda invånare om de vill ha fler cykelbanor. 140 svarade ja.<br>a) Hur stor andel svarade ja?<br>b) Beräkna felmarginalen. Avrunda till en decimal.<br>c) Bestäm konfidensintervallet.**

::: handskrift
typ: ma1a-felmarg
variant: standard
:::

::: textlosning
**a)** Vi delar antalet med hela stickprovet:

$$
\dfrac{140}{400} = 0{,}35 = 35\ \%
$$

**Svar:** 35 %

**b)** Formeln för felmarginalen är

$$
f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}}
$$

$$
\left[\begin{array}{l}
p = 35 \\
n = 400
\end{array}\right]
$$

Vi sätter in värdena och räknar först ut det som står under rottecknet:

$$
f = 1{,}96 \cdot \sqrt{\dfrac{35(100 - 35)}{400}} = 1{,}96 \cdot \sqrt{5{,}6875} = 4{,}6743\ldots \approx 4{,}7
$$

**Svar:** 4,7 procentenheter

**c)** Vi tar andelen minus felmarginalen och andelen plus felmarginalen:

$$
35 - 4{,}7 = 30{,}3
$$

$$
35 + 4{,}7 = 39{,}7
$$

**Svar:** Från 30,3 % till 39,7 %
:::
:::

::: variant barn
**Kommunen frågade 400 slumpvis utvalda föräldrar om sina barns fritidshem. 300 var nöjda med verksamheten.<br>a) Hur stor andel var nöjda?<br>b) Beräkna felmarginalen. Avrunda till en decimal.<br>c) Bestäm konfidensintervallet.**

::: handskrift
typ: ma1a-felmarg
variant: barn
:::

::: textlosning
**a)** Vi delar antalet med hela stickprovet:

$$
\dfrac{300}{400} = 0{,}75 = 75\ \%
$$

**Svar:** 75 %

**b)** Formeln för felmarginalen är

$$
f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}}
$$

$$
\left[\begin{array}{l}
p = 75 \\
n = 400
\end{array}\right]
$$

Vi sätter in värdena och räknar först ut det som står under rottecknet:

$$
f = 1{,}96 \cdot \sqrt{\dfrac{75(100 - 75)}{400}} = 1{,}96 \cdot \sqrt{4{,}6875} = 4{,}2435\ldots \approx 4{,}2
$$

**Svar:** 4,2 procentenheter

**c)** Vi tar andelen minus felmarginalen och andelen plus felmarginalen:

$$
75 - 4{,}2 = 70{,}8
$$

$$
75 + 4{,}2 = 79{,}2
$$

**Svar:** Från 70,8 % till 79,2 %
:::
:::

::: variant bygg
**Efter en renovering frågade bostadsbolaget 625 slumpvis utvalda hyresgäster vad de tyckte. 500 var nöjda med arbetet.<br>a) Hur stor andel var nöjda?<br>b) Beräkna felmarginalen. Avrunda till en decimal.<br>c) Bestäm konfidensintervallet.**

::: handskrift
typ: ma1a-felmarg
variant: bygg
:::

::: textlosning
**a)** Vi delar antalet med hela stickprovet:

$$
\dfrac{500}{625} = 0{,}8 = 80\ \%
$$

**Svar:** 80 %

**b)** Formeln för felmarginalen är

$$
f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}}
$$

$$
\left[\begin{array}{l}
p = 80 \\
n = 625
\end{array}\right]
$$

Vi sätter in värdena och räknar först ut det som står under rottecknet:

$$
f = 1{,}96 \cdot \sqrt{\dfrac{80(100 - 80)}{625}} = 1{,}96 \cdot \sqrt{2{,}56} = 3{,}136 \approx 3{,}1
$$

**Svar:** 3,1 procentenheter

**c)** Vi tar andelen minus felmarginalen och andelen plus felmarginalen:

$$
80 - 3{,}1 = 76{,}9
$$

$$
80 + 3{,}1 = 83{,}1
$$

**Svar:** Från 76,9 % till 83,1 %
:::
:::

::: variant el
**Ett solcellsföretag frågade 400 slumpvis utvalda kunder. 280 tyckte att de fick så mycket el som de hade räknat med.<br>a) Hur stor andel tyckte det?<br>b) Beräkna felmarginalen. Avrunda till en decimal.<br>c) Bestäm konfidensintervallet.**

::: handskrift
typ: ma1a-felmarg
variant: el
:::

::: textlosning
**a)** Vi delar antalet med hela stickprovet:

$$
\dfrac{280}{400} = 0{,}7 = 70\ \%
$$

**Svar:** 70 %

**b)** Formeln för felmarginalen är

$$
f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}}
$$

$$
\left[\begin{array}{l}
p = 70 \\
n = 400
\end{array}\right]
$$

Vi sätter in värdena och räknar först ut det som står under rottecknet:

$$
f = 1{,}96 \cdot \sqrt{\dfrac{70(100 - 70)}{400}} = 1{,}96 \cdot \sqrt{5{,}25} = 4{,}4909\ldots \approx 4{,}5
$$

**Svar:** 4,5 procentenheter

**c)** Vi tar andelen minus felmarginalen och andelen plus felmarginalen:

$$
70 - 4{,}5 = 65{,}5
$$

$$
70 + 4{,}5 = 74{,}5
$$

**Svar:** Från 65,5 % till 74,5 %
:::
:::

::: variant fordon
**En kedja av bilverkstäder frågade 400 slumpvis utvalda kunder. 320 skulle rekommendera verkstaden till en vän.<br>a) Hur stor andel skulle göra det?<br>b) Beräkna felmarginalen. Avrunda till en decimal.<br>c) Bestäm konfidensintervallet.**

::: handskrift
typ: ma1a-felmarg
variant: fordon
:::

::: textlosning
**a)** Vi delar antalet med hela stickprovet:

$$
\dfrac{320}{400} = 0{,}8 = 80\ \%
$$

**Svar:** 80 %

**b)** Formeln för felmarginalen är

$$
f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}}
$$

$$
\left[\begin{array}{l}
p = 80 \\
n = 400
\end{array}\right]
$$

Vi sätter in värdena och räknar först ut det som står under rottecknet:

$$
f = 1{,}96 \cdot \sqrt{\dfrac{80(100 - 80)}{400}} = 1{,}96 \cdot \sqrt{4} = 3{,}92 \approx 3{,}9
$$

**Svar:** 3,9 procentenheter

**c)** Vi tar andelen minus felmarginalen och andelen plus felmarginalen:

$$
80 - 3{,}9 = 76{,}1
$$

$$
80 + 3{,}9 = 83{,}9
$$

**Svar:** Från 76,1 % till 83,9 %
:::
:::

::: variant frisor
**En kedja av salonger frågade 400 slumpvis utvalda kunder. 340 ville boka samma frisör igen.<br>a) Hur stor andel ville det?<br>b) Beräkna felmarginalen. Avrunda till en decimal.<br>c) Bestäm konfidensintervallet.**

::: handskrift
typ: ma1a-felmarg
variant: frisor
:::

::: textlosning
**a)** Vi delar antalet med hela stickprovet:

$$
\dfrac{340}{400} = 0{,}85 = 85\ \%
$$

**Svar:** 85 %

**b)** Formeln för felmarginalen är

$$
f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}}
$$

$$
\left[\begin{array}{l}
p = 85 \\
n = 400
\end{array}\right]
$$

Vi sätter in värdena och räknar först ut det som står under rottecknet:

$$
f = 1{,}96 \cdot \sqrt{\dfrac{85(100 - 85)}{400}} = 1{,}96 \cdot \sqrt{3{,}1875} = 3{,}4992\ldots \approx 3{,}5
$$

**Svar:** 3,5 procentenheter

**c)** Vi tar andelen minus felmarginalen och andelen plus felmarginalen:

$$
85 - 3{,}5 = 81{,}5
$$

$$
85 + 3{,}5 = 88{,}5
$$

**Svar:** Från 81,5 % till 88,5 %
:::
:::

::: variant handel
**En butikskedja frågade 2 500 slumpvis utvalda kunder. 1 625 hittade allt de skulle handla.<br>a) Hur stor andel hittade allt?<br>b) Beräkna felmarginalen. Avrunda till en decimal.<br>c) Bestäm konfidensintervallet.**

::: handskrift
typ: ma1a-felmarg
variant: handel
:::

::: textlosning
**a)** Vi delar antalet med hela stickprovet:

$$
\dfrac{1\,625}{2\,500} = 0{,}65 = 65\ \%
$$

**Svar:** 65 %

**b)** Formeln för felmarginalen är

$$
f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}}
$$

$$
\left[\begin{array}{l}
p = 65 \\
n = 2\,500
\end{array}\right]
$$

Vi sätter in värdena och räknar först ut det som står under rottecknet:

$$
f = 1{,}96 \cdot \sqrt{\dfrac{65(100 - 65)}{2\,500}} = 1{,}96 \cdot \sqrt{0{,}91} = 1{,}8697\ldots \approx 1{,}9
$$

**Svar:** 1,9 procentenheter

**c)** Vi tar andelen minus felmarginalen och andelen plus felmarginalen:

$$
65 - 1{,}9 = 63{,}1
$$

$$
65 + 1{,}9 = 66{,}9
$$

**Svar:** Från 63,1 % till 66,9 %
:::
:::

::: variant hotell
**En hotellkedja frågade 1 000 slumpvis utvalda gäster. 700 tyckte att sängen var skön.<br>a) Hur stor andel tyckte det?<br>b) Beräkna felmarginalen. Avrunda till en decimal.<br>c) Bestäm konfidensintervallet.**

::: handskrift
typ: ma1a-felmarg
variant: hotell
:::

::: textlosning
**a)** Vi delar antalet med hela stickprovet:

$$
\dfrac{700}{1\,000} = 0{,}7 = 70\ \%
$$

**Svar:** 70 %

**b)** Formeln för felmarginalen är

$$
f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}}
$$

$$
\left[\begin{array}{l}
p = 70 \\
n = 1\,000
\end{array}\right]
$$

Vi sätter in värdena och räknar först ut det som står under rottecknet:

$$
f = 1{,}96 \cdot \sqrt{\dfrac{70(100 - 70)}{1\,000}} = 1{,}96 \cdot \sqrt{2{,}1} = 2{,}8403\ldots \approx 2{,}8
$$

**Svar:** 2,8 procentenheter

**c)** Vi tar andelen minus felmarginalen och andelen plus felmarginalen:

$$
70 - 2{,}8 = 67{,}2
$$

$$
70 + 2{,}8 = 72{,}8
$$

**Svar:** Från 67,2 % till 72,8 %
:::
:::

::: variant industri
**Ur en stor leverans kontrollerades 400 slumpvis utvalda detaljer. 20 var felaktiga.<br>a) Hur stor andel var felaktiga?<br>b) Beräkna felmarginalen. Avrunda till en decimal.<br>c) Bestäm konfidensintervallet.**

::: handskrift
typ: ma1a-felmarg
variant: industri
:::

::: textlosning
**a)** Vi delar antalet med hela stickprovet:

$$
\dfrac{20}{400} = 0{,}05 = 5\ \%
$$

**Svar:** 5 %

**b)** Formeln för felmarginalen är

$$
f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}}
$$

$$
\left[\begin{array}{l}
p = 5 \\
n = 400
\end{array}\right]
$$

Vi sätter in värdena och räknar först ut det som står under rottecknet:

$$
f = 1{,}96 \cdot \sqrt{\dfrac{5(100 - 5)}{400}} = 1{,}96 \cdot \sqrt{1{,}1875} = 2{,}1358\ldots \approx 2{,}1
$$

**Svar:** 2,1 procentenheter

**c)** Vi tar andelen minus felmarginalen och andelen plus felmarginalen:

$$
5 - 2{,}1 = 2{,}9
$$

$$
5 + 2{,}1 = 7{,}1
$$

**Svar:** Från 2,9 % till 7,1 %
:::
:::

::: variant natur
**I ett skogsområde undersöktes 400 slumpvis utvalda granar. 96 var angripna av granbarkborre.<br>a) Hur stor andel var angripna?<br>b) Beräkna felmarginalen. Avrunda till en decimal.<br>c) Bestäm konfidensintervallet.**

::: handskrift
typ: ma1a-felmarg
variant: natur
:::

::: textlosning
**a)** Vi delar antalet med hela stickprovet:

$$
\dfrac{96}{400} = 0{,}24 = 24\ \%
$$

**Svar:** 24 %

**b)** Formeln för felmarginalen är

$$
f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}}
$$

$$
\left[\begin{array}{l}
p = 24 \\
n = 400
\end{array}\right]
$$

Vi sätter in värdena och räknar först ut det som står under rottecknet:

$$
f = 1{,}96 \cdot \sqrt{\dfrac{24(100 - 24)}{400}} = 1{,}96 \cdot \sqrt{4{,}56} = 4{,}1854\ldots \approx 4{,}2
$$

**Svar:** 4,2 procentenheter

**c)** Vi tar andelen minus felmarginalen och andelen plus felmarginalen:

$$
24 - 4{,}2 = 19{,}8
$$

$$
24 + 4{,}2 = 28{,}2
$$

**Svar:** Från 19,8 % till 28,2 %
:::
:::

::: variant restaurang
**En restaurangkedja frågade 500 slumpvis utvalda gäster. 410 trodde att de skulle komma tillbaka.<br>a) Hur stor andel trodde det?<br>b) Beräkna felmarginalen. Avrunda till en decimal.<br>c) Bestäm konfidensintervallet.**

::: handskrift
typ: ma1a-felmarg
variant: restaurang
:::

::: textlosning
**a)** Vi delar antalet med hela stickprovet:

$$
\dfrac{410}{500} = 0{,}82 = 82\ \%
$$

**Svar:** 82 %

**b)** Formeln för felmarginalen är

$$
f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}}
$$

$$
\left[\begin{array}{l}
p = 82 \\
n = 500
\end{array}\right]
$$

Vi sätter in värdena och räknar först ut det som står under rottecknet:

$$
f = 1{,}96 \cdot \sqrt{\dfrac{82(100 - 82)}{500}} = 1{,}96 \cdot \sqrt{2{,}952} = 3{,}3675\ldots \approx 3{,}4
$$

**Svar:** 3,4 procentenheter

**c)** Vi tar andelen minus felmarginalen och andelen plus felmarginalen:

$$
82 - 3{,}4 = 78{,}6
$$

$$
82 + 3{,}4 = 85{,}4
$$

**Svar:** Från 78,6 % till 85,4 %
:::
:::

::: variant vvs
**Ett bostadsbolag kontrollerade 400 slumpvis utvalda lägenheter. 48 hade en toalett som rann.<br>a) Hur stor andel hade en toalett som rann?<br>b) Beräkna felmarginalen. Avrunda till en decimal.<br>c) Bestäm konfidensintervallet.**

::: handskrift
typ: ma1a-felmarg
variant: vvs
:::

::: textlosning
**a)** Vi delar antalet med hela stickprovet:

$$
\dfrac{48}{400} = 0{,}12 = 12\ \%
$$

**Svar:** 12 %

**b)** Formeln för felmarginalen är

$$
f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}}
$$

$$
\left[\begin{array}{l}
p = 12 \\
n = 400
\end{array}\right]
$$

Vi sätter in värdena och räknar först ut det som står under rottecknet:

$$
f = 1{,}96 \cdot \sqrt{\dfrac{12(100 - 12)}{400}} = 1{,}96 \cdot \sqrt{2{,}64} = 3{,}1846\ldots \approx 3{,}2
$$

**Svar:** 3,2 procentenheter

**c)** Vi tar andelen minus felmarginalen och andelen plus felmarginalen:

$$
12 - 3{,}2 = 8{,}8
$$

$$
12 + 3{,}2 = 15{,}2
$$

**Svar:** Från 8,8 % till 15,2 %
:::
:::

::: variant vard
**En region frågade 500 slumpvis utvalda patienter. 425 tyckte att de blev bemötta med respekt.<br>a) Hur stor andel tyckte det?<br>b) Beräkna felmarginalen. Avrunda till en decimal.<br>c) Bestäm konfidensintervallet.**

::: handskrift
typ: ma1a-felmarg
variant: vard
:::

::: textlosning
**a)** Vi delar antalet med hela stickprovet:

$$
\dfrac{425}{500} = 0{,}85 = 85\ \%
$$

**Svar:** 85 %

**b)** Formeln för felmarginalen är

$$
f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}}
$$

$$
\left[\begin{array}{l}
p = 85 \\
n = 500
\end{array}\right]
$$

Vi sätter in värdena och räknar först ut det som står under rottecknet:

$$
f = 1{,}96 \cdot \sqrt{\dfrac{85(100 - 85)}{500}} = 1{,}96 \cdot \sqrt{2{,}55} = 3{,}1298\ldots \approx 3{,}1
$$

**Svar:** 3,1 procentenheter

**c)** Vi tar andelen minus felmarginalen och andelen plus felmarginalen:

$$
85 - 3{,}1 = 81{,}9
$$

$$
85 + 3{,}1 = 88{,}1
$$

**Svar:** Från 81,9 % till 88,1 %
:::
:::
:::

## Signifikans

Två undersökningar ger nästan aldrig exakt samma resultat, eftersom olika personer
svarar. En ändring är **signifikant**, eller **statistiskt säkerställd**, när den är så
stor att den knappast beror på slumpen i urvalet.

::: formel "Är ändringen statistiskt säkerställd?"
1. **Räkna ut ändringen** i procentenheter.
2. **Jämför med felmarginalen.** Är ändringen större än felmarginalen säger vi att den
   är statistiskt säkerställd.

Det är en förenklad tumregel.
:::

::: exempel "Exempel 3 — Har det blivit fler? (Mellan)"
hjälpmedel: utan
**I en undersökning svarade 32 % att de åker kollektivt till jobbet. Felmarginalen var 2,9 procentenheter. Ett år senare gjordes undersökningen igen.<br>a) Då svarade 36 % att de åker kollektivt. Är ökningen statistiskt säkerställd?<br>b) Hade ökningen varit statistiskt säkerställd om 34 % hade svarat det?**

::: handskrift
typ: ma1a-signifikans
:::

::: textlosning
**a)** Vi räknar ut ökningen i procentenheter:

$$
36 - 32 = 4
$$

4 är större än felmarginalen 2,9.

**Svar:** Ja, ökningen är större än felmarginalen

**b)** Nu är ökningen

$$
34 - 32 = 2
$$

2 är mindre än felmarginalen 2,9. Ökningen kan bero på slumpen.

**Svar:** Nej, ökningen är mindre än felmarginalen
:::
:::

Figuren nedan visar samma sak. Värdet 36 % i a) ligger utanför konfidensintervallet från
den första undersökningen. Värdet 34 % i b) ligger inuti det.

::: figur
<svg viewBox="0 0 300 124" width="435" height="180" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En tallinje från 28 till 38 procent. Konfidensintervallet från den första undersökningen går från 29,1 till 34,9 procent. Resultatet 34 procent ligger inuti intervallet och 36 procent ligger utanför.">
<rect x="56.4" y="44" width="139.2" height="10" fill="#2b5ca8" opacity="0.28"/>
<path d="M56.4 40 v18 M195.6 40 v18" stroke="#2b5ca8" stroke-width="2.2"/>
<circle cx="126" cy="49" r="5" fill="#2b5ca8"/>
<text x="126" y="30" font-size="15" text-anchor="middle" fill="#2b5ca8">första: 32 %</text>
<circle cx="174" cy="76" r="5.4" fill="#4b5563"/>
<circle cx="222" cy="76" r="5.4" fill="#c2571a"/>
<text x="164" y="81" font-size="15" text-anchor="end" fill="#4b5563">b)</text>
<text x="232" y="81" font-size="15" text-anchor="start" fill="#c2571a">a)</text>
<line x1="10" y1="94" x2="284" y2="94" stroke="#1f2530" stroke-width="1.6"/>
<polygon points="294,94 284,89.5 284,98.5" fill="#1f2530"/>
<line x1="30" y1="89" x2="30" y2="99" stroke="#1f2530" stroke-width="1.4"/>
<text x="30" y="116" font-size="14" text-anchor="middle" fill="#1d2733">28 %</text>
<line x1="78" y1="89" x2="78" y2="99" stroke="#1f2530" stroke-width="1.4"/>
<text x="78" y="116" font-size="14" text-anchor="middle" fill="#1d2733">30 %</text>
<line x1="126" y1="89" x2="126" y2="99" stroke="#1f2530" stroke-width="1.4"/>
<text x="126" y="116" font-size="14" text-anchor="middle" fill="#1d2733">32 %</text>
<line x1="174" y1="89" x2="174" y2="99" stroke="#1f2530" stroke-width="1.4"/>
<text x="174" y="116" font-size="14" text-anchor="middle" fill="#1d2733">34 %</text>
<line x1="222" y1="89" x2="222" y2="99" stroke="#1f2530" stroke-width="1.4"/>
<text x="222" y="116" font-size="14" text-anchor="middle" fill="#1d2733">36 %</text>
<line x1="270" y1="89" x2="270" y2="99" stroke="#1f2530" stroke-width="1.4"/>
<text x="270" y="116" font-size="14" text-anchor="middle" fill="#1d2733">38 %</text>
</svg>
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Population och stickprov"
- **Population**: hela gruppen man vill veta något om.
- **Stickprov**: den del man undersöker.
- **Slumpmässigt urval**: alla har samma chans att komma med.
:::

::: sampunkt "Felkällor"
- **Urvalsfel**: stickprovet liknar inte populationen.
- **Mätfel**: till exempel en ledande fråga som styr svaret.
- **Bortfall**: de som inte svarar.
:::

::: sampunkt "Felmarginal"
- $f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}}$
- **Konfidensintervall**: från $p - f$ till $p + f$.
- Fyra gånger så många svar ger hälften så stor felmarginal.
:::

::: sampunkt "Signifikans"
- En ändring som är större än felmarginalen är statistiskt säkerställd.
- Är den mindre kan den bero på slumpen.
:::
:::
