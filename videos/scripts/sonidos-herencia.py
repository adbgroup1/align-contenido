"""Efectos propios de la serie «¿Tú qué harías?» (sintetizados, sin librerías). Uso: python3 scripts/sonidos-herencia.py"""
import math, random, struct, wave, os
SR = 44100; OUT = os.path.join(os.path.dirname(__file__), "../public/sfx/herencia"); os.makedirs(OUT, exist_ok=True); random.seed(7)
def guarda(n, s, pico=0.8):
    m = max(1e-9, max(abs(x) for x in s)); k = pico / m
    with wave.open(f"{OUT}/{n}.wav", "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(b"".join(struct.pack("<h", int(max(-1, min(1, x * k)) * 32767)) for x in s))
def ruido(n, lp=0.2, hp=0.0):
    y = z = 0; o = []
    for _ in range(n):
        x = random.uniform(-1, 1); y += lp * (x - y); z += hp * (y - z); o.append(y - z if hp else y)
    return o
N = lambda s: int(s * SR); sen = lambda f, i: math.sin(2 * math.pi * f * i / SR)
r = ruido(N(.3), .12); guarda("fajo", [r[i] * math.exp(-i / SR * 28) + .7 * sen(95 - 60 * i / SR, i) * math.exp(-i / SR * 24) for i in range(N(.3))])
r = ruido(N(2.4), .03); guarda("golpe", [sen(46 + 22 * math.exp(-i / SR * 9), i) * math.exp(-i / SR * 2.6) + .5 * r[i] * math.exp(-i / SR * 7) + .12 * sen(311, i) * math.exp(-i / SR * 1.8) + .1 * sen(329.6, i) * math.exp(-i / SR * 1.8) for i in range(N(2.4))])
r = ruido(N(2.2), .7, .25); guarda("pluma", [r[i] * (.25 + .75 * abs(math.sin(i / SR * 14.1)) ** 2) * (.6 + .4 * math.sin(i / SR * 37)) for i in range(N(2.2))], .35)
guarda("chispa", [(random.uniform(-1, 1) * .5 + (1 if sen(100, i) > 0 else -1) * .4) * (1 if math.sin(i / SR * 61) > .1 else .05) * math.exp(-i / SR * 2.5) for i in range(N(.8))], .5)
r = ruido(N(.7), .1); guarda("cajon", [r[i] * .5 * min(1, i / SR * 5) * (1 if i < N(.42) else 0) + (0 if i < N(.42) else (r[i] * 1.4 + .9 * sen(88, i)) * math.exp(-(i - N(.42)) / SR * 22)) for i in range(N(.7))])
guarda("vibra", [(sen(158, i) + .5 * sen(316, i) + .35 * sen(474, i) + .25 * random.uniform(-1, 1)) * min(1, i / SR * 40, (N(.62) - i) / SR * 40) * (.75 + .25 * sen(26, i)) for i in range(N(.62))], .6)
r = ruido(N(1.3), .06); guarda("pasos", [sum((r[i] * 1.2 + .6 * sen(72, i)) * math.exp(-(i - N(a)) / SR * 20) * v for a, v in ((0, .5), (.42, .75), (.8, 1)) if i >= N(a)) for i in range(N(1.3))], .7)
r = ruido(N(1), .5, .1); guarda("desliza", [r[i] * math.sin(math.pi * min(1, i / N(.85))) ** .7 * (.7 + .3 * math.sin(i / SR * 50)) for i in range(N(.85))], .5)
# base de tensión: 100 s, dron grave en re menor, latido y notas sueltas de caja de música que se van juntando
L = N(100); s = [0.0] * L
for i in range(L):
    t = i / SR; a = min(1, t / 3) * min(1, (100 - t) / 2); g = .55 + .45 * min(1, t / 55)
    s[i] = a * g * (.5 * sen(36.71, i) + .38 * sen(73.42 + .2 * math.sin(t * .4), i) + .16 * sen(110.2, i) * (.5 + .5 * math.sin(t * .31)) + .1 * sen(174.6, i) * (.5 + .5 * math.sin(t * .23 + 1)) + (.05 * sen(233.1, i) * max(0, math.sin(t * .19))))
t = 1.0
while t < 98:
    for d, v in ((0, 1), (.24, .7)):
        a = N(t + d)
        for j in range(N(.28)):
            if a + j < L: s[a + j] += v * .55 * sen(50 - 14 * j / N(.28), j) * math.exp(-j / SR * 17)
    t += 1.55 - .55 * min(1, t / 70)
mel = [587.3, 698.5, 880, 830.6, 698.5, 659.3, 587.3, 554.4]; t = 2.2; k = 0
while t < 96:
    f = mel[k % 8]; a = N(t)
    for j in range(N(1.9)):
        if a + j < L: s[a + j] += .085 * (sen(f, j) + .4 * sen(f * 2.01, j) + .2 * sen(f * 3.98, j)) * math.exp(-j / SR * 2.9)
    k += 1; t += (1.55 if k % 4 else 3.1) * (1 - .25 * min(1, t / 70))
guarda("tension", s, .6)
