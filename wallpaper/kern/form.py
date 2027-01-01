"""Schreibt Linien und Laufweg des Zeichens in form.png, für die Lichtspur.

Die Linien kommen aus der gültigen Kreiskonstruktion (tools/build_logo_circles.py).
Grün: Nähe zur nächsten Linie, 1 auf der Linie, 0 ab Abstand WEIT.
Blau: wann das Licht diese Stelle der Linie erreicht, 0 bis 1.
Rot, die Höhe, kommt aus packen.py. Braucht numpy und Pillow. Danach packen.py ausführen.
"""
import math, os, sys

sys.dont_write_bytecode = True
import numpy as np
from PIL import Image

HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, '..', '..', 'tools'))
import build_logo_circles as k  # noqa: E402

N, WEIT = 512, .25
g = k.construct(k.HARMONIC)
O, R = g['O'], g['R']


def punkte(bogen, n=500):
    """Gleichmässig verteilte Punkte einer Bogenkette, y nach oben, Aussenradius 1."""
    lang = [a.r * a.phi for a in bogen]
    p = [a.at(i / m) for a, l in zip(bogen, lang) for m in [max(2, round(n * l / sum(lang)))] for i in range(m)]
    p.append(bogen[-1].end)
    return np.array([((x - O[0]) / R, -(y - O[1]) / R) for x, y in p])


def kreis(mitte, r, a0, a1, n=900):
    a = np.radians(np.linspace(a0, a1, n))
    return np.stack([mitte[0] + r * np.cos(a), mitte[1] + r * np.sin(a)], 1)


L1, L2, NU, NL, TB = (punkte(g[x]) for x in ('L1c', 'L2c', 'NU', 'NL', 'TB'))
winkel = lambda p: math.degrees(math.atan2(p[1], p[0]))
H, r0 = ((g['H'][0] - O[0]) / R, -(g['H'][1] - O[1]) / R), g['r0'] / R
# Das Licht startet an der Öffnung, folgt der Spirale nach aussen, läuft um den Rand und kehrt zurück.
WEGE = [(L1, 0, .34), (NU, .34, .42), (kreis((0, 0), 1, winkel(NU[-1]), 360 + winkel(NL[-1])), .42, .93),
        (NL[::-1], .93, 1), (kreis(H, r0, 0, -360), 0, .2), (L2, .1, .55), (TB, .36, .6)]

v, u = np.mgrid[0:N, 0:N]
Q = np.stack([((u + .5) / N - .50068) / .47973, -((v + .5) / N - .50132) / .47973], -1).reshape(-1, 2).astype('float32')


def naechster(pfad):
    d, i = np.empty(len(Q)), np.empty(len(Q), int)
    for s in range(0, len(Q), 8192):
        m = ((Q[s:s + 8192, None] - pfad[None]) ** 2).sum(-1)
        i[s:s + 8192] = m.argmin(1); d[s:s + 8192] = np.sqrt(m.min(1))
    return d, i


abstand, lauf = np.full(len(Q), 9.), np.zeros(len(Q))
for pfad, a, b in WEGE:
    d, i = naechster(pfad.astype('float32'))
    lauf = np.where(d < abstand, a + (b - a) * i / (len(pfad) - 1), lauf); abstand = np.minimum(d, abstand)

bild = np.stack([np.zeros(len(Q)), 1 - np.clip(abstand / WEIT, 0, 1), lauf], -1).reshape(N, N, 3)
# Nur das Viertel oben links, der Rest von form.png kommt aus packen.py.
ziel = os.path.join(HIER, 'form.png'); ganz = Image.open(ziel).convert('RGB') if os.path.exists(ziel) else Image.new('RGB', (1024, 1024))
ganz.paste(Image.fromarray((np.clip(bild, 0, 1) * 255 + .5).astype('uint8')), (0, 0)); ganz.save(ziel, optimize=True)
