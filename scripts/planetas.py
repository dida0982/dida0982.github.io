"""Desenha os seis planetas da trajetória em img/planetas. Uso: python3 scripts/planetas.py (precisa de numpy e Pillow)."""
import pathlib
import numpy as np
from PIL import Image

SAIDA = pathlib.Path(__file__).resolve().parent.parent / 'img' / 'planetas'
SAIDA.mkdir(parents=True, exist_ok=True)
N = 720  # desenha grande e reduz pela metade, para a borda ficar lisa

def ruido(p, semente):
    i = np.floor(p).astype(np.int64); f = p - i; f = f * f * (3 - 2 * f); total = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                h = (i[..., 0] + dx) * 374761393 + (i[..., 1] + dy) * 668265263 + (i[..., 2] + dz) * 2147483647 + semente * 1274126177
                h = (h ^ (h >> 13)) * 1274126177 & 0xffffffff
                v = ((h ^ (h >> 16)) & 0xffff) / 65535
                total = total + v * np.abs(1 - dx - f[..., 0]) * np.abs(1 - dy - f[..., 1]) * np.abs(1 - dz - f[..., 2])
    return total

def nuvem(p, semente, oitavas=6):
    s, a = 0, .5
    for o in range(oitavas):
        s = s + a * ruido(p * 2 ** o + 40, semente + o); a *= .5
    return s

def cores(t, pontos):
    x = [c[0] for c in pontos]
    return np.stack([np.interp(t, x, [int(c[1][k:k + 2], 16) / 255 for c in pontos]) for k in (0, 2, 4)], -1)

