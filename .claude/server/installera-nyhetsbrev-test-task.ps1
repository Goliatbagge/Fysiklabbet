# Registrerar den schemalagda uppgiften "Fysiklabbet nyhetsbrev testmejl":
# kör nyhetsbrev-test.ps1 varje lördag 06:00 (önskemål 2026-12-26, tidigare
# 08:15). Molnroutinens utkast brukar ligga på main cirka 05.15; är det sent
# försöker skriptet igen var tionde minut till deadline 08.00. Väcker datorn. Endast när användaren är inloggad (Chrome med
# Claude-utökningen krävs, inloggad på emailoctopus.com). StartWhenAvailable: är datorn avstängd
# eller i viloläge tas körningen igen när den vaknar.
# Kör en gång per maskin. -Avinstallera tar bort uppgiften.

param([switch]$Avinstallera)

$namn = 'Fysiklabbet nyhetsbrev testmejl'

if ($Avinstallera) {
    Unregister-ScheduledTask -TaskName $namn -Confirm:$false
    Write-Host "Uppgiften '$namn' borttagen."
    return
}

$skript = Join-Path $PSScriptRoot 'nyhetsbrev-test.ps1'
$dolt = Join-Path $PSScriptRoot 'kor-dolt.vbs'
$action = New-ScheduledTaskAction -Execute 'wscript.exe' `
    -Argument "//B //Nologo `"$dolt`" powershell.exe -NoProfile -ExecutionPolicy Bypass -File `"$skript`""
$trigger = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Saturday -At 06:00
# Lokal tid utan tidszon, annars en timme fel efter sommar-/vintertid (2026-11-25).
$trigger.StartBoundary = ([datetime]$trigger.StartBoundary).ToString('yyyy-MM-ddTHH:mm:ss')
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -WakeToRun `
    -ExecutionTimeLimit (New-TimeSpan -Hours 3)
$principal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive

Register-ScheduledTask -TaskName $namn -Action $action -Trigger $trigger `
    -Settings $settings -Principal $principal -Force | Out-Null
Write-Host "Uppgiften '$namn' registrerad (lördagar 06:00, interaktiv)."
