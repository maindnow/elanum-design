"""Das Zeichen als Körper: eine glatte Kugel wie eine Murmel, in die das Zeichen geschliffen ist.

Öffnung und Kerbe gehen ganz durch. Entlang der Spirale und des Schweifs steht je eine scharfe Kante,
daneben läuft die Fläche weich zur Kugel aus. Die Linien kommen aus der gültigen Kreiskonstruktion
(tools/build_logo_circles.py), Öffnung und Kerbe aus logo.png. Form freigegeben von Chris am 01.01.2027.

Schreibt koerper.npz in die Ablage und murmel.png: die Farbe des Zeichens ohne gemalte Schatten und Glanz.
Aufruf:  python3 koerper.py ABLAGE   (rund 50 Sekunden, braucht numpy, scipy und Pillow)
"""
import os, sys
sys.dont_write_bytecode = True
import numpy as np
from PIL import Image

HIER = os.path.dirname(os.path.abspath(__file__))
SPIRALE, SCHWEIF, WAND = .3, .3, .04   # Tiefe der beiden Schnitte in Teilen des Radius, Breite der Schnittwand
MX, MY, MASS = .50068, .50132, .47973  # Mitte und Radius des Zeichens in logo.png


def glatt(a, b, x):
    y = np.clip((x - a) / (b - a), 0, 1); return y * y * (3 - 2 * y)


def weich(x, n):
    for _ in range(n):
        for achse in (0, 1):
            p = np.pad(x, [(1, 1) if k == achse else (0, 0) for k in (0, 1)], 'edge'); m = x.shape[achse]
            x = (np.take(p, range(0, m), achse) + 2 * x + np.take(p, range(2, m + 2), achse)) / 4
    return x


def lesen(b, x, y):
    """Bilinear aus einem Bild von 512², x und y in Radien, y nach oben."""
    u = np.clip((MX + x * MASS) * 512 - .5, 0, 510.999); v = np.clip((MY - y * MASS) * 512 - .5, 0, 510.999)
    i, j = u.astype(int), v.astype(int); f, g = u - i, v - j
    return (b[j, i] * (1 - f) + b[j, i + 1] * f) * (1 - g) + (b[j + 1, i] * (1 - f) + b[j + 1, i + 1] * f) * g


heben = lambda t: -1.1 + 1.1 * glatt(0, .9, t)   # Lage im Sand, t von 0 bis 1


