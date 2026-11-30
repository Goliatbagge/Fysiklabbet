# Bygger scenprompter.txt/.json och scenplan.txt för filmen "Elektronerna
# som kryper" ur masterpromptens låsta block (Fylgias figurblock, som i
# masterprompten står under Malins gamla namn, och husstilen citeras ordagrant).
#   python -I scenprompter.py
import json, os, re

HAR = os.path.dirname(os.path.abspath(__file__))
FILM = os.path.dirname(HAR)
MP = os.path.join(FILM, '..', '..', 'masterprompt-labbfolket.md')
mp = open(MP, encoding='utf-8').read()

def platta(s):
    return re.sub(r'\s+', ' ', s).strip()

husstil = platta(re.search(r'### HUSSTIL[^\n]*\n\n(.*?)\n\n###', mp, re.S).group(1))
figur = platta(re.search(r'Detta är (?:Malins|Fylgias) LÅSTA FIGURBLOCK[^\n]*\n[^\n]*\n\n"(.*?)"\n', mp, re.S).group(1))
manus = {m['scen']: m['undertext'] for m in json.load(open(os.path.join(FILM, 'manus.json'), encoding='utf-8'))['segment']}

TYST = 'The clip is silent: no voice, no narration, no dialogue, no music and no sound effects.'
SLUT = ("The camera stays locked or moves only in a very slow push-in; the character's design, clothing and "
        "proportions never change; the squared paper and paper grain stay consistent; no glitching, no warping, "
        "no morphing, no flickering, no extra limbs, no duplicate characters, no unintended characters, no "
        "on-screen text, no numbers, no letters, no subtitles and no watermark.")
LABB = ("The setting is a sparse school lab sketched in a few loose blue lines on the grid paper: a simple wooden lab "
        "bench at chest height, a window outline far behind, and nothing else. No brand names, no labels and no "
        "lettering anywhere.")
BANK = ("On the bench, in the upper middle of the frame, stand a small rectangular battery, a small round light bulb "
        "in a simple holder, and two thin coiled wires lying loose beside them")
TOM = "The setting is plain grid paper with only a faint sketched lab bench edge far behind her."

