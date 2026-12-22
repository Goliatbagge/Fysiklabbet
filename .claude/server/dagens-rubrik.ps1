# Dot-sourcas av fb-daglig/ig-daglig/fb-lansering/ig-lansering.ps1 INNAN
# Claude-sessionen startar. Ser till att .claude/facebook/logg.md har en
# rubrik "## <dagens datum>" så att agentens rader hamnar i dagens avsnitt.
#
# Bakgrund: some-vakt.ps1 läser bara raderna från dagens datumrubrik och
# nedåt. Kommandofilerna säger inget om rubriken, så agenterna improviserade
# ("## 2026-11-01", sedan bara "2026-11-02") — och 2026-11-06 skrev den
# ordinarie körningen sina postad-rader utan någon rubrik alls, under
# 2026-11-05. Vakten såg då inget, körde om jobben i onödan och larmade
# falskt (issue #18) trots att båda inläggen låg ute. Rubriken skrivs därför
# deterministiskt här i stället för att lämnas åt agenten.

function SakerstallDagensRubrik {
    $fil  = 'C:\claude\Fysiklabbet\.claude\facebook\logg.md'
    $idag = Get-Date -Format 'yyyy-MM-dd'
    if (-not (Test-Path $fil)) { return }
    $text = [IO.File]::ReadAllText($fil, [Text.Encoding]::UTF8)
    if ($text -match "(?m)^\s*#*\s*$idag\b") { return }   # finns redan
    $utf8 = New-Object Text.UTF8Encoding($false)          # utan BOM, som filen
    $fore = if ($text.Length -gt 0 -and -not $text.EndsWith("`n")) { "`n`n" } else { "`n" }
    [IO.File]::AppendAllText($fil, "$fore## $idag`n", $utf8)
}
