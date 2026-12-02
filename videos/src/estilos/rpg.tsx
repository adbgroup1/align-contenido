// ESTILO «rpg» (W50-02): la vida con dinero como videojuego de 16 bits. Ficha de diseño: investigacion/ESTILOS.md, 6.
// Todo en pixel art dibujado con <rect> (Sprite recibe una matriz de caracteres y una paleta), paleta de consola de
// 8 colores, Press Start 2P para HUD y números y VT323 para el diálogo. La caja de diálogo ES el subtítulo (palabra a
// palabra con los tiempos de voz.mjs), así que en Montaje va subtitulos="ninguno".
// Efectos 8-bit en public/sfx/extra/8bit/ (moneda, golpe, nivel, menu, gameover, veneno): <Sfx8 s="moneda" en={…} />.
import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { loadFont as pressStart } from "@remotion/google-fonts/PressStart2P";
import { loadFont as vt323 } from "@remotion/google-fonts/VT323";
import type { Palabra } from "../kit";
import { clamp, useSeg } from "./comun";

export const FR = {
  pixel: pressStart("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily,
  vt: vt323("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily,
};

/** Paleta de consola (ESTILOS.md, rpg). */
export const RPG = {
  noche: "#1A1C2C",
  cielo: "#29366F",
  pasto: "#38B764",
  oro: "#FFCD75",
  vida: "#B13E53",
  caja: "#333C57",
  texto: "#F4F4F4",
  sombra: "#566C86",
  veneno: "#A7F070",
  morado: "#8B5CF6",
  naranja: "#EF7D57",
};

/** Efecto 8-bit de public/sfx/extra/8bit/. */
export const Sfx8: React.FC<{ s: "moneda" | "golpe" | "nivel" | "menu" | "gameover" | "veneno"; en?: number; volumen?: number }> = ({ s, en = 0, volumen = 0.35 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(en * fps))} layout="none" durationInFrames={Math.round(1.5 * fps)}>
      <Audio src={staticFile(`sfx/extra/8bit/${s}.wav`)} volume={volumen} />
    </Sequence>
  );
};

/** Sprite pixel: `m` = filas de caracteres; `paleta` = carácter → color ("." = transparente). (x, y) = esquina sup. izq. */
export const Sprite: React.FC<{ m: string[]; paleta: Record<string, string>; x: number; y: number; px?: number; flip?: boolean; style?: React.CSSProperties }> = ({ m, paleta, x, y, px = 12, flip = false, style }) => {
  const w = Math.max(...m.map((r) => r.length));
  return (
    <svg width={w * px} height={m.length * px} style={{ position: "absolute", left: x, top: y, overflow: "visible", scale: flip ? "-1 1" : undefined, shapeRendering: "crispEdges", ...style }}>
      {m.flatMap((fila, j) =>
        fila.split("").map((c, i) => (c === "." || !paleta[c] ? null : <rect key={`${i}-${j}`} x={i * px} y={j * px} width={px + 0.5} height={px + 0.5} fill={paleta[c]} />)),
      )}
    </svg>
  );
};

/** Fondo de noche pixel: cielo, estrellas que parpadean, montañas escalonadas, pasto y tierra. `sueloY` = línea del pasto. */
export const FondoRPG: React.FC<{ sueloY?: number }> = ({ sueloY = 1140 }) => {
  const t = useSeg();
  const estrellas = Array.from({ length: 28 }, (_, i) => ({ x: (i * 397) % 1060, y: 250 + ((i * 211) % 560), f: i * 0.7 }));
  return (
    <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${RPG.noche} 0%, ${RPG.cielo} 60%)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, shapeRendering: "crispEdges" }}>
        {estrellas.map((e, i) => (
          <rect key={i} x={e.x} y={e.y} width={8} height={8} fill={RPG.texto} opacity={0.35 + 0.65 * Math.abs(Math.sin(t * 2 + e.f))} />
        ))}
        {/* luna */}
        <rect x={500} y={470} width={56} height={56} fill={RPG.oro} opacity={0.9} />
        {/* montañas escalonadas */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => {
          const alto = 120 + ((k * 73) % 140);
          return <rect key={k} x={k * 130 - 20} y={sueloY - alto} width={150} height={alto} fill={RPG.sombra} opacity={0.55} />;
        })}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
          const alto = 60 + ((k * 51) % 80);
          return <rect key={k} x={k * 150 + 40} y={sueloY - alto} width={110} height={alto} fill={RPG.caja} />;
        })}
        <rect x={0} y={sueloY} width={1080} height={36} fill={RPG.pasto} />
        {Array.from({ length: 27 }, (_, k) => (
          <rect key={k} x={k * 40 + 8} y={sueloY - 12} width={12} height={12} fill={RPG.pasto} />
        ))}
        <rect x={0} y={sueloY + 36} width={1080} height={1920 - sueloY} fill="#3B2A23" />
        {Array.from({ length: 30 }, (_, k) => (
          <rect key={k} x={(k * 173) % 1080} y={sueloY + 60 + ((k * 97) % 600)} width={16} height={12} fill="#5D4037" opacity={0.6} />
        ))}
      </svg>
    </div>
  );
};

