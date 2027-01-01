"""Rechnet, wie eine Kugel aus Sand aufsteigt und der Sand von ihr abläuft, und schreibt ablauf.npz in die Ablage.

Der Körper aus koerper.py drückt sich aus dem Boden und nimmt eine geschlossene Schicht Sand mit: eine Kugel aus Sand.
Noch beim Aufsteigen löst sich die Schicht, am Scheitel zuerst. Die Szene hat ein Gefälle, darum läuft der Sand im Bild nach unten:
über die Kugel, in die Schnitte, durch Öffnung und Kerbe und über den unteren Rand auf den Boden.

Aufruf nach koerper.py:  python3 rutsch.py ABLAGE   (rund 40 Sekunden, braucht numpy und Pillow)
"""
import os, sys
sys.dont_write_bytecode = True
import numpy as np
from koerper import glatt, lesen, weich

ABLAGE = sys.argv[1]
WEIT, N = 1.6, 192     # Rechenfeld von -WEIT bis WEIT, N² Zellen
BILDER = 64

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
GEFAELLE = .42                                  # so viel tiefer liegt der untere Bildrand je Radius
heben = lambda t: -1.12 + 1.12 * glatt(.03, .46, t)   # Lage im Sand, t von 0 bis 1
# Die Kugel aus Sand, unten geht sie mit 60 Grad in den Boden über
kugel = np.where(r < .86, np.sqrt(np.clip(1 - r * r, 0, 1)), .51 - 1.7 * (r - .86)); innen = r < .99
grund = lambda t: np.where(fest, Z + heben(t), BODEN)
grob = weich(rau, 12); grob /= grob.std()
scheitel = np.hypot(x, y - .5)
loest = .15 + .39 * scheitel + .016 * grob + .004 * rau    # wann sich die Schicht löst: am Scheitel schon beim Aufsteigen, unten zuletzt
S = -grund(0)                                   # überall eben bis zur Höhe 0
S += .004 * weich(rau, 6)
NACHBAR = [(0, 1, 1.), (1, 0, 1.), (1, 1, 2 ** .5), (1, -1, 2 ** .5)]
SCHRITTE, JE = BILDER * 2, 110
bilder, vorher = [], grund(0)
for schritt in range(SCHRITTE):
    t = (schritt + 1) / SCHRITTE; B = grund(t); rutscht = np.zeros((N, N)); los = glatt(-.02, .05, t - loest)
    S = np.where(los < .5, np.maximum(S - (B - vorher), 0), S); vorher = B   # der Körper verdrängt den Sand, er trägt ihn nicht
    huelle = np.maximum(kugel + heben(t) + .06 + .003 * grob + .002 * rau, -9)   # auch über Öffnung und Kerbe geschlossen
    # Am Scheitel ist es flach. Dort rieselt der Sand zuerst weg, sobald die Kugel aus dem Boden schaut
    S = np.where(fest & (B > -.01), S * (1 - .4 * los * glatt(.42, .1, scheitel)), S)
    for _ in range(JE):
        # Solange die Schicht hält, schiebt der Körper immer neuen Sand hoch
        S = np.where(los < .5, np.maximum(S, huelle - B), S)
        H = B + S + GEFAELLE * y
        # Sand auf Sand hält bis 31 Grad. Auf der glatten Fläche rutscht eine dünne Schicht fast immer.
        halt = np.where(fest, (.07 + .5 * glatt(.0, .2, S)) * (1 - .95 * glatt(.52, .66, t)), .6) * (1 + .1 * rau)
        ab = np.zeros((N, N)); fluss = []
        for a, b, l in NACHBAR:
            o = (slice(0, N - a), slice(max(0, -b), N - max(0, b))); p = (slice(a, N), slice(max(0, b), N + min(0, b)))
            g = H[o] - H[p]; hin = np.clip(g - halt[o] * dx * l, 0, None) * .11 / l; her = np.clip(-g - halt[p] * dx * l, 0, None) * .11 / l
            ab[o] += hin; ab[p] += her; fluss.append((o, p, hin, her))
        teil = np.minimum(1, S / np.maximum(ab, 1e-9)); S = S - ab * teil; rutscht += ab * teil
        for o, p, hin, her in fluss:
            S[p] += hin * teil[o]; S[o] += her * teil[p]
        S = np.maximum(S, 0)
        # In Öffnung und Kerbe rieselt der Sand durch, rundherum sinkt er langsam nach.
        frei = ~fest; S[frei] += ((0 - (BODEN + S)) * np.where(innen, .004 * los, .0012 * glatt(.3, .6, t)))[frei]
    if t > .84: S[fest] *= 1 - glatt(.84, .97, t) * .6
    if schritt % 2 == 1:
        # schicht: auf dem Körper die Dicke, in Öffnung, Kerbe und ringsum wie hoch der Sand über dem Boden steht
        bilder.append((weich(B + S, 1), weich(np.where(fest, S, np.maximum(B + S - .02, 0)), 1), weich(rutscht, 1)))
        if schritt % 16 == 15: print(f'{t:.2f}', 'frei:', round(float((S[fest] < .01).mean()), 2), 'Rand:', round(float((B + S)[~fest].max()), 3))

np.savez_compressed(os.path.join(ABLAGE, 'ablauf.npz'), hoehe=np.array([b[0] for b in bilder]), schicht=np.array([b[1] for b in bilder]), rutscht=np.array([b[2] for b in bilder]), weit=WEIT)
print('geschrieben: ablauf.npz')
