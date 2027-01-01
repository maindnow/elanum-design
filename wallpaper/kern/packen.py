"""Setzt form.png zusammen: Formwerte aus form.py, Körper und Ablauf aus rutsch.py, Licht aus blender_licht.py.

form.png, 1024 x 1024, reine Werte:
  oben links   512²: Höhe der Falten, Nähe zur Linie, Laufweg des Lichts
  oben rechts  512²: Körper. Rot, Grün: Richtung der Fläche in x und y. Blau: wie offen die Stelle liegt
  unten   32 x 128²: Ablauf. Rot: Licht auf dem Sand, .5 ist eben. Grün: Dicke der Schicht. Blau: wie viel rutscht
Dazu die Bilder fürs Web in assets/sandbild/: form.webp (oben, verlustfrei), ablauf.webp (unten), zeichen.webp.
Aufruf:  python3 packen.py ABLAGE, danach bauen.mjs und tools/sandbild-bauen.mjs
"""
import os, sys
sys.dont_write_bytecode = True
import numpy as np
from PIL import Image
from koerper import HIER, form, glatt, koerper, weich

ABLAGE, ZELLE = sys.argv[1], 128
v, u = np.mgrid[0:512, 0:512]
rng = np.random.default_rng(1)
x, y = ((u + .5) / 512 - .50068) / .47973, -((v + .5) / 512 - .50132) / .47973
z = koerper(x, y); d = 1 / 512 / .47973
# Der Rand der Kugel fällt senkrecht ab, dort begrenzt die Neigung
gx, gy = np.gradient(z, d, axis=1), -np.gradient(z, d, axis=0); n = np.sqrt(1 + gx ** 2 + gy ** 2)
stein = np.stack([.5 - .5 * gx / n, .5 - .5 * gy / n, np.clip(1 - 2.2 * (weich(z, 220) - z), 0, 1)], -1)
a, l = (np.load(os.path.join(ABLAGE, k)) for k in ('ablauf.npz', 'licht.npz'))
klein = lambda b: np.asarray(Image.fromarray(b.astype('float32')).resize((ZELLE, ZELLE), Image.BILINEAR))
W = float(a['weit']); g = ((np.arange(ZELLE) + .5) / ZELLE * 2 - 1) * W; X, Y = np.meshgrid(g, -g)
rand = 1 - glatt(W - .35, W - .03, np.maximum(abs(X), abs(Y)))
mass = np.percentile([b.max() for b in a['rutscht']], 60) * .5
unten = np.zeros((512, 1024, 3))
for k in range(32):
    h = klein(weich(l['licht'][k].astype(float), 1)); h = .5 + np.clip(np.where(h > 1, (h - 1) / 1.3, (h - 1) / 2), -.5, .5) * rand * (1 - glatt(27, 31, k))
    j, i = divmod(k, 8)
    unten[j * ZELLE:(j + 1) * ZELLE, i * ZELLE:(i + 1) * ZELLE] = np.stack([h, np.clip(klein(a['schicht'][k]) / .25, 0, 1) ** .5, np.clip(klein(a['rutscht'][k]) / mass, 0, 1) ** .5], -1)
voll = np.zeros((1024, 1024, 3), 'uint8'); voll[:512, :512] = form
voll[:512, 512:] = (np.clip(stein, 0, 1) * 255 + rng.random(stein.shape)).astype('uint8'); voll[512:] = (np.clip(unten, 0, 1) * 255 + .5).astype('uint8')
bild = Image.fromarray(voll); bild.save(os.path.join(HIER, 'form.png'), optimize=True)
WEB = os.path.join(HIER, '..', '..', 'assets', 'sandbild')
bild.crop((0, 0, 1024, 512)).save(os.path.join(WEB, 'form.webp'), lossless=True, method=6, quality=100)
bild.crop((0, 512, 1024, 1024)).save(os.path.join(WEB, 'ablauf.webp'), quality=90, method=6)
Image.open(os.path.join(HIER, 'logo.png')).save(os.path.join(WEB, 'zeichen.webp'), quality=90, method=6)
print('geschrieben: form.png und drei Bilder fürs Web')
