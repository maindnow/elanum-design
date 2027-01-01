"""Das Zeichen als Körper: eine Kugel, in die die Falten aus form.png geschnitten sind, mit Öffnung und Kerbe."""
import os
import numpy as np
from PIL import Image

HIER = os.path.dirname(os.path.abspath(__file__))
TIEF = .56             # Tiefe der Falten in Teilen der Kugelhöhe
form = np.asarray(Image.open(os.path.join(HIER, 'form.png')).convert('RGB').crop((0, 0, 512, 512)))
_alpha = np.asarray(Image.open(os.path.join(HIER, 'logo.png')).convert('RGBA').resize((512, 512), Image.LANCZOS))[..., 3] / 255.


def glatt(a, b, x):
    y = np.clip((x - a) / (b - a), 0, 1); return y * y * (3 - 2 * y)


def weich(x, n):
    for _ in range(n):
        for achse in (0, 1):
            p = np.pad(x, [(1, 1) if k == achse else (0, 0) for k in (0, 1)], 'edge'); m = x.shape[achse]
            x = (np.take(p, range(0, m), achse) + 2 * x + np.take(p, range(2, m + 2), achse)) / 4
    return x


def lesen(b, x, y):
    """Bilinear, x und y in Radien, y nach oben."""
    u = np.clip((.50068 + x * .47973) * 512 - .5, 0, 510.999); v = np.clip((.50132 - y * .47973) * 512 - .5, 0, 510.999)
    i, j = u.astype(int), v.astype(int); f, g = u - i, v - j
    return (b[j, i] * (1 - f) + b[j, i + 1] * f) * (1 - g) + (b[j + 1, i] * (1 - f) + b[j + 1, i + 1] * f) * g


_hoehe = weich(form[..., 0] / 255., 24)   # glatt genug für Spiegelungen, form.png hat nur 256 Stufen
lage = lambda x, y: lesen(_alpha, x, y) * (np.hypot(x, y) < 1)   # 1, wo der Körper ist
heben = lambda t: -1.1 + 1.1 * glatt(0, .9, t)                   # Lage im Sand, t von 0 bis 1


def koerper(x, y):
    s = np.sqrt(np.clip(1 - x * x - y * y, 0, 1))
    return s * (1 - TIEF * (1 - lesen(_hoehe, x, y)))
