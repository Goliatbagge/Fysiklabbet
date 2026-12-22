# Registrerar den schemalagda uppgiften "Fysiklabbet inloggningskoll":
# kör auth-koll.ps1 dagligen 07:30, 11:30, 17:45 och 23:00, endast när
# användaren är inloggad (samma villkor som SoMe-jobben). Missade körningar
# tas igen när datorn vaknar. Kör en gång per maskin; -Avinstallera tar bort
# uppgiften.

param([switch]$Avinstallera)

$namn = 'Fysiklabbet inloggningskoll'
if ($Avinstallera) {
    Unregister-ScheduledTask -TaskName $namn -Confirm:$false -ErrorAction SilentlyContinue
    Unregister-ScheduledTask -TaskName 'Fysiklabbet inloggning tillbaka' -Confirm:$false -ErrorAction SilentlyContinue
    Write-Host "Uppgifterna '$namn' och 'Fysiklabbet inloggning tillbaka' borttagna."
    return
}

$skript = Join-Path $PSScriptRoot 'auth-koll.ps1'
# Via kor-dolt.vbs (wscript): -WindowStyle Hidden blinkar ändå till med ett svart konsolfönster.
$dolt = Join-Path $PSScriptRoot 'kor-dolt.vbs'
$action = New-ScheduledTaskAction -Execute 'wscript.exe' `
    -Argument "//B //Nologo `"$dolt`" powershell.exe -NoProfile -ExecutionPolicy Bypass -File `"$skript`""
$triggers = @('07:30', '11:30', '17:45', '23:00') | ForEach-Object { New-ScheduledTaskTrigger -Daily -At $_ }
# Lokal tid utan tidszon, annars en timme fel efter sommar-/vintertid (2026-11-25).
foreach ($t in $triggers) { $t.StartBoundary = ([datetime]$t.StartBoundary).ToString('yyyy-MM-ddTHH:mm:ss') }
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Minutes 10)
$principal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive

Register-ScheduledTask -TaskName $namn -Action $action -Trigger $triggers -Settings $settings `
    -Principal $principal -Force | Out-Null
Write-Host "Uppgiften '$namn' registrerad (07:30, 11:30, 17:45 och 23:00)."

# Snabbkollen (2026-11-29): auth-koll.ps1 -Snabb var tionde minut. Den gör
# ingenting förrän ett inloggningsfel skrivit flaggan logg\UTLOGGAD.txt, och
# kör sedan ikapp de missade jobben så fort inloggningen fungerar igen.
$namn2 = 'Fysiklabbet inloggning tillbaka'
$action2 = New-ScheduledTaskAction -Execute 'wscript.exe' `
    -Argument "//B //Nologo `"$dolt`" powershell.exe -NoProfile -ExecutionPolicy Bypass -File `"$skript`" -Snabb"
$trigger2 = New-ScheduledTaskTrigger -Once -At (Get-Date).Date `
    -RepetitionInterval (New-TimeSpan -Minutes 10) -RepetitionDuration (New-TimeSpan -Days 3650)
$trigger2.StartBoundary = ([datetime]$trigger2.StartBoundary).ToString('yyyy-MM-ddTHH:mm:ss')
$settings2 = New-ScheduledTaskSettingsSet -ExecutionTimeLimit (New-TimeSpan -Minutes 5) -MultipleInstances IgnoreNew
Register-ScheduledTask -TaskName $namn2 -Action $action2 -Trigger $trigger2 -Settings $settings2 `
    -Principal $principal -Force | Out-Null
Write-Host "Uppgiften '$namn2' registrerad (var tionde minut)."
