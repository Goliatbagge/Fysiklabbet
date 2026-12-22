# Vakt för de dagliga sociala medie-jobben — nyhetsinläggen på lunchen
# (Facebook 13:03, Instagram 13:18) och lanseringsjobben på kvällen
# (Facebook 19:33, Instagram 19:48; tiderna bytte plats 2026-09-05 på
# användarens uttryckliga önskemål — fysiknyheten vid lunch, sajtnyheter
# och tips senare på dagen. 27 aug–5 sep låg nyheten på kvällen och
# lanseringen på lunchen, dessförinnan nyheten på morgonen):
# kontrollerar att dagens rader faktiskt loggats i .claude/facebook/logg.md,
# kör annars om jobben (riskfritt — jobben läser samma logg och hoppar själva
# över det som redan postats) och LARMAR om det fortfarande saknas efteråt.
# Nyhetsjobben kontrolleras först från 13:30 (14:00-triggern) och
# lanseringsjobben först från 20:15 (21:00-triggern) — före dess har de
# inte haft sin chans. Ett lanseringsjobb är "klart" även när det
# loggat att ingen lansering fanns; det som bevakas är att KÖRNINGEN skett.
# Bakgrund: 2026-08-17 uteblev både Facebook- och Instagram-inlägget utan att
# någon märkte det förrän på eftermiddagen — BOSGAME står på dygnet runt, så
# en miss beror på något ihållande (utloggad session efter Windows-uppdatering,
# Chrome-utökningen inte ansluten, flyttad claude.exe) och behöver synas.
#
# Körs av den schemalagda uppgiften "Fysiklabbet SoMe-vakt" (14:00 och 21:00
# varje dag, endast när användaren är inloggad — samma krav som jobben själva:
# Chrome med Claude-utökningen). Registrering: installera-some-vakt.ps1.
#
# Sedan 2026-09-05 larmar dessutom JOBBEN SJÄLVA (some-notis.ps1, dot-sourcad
# i fb-daglig/ig-daglig/fb-lansering/ig-lansering.ps1) direkt när claude.exe
# svarar "Failed to authenticate" — vaktens omkörning faller annars på samma
# utgångna OAuth-session utan att någon hunnit logga in (1 sep 2026 uteblev
# båda kvällsinläggen så). Vakten är alltså andra linjen, inte första.
#
# Larmkanaler när något saknas även efter omkörning:
#   1. Windows-notis (toast) i den inloggade sessionen.
#   2. Larmfilen .claude/server/logg/SOME-LARM.txt — skrivs med orsak och
#      slutet av körloggarna. Att filen FINNS betyder "olöst larm"; vakten
#      raderar den så snart allt är postat igen.
#   3. Rad i some-vakt.log.
# OBS: är ingen användare inloggad startar vakten inte alls (Interactive) —
# det syns i Schemaläggaren som "kunde inte starta". Den luckan täcks inte
# härifrån; logga in igen efter omstarter (eller slå på Windows automatiska
# återinloggning efter uppdatering).

$ErrorActionPreference = 'Continue'
$repo     = 'C:\claude\Fysiklabbet'
$logDir   = Join-Path $repo '.claude\server\logg'
$logFil   = Join-Path $logDir 'some-vakt.log'
$larmFil  = Join-Path $logDir 'SOME-LARM.txt'
$someLogg = Join-Path $repo '.claude\facebook\logg.md'
if (-not (Test-Path $logDir)) { New-Item -ItemType Directory -Force $logDir | Out-Null }

function Logga($txt) {
    $stamp = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
    Add-Content -Path $logFil -Value "[$stamp] $txt" -Encoding utf8
}

# Dagens avsnitt i den delade publiceringsloggen: raderna från dagens rubrik
# ("## 2026-08-17") till filslutet. Rubriken matchas på RADENS BÖRJAN — inte
# som fritext någonstans i filen: datumet förekommer även inuti artikel-id:n
# och bildvägar ("nyheter/bilder/2026-08-17-….jpg"), och en fritextsökning
# hade då klippt sektionen mitt i en rad och tappat raderna före den.
function DagensSektion {
    if (-not (Test-Path $someLogg)) { return @() }
    $rader = @(Get-Content $someLogg -Encoding utf8)
    $idag  = Get-Date -Format 'yyyy-MM-dd'
    $start = -1
    # FÖRSTA rubriken för i dag, inte den sista: jobbskripten skriver
    # rubriken själva (dagens-rubrik.ps1) och en agent kan ändå lägga till en
    # egen — med "sista" tappades då alla rader mellan de två rubrikerna.
    for ($i = 0; $i -lt $rader.Count; $i++) {
        if ($rader[$i] -match "^\s*#*\s*$idag\b") { $start = $i; break }
    }
    if ($start -lt 0) { return @() }
    return $rader[$start..($rader.Count - 1)]
}

