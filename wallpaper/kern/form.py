"""Schreibt form.png: Höhe, Linien und Laufweg des Zeichens für die Shader.

Die Linien kommen aus der gültigen Kreiskonstruktion (tools/build_logo_circles.py).
Rot: Höhe der Falten. Grün: Nähe zur nächsten Linie, 1 auf der Linie, 0 ab Abstand WEIT.
Blau: wann das Licht diese Stelle der Linie erreicht, 0 bis 1.
Braucht numpy und Pillow. Nach einer Änderung bauen.mjs ausführen.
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


abstand, lauf, treffer = np.full(len(Q), 9.), np.zeros(len(Q)), []
for pfad, a, b in WEGE:
    d, i = naechster(pfad.astype('float32')); treffer.append((d, i, pfad))
    lauf = np.where(d < abstand, a + (b - a) * i / (len(pfad) - 1), lauf); abstand = np.minimum(d, abstand)


def stufe(t, hoch, weit_hoch, weit_tief, enden):
    """Eine Falte: auf der einen Seite der Linie ein Rücken, auf der anderen ein Tal."""
    d, i, pfad = t; w = i / (len(pfad) - 1); tang = np.gradient(pfad, axis=0)[i]; m = Q - pfad[i]
    seite = np.sign(tang[:, 0] * m[:, 1] - tang[:, 1] * m[:, 0]) * hoch
    voll = np.clip(w / enden[0], 0, 1) * (np.clip((1 - w) / enden[1], 0, 1) if enden[1] else 1)
    return np.where(seite > 0, .46 * np.exp(-(d / weit_hoch) ** 2), -.5 * np.exp(-(d / weit_tief) ** 1.5)) * voll


glatt = lambda a, b, x: (lambda y: y * y * (3 - 2 * y))(np.clip((x - a) / (b - a), 0, 1))
r = np.hypot(*Q.T); loch = np.hypot(Q[:, 0] - H[0], Q[:, 1] - H[1]) - r0
rand = np.minimum(1 - r, loch)
hoehe = .55 * np.sqrt(np.clip(1 - (1 - np.clip(rand / .3, 0, 1)) ** 2, 0, 1))
falte = np.concatenate([L1, NU[1:]]); treffer[0] = (*naechster(falte.astype('float32')), falte)  # der Rücken läuft in die Kerbe weiter
hoehe += stufe(treffer[0], 1, .24, .17, (.25, 0)) + stufe(treffer[5], -1, .2, .2, (.2, .35)) + .45 * stufe(treffer[6], -1, .18, .2, (.35, .6))
# Nur die offene Kerbe rundet die Kante ab, am Knoten läuft die Fläche durch.
auslauf = lambda w: .06 * np.clip(1 - w / .45, 0, 1)
kerbe = np.minimum(treffer[1][0] + auslauf(treffer[1][1] / (len(NU) - 1)), treffer[3][0] + auslauf(1 - treffer[3][1] / (len(NL) - 1)))
hoehe *= glatt(0, .05, np.minimum(rand, kerbe)) * (rand > 0)
alpha = np.asarray(Image.open(os.path.join(HIER, 'logo.png')).convert('RGBA').resize((N, N), Image.LANCZOS))[..., 3].reshape(-1) / 255
hoehe = np.clip(hoehe, 0, 1).reshape(N, N)
for achse in (0, 1) * 50:  # weiche Kanten, Sand hat keine Stufen
    hoehe = (np.roll(hoehe, 1, achse) + 2 * hoehe + np.roll(hoehe, -1, achse)) / 4
hoehe = hoehe.reshape(-1) * alpha
bild = np.stack([hoehe, 1 - np.clip(abstand / WEIT, 0, 1), lauf], -1).reshape(N, N, 3)
bild[..., 0] += (np.random.default_rng(7).random((N, N)) - .5) / 255 * (bild[..., 0] > .02)  # gegen Stufen in der Spiegelung
# Nur das Viertel oben links, der Rest von form.png kommt aus packen.py.
ziel = os.path.join(HIER, 'form.png'); ganz = Image.open(ziel).convert('RGB') if os.path.exists(ziel) else Image.new('RGB', (1024, 1024))
ganz.paste(Image.fromarray((np.clip(bild, 0, 1) * 255 + .5).astype('uint8')), (0, 0)); ganz.save(ziel, optimize=True)
