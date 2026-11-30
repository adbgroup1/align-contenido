// ESTILO «grafica» (ficha 14 de investigacion/ESTILOS.md): datos que se mueven sobre papel milimetrado oscuro.
// La línea se dibuja sola con una punta brillante; las anotaciones a mano (Caveat) hacen de subtítulos; la fuente o
// «Ejemplo hipotético» va fija y visible. Primer uso: W49-35 (parodia de tráiler, con `FranjasCine`).
import React from "react";
import { interpolate } from "remotion";
import { loadFont as jetbrains } from "@remotion/google-fonts/JetBrainsMono";
import { clamp, entrada, F, useSeg } from "./comun";

export const FG = {
  mono: jetbrains("normal", { weights: ["500", "800"], subsets: ["latin"] }).fontFamily,
};

export const GRAF = {
  fondo: "#0D1117",
  rejilla: "#1F2937",
  verde: "#22C55E",
  rojo: "#F87171",
  azul: "#7C9BFF",
  etiqueta: "#9CA3AF",
  hipotetico: "#FBBF24",
};

/** Papel milimetrado oscuro a pantalla completa (rejilla fina cada 60 px y gruesa cada 300). `desplaza` mueve la
 *  rejilla en x (px) para dar sensación de avance. */
export const RejillaMilimetrada: React.FC<{ desplaza?: number }> = ({ desplaza = 0 }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: GRAF.fondo,
      backgroundImage: `linear-gradient(${GRAF.rejilla} 2px, transparent 2px), linear-gradient(90deg, ${GRAF.rejilla} 2px, transparent 2px), linear-gradient(rgba(31,41,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(31,41,55,0.5) 1px, transparent 1px)`,
      backgroundSize: "300px 300px, 300px 300px, 60px 60px, 60px 60px",
      backgroundPosition: `${-desplaza}px 0, ${-desplaza}px 0, ${-desplaza}px 0, ${-desplaza}px 0`,
    }}
  />
);

export type Punto = { x: number; y: number }; // coordenadas de pantalla (px)

/** Punto de la polilínea en la fracción `p` (0–1) de su longitud. */
export const puntoEn = (pts: Punto[], p: number): Punto => {
  const seg = pts.slice(1).map((b, i) => Math.hypot(b.x - pts[i].x, b.y - pts[i].y));
  const total = seg.reduce((a, b) => a + b, 0);
  let falta = Math.max(0, Math.min(1, p)) * total;
  for (let i = 0; i < seg.length; i++) {
    if (falta <= seg[i]) {
      const k = seg[i] ? falta / seg[i] : 0;
      return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * k, y: pts[i].y + (pts[i + 1].y - pts[i].y) * k };
    }
    falta -= seg[i];
  }
  return pts[pts.length - 1];
};

