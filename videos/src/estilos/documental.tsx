// ESTILO «documental» (ficha 11 de investigacion/ESTILOS.md; construido el 29 nov para W49-32).
// Mundo plano de formas geométricas, más grande que la pantalla, por el que VIAJA la cámara: no hay cortes.
// Formas con degradado suave entre tonos vecinos, sin contorno, con luz rim blanca al 40 %. Personajes de cápsula
// y círculo con dos puntos por ojos. Rótulos en Fraunces; etiquetas y subtítulos discretos en Nunito.
import React from "react";
import { Easing, interpolate } from "remotion";
import { loadFont as fraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as nunito } from "@remotion/google-fonts/Nunito";
import type { Palabra } from "../kit";
import { clamp, useSeg } from "./comun";

export const FD = {
  fraunces: fraunces("normal", { weights: ["600", "800"], subsets: ["latin"] }).fontFamily,
  nunito: nunito("normal", { weights: ["600", "800"], subsets: ["latin"] }).fontFamily,
};

/** Paleta del documental (ESTILOS.md, n.º 11). Degradados siempre entre dos tonos vecinos. */
export const DOC = {
  noche: "#0B1026",
  indigo: "#1E2A78",
  indigoClaro: "#3445A8",
  turquesa: "#2EC4B6",
  turquesaOsc: "#1B9A8F",
  coral: "#FF6B6B",
  coralOsc: "#D94E4E",
  ambar: "#FFB703",
  ambarOsc: "#E08E00",
  crema: "#FFF3E0",
  rim: "rgba(255,255,255,0.4)",
};

const inOut = Easing.inOut(Easing.cubic);

/** Fotograma clave de cámara: en el segundo `t` la cámara mira al punto (x, y) del mundo con zoom `z`. */
export type ClaveCamara = { t: number; x: number; y: number; z?: number };

/** Interpola la cámara entre claves con easing inOutCubic (los tramos entre dos claves iguales son pausas). */
export const camaraEn = (t: number, claves: ClaveCamara[]) => {
  const k = [...claves].sort((a, b) => a.t - b.t);
  if (t <= k[0].t) return { x: k[0].x, y: k[0].y, z: k[0].z ?? 1 };
  for (let i = 0; i < k.length - 1; i++) {
    const a = k[i];
    const b = k[i + 1];
    if (t <= b.t) {
      const p = inOut(interpolate(t, [a.t, b.t], [0, 1], clamp));
      return { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, z: (a.z ?? 1) + ((b.z ?? 1) - (a.z ?? 1)) * p };
    }
  }
  const u = k[k.length - 1];
  return { x: u.x, y: u.y, z: u.z ?? 1 };
};

/**
 * Mundo más grande que la pantalla, visto por una cámara que viaja. `claves` en segundos del mismo reloj que
 * `useSeg()` donde se monte (dentro de fondoFijo de Montaje: el vídeo entero). Los hijos dibujan en coordenadas del
 * mundo (ancho × alto px).
 */
