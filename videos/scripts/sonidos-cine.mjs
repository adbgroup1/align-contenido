// Efectos propios para los vídeos de cine (lluvia, toc-toc, ronquido). Sin red ni licencias: node scripts/sonidos-cine.mjs
import { writeFileSync } from "node:fs";
const R = 44100, TAU = 2 * Math.PI;
let s = 7; const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32) * 2 - 1;
const paso = (x, fc) => { const a = 1 - Math.exp((-TAU * fc) / R); let y = 0; return x.map((v) => (y += a * (v - y))); }; // paso bajo
const banda = (n, lo, hi) => { let x = paso(paso(Float64Array.from({ length: n }, rnd), hi), hi); const l = paso(x, lo); return x.map((v, i) => v - l[i]); };
const guarda = (nombre, x, pico) => {
  const m = x.reduce((a, v) => Math.max(a, Math.abs(v)), 0);
  const b = Buffer.alloc(44 + x.length * 2);
  b.write("RIFF"); b.writeUInt32LE(36 + x.length * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(R, 24); b.writeUInt32LE(R * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(x.length * 2, 40);
  x.forEach((v, i) => b.writeInt16LE(Math.round((v / m) * pico * 32767), 44 + i * 2));
  writeFileSync(`public/sfx/${nombre}.wav`, b);
};
{ // lluvia: ruido suave y gotas sueltas
  const n = 6 * R, x = banda(n, 500, 5000); const rms = Math.sqrt(x.reduce((a, v) => a + v * v, 0) / n);
  for (let i = 0; i < n; i++) x[i] = (x[i] / rms) * 0.5;
  for (let g = 0; g < 190; g++) { const p = Math.floor(((rnd() + 1) / 2) * (n - 900)), f = 1700 + rnd() * 800, a = 1 + rnd() * 0.6; for (let k = 0; k < 900; k++) x[p + k] += a * Math.sin((TAU * f * k) / R) * Math.exp((-260 * k) / R); }
  guarda("lluvia", x.map((v, i) => v * Math.min(1, i / R / 0.4, (n - i) / R / 0.6)), 0.6);
}
{ // tres golpes de nudillos en madera
  const n = R, x = new Float64Array(n), seco = banda(n, 800, 4000);
  for (const [g, a] of [[0, 1], [0.21, 0.85], [0.42, 1.1]]) for (let i = Math.floor(g * R), k = 0; i < n; i++, k++) { const t = k / R; x[i] += a * (Math.sin(TAU * 125 * t) * Math.exp(-32 * t) + 0.6 * Math.sin(TAU * 262 * t) * Math.exp(-45 * t) + 0.35 * Math.sin(TAU * 610 * t) * Math.exp(-90 * t) + 2 * seco[k] * Math.exp(-160 * t)); }
  guarda("toc-toc", x, 0.9);
}
{ // ronquido de dibujos: entra raspando, sale soplando
  const n = 5 * R, g = banda(n, 90, 500), h = banda(n, 900, 2600);
  const x = g.map((v, i) => { const t = i / R, f = t % 2.5; const raspa = f < 1.15 ? Math.sin((Math.PI * f) / 1.15) ** 1.5 * (0.2 + 0.8 * Math.abs(Math.sin(TAU * 13 * t)) ** 3) : 0; const sopla = f > 1.35 && f < 2.35 ? Math.sin(Math.PI * (f - 1.35)) ** 2 : 0; return v * raspa * 3 + h[i] * sopla * 0.35; });
  guarda("ronquido", x, 0.75);
}
