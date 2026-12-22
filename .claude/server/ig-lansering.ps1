# Kör Instagram-lanseringsjobbet: startar en headless Claude Code-session
# som följer .claude/commands/ig-lansering.md (Instagram-versionen av det
# lanseringsinlägg Facebook-jobbet postat i dag, om något).
#
# Körs av den schemalagda uppgiften "Fysiklabbet Instagram-lansering"
# (19:48 varje dag, efter Facebook-lanseringsjobbet 19:33; endast när
# användaren är inloggad — Chrome med Claude-utökningen krävs).
# Registrering: se installera-lansering-tasks.ps1 i samma mapp.

$ErrorActionPreference = 'Continue'
$repo   = 'C:\claude\Fysiklabbet'
$logDir = Join-Path $repo '.claude\server\logg'
$logFil = Join-Path $logDir 'ig-lansering.log'
if (-not (Test-Path $logDir)) { New-Item -ItemType Directory -Force $logDir | Out-Null }

function Logga($txt) {
    $stamp = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
    Add-Content -Path $logFil -Value "[$stamp] $txt" -Encoding utf8
}

Logga '--- ig-lansering startar ---'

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
    # Reels (sedan 2026-09-05): spela in simuleringen, granska en bildruta
    # och kontrollera bildproportionen. Se steg 2b i ig-lansering.md.
    'Bash(node .claude/some/spela-in-reel.js:*)'
    'Bash(ffmpeg:*)'
    'Bash(ffprobe:*)'
    'Bash(grep:*)'
    'Bash(python:*)'
) -join ','

Set-Location $repo
. (Join-Path $PSScriptRoot 'claude-token.ps1')   # langlivad nyckel, se filen
. (Join-Path $PSScriptRoot 'dagens-rubrik.ps1'); SakerstallDagensRubrik   # datumrubrik i logg.md, se filen
$ut = & $claude --chrome -p '/ig-lansering' --allowedTools $verktyg 2>&1 | Out-String
Logga $ut.Trim()
$exitKod = $LASTEXITCODE
# Larma DIREKT vid inloggningsfel (se some-notis.ps1) - vaktens omkoerning
# senare samma dag faller annars paa samma sak utan att naagon hunnit logga in.
. (Join-Path $PSScriptRoot 'some-notis.ps1')
if (LarmaVidInloggningsfel 'Instagram-lansering' $ut $logDir) { Logga 'LARM: inloggningsfel - Windows-notis visad, SOME-LARM.txt uppdaterad.' }
if (LarmaVidSaknadeChromeVerktyg 'Instagram-lansering' $ut $logDir) { Logga 'LARM: Chrome-verktygen saknades - Windows-notis, SOME-LARM.txt och e-post.' }
Logga "--- ig-lansering klar (exit $exitKod) ---"
exit $exitKod
