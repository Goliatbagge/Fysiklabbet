# Bestämmer vilken inloggning claude.exe använder i de schemalagda jobben.
# Dot-sourcas av alla skript som kör claude.exe headless (fb-/ig-daglig,
# fb-/ig-lansering, nyhetsbrev-test, some-rapport och auth-koll), direkt
# före anropet.
#
# ⛔ DESSA JOBB FÅR INTE ANVÄNDA DEN LÅNGLIVADE NYCKELN (setup-token).
# Med CLAUDE_CODE_OAUTH_TOKEN satt får `claude --chrome -p` INGA
# Chrome-verktyg (claude-in-chrome), precis som den heller inte får
# claude.ai-kopplingarna (Gmail). Nyckeln infördes här 2026-10-31 för att
# slippa utgångna OAuth-sessioner, och från samma dag postades ingenting på
# Facebook eller Instagram (fram till 2026-11-05). Provat 2026-11-05 i en
# ren miljö: med nyckeln "CHROME SAKNAS", utan nyckeln "CHROME OK".
#
# Jobben kör därför på den vanliga inloggningen (~\.claude\.credentials.json).
# Går den ut larmar auth-koll.ps1 i förväg (fyra gånger om dygnet), och
# jobben själva larmar direkt (some-notis.ps1). Nyckeln i
# C:\Users\sam_s\.claude\nyhetsjobb-token.txt används bara av nyhetsjobbets
# skrivsteg (..\nyheter\daglig-nyhet.ps1), som inte behöver Chrome.
#
# Raden nedan tar bort variabeln ifall den ärvts från en förälder, så att
# ingen av jobben råkar köra med nyckeln.

Remove-Item Env:\CLAUDE_CODE_OAUTH_TOKEN -ErrorAction SilentlyContinue
