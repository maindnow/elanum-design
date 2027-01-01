"""Setzt form.png zusammen: Linien aus form.py, Körper aus koerper.py, Ablauf aus rutsch.py, Licht aus blender_licht.py.

form.png, 1024 x 1536, reine Werte:
  oben links   512²: Höhe, Nähe zur Linie, Laufweg des Lichts
  oben rechts  512²: Körper. Rot, Grün: Richtung der Fläche in x und y. Blau: wie viel Himmel sie sieht
  unten   64 x 128²: Ablauf. Rot: Licht auf dem Sand, .5 ist eben. Grün: Dicke der Schicht, in Öffnung und Kerbe die Füllhöhe. Blau: wie viel rutscht
Dazu die Bilder fürs Web in assets/sandbild/: form.webp (oben, verlustfrei), ablauf.webp (unten), zeichen.webp (aus logo.png, flach).
Aufruf:  python3 packen.py ABLAGE, danach bauen.mjs und tools/sandbild-bauen.mjs
"""
import os, sys
sys.dont_write_bytecode = True
import numpy as np
from PIL import Image
from koerper import HIER, glatt, lesen, weich

ABLAGE, ZELLE = sys.argv[1], 128
rng = np.random.default_rng(1)
a = np.load(os.path.join(ABLAGE, 'koerper.npz')); n = a['n']
stein = np.stack([.5 + .5 * n[..., 0], .5 + .5 * n[..., 1], a['himmel']], -1)
# Höhe für Schattenwurf und Lichtspur: am Rand fällt sie ab, in den Schnitten liegt sie tief
form = np.asarray(Image.open(os.path.join(HIER, 'form.png')).convert('RGB').crop((0, 0, 512, 512))).copy()
hoehe = (1 - (1 - np.clip(a['z'] / .6, 0, 1)) ** 2) ** .5 * (.95 - 2.2 * a['schnitt']) * a['da']
form[..., 0] = np.clip(weich(hoehe, 4) * 255 + rng.random(hoehe.shape), 0, 255)
a_koerper = a; a, l = (np.load(os.path.join(ABLAGE, k)) for k in ('ablauf.npz', 'licht.npz'))
klein = lambda b: np.asarray(Image.fromarray(b.astype('float32')).resize((ZELLE, ZELLE), Image.BILINEAR))
W = float(a['weit']); g = ((np.arange(ZELLE) + .5) / ZELLE * 2 - 1) * W; X, Y = np.meshgrid(g, -g)
rand = 1 - glatt(W - .35, W - .03, np.maximum(abs(X), abs(Y)))
mass = np.percentile([b.max() for b in a['rutscht']], 60) * .5
offen = 1 - lesen(a_koerper['da'], np.clip(X, -1, 1), np.clip(Y, -1, 1)) * (np.hypot(X, Y) < 1)
unten = np.zeros((1024, 1024, 3))
for k in range(64):
    h = klein(weich(l['licht'][k].astype(float), 1)); h = .5 + np.clip(np.where(h > 1, (h - 1) / 1.3, (h - 1) / 2), -.5, .5) * rand * (1 - glatt(54, 62, k))
    # Solange der Körper im Boden steckt, gelten Öffnung, Kerbe und Umgebung als voll: keine harte Kante unter dem Sand
    s = np.maximum(klein(a['schicht'][k]), .3 * offen * (1 - glatt(18, 24, k)))
    j, i = divmod(k, 8)
    unten[j * ZELLE:(j + 1) * ZELLE, i * ZELLE:(i + 1) * ZELLE] = np.stack([h, np.clip(s / .25, 0, 1) ** .5, np.clip(klein(a['rutscht'][k]) / mass, 0, 1) ** .5], -1)
voll = np.zeros((1536, 1024, 3), 'uint8'); voll[:512, :512] = form
voll[:512, 512:] = (np.clip(stein, 0, 1) * 255 + rng.random(stein.shape)).astype('uint8'); voll[512:] = (np.clip(unten, 0, 1) * 255 + .5).astype('uint8')
bild = Image.fromarray(voll); bild.save(os.path.join(HIER, 'form.png'), optimize=True)
WEB = os.path.join(HIER, '..', '..', 'assets', 'sandbild')
bild.crop((0, 0, 1024, 512)).save(os.path.join(WEB, 'form.webp'), lossless=True, method=6, quality=100)
bild.crop((0, 512, 1024, 1536)).save(os.path.join(WEB, 'ablauf.webp'), quality=90, method=6)
Image.open(os.path.join(HIER, 'logo.png')).save(os.path.join(WEB, 'zeichen.webp'), quality=90, method=6)
print('geschrieben: form.png und drei Bilder fürs Web')