export const CamaraViaje: React.FC<{ ancho: number; alto: number; claves: ClaveCamara[]; children: React.ReactNode; fondo?: string }> = ({
  ancho,
  alto,
  claves,
  children,
  fondo = DOC.noche,
}) => {
  const t = useSeg();
  const c = camaraEn(t, claves);
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: fondo }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: ancho,
          height: alto,
          transformOrigin: "0 0",
          transform: `translate(540px, 960px) scale(${c.z}) translate(${-c.x}px, ${-c.y}px)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** Rótulo de capítulo en Fraunces, arriba (y≈250). Entra con fundido y sube 20 px; `desde` en segundos locales. */
export const RotuloCapitulo: React.FC<{ texto: React.ReactNode; sub?: React.ReactNode; desde?: number; tam?: number; y?: number; color?: string }> = ({
  texto,
  sub,
  desde = 0,
  tam = 70,
  y = 250,
  color = DOC.crema,
}) => {
  const t = useSeg();
  const k = desde <= 0 ? 1 : interpolate(t, [desde, desde + 0.4], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", top: y, left: 90, right: 120, textAlign: "center", opacity: k, transform: `translateY(${(1 - k) * 20}px)` }}>
      <div style={{ fontFamily: FD.fraunces, fontWeight: 800, fontSize: tam, lineHeight: 1.08, color, textShadow: "0 4px 24px rgba(11,16,38,0.85)" }}>{texto}</div>
      {sub ? <div style={{ marginTop: 14, fontFamily: FD.nunito, fontWeight: 800, fontSize: 40, color: DOC.ambar, textShadow: "0 2px 12px rgba(11,16,38,0.9)" }}>{sub}</div> : null}
    </div>
  );
};

/** Etiqueta pequeña (Nunito 600): fuentes al pie de una cifra, «Ejemplo hipotético»… */
export const NotaDoc: React.FC<{ texto: string; y: number; desde?: number; caja?: boolean }> = ({ texto, y, desde = 0, caja = true }) => {
  const t = useSeg();
  const k = desde <= 0 ? 1 : interpolate(t, [desde, desde + 0.3], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", top: y, left: 90, right: 120, textAlign: "center", opacity: k }}>
      <span
        style={{
          fontFamily: FD.nunito,
          fontWeight: 600,
          fontSize: 30,
          color: DOC.crema,
          background: caja ? "rgba(11,16,38,0.7)" : "transparent",
          padding: "6px 18px",
          borderRadius: 999,
          border: caja ? `2px solid ${DOC.rim}` : "none",
        }}
      >
        {texto}
      </span>
    </div>
  );
};

/** Subtítulos discretos del documental: minúscula, Nunito, blancos al 90 %, sin caja, con fundido. */
export const SubtituloDoc: React.FC<{ palabras: Palabra[]; desde?: number; y?: number; porPagina?: number }> = ({ palabras, desde = 0, y = 1385, porPagina = 6 }) => {
  const t = useSeg() - desde / 30;
  const paginas: Palabra[][] = [];
  let actual: Palabra[] = [];
  palabras.forEach((p) => {
    actual.push(p);
    if (actual.length >= porPagina || /[.,;:!?…]$/.test(p.t)) {
      paginas.push(actual);
      actual = [];
    }
  });
  if (actual.length) paginas.push(actual);
  const idx = paginas.findIndex((pg, i) => t < (paginas[i + 1]?.[0].inicio ?? Infinity) && t >= pg[0].inicio - 0.05);
  if (idx < 0) return null;
  const pg = paginas[idx];
  const fin = pg[pg.length - 1].fin + 0.6;
  const k = interpolate(t, [pg[0].inicio - 0.05, pg[0].inicio + 0.15, fin, fin + 0.25], [0, 1, 1, 0], clamp);
  const texto = pg.map((p) => p.t).join(" ").replace(/[.,;:…]+$/, "").toLowerCase();
  return (
    <div style={{ position: "absolute", top: y, left: 90, right: 120, textAlign: "center", opacity: k * 0.92 }}>
      <span style={{ fontFamily: FD.nunito, fontWeight: 800, fontSize: 46, lineHeight: 1.25, color: "#fff", textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>{texto}</span>
    </div>
  );
};

/** Forma plana: rectángulo redondeado con degradado entre dos tonos vecinos y luz rim en el borde de arriba. */
export const FormaPlana: React.FC<{ x: number; y: number; w: number; h: number; de: string; a: string; r?: number; rim?: boolean; style?: React.CSSProperties }> = ({
  x,
  y,
  w,
  h,
  de,
  a,
  r = 18,
  rim = true,
  style,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      height: h,
      borderRadius: r,
      background: `linear-gradient(180deg, ${de}, ${a})`,
      boxShadow: rim ? `inset 0 2px 0 ${DOC.rim}` : undefined,
      ...style,
    }}
  />
);

export type OjosPlano = "abiertos" | "guino" | "cerrados" | "sorpresa" | "abajo";
export type BocaPlana = "sonrisa" | "plana" | "o" | "preocupado" | "picara";

/**
 * Persona plana del documental: cápsula + círculo, dos puntos por ojos. `x`, `y` = dónde pisan los pies.
 * `rot` gira el cuerpo alrededor de los pies (-90 = acostado con la cabeza a la izquierda). Brazos en grados
 * (0 = colgando, 90 = hacia delante en horizontal). Respira y parpadea solo.
 */
export const PersonaPlana: React.FC<{
  x: number;
  y: number;
  escala?: number;
  cuerpo?: string;
  cuerpo2?: string;
  piel?: string;
  cuadros?: boolean;
  bigote?: boolean;
  sombrero?: boolean;
  lentes?: boolean;
  ojos?: OjosPlano;
  boca?: BocaPlana;
  brazoIzq?: number;
  brazoDer?: number;
  rot?: number;
  espejo?: boolean;
  semilla?: number;
  children?: React.ReactNode; // algo en la mano derecha (coordenadas del SVG, 200×440)
}> = ({
  x,
  y,
  escala = 1,
  cuerpo = DOC.coral,
  cuerpo2 = DOC.coralOsc,
  piel = "#C68B59",
  cuadros = false,
  bigote = false,
  sombrero = false,
  lentes = false,
  ojos = "abiertos",
  boca = "sonrisa",
  brazoIzq = 10,
  brazoDer = 10,
  rot = 0,
  espejo = false,
  semilla = 0,
  children,
}) => {
  const t = useSeg() + semilla;
  const resp = 1 + Math.sin(t * 2.4) * 0.015;
  const parpadeo = (t * 1000) % 3700 < 120;
  const ojosReal: OjosPlano = parpadeo && ojos === "abiertos" ? "cerrados" : ojos;
  const id = `pp${Math.round(semilla * 100)}`;
  const W = 200;
  const H = 440;
  const ojo = (cx: number, lado: "i" | "d") => {
    if (ojosReal === "cerrados" || (ojosReal === "guino" && lado === "d"))
      return <path d={`M${cx - 10} 108 Q${cx} 116 ${cx + 10} 108`} stroke="#1a1a1a" strokeWidth={5} fill="none" strokeLinecap="round" />;
    if (ojosReal === "sorpresa") return <circle cx={cx} cy={104} r={11} fill="#1a1a1a" />;
    if (ojosReal === "abajo") return <circle cx={cx} cy={112} r={7.5} fill="#1a1a1a" />;
    return <circle cx={cx} cy={106} r={8} fill="#1a1a1a" />;
  };
  const bocaY = bigote ? 150 : 140;
  const bocaD: Record<BocaPlana, string> = {
    sonrisa: `M82 ${bocaY} Q100 ${bocaY + 16} 118 ${bocaY}`,
    picara: `M84 ${bocaY + 2} Q104 ${bocaY + 14} 120 ${bocaY - 4}`,
    plana: `M86 ${bocaY + 4} L114 ${bocaY + 4}`,
    preocupado: `M84 ${bocaY + 10} Q100 ${bocaY - 2} 116 ${bocaY + 10}`,
    o: "",
  };
  const brazo = (sx: number, ang: number, lado: 1 | -1) => (
    <g transform={`rotate(${ang * lado} ${sx} 200)`}>
      <rect x={sx - 20} y={192} width={40} height={150} rx={20} fill={cuerpo2} />
      <circle cx={sx} cy={338} r={22} fill={piel} />
      {lado === -1 && children ? <g transform={`translate(${sx} 338)`}>{children}</g> : null}
    </g>
  );
  return (
    <div
      style={{
        position: "absolute",
        left: x - (W * escala) / 2,
        top: y - H * escala,
        width: W * escala,
        height: H * escala,
        transformOrigin: "50% 100%",
        transform: `rotate(${rot}deg) scaleX(${espejo ? -1 : 1})`,
      }}
    >
      <svg width={W * escala} height={H * escala} viewBox={`0 0 ${W} ${H}`} style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={cuerpo} />
            <stop offset="1" stopColor={cuerpo2} />
          </linearGradient>
          <pattern id={`${id}q`} width="34" height="34" patternUnits="userSpaceOnUse">
            <rect width="34" height="34" fill="transparent" />
            <rect x="0" y="12" width="34" height="9" fill="rgba(30,42,120,0.35)" />
            <rect x="12" y="0" width="9" height="34" fill="rgba(30,42,120,0.35)" />
          </pattern>
        </defs>
        <g transform={`translate(100 440) scale(1 ${resp}) translate(-100 -440)`}>
          {brazo(40, brazoIzq, 1)}
          <rect x={30} y={170} width={140} height={270} rx={70} fill={`url(#${id}c)`} />
          {cuadros ? <rect x={30} y={170} width={140} height={270} rx={70} fill={`url(#${id}q)`} /> : null}
          <rect x={36} y={200} width={4} height={180} rx={2} fill={DOC.rim} />
          <circle cx={100} cy={110} r={72} fill={piel} />
          <path d="M40 92 A72 72 0 0 1 100 38" stroke={DOC.rim} strokeWidth={3} fill="none" />
          {ojo(78, "i")}
          {ojo(122, "d")}
          {lentes ? (
            <g stroke="#1a1a1a" strokeWidth={4} fill="rgba(255,255,255,0.15)">
              <circle cx={78} cy={106} r={18} />
              <circle cx={122} cy={106} r={18} />
              <path d="M96 106 L104 106" />
            </g>
          ) : null}
          {bigote ? <path d="M62 136 Q80 120 100 132 Q120 120 138 136 Q128 152 100 142 Q72 152 62 136 Z" fill="#3B2416" /> : null}
          {boca === "o" ? <ellipse cx={100} cy={bocaY + 6} rx={9} ry={12} fill="#3B1010" /> : <path d={bocaD[boca]} stroke="#3B1010" strokeWidth={5} fill="none" strokeLinecap="round" />}
          <circle cx={62} cy={132} r={9} fill="rgba(255,107,107,0.35)" />
          <circle cx={138} cy={132} r={9} fill="rgba(255,107,107,0.35)" />
          {sombrero ? (
            <g>
              <ellipse cx={100} cy={56} rx={124} ry={22} fill="#E9C46A" />
              <rect x={52} y={-6} width={96} height={64} rx={34} fill="#F4D58D" />
              <rect x={52} y={36} width={96} height={12} fill={DOC.coralOsc} />
              <path d="M-20 54 Q100 40 220 54" stroke={DOC.rim} strokeWidth={3} fill="none" />
            </g>
          ) : null}
          {brazo(160, brazoDer, -1)}
        </g>
      </svg>
    </div>
  );
};