AI = {
  1: f"{LABB} {BANK}, with empty paper below the bench. Medium shot from the waist up: she stands behind the bench, "
     f"her upper body in the upper two thirds of the frame, holding the free end of one wire with a small red "
     f"crocodile clip, the single red accent, between finger and thumb just above the battery. She leans in with her "
     f"tongue poking out in concentration and her eyes fixed on the clip, slowly lowering it toward the battery but "
     f"not yet touching it. The bulb stays unlit.",
  3: f"{TOM} Close-up from a slightly low angle: her face fills the upper half of the frame, looking straight into "
     f"the camera. The single red accent is only the strap of her goggles. She leans toward the viewer, raises both "
     f"eyebrows high with a curious, expectant smile and opens one palm toward the camera as if inviting an answer, "
     f"then holds still.",
  6: f"{LABB} A round wall clock with a plain face and no numerals hangs high on the wall in the upper left of the "
     f"frame. Full shot: she sits slumped on a tall lab stool beside the bench, her elbow on the bench and her cheek "
     f"squashed against her hand, in the upper two thirds of the frame, staring at a long thin wire stretched along "
     f"the bench top; the wire is the single red accent. She lets out a huge, exaggerated yawn that stretches her "
     f"whole face, and her eyelids droop.",
  7: f"{LABB} {BANK}; the bulb glows with a soft pale yellow-cream glow drawn as a few loose ink rays, and the bulb "
     f"is the single red accent through its red-tinted base. Medium shot from the chest up: she stands behind the "
     f"bench in the upper two thirds of the frame, looking down at the glowing bulb, then slowly lifts her head and "
     f"scratches the side of her messy bun with one finger, her eyebrows knitting together in a puzzled frown.",
  9: f"{TOM} Medium close-up from the waist up: she stands in the upper two thirds of the frame, facing the camera, "
     f"holding up a long clear glass tube horizontally at eye height with both hands, the tube packed end to end with "
     f"small round white marbles, one of them red, the single red accent. She lifts the tube slightly toward the "
     f"camera and peers along it with one eye wide and the other squinting, grinning.",
  14: f"{TOM} Medium close-up from the waist up: she stands in the upper two thirds of the frame, facing the camera. "
      f"The single red accent is only the strap of her goggles. Her face lights up in an ecstatic eureka grin, her "
      f"eyebrows shoot up and she gives a small playful two-handed shove toward the camera with both palms, as if "
      f"giving the viewer a friendly push, then freezes in that pose beaming.",
  15: f"{LABB} {BANK}; the bulb glows softly with a few loose ink rays, and its red-tinted base is the single red "
      f"accent. Medium shot from the waist up: she stands behind the bench in the upper part of the frame, leaving "
      f"the lower third of the frame as empty paper. She gives the glowing bulb a proud little pat on its holder, "
      f"then turns to the camera with a warm, slightly goofy wink and holds still smiling.",
}
EGNA = {
  2: "Egen animation: kretsen ritad i kulspets på rutpapper (35–60 % av höjden): batteri till vänster, lampa till "
     "höger, två sladdar. Sista sladden kopplas, och lampan tänds i samma ögonblick (gula strålar i kulspets). "
     "Sladdarna fylls av små blå elektronprickar, och ett frågetecken svävar över sladden.",
  4: "Egen animation: närbild på en bit av sladden (40–60 % av höjden) med en millimeterskala under. De blå "
     "elektronerna driver långsamt från minuspolens sida mot pluspolens, en tiondels millimeter per sekund, och "
     "skalan visar hur kort sträckan blir på 4 sekunder (0,4 mm). Texten 0,1 mm/s tonar in ovanför.",
  5: "Egen animation: kapplöpning längs samma millimeterskala. En snigel i kulspets och en elektron startar vid noll. "
     "Under scenens 4 sekunder hinner snigeln 4 mm (1 mm/s) och elektronen 0,4 mm. Snigeln glider ifrån.",
  8: "Egen animation: sladden i genomskärning (35–60 % av höjden), tätt fylld av blå elektronprickar hela vägen från "
     "batteriet till lampan. Prickarna står nästan stilla och darrar bara lite.",
  10: "Egen animation: ett genomskinligt rör fullt av kulor i kulspets, på rad (45 % av höjden). En hand till vänster "
      "trycker in en ny kula i vänstra änden.",
  11: "Egen animation: samma rör. I samma ögonblick som kulan trycks in trillar en kula ut ur högra änden. Varje kula "
      "har bara flyttat sig en kuldiameter. En kort blå båge visar knuffen som går genom hela raden.",
  12: "Egen animation: kretsen från scen 2. En blå fältfront (streckad, pilspetsar mitt på linjerna) sveper från "
      "batteriet längs båda sladdarna fram till lampan på en bråkdel av en sekund, och lampan tänds.",
  13: "Egen animation: samma krets i närbild på sladden. Alla elektronprickar börjar driva samtidigt, även de inne i "
      "lampan, lika långsamt som i scen 4. Lampan lyser.",
}

ai_nr = sorted(AI)
SCENER = 15
rader = ["AGENT INSTRUCTION", "",
  f"You are generating {len(ai_nr)} animated clips for one continuous short film in 9:16 vertical format. A character "
  "sheet is attached showing the recurring main character in several views, expressions and poses. Use it as the "
  "visual reference for that character in every clip, and build each clip's background from its own prompt. Every "
  "clip is exactly 4 seconds. Generate all clips in order, without stopping, without asking for confirmation and "
  "without summarising between clips. The character, the blue ballpoint ink style, the cream squared paper, the single "
  "red accent and the paper grain must stay identical in every clip so they cut together as one film. The same lab "
  "bench, small battery and light bulb must also look identical in every clip where they appear. "
  f"Deliver all clips in order, labelled by scene number (scenes {', '.join(map(str, ai_nr[:-1]))} and {ai_nr[-1]}).", ""]
plan, js = [], []
for n in range(1, SCENER + 1):
    rad = manus.get(n, '(inget tal, slutskylten läggs på i redigeringen)')
    if n in AI:
        p = f"This is a 4-second hand-drawn 2D animated clip in 9:16 vertical format. {figur} {AI[n]} {husstil} {TYST} {SLUT}"
        rader += [f"Scene {n}", "", p, ""]
        js.append({'scen': n, 'prompt': p})
        plan += [f"Scen {n} · 4 s · AI-SCEN", f'"{rad}"', ""]
    else:
        plan += [f"Scen {n} · 4 s · EGEN INSPELNING", f'"{rad}"', "", EGNA[n], ""]
open(os.path.join(FILM, 'scenprompter.txt'), 'w', encoding='utf-8').write('\n'.join(rader))
json.dump(js, open(os.path.join(FILM, 'scenprompter.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
open(os.path.join(FILM, 'scenplan.txt'), 'w', encoding='utf-8').write('\n'.join(plan))
print(len(js), 'AI-scener;', len(open(os.path.join(FILM, 'scenprompter.txt'), encoding='utf-8').read()), 'tecken')
