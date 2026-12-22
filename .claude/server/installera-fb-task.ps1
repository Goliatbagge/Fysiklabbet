# Registrerar den schemalagda uppgiften "Fysiklabbet Facebook-inlagg":
# kör fb-daglig.ps1 varje dag vid lunch 13:03, endast när användaren är
# inloggad (interaktivt — Chrome med Claude-utökningen krävs).
# (Tidshistorik: 07:33 fram till 2026-08-27, sedan 19:33 som kvällstest,
# och från 2026-09-05 13:03 på användarens uttryckliga önskemål:
# fysiknyheten vid lunch, sajtnyheter/tips på kvällen — lanseringsjobbet
# tog över kvällstiden, se installera-lansering-tasks.ps1.)
# Kör en gång per maskin. -Avinstallera tar bort uppgiften.

param([switch]$Avinstallera)

$namn = 'Fysiklabbet Facebook-inlagg'

if ($Avinstallera) {
    Unregister-ScheduledTask -TaskName $namn -Confirm:$false
    Write-Host "Uppgiften '$namn' borttagen."
    return
}

$skript = Join-Path $PSScriptRoot 'fb-daglig.ps1'
# Via kor-dolt.vbs (wscript): -WindowStyle Hidden blinkar ändå till med ett svart konsolfönster.
$dolt = Join-Path $PSScriptRoot 'kor-dolt.vbs'
$action = New-ScheduledTaskAction -Execute 'wscript.exe' `
    -Argument "//B //Nologo `"$dolt`" powershell.exe -NoProfile -ExecutionPolicy Bypass -File `"$skript`""
$trigger = New-ScheduledTaskTrigger -Daily -At 13:03
# Lokal tid UTAN tidszon i StartBoundary: New-ScheduledTaskTrigger skriver annars
# in aktuell UTC-forskjutning, och korningen hamnar en timme fel nar klockan
# stalls om (felet marktes 2026-11-25, efter vintertiden 25 oktober).
$trigger.StartBoundary = ([datetime]$trigger.StartBoundary).ToString('yyyy-MM-ddTHH:mm:ss')
# StartWhenAvailable: missad körning (datorn i viloläge) tas igen när den vaknar.
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable `
    -ExecutionTimeLimit (New-TimeSpan -Minutes 30)
$principal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive

Register-ScheduledTask -TaskName $namn -Action $action -Trigger $trigger `
    -Settings $settings -Principal $principal -Force | Out-Null
Write-Host "Uppgiften '$namn' registrerad (13:03 dagligen, interaktiv)."
