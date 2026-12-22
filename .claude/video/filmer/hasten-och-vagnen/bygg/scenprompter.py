# Bygger scenprompter.txt/.json och scenplan.txt för filmen "Hästen och
# vagnen" ur masterpromptens låsta block (Mattias figurblock, som i
# masterprompten står under Nils gamla namn, och husstilen citeras ordagrant).
#   python -I scenprompter.py
import json, os, re

HAR = os.path.dirname(os.path.abspath(__file__))
FILM = os.path.dirname(HAR)
MP = os.path.join(FILM, '..', '..', 'masterprompt-labbfolket.md')
mp = open(MP, encoding='utf-8').read()

def platta(s):
    return re.sub(r'\s+', ' ', s).strip()

husstil = platta(re.search(r'### HUSSTIL[^\n]*\n\n(.*?)\n\n###', mp, re.S).group(1))
figur = platta(re.search(r'Detta är (?:Nils|Mattias) LÅSTA FIGURBLOCK[^\n]*\n\n"(.*?)"\n', mp, re.S).group(1))
manus = {m['scen']: m['undertext'] for m in json.load(open(os.path.join(FILM, 'manus.json'), encoding='utf-8'))['segment']}

TYST = 'The clip is silent: no voice, no narration, no dialogue, no music and no sound effects.'
SLUT = ("The camera stays locked or moves only in a very slow push-in; the character's design, clothing and "
        "proportions never change; the squared paper and paper grain stay consistent; no glitching, no warping, "
        "no morphing, no flickering, no extra limbs, no duplicate characters, no unintended characters, no "
        "on-screen text, no numbers, no letters, no subtitles and no watermark.")
VAG = ("The setting is a sparse country road sketched in a few loose blue lines on the grid paper in soft morning "
       "light, with a single wooden fence post and a few tufts of grass. No brand names, no labels and no lettering "
       "anywhere.")
HAST = ("a friendly, sturdy farm horse drawn in the same blue ballpoint ink with a light blue wash mane, wearing a "
        "simple collar harness")
VAGN = "a small two-wheeled wooden farm cart loaded with a few sacks"
TOM = "The setting is plain grid paper with only a faint sketched horizon line far behind him."