# Ett jobb räknas som avklarat först när dess rad för i dag säger att något
# faktiskt hänt. Statusen läses ur radens BÖRJAN, direkt efter kolonet —
# ALDRIG som en fritextsökning i hela raden. Tre fällor, alla ur skarp logg:
#   1. Agenten skriver en rad även när den MISSLYCKAS ("nyhet: FEL kl 07:33
#      (Chrome-verktygen saknades)"). Att bara kontrollera att en rad finns
#      läser alltså ett misslyckande som ett lyckat inlägg.
#   2. Ett FEL-meddelande innehåller ofta självaste nyckelordet i sin
#      förklaring — 2026-08-19 stod både Facebook och Instagram som FEL,
#      men raderna nämnde ordet "postad" i sin egen felbeskrivning, och den
#      dåvarande fritextsökningen `-match 'postad'` läste dem som klara.
#      Vakten teg alltså still vid exakt det fel den finns till för att
#      fånga (den sa "allt väl" kl 09:30 medan inget var postat). Därför
#      ankras statusen: `^postad`, inte "innehåller postad".
#   3. Lanseringsrader ("lansering: postad …") får inte räknas som dagens
#      nyhetsinlägg — därför ankras även prefixen till radens början.
# Godkända statusar (ankrade direkt efter kolonet):
#   nyhet/ig-nyhet:         "postad …" eller "ingen artikel …"
#   lansering/ig-lansering: "postad …" eller "ingen …"
# Plus ikappkörningskonventionen `FEL … — RÄTTAD: postad …` (även ÅTGÄRDAT/
# ÅTGÄRDAD), som räknas som klar — inlägget gick ju ut till slut. Den och
# bara den får bryta ankringen, eftersom markören är uttrycklig.
# OBS teckenkodning: markörorden RÄTTAD/ÅTGÄRDAT innehåller å/ä, och den här
# filen läses av Windows PowerShell 5.1 — som tolkar en UTF-8-fil UTAN BOM
# som ANSI, så att källkodens "Ä" blir två skräptecken och regexen aldrig kan
# matcha loggens korrekt lästa rad. Filen sparas därför med BOM, men logiken
# görs dessutom oberoende av det: BÅDA sidor rensas på icke-ASCII före
# jämförelsen, vilket ger samma sträng ("RTTAD") oavsett hur filen lästs.
# Ser mönstret nedan konstigt ut — det är avsiktligt. Skriv inte tillbaka
# det till bokstavliga å/ä; då tystnar skyddsnätet igen så fort någon sparar
# filen utan BOM, och tyst är precis vad det aldrig får vara.
function AsciiSkelett([string]$s) {
    return ($s -replace '[^\x00-\x7F]', '')
}

function StatusKlar($status, [string[]]$godkanda) {
    foreach ($ord in $godkanda) {
        if ($status -match "(?i)^$ord\b") { return $true }
    }
    # RÄTTAD/ÅTGÄRDAT/ÅTGÄRDAD utan sina icke-ASCII-tecken — de valfria
    # A:na täcker in den prickfria stavningen (RATTAD, ATGARDAT).
    return ((AsciiSkelett $status) -match '(?i)\b(RA?TTAD|A?TGA?RD(AT|AD))\s*:\s*postad\b')
}

function JobbStatus {
    $fb  = $false
    $ig  = $false
    $fbL = $false
    $igL = $false
    # Prefixet får följas av en parentes om en körning (omkörning, ny körning, sen körning), "nyhet (omkörning): postad".
    # Utan den larmade vakten falskt 2026-11-25 (issue #27). Bara ASCII i mönstret.
    $omk = '(?:\s*\([^)]*rning[^)]*\))?'
    foreach ($rad in (DagensSektion)) {
        $r = $rad.Trim()
        if ($r -match ('(?i)^ig-lansering' + $omk + '\s*:\s*(.*)$')) {
            if (StatusKlar $Matches[1] @('postad', 'ingen')) { $igL = $true }
        } elseif ($r -match ('(?i)^lansering' + $omk + '\s*:\s*(.*)$')) {
            if (StatusKlar $Matches[1] @('postad', 'ingen')) { $fbL = $true }
        } elseif ($r -match ('(?i)^ig-?nyhet' + $omk + '\s*:\s*(.*)$')) {
            if (StatusKlar $Matches[1] @('postad', 'ingen artikel')) { $ig = $true }
        } elseif ($r -match ('(?i)^nyhet' + $omk + '\s*:\s*(.*)$')) {
            if (StatusKlar $Matches[1] @('postad', 'ingen artikel')) { $fb = $true }
        }
    }
    [pscustomobject]@{ fb = $fb; ig = $ig; fbL = $fbL; igL = $igL }
}

