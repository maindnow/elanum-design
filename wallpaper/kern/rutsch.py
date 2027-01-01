"""Rechnet, wie der Sand vom aufsteigenden Zeichen rutscht, und schreibt ablauf.npz in die Ablage.

Das Zeichen ist der Körper aus koerper.py: eine glatte Kugel mit Spirale, Schweif, Öffnung und Kerbe.
Er hebt sich aus dem Sand. Sand bleibt liegen, bis der Hang steiler ist als sein
Schüttwinkel, dann rutscht er zum tieferen Nachbarn: in die Schnitte, durch die Öffnung, aus der Kerbe.

Aufruf nach koerper.py:  python3 rutsch.py ABLAGE   (rund 40 Sekunden, braucht numpy und Pillow)
"""
import os, sys
sys.dont_write_bytecode = True
import numpy as np
from koerper import glatt, heben, lesen, weich

ABLAGE = sys.argv[1]
WEIT, N = 1.6, 192     # Rechenfeld von -WEIT bis WEIT, N² Zellen
BILDER = 32

# Ablauf
dx = 2 * WEIT / N
v, u = np.mgrid[0:N, 0:N]
x, y = ((u + .5) / N * 2 - 1) * WEIT, -((v + .5) / N * 2 - 1) * WEIT
r = np.hypot(x, y)
k = np.load(os.path.join(ABLAGE, 'koerper.npz'))
fest = lesen(k['da'], np.clip(x, -1, 1), np.clip(y, -1, 1)) * (r < 1) > .5
Z = lesen(k['z'], x, y); BODEN = -1.3
rng = np.random.default_rng(3)
rau = weich(rng.random((N, N)), 2); rau = (rau - rau.mean()) / rau.std()
grund = lambda t: np.where(fest, Z + heben(t), BODEN)
S = -grund(0)                                   # überall eben bis zur Höhe 0
S += .012 * weich(rau, 6)
NACHBAR = [(0, 1, 1.), (1, 0, 1.), (1, 1, 2 ** .5), (1, -1, 2 ** .5)]
SCHRITTE, JE = BILDER * 4, 110
bilder = []
for schritt in range(SCHRITTE):
    t = (schritt + 1) / SCHRITTE; B = grund(t); rutscht = np.zeros((N, N))
    for _ in range(JE):
        H = B + S
        # Sand auf Sand hält bis 31 Grad. Auf der glatten Fläche rutscht eine dünne Schicht fast immer.
        halt = np.where(fest, .1 + .5 * glatt(.0, .16, S), .6) * (1 + .16 * rau)
        ab = np.zeros((N, N)); fluss = []
        for a, b, l in NACHBAR:
            o = (slice(0, N - a), slice(max(0, -b), N - max(0, b))); p = (slice(a, N), slice(max(0, b), N + min(0, b)))
            g = H[o] - H[p]; hin = np.clip(g - halt[o] * dx * l, 0, None) * .11 / l; her = np.clip(-g - halt[p] * dx * l, 0, None) * .11 / l
            ab[o] += hin; ab[p] += her; fluss.append((o, p, hin, her))
        teil = np.minimum(1, S / np.maximum(ab, 1e-9)); S = S - ab * teil; rutscht += ab * teil
        for o, p, hin, her in fluss:
            S[p] += hin * teil[o]; S[o] += her * teil[p]
        S = np.maximum(S, 0)
        # Unter dem Körper wird Platz frei, dorthin sinkt der Sand daneben nach.
        frei = ~fest; S[frei] += (0 - (BODEN + S[frei])) * .0011
    if t > .8: S[fest] *= 1 - glatt(.8, .97, t) * .6
    if schritt % 4 == 3:
        bilder.append((weich(B + S, 1), weich(np.where(fest, S, .5), 1), weich(rutscht, 1)))
        if schritt % 16 == 15: print(f'{t:.2f}', 'frei:', round(float((S[fest] < .01).mean()), 2), 'Rand:', round(float((B + S)[~fest].max()), 3))

np.savez_compressed(os.path.join(ABLAGE, 'ablauf.npz'), hoehe=np.array([b[0] for b in bilder]), schicht=np.array([b[1] for b in bilder]), rutscht=np.array([b[2] for b in bilder]), weit=WEIT)
print('geschrieben: ablauf.npz')
