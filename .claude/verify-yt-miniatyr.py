"""Verifiera att varje inbäddad genomgångsfilm har RÄTT miniatyr på YouTube.

Varför: visningsbilden i ett `::: video`-block med `youtube:` är den miniatyr
som ligger på YouTube, inte något vi har i repot. 2026-12-11 visade filmen
"3.2 Magnetfält kring lång, rak ledare" (fy2-3.2) miniatyren "Vattenvågor och
brytningslagen": fel bild hade laddats upp i YouTube Studio. Själva filmen
var rätt, så ingenting såg trasigt ut på sajten förrän någon tittade.

Vad skriptet gör, för varje `::: video` med `youtube:` i data/teori/*.md:
  1. Hämtar filmens titel via YouTubes oEmbed och kontrollerar att den börjar
     med avsnittets nummer ("3.2 …" för fy2-3.2).
  2. Hämtar miniatyren (maxresdefault.jpg) och jämför den med den lokala
     miniatyren .shots/genomgang-video/<avsnitt>/yt/miniatyr.jpg (eller .png).
     Jämförelsen görs på nedskalade gråskalebilder; skillnaden ska vara liten.
     Den lokala miniatyren jämförs dessutom mot ALLA andra filmers
     YouTube-miniatyrer: liknar YouTube-bilden en annan films miniatyr mer
     än sin egen är det ett fel, och skriptet säger vilken film bilden hör till.

  3. Hämtar filmens beskrivning och kontrollerar att den länkar till just
     det här avsnittet (katalog.html?id=<avsnitt>).

Saknas den lokala miniatyren (filmen gjord på en annan dator) görs bara
titelkontrollen, med en varning.

Kör:  python .claude/verify-yt-miniatyr.py [avsnitts-id …]
Kräver nätverk och Pillow (PIL).

Kör den EFTER varje uppladdning av en miniatyr i YouTube Studio, innan
filmen bäddas in. YouTube kan ta någon minut att byta bilden i i.ytimg.com.
"""
import io
import json
import os
import re
import sys
import urllib.parse
import urllib.request

from PIL import Image, ImageOps

ROT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEORI = os.path.join(ROT, 'data', 'teori')
# Miniatyrerna ligger i huvudkatalogens .shots, även när skriptet körs i en worktree.
SHOTS_KANDIDATER = [
    os.path.join(ROT, '.shots', 'genomgang-video'),
    r'C:\claude\Fysiklabbet\.shots\genomgang-video',
]
GRANS = 0.10      # medelavvikelse (0–1) som räknas som samma bild
STORLEK = (64, 36)


def hamta(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'verify-yt-miniatyr'})
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.read()


def videor():
    ut = []
    for namn in sorted(os.listdir(TEORI)):
        if not namn.endswith('.md'):
            continue
        avsnitt = namn[:-3]
        with open(os.path.join(TEORI, namn), encoding='utf-8') as f:
            text = f.read()
        for block in re.findall(r'^::: video\s*\n(.*?)^:::\s*$', text, re.S | re.M):
            m = re.search(r'^youtube:\s*(\S+)', block, re.M)
            if m:
                ut.append((avsnitt, m.group(1)))
    return ut


def till_vektor(data):
    im = Image.open(io.BytesIO(data)).convert('RGB')
    # YouTubes hqdefault har svarta band; maxres är 16:9 som våra miniatyrer.
    im = ImageOps.fit(im, (1280, 720))
    return list(im.convert('L').resize(STORLEK, Image.BILINEAR).tobytes())


def avvikelse(a, b):
    return sum(abs(x - y) for x, y in zip(a, b)) / (255.0 * len(a))


def lokal_miniatyr(avsnitt):
    for bas in SHOTS_KANDIDATER:
        for ext in ('jpg', 'png'):
            p = os.path.join(bas, avsnitt, 'yt', 'miniatyr.' + ext)
            if os.path.exists(p):
                return p
    return None


def yt_miniatyr(vid):
    for namn in ('maxresdefault', 'sddefault', 'hqdefault'):
        try:
            return hamta('https://i.ytimg.com/vi/%s/%s.jpg' % (vid, namn))
        except Exception:
            continue
    return None