/** Línea que se dibuja sola (progreso 0–1) con estela de brillo y punta brillante. `discontinua` = hipotética. */
export const LineaViva: React.FC<{ puntos: Punto[]; progreso: number; color: string; grosor?: number; discontinua?: boolean; punta?: boolean; relleno?: boolean }> = ({
  puntos,
  progreso,
  color,
  grosor = 12,
  discontinua = false,
  punta = true,
  relleno = false,
}) => {
  if (progreso <= 0) return null;
  const seg = puntos.slice(1).map((b, i) => Math.hypot(b.x - puntos[i].x, b.y - puntos[i].y));
  const total = seg.reduce((a, b) => a + b, 0);
  const d = puntos.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ");
  const fin = puntoEn(puntos, progreso);
  const largo = total * Math.min(1, progreso);
  const base = Math.max(...puntos.map((p) => p.y)) + 40;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {relleno ? (
        <clipPath id={`clip${color.slice(1)}`}>
          <rect x={0} y={0} width={fin.x} height={1920} />
        </clipPath>
      ) : null}
      {relleno ? (
        <path d={`${d} L${puntos[puntos.length - 1].x} ${base} L${puntos[0].x} ${base} Z`} fill={color} opacity={0.12} clipPath={`url(#clip${color.slice(1)})`} />
      ) : null}
      <path d={d} stroke={color} strokeOpacity={0.35} strokeWidth={grosor * 2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${largo} ${total + 10}`} style={{ filter: "blur(10px)" }} />
      <path
        d={d}
        stroke={color}
        strokeWidth={grosor}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={discontinua ? undefined : `${largo} ${total + 10}`}
        style={discontinua ? { strokeDasharray: "28 18" } : undefined}
        clipPath={discontinua ? `url(#clipd${color.slice(1)})` : undefined}
      />
      {discontinua ? (
        <clipPath id={`clipd${color.slice(1)}`}>
          <rect x={0} y={0} width={fin.x + grosor} height={1920} />
        </clipPath>
      ) : null}
      {punta ? (
        <>
          <circle cx={fin.x} cy={fin.y} r={grosor * 2.2} fill={color} opacity={0.35} style={{ filter: "blur(6px)" }} />
          <circle cx={fin.x} cy={fin.y} r={grosor * 0.95} fill="#fff" />
        </>
      ) : null}
    </svg>
  );
};

/** Cifra viva arriba (JetBrains Mono 800) con su etiqueta. */
export const CifraViva: React.FC<{ texto: string; etiqueta?: string; color?: string; y?: number; golpe?: number }> = ({ texto, etiqueta, color = "#fff", y = 250, golpe = 0 }) => (
  <div style={{ position: "absolute", top: y, left: 90, right: 120, display: "flex", alignItems: "baseline", gap: 26, fontFamily: FG.mono }}>
    <span style={{ fontSize: 120, fontWeight: 800, color, transform: `scale(${1 + golpe * 0.12})`, transformOrigin: "left center", textShadow: `0 0 30px ${color}66` }}>{texto}</span>
    {etiqueta ? <span style={{ fontSize: 44, fontWeight: 500, color: GRAF.etiqueta }}>{etiqueta}</span> : null}
  </div>
);

/** Anotación a mano (Caveat) con flecha hacia un punto de la gráfica. `desde` = segundo en que aparece. */
export const Anotacion: React.FC<{ texto: string; x: number; y: number; haciaX: number; haciaY: number; desde: number; color?: string; tam?: number; ancho?: number }> = ({
  texto,
  x,
  y,
  haciaX,
  haciaY,
  desde,
  color = "#FDE68A",
  tam = 56,
  ancho = 520,
}) => {
  const t = useSeg();
  const k = entrada(t, desde, 0.35);
  const trazo = interpolate(t, [desde + 0.15, desde + 0.5], [0, 1], clamp);
  if (k <= 0) return null;
  const sx = x + ancho / 2;
  const sy = y + tam * 1.3;
  const cx = (sx + haciaX) / 2 + 60;
  const cy = (sy + haciaY) / 2;
  const L = Math.hypot(haciaX - sx, haciaY - sy) * 1.3;
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d={`M${sx} ${sy} Q${cx} ${cy} ${haciaX} ${haciaY}`} stroke={color} strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray={`${L * trazo} ${L}`} />
        {trazo >= 1 ? <circle cx={haciaX} cy={haciaY} r={10} fill={color} /> : null}
      </svg>
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: ancho,
          fontFamily: F.caveat,
          fontWeight: 700,
          fontSize: tam,
          lineHeight: 1.05,
          color,
          transform: `scale(${0.7 + 0.3 * k}) rotate(-3deg)`,
          opacity: Math.min(1, k * 1.5),
          textShadow: "0 3px 10px rgba(0,0,0,0.8)",
        }}
      >
        {texto}
      </div>
    </>
  );
};

/** Pie fijo: fuente o «Ejemplo hipotético», visible todo el vídeo. */
export const PieGrafica: React.FC<{ texto: string; y?: number }> = ({ texto, y = 1400 }) => (
  <div style={{ position: "absolute", top: y, left: 90, right: 120, fontFamily: FG.mono, fontWeight: 500, fontSize: 28, color: GRAF.etiqueta }}>{texto}</div>
);

/** Franjas negras de cine (parodia de tráiler). `abre` 0–1 las hace entrar. */
export const FranjasCine: React.FC<{ arriba?: number; abajo?: number; abre?: number }> = ({ arriba = 200, abajo = 230, abre = 1 }) => (
  <>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: arriba * abre, background: "#000" }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: abajo * abre, background: "#000" }} />
  </>
);

/** Rótulo de tráiler (Anton, mayúsculas, con brillo) que entra con zoom lento. `desde` en segundos. */
export const RotuloTrailer: React.FC<{ texto: React.ReactNode; desde?: number; y?: number; tam?: number; color?: string }> = ({ texto, desde = 0, y = 300, tam = 96, color = "#fff" }) => {
  const t = useSeg();
  const k = interpolate(t, [desde, desde + 0.5], [0, 1], clamp);
  if (k <= 0) return null;
  const zoom = 1.12 - 0.12 * k + (t - desde) * 0.01;
  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: 90,
        right: 120,
        textAlign: "center",
        fontFamily: F.anton,
        fontSize: tam,
        lineHeight: 1.05,
        letterSpacing: 3,
        color,
        opacity: k,
        transform: `scale(${zoom})`,
        filter: `blur(${(1 - k) * 8}px)`,
        textShadow: "0 0 40px rgba(255,255,255,0.35)",
      }}
    >
      {texto}
    </div>
  );
};
