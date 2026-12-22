"""Utvecklingsserver för Fysiklabbet.

Som `python -m http.server` men med Cache-Control: no-store på alla svar,
så att webbläsaren aldrig serverar gamla kopior av HTML/JS/CSS efter en
redigering.

    python .claude/dev-server.py [port] [adress]

Adressen är 127.0.0.1 som standard — servern syns då bara på den här
datorn. Ange 0.0.0.0 för att nå sidan från telefon och surfplatta i
hemmanätverket (http://<datorns IP>:<port>). Då gäller också
LOKALA_MAPPAR nedan: mappar som aldrig ska lämna datorn (upphovsrätts-
skyddade PDF:er, .git, Obsidian-valvet) svarar 404 i stället för att
serveras ut på nätverket.
"""
import os
import socket
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import unquote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
BIND = sys.argv[2] if len(sys.argv) > 2 else '127.0.0.1'

# Bara relevant när servern är öppen mot nätverket. Namnen matchas mot
# sökvägens första led, skiftlägesokänsligt.
LOKALA_MAPPAR = {
    'genomgångar', 'uppgifter', 'kursprovsuppgifter', 'np',
    'docs-vault', '.git', 'tillfälligt', 'kurslitteratur', 'tyngdpunkten',
    'helsingfors',
}


class NoCacheHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, must-revalidate')
        self.send_header('Expires', '0')
        super().end_headers()

    def _sparrad(self):
        if BIND in ('127.0.0.1', 'localhost'):
            return False
        forsta = self.path.lstrip('/').split('/', 1)[0].split('?', 1)[0]
        return unquote(forsta).lower() in LOKALA_MAPPAR

    def send_head(self):
        if self._sparrad():
            self.send_error(404, 'Not Found')
            return None
        # Range-anrop (206): utan dem spelar Safari på iPhone inte upp video,
        # och ingen webbläsare kan spola i en film.
        self._range_kvar = None
        rng = self.headers.get('Range', '')
        path = self.translate_path(self.path)
        if rng.startswith('bytes=') and os.path.isfile(path):
            try:
                a, b = rng[6:].split(',')[0].strip().split('-')
                size = os.path.getsize(path)
                start = int(a) if a else size - int(b)
                end = int(b) if a and b else size - 1
                end = min(end, size - 1)
                if start < 0 or start > end:
                    raise ValueError
            except ValueError:
                self.send_error(416, 'Range Not Satisfiable')
                return None
            f = open(path, 'rb')
            f.seek(start)
            self.send_response(206)
            self.send_header('Content-type', self.guess_type(path))
            self.send_header('Accept-Ranges', 'bytes')
            self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
            self.send_header('Content-Length', str(end - start + 1))
            self.end_headers()
            self._range_kvar = end - start + 1
            return f
        return super().send_head()

    def copyfile(self, source, outputfile):
        if self._range_kvar is None:
            return super().copyfile(source, outputfile)
        kvar = self._range_kvar
        while kvar > 0:
            buf = source.read(min(65536, kvar))
            if not buf:
                break
            outputfile.write(buf)
            kvar -= len(buf)


def lokal_ip():
    """Datorns adress i hemmanätverket (ingen trafik skickas)."""
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(('192.168.1.1', 1))
        return s.getsockname()[0]
    except OSError:
        return socket.gethostbyname(socket.gethostname())
    finally:
        s.close()


if __name__ == '__main__':
    print(f'Serverar {ROOT} på http://localhost:{PORT} (cache avstängd)')
    if BIND not in ('127.0.0.1', 'localhost'):
        print(f'Nätverket: http://{lokal_ip()}:{PORT}  '
              f'(spärrade mappar: {", ".join(sorted(LOKALA_MAPPAR))})')
    # Standardkön (5) räcker inte när flera webbläsare/testskript laddar
    # katalog.html samtidigt (ett tjugotal skript per sida): överskjutande
    # anslutningar nekades med ERR_CONNECTION_REFUSED.
    ThreadingHTTPServer.request_queue_size = 128
    ThreadingHTTPServer((BIND, PORT), NoCacheHandler).serve_forever()