/** Barra pixel horizontal por bloques. `valor` 0–1. */
export const BarraPixel: React.FC<{ x: number; y: number; w: number; valor: number; color: string; bloques?: number; parpadea?: boolean }> = ({ x, y, w, valor, color, bloques = 16, parpadea = false }) => {
  const t = useSeg();
  const bw = w / bloques;
  const llenos = valor * bloques;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w + 12, height: 44, background: RPG.noche, border: `6px solid ${RPG.texto}`, boxSizing: "border-box" }}>
      {Array.from({ length: bloques }).map((_, i) => {
        const k = Math.max(0, Math.min(1, llenos - i));
        return <div key={i} style={{ position: "absolute", left: 2 + i * bw, top: 2, width: (bw - 3) * k, height: 28, background: color, opacity: parpadea && Math.floor(t * 12) % 2 ? 0.3 : 1 }} />;
      })}
    </div>
  );
};

/** Número de daño o premio que salta y se desvanece. */
export const NumeroFlotante: React.FC<{ texto: string; en: number; x: number; y: number; color?: string; size?: number }> = ({ texto, en, x, y, color = RPG.vida, size = 40 }) => {
  const t = useSeg();
  const k = interpolate(t, [en, en + 1.1], [0, 1], clamp);
  if (t < en || k >= 1) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y - 120 * k, translate: "-50% 0", fontFamily: FR.pixel, fontSize: size, color, opacity: 1 - k * k, textShadow: `4px 4px 0 ${RPG.noche}`, whiteSpace: "nowrap", scale: String(k < 0.1 ? 0.6 + 4 * k : 1) }}>
      {texto}
    </div>
  );
};

/** Caja de diálogo RPG: borde doble, pestaña con el nombre y el texto palabra a palabra (ES el subtítulo). */
export const CajaDialogo: React.FC<{ palabras: Palabra[]; quien: string; color?: string; y?: number; desde?: number }> = ({ palabras, quien, color = RPG.oro, y = 1250, desde = 0 }) => {
  const t = useSeg() - desde;
  // páginas de como mucho ~7 palabras, cortando en puntuación
  const paginas: Palabra[][] = [];
  let actual: Palabra[] = [];
  palabras.forEach((p) => {
    actual.push(p);
    if (actual.length >= 7 || (/[.!?…]$/.test(p.t) && actual.length >= 3)) {
      paginas.push(actual);
      actual = [];
    }
  });
  if (actual.length) paginas.push(actual);
  let idx = 0;
  paginas.forEach((pg, i) => {
    if (t >= pg[0].inicio - 0.05) idx = i;
  });
  const pg = paginas[idx] ?? [];
  const cursor = Math.floor(t * 3) % 2 === 0;
  return (
    <div style={{ position: "absolute", left: 90, right: 120, top: y, height: 230 }}>
      <div style={{ position: "absolute", left: 24, top: -40, background: RPG.caja, border: `6px solid ${RPG.texto}`, padding: "6px 18px", fontFamily: FR.pixel, fontSize: 24, color }}>{quien}</div>
      <div style={{ position: "absolute", inset: 0, background: RPG.caja, border: `6px solid ${RPG.texto}`, outline: `6px solid ${RPG.noche}`, boxShadow: `inset 0 0 0 6px ${RPG.noche}` }}>
        <div style={{ position: "absolute", left: 30, right: 30, top: 22, fontFamily: FR.vt, fontSize: 62, lineHeight: 1.05, color: RPG.texto }}>
          {pg.map((p, i) => (
            <span key={i} style={{ opacity: t >= p.inicio - 0.02 ? 1 : 0 }}>
              {p.t}{" "}
            </span>
          ))}
        </div>
        {cursor ? <div style={{ position: "absolute", right: 24, bottom: 14, width: 0, height: 0, borderLeft: "14px solid transparent", borderRight: "14px solid transparent", borderTop: `18px solid ${RPG.texto}` }} /> : null}
      </div>
    </div>
  );
};