AI = {
  1: f"{VAG} {HAST[0].upper() + HAST[1:]} stands hitched by two wooden shafts to {VAGN}; the horse's collar harness "
     f"is the single red accent. The horse and cart are seen side-on, facing right, across the middle of the frame, "
     f"between the top fifth and the two-thirds line, with empty paper above and below them. The character stands at "
     f"the left edge in a full shot, slightly smaller than the horse, and raises his arm and points enthusiastically "
     f"at the horse, his eyebrows lifting. The horse and cart stay where they are.",
  3: f"{VAG} Medium close-up from the chest up: his head and shoulders fill the upper middle of the frame, and behind "
     f"him, small and slightly to the right, {HAST} stands hitched by two wooden shafts to {VAGN}. The single red "
     f"accent is only the strap of his goggles. He slowly scratches the back of his head with one hand while his "
     f"eyebrows knit together in a puzzled frown and his eyes drift from the horse to the cart and back.",
  4: f"{TOM} Close-up from a slightly low angle: his face fills the upper half of the frame, looking straight into "
     f"the camera. The single red accent is only the strap of his goggles. He leans toward the viewer, raises both "
     f"eyebrows high with a curious, expectant smile and opens one palm toward the camera as if inviting an answer, "
     f"then holds still.",
  5: f"{VAG} Medium shot: he stands at the left, seen from the knees up, his upper body in the upper two thirds of "
     f"the frame, looking toward the right edge of the frame, where only the back end of {VAGN} is visible as it "
     f"slips out of the picture, leaving a few sketchy dust puffs on the road at mid-height. The cart's back board is "
     f"the single red accent. He does a big double take: his head snaps toward the right edge, his eyes go wide and "
     f"his jaw drops in delighted surprise.",
  9: f"{VAG} Side-on medium shot: {HAST} stands calmly facing right, filling the upper middle of the frame, its body "
     f"between the top fifth and the two-thirds line, with no cart in the picture. The character stands beside the "
     f"horse's shoulder, leaning forward, holding a large round magnifying glass with a red handle, the single red "
     f"accent. He slowly raises the magnifying glass toward the horse's body and peers through it with one eye wide "
     f"and curious.",
  14: f"{TOM} Medium close-up from the waist up: he stands in the upper two thirds of the frame, facing the camera, "
      f"holding up a short red rope, the single red accent, stretched between his two hands at chest height. His "
      f"face lights up in an ecstatic eureka grin, his eyebrows shoot up and he gives the rope a small proud lift "
      f"toward the camera.",
  15: f"{VAG} Medium shot: he stands beside {HAST}, both in the upper part of the frame with the horse's head turned "
      f"toward him, leaving the lower third of the frame as empty paper; the horse's collar harness is the single red "
      f"accent. He gives the horse a gentle pat on the neck, then turns to the camera with a warm, slightly goofy "
      f"wink and holds still smiling.",
}
EGNA = {
  2: "Egen animation: häst och vagn i profil (fronten åt höger, 25–60 % av höjden). En blå pil på skaklarna "
     "framåt (hästens kraft på vagnen), sedan en röd pil exakt lika lång med svansen i selen vid hästens bringa, "
     "bakåt (vagnens kraft på hästen). Raka pilände, svansen i angreppspunkten.",
  6: "Egen animation: den röda pilen glider ned och läggs parallellt intill den blå, så att längderna jämförs "
     "sida vid sida; ett blått likhetsstreck blinkar; pilen glider tillbaka till selen.",
  7: "Egen animation: sprängskiss. Hästen glider upp (20–40 %), vagnen ned (45–65 %) med skaklarna. Röda pilen "
     "följer hästen, blå pilen vagnen. Hästen ringas in rött, vagnen blått.",
  8: "Egen animation: samma sprängskiss. Blå pilen pulserar på \"hästens kraft på vagnen\", röda på \"vagnens "
     "kraft på hästen\".",
  10: "Egen animation: närbild på bakhov mot marken (marken vid 55 %). Hoven pressas bakåt, en jordkoka knuffas. "
      "Blå pil från kontaktpunkten bakåt längs marken (hovens kraft på marken).",
  11: "Egen animation: samma närbild. Röd pil exakt lika lång från samma kontaktpunkt framåt (markens kraft på "
      "hästen); blå tonar ned. Sista sekunden zoom ut mot hela hästen.",
  12: "Egen animation: hästen ensam i profil, vågräta krafter skalenligt. Markens kraft framåt vid hovarna 1,5, "
      "vagnens kraft bakåt i selen 1,0. Streckad resultant framåt 0,5. Inga lodräta krafter.",
  13: "Egen animation: vagnen ensam i profil. Hästens kraft framåt i skaklarna 1,0, friktion bakåt vid hjulens "
      "kontaktpunkt 0,7. Streckad resultant framåt 0,3 (hästen tyngre än vagnen, samma acceleration).",
}

ai_nr = sorted(AI)
SCENER = 15
rader = ["AGENT INSTRUCTION", "",
  f"You are generating {len(ai_nr)} animated clips for one continuous short film in 9:16 vertical format. A character "
  "sheet is attached showing the recurring main character in several views, expressions and poses. Use it as the "
  "visual reference for that character in every clip, and build each clip's background from its own prompt. Every "
  "clip is exactly 4 seconds. Generate all clips in order, without stopping, without asking for confirmation and "
  "without summarising between clips. The character, the blue ballpoint ink style, the cream squared paper, the single "
  "red accent and the paper grain must stay identical in every clip so they cut together as one film. The same "
  "friendly farm horse and the same small wooden cart must also look identical in every clip where they appear. "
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
