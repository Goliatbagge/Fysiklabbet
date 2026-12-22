# Kör det dagliga Facebook-jobbet: startar en headless Claude Code-session
# som följer .claude/commands/fb-daglig.md (dagens fysiknyhet på sidan
# facebook.com/fysiklabbet; lanseringsinlägg sköts av kvällsjobbet
# fb-lansering.ps1 kl 19:33).
#
# Körs av den schemalagda uppgiften "Fysiklabbet Facebook-inlagg"
# (13:03 varje dag vid lunch, endast när användaren är inloggad — Chrome med
# Claude-utökningen måste finnas i den interaktiva sessionen).
# Registrering: se installera-fb-task.ps1 i samma mapp.
#
# Behörigheter: sessionen får ENDAST de verktyg som räknas upp i
# --allowedTools nedan (webbläsarverktygen, läsning, git log samt
# skrivning av loggfilen). Ingen generell bypass.

$ErrorActionPreference = 'Continue'
$repo   = 'C:\claude\Fysiklabbet'
$logDir = Join-Path $repo '.claude\server\logg'
$logFil = Join-Path $logDir 'fb-daglig.log'
if (-not (Test-Path $logDir)) { New-Item -ItemType Directory -Force $logDir | Out-Null }

function Logga($txt) {
    $stamp = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
    Add-Content -Path $logFil -Value "[$stamp] $txt" -Encoding utf8
}

Logga '--- fb-daglig startar ---'

# Chrome måste vara igång för att Claude-in-Chrome-utökningen ska svara.
if (-not (Get-Process chrome -ErrorAction SilentlyContinue)) {
    Logga 'Chrome kör inte - startar.'
    Start-Process 'chrome.exe'
    Start-Sleep -Seconds 20
}
. (Join-Path $PSScriptRoot 'chrome-synligt.ps1')   # minimerat fonster ger inga skarmdumpar, se filen
$antalFonster = AterstallChromeFonster
if ($antalFonster -gt 0) { Logga "Aterstallde $antalFonster minimerade Chrome-fonster." }

# Rör inte Telegram-kanalen. Telegram-pluginens MCP-server dödar den
# befintliga getUpdates-pollaren vid start (server.ts rad 62+) och tar den
# med sig när jobbet slutar — det sänkte starta-telegram.cmd-sessionen.
# Utan token avslutar servern direkt (rad 47-54), före den koden.
$env:TELEGRAM_STATE_DIR = Join-Path $env:TEMP 'telegram-ingen-kanal'

$claude = 'C:\Users\sam_s\AppData\Local\Microsoft\WinGet\Packages\Anthropic.ClaudeCode_Microsoft.Winget.Source_8wekyb3d8bbwe\claude.exe'
if (-not (Test-Path $claude)) {
    # Winget-sökvägen kan ändras vid uppdatering - falla tillbaka på PATH.
    $cmd = Get-Command claude -ErrorAction SilentlyContinue
    if ($cmd) { $claude = $cmd.Source } else { Logga 'FEL: claude.exe hittas inte.'; exit 1 }
}

$verktyg = @(
    'mcp__claude-in-chrome__*'
    'ToolSearch'
    'Read'
    'Grep'
    'Glob'
    'Agent'                # utgivaren granskar texten fore publicering
    'WebFetch'             # ... och behover kunna lasa kallorna
    'WebSearch'
    'Edit(.claude/facebook/logg.md)'
    'Bash(git log:*)'
) -join ','

Set-Location $repo
# --chrome är obligatoriskt: utan flaggan får en headless session aldrig
# Chrome-MCP-verktygen, oavsett --allowedTools (missarna 2026-08-17/19).
. (Join-Path $PSScriptRoot 'claude-token.ps1')   # langlivad nyckel, se filen
. (Join-Path $PSScriptRoot 'dagens-rubrik.ps1'); SakerstallDagensRubrik   # datumrubrik i logg.md, se filen
$ut = & $claude --chrome -p '/fb-daglig' --allowedTools $verktyg 2>&1 | Out-String
Logga $ut.Trim()
$exitKod = $LASTEXITCODE
# Larma DIREKT vid inloggningsfel (se some-notis.ps1) - vaktens omkoerning
# senare samma dag faller annars paa samma sak utan att naagon hunnit logga in.
. (Join-Path $PSScriptRoot 'some-notis.ps1')
if (LarmaVidInloggningsfel 'Facebook-nyhet' $ut $logDir) { Logga 'LARM: inloggningsfel - Windows-notis visad, SOME-LARM.txt uppdaterad.' }
if (LarmaVidSaknadeChromeVerktyg 'Facebook-nyhet' $ut $logDir) { Logga 'LARM: Chrome-verktygen saknades - Windows-notis, SOME-LARM.txt och e-post.' }
Logga "--- fb-daglig klar (exit $exitKod) ---"
exit $exitKod