def visat_nummer(avsnitt):
    """Numret som sajten visar. Det skiljer sig från id:t i Fysik nivå 2
    kapitel 3 (fältet visas i data/katalog.js): fy2-3.5 visas som 3.7."""
    nummer = avsnitt.split('-', 1)[1]
    if not avsnitt.startswith('fy2-'):
        return nummer
    rot = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    with open(os.path.join(rot, 'data', 'katalog.js'), encoding='utf-8') as fil:
        m = re.search(r"num: '" + re.escape(nummer) + r"', visas: '([^']+)'", fil.read())
    return m.group(1) if m else nummer


def main():
    urval = set(sys.argv[1:])
    alla = videor()
    fel, varn = [], []

    yt = {}
    for avsnitt, vid in alla:
        data = yt_miniatyr(vid)
        if data:
            yt[avsnitt] = till_vektor(data)

    for avsnitt, vid in alla:
        if urval and avsnitt not in urval:
            continue
        nummer = avsnitt.split('-', 1)[1]          # fy2-3.2 -> 3.2
        try:
            info = json.loads(hamta('https://www.youtube.com/oembed?format=json&url=' +
                                    urllib.parse.quote('https://www.youtube.com/watch?v=' + vid)))
            titel = info.get('title', '')
            if not any(re.match(re.escape(n) + r'(\s|$)', titel) for n in (nummer, visat_nummer(avsnitt))):
                fel.append('%s: YouTube-titeln "%s" börjar inte med %s (fel film-id?)' % (avsnitt, titel, nummer))
        except Exception as e:
            varn.append('%s: kunde inte hämta titeln för %s (%s)' % (avsnitt, vid, e))

        # Beskrivningen ska länka till just det här avsnittet. (fy2-2.9 hade
        # fy2-2.10:s beskrivning samtidigt som miniatyren var fel.)
        try:
            sida = hamta('https://www.youtube.com/watch?v=' + vid + '&hl=sv').decode('utf-8', 'replace')
            m = re.search(r'"shortDescription":"((?:[^"\\]|\\.)*)"', sida)
            if m:
                beskr = json.loads('"' + m.group(1) + '"')
                lankar = set(re.findall(r'katalog\.html\?id=([a-z0-9.\-]+?)(?=[^a-z0-9.\-]|\.?$)', beskr, re.M))
                lankar = {l.rstrip('.') for l in lankar}
                if avsnitt not in lankar:
                    fel.append('%s: YouTube-beskrivningen länkar till %s, inte till %s (fel beskrivning?)'
                               % (avsnitt, ', '.join(sorted(lankar)) or 'inget avsnitt', avsnitt))
            else:
                varn.append('%s: hittade ingen beskrivning på YouTube-sidan' % avsnitt)
        except Exception as e:
            varn.append('%s: kunde inte hämta beskrivningen för %s (%s)' % (avsnitt, vid, e))

        if avsnitt not in yt:
            varn.append('%s: kunde inte hämta miniatyren för %s' % (avsnitt, vid))
            continue
        lokal = lokal_miniatyr(avsnitt)
        if not lokal:
            varn.append('%s: ingen lokal miniatyr att jämföra med' % avsnitt)
            continue
        with open(lokal, 'rb') as f:
            egen = till_vektor(f.read())
        d = avvikelse(egen, yt[avsnitt])
        # Vilken annan films lokala miniatyr liknar YouTube-bilden mest?
        bast, bast_d = None, d
        for annat, _ in alla:
            if annat == avsnitt:
                continue
            p = lokal_miniatyr(annat)
            if not p:
                continue
            with open(p, 'rb') as f:
                dd = avvikelse(till_vektor(f.read()), yt[avsnitt])
            if dd < bast_d:
                bast, bast_d = annat, dd
        if bast:
            fel.append('%s: YouTube-miniatyren (%s) liknar %s:s miniatyr mer än sin egen '
                       '(avvikelse %.3f mot egen %.3f). Ladda upp %s.' % (avsnitt, vid, bast, bast_d, d, lokal))
        elif d > GRANS:
            fel.append('%s: YouTube-miniatyren (%s) skiljer sig från %s (avvikelse %.3f > %.2f)'
                       % (avsnitt, vid, lokal, d, GRANS))

    for v in varn:
        print('VARNING ' + v)
    for f_ in fel:
        print('FEL     ' + f_)
    print('%d filmer granskade, %d fel, %d varningar' %
          (len([1 for a, _ in alla if not urval or a in urval]), len(fel), len(varn)))
    sys.exit(1 if fel else 0)


if __name__ == '__main__':
    main()
