# Bygger omslagsprompterna (9:16 och 16:9) till omslag.txt ur masterpromptens låsta block.
import os, re
HAR = os.path.dirname(os.path.abspath(__file__)); FILM = os.path.dirname(HAR)
mp = open(os.path.join(FILM, '..', '..', 'masterprompt-labbfolket.md'), encoding='utf-8').read()
platta = lambda s: re.sub(r'\s+', ' ', s).strip()
husstil = platta(re.search(r'### HUSSTIL[^\n]*\n\n(.*?)\n\n###', mp, re.S).group(1))
figur = platta(re.search(r'Detta är (?:Nils|Mattias) LÅSTA FIGURBLOCK[^\n]*\n\n"(.*?)"\n', mp, re.S).group(1))
SLUT = "no small details that disappear at thumbnail size, no watermark, no logos, no emoji."
def p(fmt, lay):
    return (f"A single still cover image for a short educational film, in {fmt}. {figur} {lay} The headline reads "
            f"exactly \"HUR KOMMER DE IVÄG?\" in bold, chunky, hand-lettered blue ballpoint capital letters with thick "
            f"strokes, spelled exactly like that in Swedish with the letter Ä, and no other text anywhere. Big simple "
            f"shapes and strong contrast that read clearly at 200 pixels wide. {husstil} {SLUT}")
V = ("Layout: the main character stands on the left third of the frame in a big, expressive double take, eyes huge, "
     "eyebrows shooting up, one hand pointing to the right. The right two thirds show a large, simple side view of a "
     "friendly sturdy farm horse drawn in blue ballpoint ink with a light blue wash mane, hitched by two wooden shafts "
     "to a small two-wheeled farm cart painted in the single warm red accent (#c8324a), the cart large and bold.")
VERT = "Layout: " + V[8:].replace("left third of the frame", "lower left of the frame").replace(
    "The right two thirds show", "The middle of the frame shows") + " The headline sits across the top quarter of the frame."
BRED = V + " The headline sits across the top of the frame above the horse and cart."
open(os.path.join(FILM, 'omslag.txt'), 'w', encoding='utf-8').write(
    "Generate two still images (not videos) with Nano Banana, using the attached character sheet as the reference "
    "for the main character. Image 1 is 9:16 vertical, image 2 is 16:9 horizontal. Generate both without asking for "
    "confirmation.\n\nImage 1 (9:16)\n\n" + p("9:16 vertical format", VERT) + "\n\nImage 2 (16:9)\n\n" + p("16:9 horizontal format", BRED) + "\n")
print(open(os.path.join(FILM, 'omslag.txt'), encoding='utf-8').read()[:1500])