def rechnen(ablage):
    from concurrent.futures import ThreadPoolExecutor
    from scipy import ndimage as N
    from scipy.spatial import cKDTree
    sys.path.insert(0, os.path.join(HIER, '..', '..', 'tools'))
    import build_logo_circles as bau
    G = bau.construct(bau.HARMONIC); O, R = G['O'], G['R']
    B = 1.15   # Rechenfelder reichen von -B bis B
    feld = lambda b, x, y, art=1: N.map_coordinates(b, [(y + B) / (2 * B) * (len(b) - 1), (x + B) / (2 * B) * (len(b) - 1)], order=art, mode='nearest')

    def linie(namen, n=4000):
        q = [w for x in namen for w in G[x]]; l = [w.r * w.phi for w in q]
        return np.array([((X - O[0]) / R, -(Y - O[1]) / R) for w, e in zip(q, l) for j in [max(2, round(n * e / sum(l)))] for i in range(j) for X, Y in [w.at(i / j)]])

    # Kerbe: Abstand zu ihrem Rand, aussen positiv
    logo = np.asarray(Image.open(os.path.join(HIER, 'logo.png')).convert('RGBA').resize((2048, 2048), Image.LANCZOS)); M = 2400
    g = np.linspace(-B, B, M); X, Y = np.meshgrid(g, g); r = np.hypot(X, Y); f = np.minimum(1, .985 / np.maximum(r, 1e-6))
    voll = N.map_coordinates(logo[..., 3] / 255., [(MY - Y * f * MASS) * 2048 - .5, (MX + X * f * MASS) * 2048 - .5], order=1) > .5
    H, r0 = ((G['H'][0] - O[0]) / R, -(G['H'][1] - O[1]) / R), G['r0'] / R
    teile, _ = N.label(~voll); kerbe = ~voll & (teile != teile[np.argmin(abs(g - H[1])), np.argmin(abs(g - H[0]))])
    kd = N.gaussian_filter((N.distance_transform_edt(~kerbe) - N.distance_transform_edt(kerbe)) * (2 * B / (M - 1)), 3) + .005

    # Am Aussenrand laufen beide Schnittlinien in ihrer eigenen Richtung weiter: kein Knick in der Lippe
    def seite(name, plus):
        q = linie([name]); q = q if np.hypot(*q[-1]) > np.hypot(*q[0]) else q[::-1]; w = q[-1] - q[-40]; w /= np.hypot(*w)
        q = np.vstack([q, q[-1] + w * np.linspace(.002, .5, 250)[:, None]]); t = np.gradient(q, axis=0); t /= np.linalg.norm(t, axis=1)[:, None]; baum = cKDTree(q)
        def ab(p):
            d, i = baum.query(p, workers=-1); return d * np.sign(t[i, 0] * (p[:, 1] - q[i, 1]) - t[i, 1] * (p[:, 0] - q[i, 0]))
        s = np.sign(ab(np.array([plus]))[0]); return lambda p: ab(p) * s
    ix = np.ix_(np.where(abs(g - .1) < .75)[0], np.where(g > .55)[0]); pk = np.stack([X[ix].ravel(), Y[ix].ravel()], 1)
    neu = np.maximum(seite('NU', (.85, .45))(pk), seite('NL', (.85, -.45))(pk)).reshape(X[ix].shape) + .003
    mi = glatt(.74, .84, r[ix]); kd[ix] = kd[ix] * (1 - mi) + neu * mi

    # Schliff: an der Linie eine Schneide mit weicher Kehle, danach läuft die Fläche zur Kugel aus.
    # rund mischt entlang der Linie eine rund geschliffene Oberkante bei.
    Q = 1200; gq = np.linspace(-B, B, Q); P = np.stack([k.ravel() for k in np.meshgrid(gq, gq)], 1)
    schneide = lambda e: 1 - (1 - np.clip(e / WAND, 0, 1)) ** 2.5
    def schliff(namen, tief, breit, anfang, ende, rund):
        p = linie(namen); L = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; L /= L[-1]
        t = N.gaussian_filter1d(np.gradient(p, axis=0), 4, axis=0, mode='nearest'); t /= np.linalg.norm(t, axis=1)[:, None]; n = np.stack([t[:, 1], -t[:, 0]], 1) * (-1 if namen[0] == 'L2c' else 1)
        d, i = cKDTree(p).query(P, workers=-1); w = P - p[i]; quer = (w * t[i]).sum(1); rand = (i == 0) | (i == len(p) - 1)
        e = (w * n[i]).sum(1); e = np.where(rand, np.sign(e) * d, e); A = (glatt(0, anfang, L) * glatt(0, ende, 1 - L))[i]; q = rund(L[i])
        D = tief * A * (schneide(e) * (1 - q) + glatt(-.07, .07, e) * q) * (1 - glatt(0, 1, np.clip(e / (breit * (.35 + .65 * A)), 0, 1))) * np.exp(-np.where(rand, (quer / .06) ** 2, 0))
        wand = np.stack([e, n[i][:, 0], n[i][:, 1], (1 - q) * glatt(0, .05, A) * ~rand], -1)
        return D.reshape(Q, Q), e.reshape(Q, Q), L[i].reshape(Q, Q), wand.reshape(Q, Q, 4)
    D1, e1, l1, w1 = schliff(['L1c', 'NU'], SPIRALE, .36, .22, .02, lambda L: glatt(.62, .86, L))
    D2, e2, l2, w2 = schliff(['L2c'], SCHWEIF, .34, .2, .22, lambda L: .55 * glatt(.82, 1, L))
    D2 = D2 * np.where(l1 > .5, glatt(-.02, .03, e1), 1)
    D1 = D1 * (1 - glatt(.3, .45, l1) * glatt(0, .2, l2) * (1 - schneide(e2)))   # die Schweifspitze begrenzt die Spirale
    D = (D1 ** 5 + D2 ** 5) ** .2
    nah = glatt(.08, .2, np.minimum(abs(e1), abs(e2))); D = N.gaussian_filter(D * (1 - nah) + N.gaussian_filter(D, 34) * nah, 1.1)

    # Körper: innen positiv. Je Bildpunkt eine Säule, von hinten nach vorne.
    v, u = np.mgrid[0:512, 0:512]; x, y = ((u + .5) / 512 - MX) / MASS, -((v + .5) / 512 - MY) / MASS; h = 1 / 512 / MASS
    tiefen = np.arange(-.35, 1.03, h); T = feld(D, x, y, 3); K = feld(kd, x, y); L = np.hypot(x - H[0], y - H[1]) - r0; rr = x * x + y * y
    ab = [cKDTree(linie([k])).query(np.stack([x.ravel(), y.ravel()], 1), workers=-1)[0].reshape(512, 512) for k in ('NU', 'NL')]
    lippe = .014 + .085 * glatt(-.03, .03, ab[1] - ab[0])   # oben rund, unten eine Klinge
    def kleiner(a, b, q):
        k = np.clip(.5 + .5 * (a - b) / q, 0, 1); return a * (1 - k) + b * k - q * k * (1 - k)
    F = np.stack([kleiner(K, kleiner(L, 1 - np.sqrt(rr + (z / (1 - T * glatt(0, .16, z))) ** 2), .018 + .05 * (1 - glatt(-.5, .1, z))), lippe) for z in tiefen], -1).astype('float32')
    F = N.gaussian_filter(F, .8); da = F.max(-1)
    k = np.clip(F.shape[2] - 1 - np.argmax(F[..., ::-1] > 0, -1), 0, F.shape[2] - 2); a, b = (np.take_along_axis(F, q[..., None], -1)[..., 0] for q in (k, k + 1))
    innen = da > 0; kz = np.where(innen, k + a / np.maximum(a - b, 1e-6), 0)
    ecke = np.stack([v, u, kz], -1).astype(float); lies = lambda p: N.map_coordinates(F, np.moveaxis(p, -1, 0), order=1, mode='constant', cval=-1)
    n = -np.stack([lies(ecke + s) - lies(ecke - s) for s in np.eye(3) * 1.2], -1); n /= np.maximum(np.linalg.norm(n, axis=-1), 1e-6)[..., None]

    # Himmel: 64 Strahlen je Punkt über die Halbkugel, wie viel davon kommt ins Freie
    p, m = ecke[innen], n[innen]; hilf = np.where(abs(m[:, 2:]) < .9, [[0, 0, 1.]], [[1., 0, 0]]); t1 = np.cross(hilf, m); t1 /= np.linalg.norm(t1, axis=1)[:, None]; t2 = np.cross(m, t1)
    def strahl(i):
        c = np.sqrt(1 - (i + .5) / 64); s = np.sqrt(1 - c * c); d = m * c + t1 * s * np.cos(i * 2.399963) + t2 * s * np.sin(i * 2.399963); frei = np.ones(len(p))
        for w in (.03, .055, .09, .14, .21, .3, .42, .58): frei = np.minimum(frei, np.clip(.5 - lies(p + (m * .012 + d * w) / h) / (.16 * w), 0, 1))
        return frei
    with ThreadPoolExecutor(4) as ex: himmel = np.ones((512, 512)); himmel[innen] = np.clip(sum(ex.map(strahl, range(64))) / 64 / .97, 0, 1)
    nachbar = N.distance_transform_edt(~innen, return_indices=True)[1]; n, himmel = n[nachbar[0], nachbar[1]], himmel[nachbar[0], nachbar[1]]
    n = np.stack([n[..., 1], -n[..., 0], n[..., 2]], -1)   # Zeilen laufen nach unten, y nach oben
    np.savez_compressed(os.path.join(ablage, 'koerper.npz'), z=np.where(innen, np.maximum(tiefen[0] + kz * h, 0), 0), da=np.clip(.5 + da / h, 0, 1), n=n, himmel=weich(himmel, 2), schnitt=feld(D, x, y))

    # Farbe: Farbton und grobe Helligkeit des Zeichens bleiben, gemalte Schatten und Glanz gehen zurück
    satt = N.binary_erosion(logo[..., 3] > 250, iterations=3); i = N.distance_transform_edt(~satt, return_indices=True)[1]
    c = (logo[..., :3][i[0], i[1]] / 255.) ** 2.2; hell = (c * [.25, .6, .15]).sum(-1) + .02; m = satt.astype(float)
    grob = np.exp(N.gaussian_filter(np.log(hell) * m, 110) / (N.gaussian_filter(m, 110) + 1e-4)); c = c * (grob * (hell / grob) ** np.where(hell > grob, .85, .55) / hell)[..., None]; c /= np.maximum(c.max(-1, keepdims=True), 1)
    v, u = np.mgrid[0:2048, 0:2048].astype('float32'); x, y = ((u + .5) / 2048 - MX) / MASS, -((v + .5) / 2048 - MY) / MASS; E1, E2 = feld(e1, x, y), feld(e2, x, y); gross = MASS * 2048
    drei = lambda q: np.stack([q(c[..., k]) for k in range(3)], -1)
    for x0, y0, weit, hier in ((-.68, .02, .16, E1 < -.004), (.4, -.2, .17, (E2 > .004) & (E1 > .004)), (.62, -.17, .34, (E1 > .02) & (E2 > .004))):
        w = (hier & satt).astype('float32'); teil = N.gaussian_filter(w, 38) + 1e-4; ruhig = drei(lambda b: N.gaussian_filter(b * w, 38) / teil)
        s = (N.gaussian_filter((1 - glatt(.45, 1, np.hypot(x - x0, y - y0) / weit)) * w, 3) * w)[..., None]; c = c * (1 - s) + ruhig * s
    # Die Schnittwand nimmt die Farbe der tiefen Seite an
    for e, w in ((E2, w2), (E1, w1)):
        zug = np.clip(.06 - np.maximum(e, 0), 0, None) * gross; wx, wy, s = (feld(w[..., k], x, y) for k in (1, 2, 3))
        ruhig = drei(lambda b: N.map_coordinates(N.gaussian_filter(b, 7), [v - wy * zug, u + wx * zug], order=1)); s = (np.clip(e * gross + 1.2, 0, 1) * (e < .06) * np.clip(s, 0, 1))[..., None]; c = c * (1 - s) + ruhig * s
    deckt = np.clip(.5 + N.zoom(da, 2, order=3, mode='nearest', grid_mode=True) * 2 / h, 0, 1)
    c = np.asarray([np.asarray(Image.fromarray(c[..., k].astype('float32')).resize((1024, 1024), Image.BOX)) for k in range(3)]).transpose(1, 2, 0)
    Image.fromarray((np.dstack([c.clip(0, 1) ** (1 / 2.2), deckt]) * 255 + .5).astype('uint8')).save(os.path.join(HIER, 'murmel.png'), optimize=True)
    print('geschrieben: koerper.npz und murmel.png')


if __name__ == '__main__':
    rechnen(sys.argv[1])
