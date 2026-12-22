# Registrerar den schemalagda uppgiften "Fysiklabbet SoMe-vakt": kör
# some-vakt.ps1 kl 14:00 och 21:00 varje dag, endast när användaren är
# inloggad (vakten kan behöva köra om Facebook-/Instagram-jobben, och de
# kräver Chrome med Claude-utökningen i den interaktiva sessionen).
# 14:00 kontrollerar nyhetsjobben (13:03/13:18), 21:00 kontrollerar
# även lanseringsjobben (19:33/19:48). (Tiderna bytte plats 2026-09-05:
# nyheten vid lunch, lanseringen på kvällen — vaktens egna triggrar är
# oförändrade, bara some-vakt.ps1:s tidsgränser följde med.)
# Kör en gång per maskin. -Avinstallera tar bort uppgiften.

param([switch]$Avinstallera)

$namn = 'Fysiklabbet SoMe-vakt'

if ($Avinstallera) {
    Unregister-ScheduledTask -TaskName $namn -Confirm:$false
    Write-Host "Uppgiften '$namn' borttagen."
    return
}

$skript = Join-Path $PSScriptRoot 'some-vakt.ps1'
# Via kor-dolt.vbs (wscript): -WindowStyle Hidden blinkar ändå till med ett svart konsolfönster.
$dolt = Join-Path $PSScriptRoot 'kor-dolt.vbs'
$action = New-ScheduledTaskAction -Execute 'wscript.exe' `
    -Argument "//B //Nologo `"$dolt`" powershell.exe -NoProfile -ExecutionPolicy Bypass -File `"$skript`""
# Två kontroller per dag: en strax efter lunchjobben och en efter kvällsjobben.
$triggers = @(
    (New-ScheduledTaskTrigger -Daily -At 14:00),
    (New-ScheduledTaskTrigger -Daily -At 21:00)
)
# Lokal tid UTAN tidszon i StartBoundary: New-ScheduledTaskTrigger skriver annars
# in aktuell UTC-forskjutning, och korningen hamnar en timme fel nar klockan
# stalls om (felet marktes 2026-11-25, efter vintertiden 25 oktober).
foreach ($t in $triggers) { $t.StartBoundary = ([datetime]$t.StartBoundary).ToString('yyyy-MM-ddTHH:mm:ss') }
# 75 min: vakten kan behöva köra om båda jobben (30 min-gräns vardera).
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable `
    -ExecutionTimeLimit (New-TimeSpan -Minutes 75)
$principal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive

Register-ScheduledTask -TaskName $namn -Action $action -Trigger $triggers `
    -Settings $settings -Principal $principal -Force | Out-Null
Write-Host "Uppgiften '$namn' registrerad (14:00 och 21:00 dagligen, interaktiv)."