# Skydd mot dubbelkörning: om jobbets körlogg har en "startar"-rad utan
# efterföljande "klar" och starten är färskare än 35 min antas jobbet
# fortfarande köra (uppgifternas tidsgräns är 30 min) — då väntar vakten
# till nästa trigger i stället för att starta en parallell session.
function JobbetKorJustNu($jobbLoggFil) {
    if (-not (Test-Path $jobbLoggFil)) { return $false }
    $senasteStart = $null
    $senasteKlar  = $null
    foreach ($rad in (Get-Content $jobbLoggFil -Tail 60 -Encoding utf8)) {
        if ($rad -match '^\[(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})\]') {
            $t = [datetime]::ParseExact($Matches[1], 'yyyy-MM-dd HH:mm:ss', $null)
            if     ($rad -match 'startar ---') { $senasteStart = $t }
            elseif ($rad -match 'klar \(exit') { $senasteKlar  = $t }
        }
    }
    if ($senasteStart -and (-not $senasteKlar -or $senasteKlar -lt $senasteStart)) {
        return ((Get-Date) - $senasteStart).TotalMinutes -lt 35
    }
    return $false
}

function VisaNotis($titel, $text) {
    try {
        [Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime] | Out-Null
        $mall = [Windows.UI.Notifications.ToastNotificationManager]::GetTemplateContent(
            [Windows.UI.Notifications.ToastTemplateType]::ToastText02)
        $texter = $mall.GetElementsByTagName('text')
        $texter.Item(0).AppendChild($mall.CreateTextNode($titel)) | Out-Null
        $texter.Item(1).AppendChild($mall.CreateTextNode($text)) | Out-Null
        # PowerShells registrerade AppUserModelID — krävs för att notisen ska visas.
        $appId = '{1AC14E77-02E7-4E5D-B744-2EB1AE5198B7}\WindowsPowerShell\v1.0\powershell.exe'
        [Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier($appId).Show(
            [Windows.UI.Notifications.ToastNotification]::new($mall))
    } catch {
        Logga "Kunde inte visa Windows-notis: $_"
    }
}

function SistaRaderna($fil, $antal = 15) {
    if (Test-Path $fil) { (Get-Content $fil -Tail $antal -Encoding utf8) -join "`r`n" }
    else { "(loggfilen $fil finns inte)" }
}

Logga '--- some-vakt startar ---'

# Före 13:30 har inget av dagens jobb haft sin chans än — gör inget
# (händer bara vid manuell körning; triggrarna ligger 14:00 och 21:00).
if ((Get-Date).TimeOfDay -lt [timespan]'13:30') {
    Logga 'Klockan är före 13:30 - jobben har inte kört än. Avvaktar.'
    exit 0
}

# Jobben som bevakas. Nyhetsjobben (13:03/13:18) från 13:30, och
# lanseringsjobben (19:33/19:48) först från 20:15 — före dess har de inte
# haft sin chans, och 14:00-triggern får inte köra kvällsjobben i förtid
# (då hamnar lanseringen på eftermiddagen, i stället för på kvällen som
# användaren bestämt 2026-09-05).
$jobb = @(
    @{ namn = 'Facebook-nyhet';  falt = 'fb'; skript = 'fb-daglig.ps1'; logg = 'fb-daglig.log'; kommando = '/fb-daglig' }
    @{ namn = 'Instagram-nyhet'; falt = 'ig'; skript = 'ig-daglig.ps1'; logg = 'ig-daglig.log'; kommando = '/ig-daglig' }
)
if ((Get-Date).TimeOfDay -ge [timespan]'20:15') {
    $jobb += @{ namn = 'Facebook-lansering';  falt = 'fbL'; skript = 'fb-lansering.ps1'; logg = 'fb-lansering.log'; kommando = '/fb-lansering' }
    $jobb += @{ namn = 'Instagram-lansering'; falt = 'igL'; skript = 'ig-lansering.ps1'; logg = 'ig-lansering.log'; kommando = '/ig-lansering' }
}

# Pausade kanaler bevakas inte. Är en kanals schemalagda uppgift inaktiverad
# (Instagram pausades 2026-11-23 när kontot var avstängt i väntan på
# överklagande) ska vakten varken köra om jobbet eller larma för det.
# Aktiveras uppgiften igen bevakas kanalen av sig själv.
$pausade = @{
    'Instagram-nyhet'     = 'Fysiklabbet Instagram-inlagg'
    'Instagram-lansering' = 'Fysiklabbet Instagram-lansering'
}
$jobb = @($jobb | Where-Object {
    $uppg = $pausade[$_.namn]
    if (-not $uppg) { return $true }
    $t = Get-ScheduledTask -TaskName $uppg -ErrorAction SilentlyContinue
    if ($t -and $t.State -eq 'Disabled') { Logga "$($_.namn): uppgiften '$uppg' är pausad - bevakas inte."; return $false }
    $true
})

$status = JobbStatus
$olosta = @($jobb | Where-Object { -not $status.($_.falt) })
if ($olosta.Count -eq 0) {
    Logga "Alla bevakade jobb ($(($jobb | ForEach-Object { $_.namn }) -join ', ')) är loggade för i dag - allt väl."
    if (Test-Path $larmFil) { Remove-Item $larmFil; Logga 'Larmfilen rensad.' }
    exit 0
}

# Något saknas — kör om de jobb som inte är loggade (om de inte redan kör).
foreach ($j in $olosta) {
    $jobbLogg = Join-Path $logDir $j.logg
    if (JobbetKorJustNu $jobbLogg) {
        Logga "$($j.namn)-jobbet verkar köra just nu - avvaktar till nästa kontroll."
        continue
    }
    $skript = Join-Path $PSScriptRoot $j.skript
    Logga "$($j.namn)-raden saknas för i dag - kör om $($j.skript)."
    & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $skript
    Logga "$($j.namn)-omkörningen avslutad (exit $LASTEXITCODE)."
}

# Kontrollera igen efter omkörningarna.
$status = JobbStatus
$olosta = @($jobb | Where-Object { -not $status.($_.falt) })
if ($olosta.Count -eq 0) {
    Logga 'Omkörningen löste det - allt postat/loggat nu.'
    if (Test-Path $larmFil) { Remove-Item $larmFil; Logga 'Larmfilen rensad.' }
    exit 0
}
$pagaende = @($olosta | Where-Object { JobbetKorJustNu (Join-Path $logDir $_.logg) })
if ($pagaende.Count -eq $olosta.Count) {
    Logga 'Jobb pågår fortfarande - inget larm, nästa trigger följer upp.'
    exit 0
}

# Fortfarande inte klart — larma.
$vad = ($olosta | ForEach-Object { $_.namn }) -join ' och '
Logga "LARM: $vad saknar dagens rad även efter omkörning."

$kommandon  = ($olosta | ForEach-Object { "claude --chrome -p '$($_.kommando)'" }) -join '  respektive  '
$loggUtdrag = ($olosta | ForEach-Object {
    "=== slutet av $($_.logg) ===`r`n$(SistaRaderna (Join-Path $logDir $_.logg))"
}) -join "`r`n`r`n"
$stamp = Get-Date -Format 'yyyy-MM-dd HH:mm'
@"
LARM $stamp — dagens inlägg saknas: $vad

Vakten hittade ingen rad för i dag i .claude\facebook\logg.md och en
omkörning hjälpte inte. Vanliga orsaker: Chrome-utökningen inte ansluten,
inte inloggad på Facebook/Instagram som Fysiklabbet, eller claude.exe
som inte hittas efter en uppdatering.

Felsök: läs sluten på körloggarna nedan, kör sedan jobbet för hand i
C:\claude\Fysiklabbet med  $kommandon.
Den här filen raderas automatiskt av vakten när allt är postat igen.

$loggUtdrag
"@ | Set-Content -Path $larmFil -Encoding utf8

VisaNotis 'Fysiklabbet: inlägg saknas!' "Dagens $vad är inte postat/loggat trots omkörning. Se SOME-LARM.txt i .claude\server\logg."
. (Join-Path $PSScriptRoot 'some-notis.ps1')   # SkickaEpostlarm
SkickaEpostlarm 'vakt' "dagens inlägg saknas ($vad)" "Vakten hittade ingen rad för i dag i .claude\facebook\logg.md för $vad, och en omkörning hjälpte inte. Vanliga orsaker: claude.exe utloggad, Chrome-utökningen inte ansluten, eller Facebook/Instagram inte inloggade som Fysiklabbet. Detaljerna står i .claude\server\logg\SOME-LARM.txt på BOSGAME. Kör jobbet för hand med: $kommandon" $logDir | Out-Null
exit 1