def suave(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

y, x = np.mgrid[0:N, 0:N]; x = (x + .5) / N * 2 - 1; y = 1 - (y + .5) / N * 2
LUZ = np.array([.62, .5, .6]); LUZ = LUZ / np.linalg.norm(LUZ)

def planeta(nome, pintar, brilho, raio=.9, anel=None, giro=0.25):
    X, Y = x / raio, y / raio; r2 = X ** 2 + Y ** 2; Z = np.sqrt(np.clip(1 - r2, 0, 1))
    n = np.stack([X, Y, Z], -1)
    c, s = np.cos(giro), np.sin(giro)
    p = np.stack([n[..., 0] * c + n[..., 1] * s, -n[..., 0] * s + n[..., 1] * c, n[..., 2]], -1)
    cor, relevo = pintar(p)
    gy, gx = np.gradient(relevo * N / 90)
    m = n - .16 * np.stack([gx, -gy, 0 * gx], -1); m /= np.linalg.norm(m, axis=-1, keepdims=True)
    luz = np.clip((m * LUZ).sum(-1), 0, 1) ** .85
    rgb = cor * (.035 + 1.12 * luz)[..., None]
    g = np.array([int(brilho[k:k + 2], 16) / 255 for k in (0, 2, 4)])
    borda = (1 - Z) ** 3 * suave(-.25, .7, (n * LUZ).sum(-1))
    rgb = rgb + g * borda[..., None] * .85
    d = np.sqrt(r2); alfa = suave(1.004, .992, d)
    halo = np.exp(-np.clip(d - 1, 0, 9) * 17) * suave(-.5, 1, (np.stack([X, Y], -1) @ LUZ[:2]) / np.maximum(d, 1e-6)) * .55 * (d > .99)
    halo *= suave(1 / raio, 1 / raio - .07, np.maximum(abs(X), abs(Y)))
    rgb = np.where((d < 1.002)[..., None], rgb, g); alfa = np.maximum(alfa, halo)
    if anel:
        c, s = np.cos(.38), np.sin(.38); ax, ay = X * c + Y * s, (-X * s + Y * c) / .27; q = np.hypot(ax, ay)
        faixa = suave(1.32, 1.36, q) * suave(2.12, 2.06, q) * (1 - .85 * suave(.02, 0, abs(q - 1.78) - .02))
        opaco = faixa * (.35 + .65 * ruido(np.stack([q * 26, 0 * q, 0 * q], -1) + 9, 3))
        na_frente = (ay < 0) | (r2 > 1)
        sombra = 1 - .85 * suave(1.05, .8, np.hypot(X * .62 - Y * .78, 0)) * suave(.1, -.2, X * .78 + Y * .62) * (ay > 0)
        tom = cores(np.clip((q - 1.3) / .8, 0, 1), anel) * sombra[..., None]
        a = (opaco * na_frente)[..., None]; rgb = rgb * (1 - a) + tom * a; alfa = np.maximum(alfa, a[..., 0])
    img = np.dstack([np.clip(rgb, 0, 1) ** .9, np.clip(alfa, 0, 1)])
    Image.fromarray((img * 255).astype('uint8'), 'RGBA').resize((N // 2, N // 2), Image.LANCZOS).save(SAIDA / f'{nome}.webp', quality=88)

def lua(p):
    t = nuvem(p * 2.2, 5); rel = t * 1.2; rng = np.random.default_rng(8)
    for _ in range(46):
        c = rng.normal(size=3); c /= np.linalg.norm(c); R = rng.uniform(.05, .24) ** 1.15
        d = np.linalg.norm(p - c, axis=-1) / R
        t = t - .16 * suave(1, .5, d) + .10 * np.exp(-((d - 1) * 6) ** 2); rel = rel - 1.5 * R * suave(1, .3, d) + 1.2 * R * np.exp(-((d - 1) * 5) ** 2)
    return cores(t, [(.15, '4b4540'), (.45, '9a9188'), (.75, 'e9e0d5')]), rel
def gelo(p):
    q = p + .5 * nuvem(p * 1.7, 21)[..., None]; t = nuvem(q * 2.4, 22); f = 1 - abs(2 * nuvem(q * 2.1, 25) - 1)
    c = cores(t, [(.25, '0d5566'), (.45, '35b4c4'), (.65, 'c9f7f5')]); k = suave(.955, .995, f)[..., None]
    return c * (1 - k) + np.array([.95, 1, 1]) * k, t * .8
def gasoso(p):
    q = p + .22 * np.stack([nuvem(p * 2.6, s) - .5 for s in (31, 32, 33)], -1)
    t = .5 + .3 * np.sin(q[..., 1] * 13 + 2.4 * nuvem(q * np.array([1.1, 5, 1.1]), 34)) + .5 * (nuvem(q * np.array([2, 11, 2]), 36) - .5)
    d = np.linalg.norm((p - np.array([.22, -.34, .91])) * np.array([.8, 1.6, 1]), axis=-1); k = suave(.24, .1, d)[..., None]
    return cores(t, [(.1, '7a2d0c'), (.4, 'e07a2e'), (.65, 'ffc07a'), (.95, 'fff0d8')]) * (1 - k) + np.array([.72, .2, .06]) * k, t * .06
def rosa(p):
    q = p + .9 * np.stack([nuvem(p * 1.5, s) - .5 for s in (41, 42, 43)], -1); t = nuvem(q * 2.3, 44)
    return cores(t, [(.25, '2b0a3d'), (.42, '9b2a7c'), (.56, 'ff7ab8'), (.75, 'ffe0ee')]), t * .9
def ouro(p):
    q = p + .06 * nuvem(p * 4, 51)[..., None]; t = .5 + .28 * np.sin(q[..., 1] * 17) * nuvem(q * np.array([0, 3, 0]) + 3, 52) * 1.7 + .3 * (nuvem(q * np.array([1.4, 9, 1.4]), 53) - .5)
    return cores(t, [(.1, '8a5a14'), (.45, 'd9a441'), (.7, 'f6d98a'), (.95, 'fff6d9')]), t * .04
def terra(p):
    t = nuvem(p * 1.65 + 3.1, 64, 7); k = suave(.5, .515, t)[..., None]
    mar = cores(t, [(.25, '04205c'), (.44, '0b4fa8'), (.5, '2f9fd8')]); chao = cores(t, [(.5, '3f7d3a'), (.58, '7f8f4a'), (.68, 'c9b27c'), (.8, 'ffffff')])
    c = mar * (1 - k) + chao * k; w = nuvem((p + .35 * nuvem(p * 2, 71)[..., None]) * np.array([2.1, 3.6, 2.1]), 72)
    g = np.maximum(suave(.5, .66, w), suave(.83, .9, abs(p[..., 1]) + .12 * (t - .5)))[..., None]
    return c * (1 - g) + g, t * .35 * k[..., 0] + w * .12

planeta('1', lua, 'cfc4b8'); planeta('2', gelo, '8ff4f6'); planeta('3', gasoso, 'ffb070'); planeta('4', rosa, 'ff9acb')
planeta('5', ouro, 'ffe39a', raio=.44, anel=[(0, '6d4c1c'), (.35, 'e8c070'), (.7, 'fff0c4'), (1, '9c7430')]); planeta('6', terra, '7cc8ff', giro=.4)
print('planetas prontos em', SAIDA)
