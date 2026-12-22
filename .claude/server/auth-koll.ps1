# Inloggningskollen: provar i förväg att claude.exe fortfarande är inloggad,
# så att ett utgånget konto upptäcks timmar INNAN jobben ska posta, i stället
# för när de redan har misslyckats.
#
# Körs av den schemalagda uppgiften "Fysiklabbet inloggningskoll" (07:30,
# 11:30, 17:45 och 23:00, före nyheten 03:15, lunchinläggen 12:03 och
# kvällsinläggen 18:33). Registrering: installera-auth-koll.ps1.
#
# Ett enda kort anrop ("Svara bara: ok") med samma claude.exe och samma
# nyckel (claude-token.ps1) som jobben. Svarar den med ett inloggningsfel
# larmar some-notis.ps1 med Windows-notis och e-post (högst ett mejl per
# dygn). Den mejlar också två veckor innan den långlivade nyckeln går ut.
# Infört 2026-10-31, efter två dygn utan inlägg.
#
# Två tillägg 2026-11-29 (inloggningen går ut 30 dagar efter varje /login,
# och har gjort det 1 sep, 29 sep, 29 okt och 29 nov):
#
# 1. PÅMINNELSE FÖRE UTGÅNGEN. Inloggningsfilen ~\.claude\.credentials.json
#    anger exakt när inloggningen går ut (claudeAiOauth.refreshTokenExpiresAt).
#    Från 72 timmar före visar varje körning en Windows-notis, och ett mejl
#    går ut en gång per utgångsdatum. En ny /login i förväg flyttar datumet
#    30 dagar framåt, och då tystnar påminnelsen av sig själv.
#
# 2. IKAPPKÖRNING EFTER INLOGGNINGEN. Ett inloggningsfel (här eller i något
#    av jobben, se LarmaVidInloggningsfel i some-notis.ps1) skriver flaggan
#    logg\UTLOGGAD.txt. Uppgiften "Fysiklabbet inloggning tillbaka" kör
#    det här skriptet med -Snabb var tionde minut: utan flagga gör den
#    ingenting alls (inget claude-anrop), med flagga provar den inloggningen.
#    Fungerar den tas flaggan bort och KorIkapp startar nyhetsjobbets
#    svarskontroll och SoMe-vakten, som kör om de inlägg som saknas för
#    dagen. Användaren behöver alltså bara skriva /login.

param([switch]$Snabb)

$ErrorActionPreference = 'Continue'
$logDir = Join-Path $PSScriptRoot 'logg'
$logFil = Join-Path $logDir 'auth-koll.log'
$flagga = Join-Path $logDir 'UTLOGGAD.txt'
if (-not (Test-Path $logDir)) { New-Item -ItemType Directory -Force $logDir | Out-Null }
function Logga($txt) {
    Add-Content -Path $logFil -Value ("[{0}] {1}" -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $txt) -Encoding utf8
}

# Snabbkollen gör ingenting så länge ingen har varit utloggad.
if ($Snabb -and -not (Test-Path $flagga)) { exit 0 }

. (Join-Path $PSScriptRoot 'some-notis.ps1')