/** Transición de mosaico: la pantalla se llena de bloques y se vacía (unos 15 fotogramas) alrededor del segundo `en`. */
export const Mosaico: React.FC<{ en: number; color?: string; tam?: number }> = ({ en, color = RPG.noche, tam = 120 }) => {
  const t = useSeg();
  const d = t - en;
  if (d < -0.3 || d > 0.3) return null;
  const cols = Math.ceil(1080 / tam);
  const filas = Math.ceil(1920 / tam);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, shapeRendering: "crispEdges" }}>
      {Array.from({ length: cols * filas }).map((_, i) => {
        const r = ((i * 7919) % 97) / 97;
        const on = d < 0 ? -d < 0.3 * (1 - r) : d < 0.3 * r;
        return on ? <rect key={i} x={(i % cols) * tam} y={Math.floor(i / cols) * tam} width={tam} height={tam} fill={color} /> : null;
      })}
    </svg>
  );
};

/* ---------- sprites comunes ---------- */

/** Mascota-bloque (12×12): «normal», «rie», «mareo» (ojos en X) o «triste». Paleta: C = cuerpo, B = borde. */
export const MASCOTA: Record<string, string[]> = {
  normal: ["..BBBBBBBB..", ".BCCCCCCCCB.", "BCCCCCCCCCCB", "BCCWWCCWWCCB", "BCCWKCCWKCCB", "BCCCCCCCCCCB", "BCCCCCCCCCCB", "BCCCMMMMCCCB", "BCCCCCCCCCCB", "BCCCCCCCCCCB", ".BCCCCCCCCB.", "..BB....BB.."],
  rie: ["..BBBBBBBB..", ".BCCCCCCCCB.", "BCCCCCCCCCCB", "BCCKKCCKKCCB", "BCCCCCCCCCCB", "BCCCCCCCCCCB", "BCCMMMMMMCCB", "BCCMRRRRMCCB", "BCCCMMMMCCCB", "BCCCCCCCCCCB", ".BCCCCCCCCB.", "..BB....BB.."],
  mareo: ["..BBBBBBBB..", ".BCCCCCCCCB.", "BCCCCCCCCCCB", "BCKCKCCKCKCB", "BCCKCCCCKCCB", "BCKCKCCKCKCB", "BCCCCCCCCCCB", "BCCCCMMCCCCB", "BCCCMCCMCCCB", "BCCCCCCCCCCB", ".BCCCCCCCCB.", "..BB....BB.."],
  triste: ["..BBBBBBBB..", ".BCCCCCCCCB.", "BCCCCCCCCCCB", "BCCWWCCWWCCB", "BCCKWCCKWCCB", "BCCCCCCCCCCB", "BCCCCCCCCCCB", "BCCCCMMCCCCB", "BCCCMCCMCCCB", "BCCCCCCCCCCB", ".BCCCCCCCCB.", "..BB....BB.."],
};
export const paletaMascota = (cuerpo: string) => ({ B: RPG.noche, C: cuerpo, W: RPG.texto, K: RPG.noche, M: RPG.noche, R: RPG.vida });

/** Calavera de veneno (8×7). */
export const CALAVERA = [".GGGGGG.", "GGGGGGGG", "GKKGGKKG", "GKKGGKKG", "GGGKKGGG", ".GGGGGG.", ".G.G.G.."];
/** Poción (8×9): L = líquido. */
export const POCION = ["...WW...", "...WW...", "..BBBB..", ".BLLLLB.", "BLLLLLLB", "BLLWLLLB", "BLLLLLLB", ".BLLLLB.", "..BBBB.."];
/** Estrellita (5×5). */
export const ESTRELLA = ["..Y..", ".YYY.", "YYYYY", ".YYY.", ".Y.Y."];
/** Disquete de guardar partida (12×12). */
export const DISQUETE = ["BBBBBBBBBBB.", "BNNSSSSSNNBB", "BNNSSSDSNNNB", "BNNSSSDSNNNB", "BNNSSSSSNNNB", "BNNNNNNNNNNB", "BNWWWWWWWWNB", "BNWKKKKKKWNB", "BNWWWWWWWWNB", "BNWKKKKKWWNB", "BNWWWWWWWWNB", "BBBBBBBBBBBB"];
export const paletaDisquete = { B: RPG.noche, N: "#3B5DC9", S: "#94B0C2", D: RPG.noche, W: RPG.texto, K: RPG.sombra };
