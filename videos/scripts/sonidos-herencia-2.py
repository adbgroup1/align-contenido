"""Efectos propios de «La herencia», parte 2 (sintetizados, sin librerías). Uso: python3 scripts/sonidos-herencia-2.py"""
import math, random, struct, wave, os
SR = 44100; OUT = os.path.join(os.path.dirname(__file__), "../public/sfx/herencia"); os.makedirs(OUT, exist_ok=True); random.seed(11)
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
def clic(i, a, f1=2300, f2=3700, d=160):  # golpecito metálico
    if i < a: return 0
    j = i - a; return (sen(f1, j) * .6 + sen(f2, j) * .4 + random.uniform(-1, 1) * .5) * math.exp(-j / SR * d)
# picaporte: roce del muelle y dos clics del pestillo
r = ruido(N(.75), .4, .2)
guarda("picaporte", [r[i] * .25 * math.sin(math.pi * min(1, i / N(.5))) + clic(i, N(.12), 1800, 2900, 120) + clic(i, N(.55), 2500, 4100, 150) * 1.3 for i in range(N(.75))], .7)
# bisagra: chirrido que sube y baja de tono
L = N(1.4); ph = 0; s = []
for i in range(L):
    t = i / SR; f = 420 + 260 * math.sin(t * 2.6) + 60 * math.sin(t * 17); ph += 2 * math.pi * f / SR
    env = min(1, t / .1) * min(1, (1.4 - t) / .3)
    s.append(env * (math.sin(ph) * .5 + math.sin(ph * 2.02) * .3 + math.sin(ph * 3.1) * .15) * (.55 + .45 * abs(math.sin(t * 31))))
guarda("bisagra", s, .45)
# interruptor: clic seco de plástico
guarda("interruptor", [clic(i, 0, 1500, 3200, 230) + clic(i, N(.035), 900, 2100, 300) * .6 for i in range(N(.25))], .85)
# latido: dos golpes graves
guarda("latido", [sum(sen(55 - 18 * (i - N(a)) / N(.2), i - N(a)) * math.exp(-(i - N(a)) / SR * 16) * v for a, v in ((0, 1), (.27, .7)) if i >= N(a)) for i in range(N(.8))], .8)