function KorIkapp {
    Remove-Item $flagga -ErrorAction SilentlyContinue
    Logga 'Inloggad igen - kör ikapp det som missats.'
    VisaNotis 'Fysiklabbet: inloggad igen' 'Tack! Missade inlägg och mejlkontroller körs nu av sig själva.' | Out-Null
    try {
        Start-ScheduledTask -TaskName 'Fysiklabbet daglig nyhet svar' -ErrorAction Stop
        Logga 'Startade nyhetsjobbets svarskontroll.'
    } catch { Logga "Kunde inte starta svarskontrollen: $_" }
    # SoMe-vakten kör om dagens saknade inlägg (nyhetsinläggen från 13:30,
    # lanseringen från 20:15; tidigare väntar den själv in jobbens egna tider).
    # Fristående process, så att snabbkollen inte står och väntar på inläggen.
    if ((Get-Date).TimeOfDay -ge [timespan]'13:30') {
        $dolt = Join-Path $PSScriptRoot 'kor-dolt.vbs'
        $vakt = Join-Path $PSScriptRoot 'some-vakt.ps1'
        Start-Process -FilePath 'wscript.exe' -ArgumentList @('//B', '//Nologo', "`"$dolt`"", 'powershell.exe', '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', "`"$vakt`"")
        Logga 'Startade SoMe-vakten för omkörning.'
    }
}

# Läser när den vanliga inloggningen går ut (null om det inte går att läsa).
function InloggningGarUt {
    try {
        $fil = Join-Path $env:USERPROFILE '.claude\.credentials.json'
        $ms = (Get-Content $fil -Raw -Encoding utf8 | ConvertFrom-Json).claudeAiOauth.refreshTokenExpiresAt
        if (-not $ms) { return $null }
        return [DateTimeOffset]::FromUnixTimeMilliseconds([int64]$ms).LocalDateTime
    } catch { return $null }
}

$claude = 'C:\Users\sam_s\AppData\Local\Microsoft\WinGet\Packages\Anthropic.ClaudeCode_Microsoft.Winget.Source_8wekyb3d8bbwe\claude.exe'
if (-not (Test-Path $claude)) {
    $cmd = Get-Command claude -ErrorAction SilentlyContinue
    if ($cmd) { $claude = $cmd.Source } else {
        Logga 'FEL: claude.exe hittas inte.'
        SkickaEpostlarm 'claude-saknas' 'claude.exe hittas inte' 'Inloggningskollen hittar inte claude.exe på BOSGAME (varken WinGet-sökvägen eller PATH). Alla schemalagda jobb faller tills det är rättat; troligen har en uppdatering flyttat programmet.' $logDir | Out-Null
        exit 1
    }
}

$env:TELEGRAM_STATE_DIR = Join-Path $env:TEMP 'telegram-ingen-kanal'
Set-Location (Split-Path (Split-Path $PSScriptRoot -Parent) -Parent)
. (Join-Path $PSScriptRoot 'claude-token.ps1')   # langlivad nyckel, se filen
$ut = & $claude -p 'Svara bara: ok' --max-turns 1 2>&1 | Out-String
$kod = $LASTEXITCODE
$inloggningsfel = $ut -match 'Failed to authenticate|OAuth session expired|Not logged in|Please run /login|Invalid authentication'

if ($Snabb) {
    # Fortfarande utloggad: tyst, larmet har redan gått ut en gång.
    if ($kod -eq 0 -and -not $inloggningsfel) { KorIkapp }
    exit 0
}

if (LarmaVidInloggningsfel 'Inloggningskollen' $ut $logDir) {
    Logga "LARM: inloggningsfel ($($ut.Trim()))"
} elseif ($kod -ne 0) {
    Logga "Oklart svar (exit $kod): $($ut.Trim())"
} else {
    $garUt = InloggningGarUt
    $tillText = if ($garUt) { ", gäller till $($garUt.ToString('yyyy-MM-dd HH:mm'))" } else { '' }
    Logga "OK ($($ut.Trim())$tillText)"
    if (Test-Path $flagga) { KorIkapp }
}

# Påminnelse innan den vanliga inloggningen går ut (30 dagar efter /login).
$garUt = InloggningGarUt
if ($garUt) {
    $timmar = ($garUt - (Get-Date)).TotalHours
    if ($timmar -gt 0 -and $timmar -le 72) {
        $nar = $garUt.ToString('d MMMM \k\l. HH:mm', [Globalization.CultureInfo]'sv-SE')
        VisaNotis 'Fysiklabbet: logga in i förväg' "Claude-inloggningen går ut $nar. Starta claude i en terminal och skriv /login, så slipper jobben falla." | Out-Null
        $datumNyckel = $garUt.ToString('yyyyMMdd')
        if (-not (Get-ChildItem $logDir -Filter "epostlarm-inloggning-snart-$datumNyckel-*.skickat" -ErrorAction SilentlyContinue)) {
            SkickaEpostlarm "inloggning-snart-$datumNyckel" "Claude-inloggningen går ut $nar" "Den vanliga Claude-inloggningen på BOSGAME, som Facebook-, Instagram- och nyhetsjobben använder, går ut $nar. Logga in i förväg när det passar: starta claude i en terminal på BOSGAME och skriv /login. Då gäller inloggningen 30 dagar till och inga jobb faller. Gör du det inte kör jobben ikapp av sig själva så fort du loggat in efter utgången." $logDir | Out-Null
        }
        Logga ("Inloggningen går ut om {0:N0} timmar - påminnelse visad." -f $timmar)
    }
}

# Påminnelse innan den långlivade nyckeln går ut
$utgarFil = Join-Path $env:USERPROFILE '.claude\nyhetsjobb-token-utgar.txt'
if (Test-Path $utgarFil) {
    try {
        $utgar = [datetime]::ParseExact((Get-Content $utgarFil -Raw).Trim(), 'yyyy-MM-dd', $null)
        $dagar = ($utgar - (Get-Date).Date).Days
        if ($dagar -le 14) {
            SkickaEpostlarm 'nyckel-utgar' "claude-nyckeln går ut om $dagar dagar" "Den långlivade nyckeln som de schemalagda jobben använder går ut $($utgar.ToString('yyyy-MM-dd')). Skapa en ny i Kommandotolken på BOSGAME med `"$claude`" setup-token, lägg nyckeln i C:\Users\sam_s\.claude\nyhetsjobb-token.txt och det nya utgångsdatumet i nyhetsjobb-token-utgar.txt." $logDir | Out-Null
            Logga "Nyckeln går ut om $dagar dagar - påminnelse skickad."
        }
    } catch { Logga "Kunde inte läsa utgångsdatumet: $_" }
}
exit 0
