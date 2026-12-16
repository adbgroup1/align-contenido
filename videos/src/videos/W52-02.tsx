// W52-02 · «Bajó 50 %. Subió 50 %. ¿Estás igual?» · pregunta trampa de cálculo · narra Alain (H75 + H62 + H65).
// Encargo E-21 · RADAR #2 (cifra a escala física). Estilo pizarrón (variante de `libreta`): una sola metáfora,
// tobogán = bajar (rápido) y escalera = subir (lento). Progreso «PRUEBA 1/2/3 de 3». Bucle: los botones SÍ / NO del
// fotograma 0 vuelven al final con el SÍ tachado.
// Cifras: 100 × 0,5 = 50; 50 × 1,5 = 75; recuperar −50 % pide +100 %; −90 % pide +900 % (1/(1−c) − 1).
// Dato real: la acción estrella de la IA cerró a 119,18 $ el 15 dic 2026, −50 % desde su máximo de cierre del 6 oct
// (239,24 $) [Investing.com en español; Diario.mx, 15 dic 2026]. Sin nombre ni logotipo de la empresa en pantalla.
import React from "react";
import { interpolate, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz, type Palabra } from "../kit";
import { clamp, en, entrada, F, GIS, Pizarron, Trazo, useSeg } from "../estilos";
import { Alain, type PoseAlain } from "../estilos/alain";

export const EXTRA_W5202: Record<string, number> = { prueba1: 0.3, wow: 0.4, cierre: 1.3 };

const AMARILLO = "#FDE68A";
const ROJO = "#FCA5A5";
const VERDE = "#86EFAC";

const limpia = (s: string) => s.replace(/[¡¿«»…!?:.,]/g, "").toLowerCase();
const usaPalabra = (voz: Voz, inicios: Inicios) => (id: string, pre: string, def = 0) => {
  const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => limpia(x.t).startsWith(pre.toLowerCase()));
  return en(inicios, id, p?.inicio ?? def);
};
const ventana = (t: number, a: number, b: number, f = 0.3) => Math.min(entrada(t, a, f), interpolate(t, [b - 0.25, b], [1, 0], clamp));

/* ---------- Texto de gis ---------- */
const Gis: React.FC<{ x: number; y: number; size?: number; color?: string; k?: number; w?: number; rot?: number; align?: "left" | "center"; children: React.ReactNode }> = ({
  x,
  y,
  size = 80,
  color = GIS,
  k = 1,
  w = 860,
  rot = -2,
  align = "center",
  children,
}) =>
  k <= 0.01 ? null : (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        textAlign: align,
        fontFamily: F.caveat,
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.02,
        color,
        rotate: `${rot}deg`,
        opacity: Math.min(1, k),
        scale: String(0.7 + 0.3 * k),
        textShadow: "0 0 2px rgba(255,255,255,0.35)",
      }}
    >
      {children}
    </div>
  );

/* ---------- El billete de 100 con piernas ---------- */
const Billete: React.FC<{ x: number; y: number; escala?: number; t: number; mira?: "frente" | "arriba"; cansado?: boolean; anda?: boolean; cantimplora?: boolean }> = ({
  x,
  y,
  escala = 1,
  t,
  mira = "frente",
  cansado = false,
  anda = false,
  cantimplora = false,
}) => {
  const pierna = anda ? Math.sin(t * 16) * 14 : 0;
  const bote = anda ? Math.abs(Math.sin(t * 16)) * 6 : Math.sin(t * 3) * 2;
  const parpadeo = Math.floor(t * 10) % 37 === 0;
  const oy = mira === "arriba" ? -8 : 0;
  return (
    <svg width={200} height={170} viewBox="-100 -130 200 170" style={{ position: "absolute", left: x - 100 * escala, top: y - 130 * escala, width: 200 * escala, height: 170 * escala, overflow: "visible" }}>
      <g transform={`translate(0 ${-bote})`}>
        {/* piernas */}
        <line x1={-22} y1={-30} x2={-26 + pierna} y2={8} stroke={GIS} strokeWidth={8} strokeLinecap="round" />
        <line x1={22} y1={-30} x2={26 - pierna} y2={8} stroke={GIS} strokeWidth={8} strokeLinecap="round" />
        <ellipse cx={-30 + pierna} cy={10} rx={14} ry={6} fill={GIS} />
        <ellipse cx={30 - pierna} cy={10} rx={14} ry={6} fill={GIS} />
        {/* cuerpo */}
        <rect x={-78} y={-118} width={156} height={90} rx={12} fill="#4ADE80" stroke={GIS} strokeWidth={6} />
        <rect x={-64} y={-106} width={128} height={66} rx={8} fill="none" stroke="#166534" strokeWidth={4} />
        <text x={-58} y={-82} fontFamily={F.anton} fontSize={22} fill="#14532D">100</text>
        <text x={34} y={-44} fontFamily={F.anton} fontSize={22} fill="#14532D">100</text>
        {/* cara */}
        {parpadeo ? (
          <>
            <line x1={-24} y1={-74 + oy} x2={-10} y2={-74 + oy} stroke="#111" strokeWidth={5} />
            <line x1={10} y1={-74 + oy} x2={24} y2={-74 + oy} stroke="#111" strokeWidth={5} />
          </>
        ) : (
          <>
            <circle cx={-17} cy={-74} r={11} fill="white" />
            <circle cx={17} cy={-74} r={11} fill="white" />
            <circle cx={-17} cy={-74 + oy + (mira === "arriba" ? 2 : 2)} r={5.5} fill="#111" />
            <circle cx={17} cy={-74 + oy + 2} r={5.5} fill="#111" />
          </>
        )}
        {cansado ? (
          <>
            <path d="M-14 -50 q 14 -10 28 0" fill="none" stroke="#111" strokeWidth={4} strokeLinecap="round" />
            <path d={`M60 ${-110 + ((t * 40) % 30)} q 8 14 0 20 q -8 -6 0 -20 Z`} fill="#7DD3FC" opacity={0.9} />
          </>
        ) : (
          <path d="M-14 -54 q 14 12 28 0" fill="none" stroke="#111" strokeWidth={4} strokeLinecap="round" />
        )}
        {cantimplora ? (
          <g transform="translate(-92 -66) rotate(-12)">
            <rect x={-14} y={-20} width={28} height={40} rx={10} fill="#A16207" stroke={GIS} strokeWidth={4} />
            <rect x={-6} y={-30} width={12} height={10} fill={GIS} />
          </g>
        ) : null}
      </g>
    </svg>
  );
};

/* ---------- Botones SÍ / NO + cursor ---------- */
const Botones: React.FC<{ t: number; y: number; k: number; elige: number; tachaEn?: number; cursorDesde?: number }> = ({ t, y, k, elige, tachaEn, cursorDesde = 0.6 }) => {
  if (k <= 0.01) return null;
  const pulsado = t >= elige;
  const golpe = pulsado ? Math.exp(-(t - elige) * 8) : 0;
  // el cursor duda entre SÍ y NO antes de marcar SÍ
  const cx = interpolate(t, [cursorDesde, cursorDesde + 0.8, cursorDesde + 1.6, cursorDesde + 2.3, elige - 0.15], [880, 700, 340, 690, 330], clamp);
  const cy = interpolate(t, [cursorDesde, elige - 0.15], [y + 230, y + 70], clamp);
  const kTacha = tachaEn !== undefined ? interpolate(t, [tachaEn, tachaEn + 0.45], [0, 1], clamp) : 0;
  const boton = (x: number, txt: string, activo: boolean, color: string) => (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 300,
        height: 150,
        borderRadius: 28,
        border: `7px solid ${GIS}`,
        background: activo ? color : "rgba(255,255,255,0.06)",
        color: activo ? "#14321F" : GIS,
        fontFamily: F.caveat,
        fontWeight: 700,
        fontSize: 120,
        lineHeight: "136px",
        textAlign: "center",
        scale: String(activo ? 1 + 0.12 * golpe : 1),
        rotate: txt === "SÍ" ? "-3deg" : "2deg",
      }}
    >
      {txt}
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, k) }}>
      {boton(180, "SÍ", pulsado, VERDE)}
      {boton(600, "NO", false, ROJO)}
      {kTacha > 0 ? (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <path d={`M170 ${y - 10} L ${170 + 330 * kTacha} ${y - 10 + 170 * kTacha}`} stroke={ROJO} strokeWidth={16} strokeLinecap="round" />
          {kTacha > 0.5 ? (
            <path d={`M500 ${y - 10} L ${500 - 330 * (kTacha - 0.5) * 2} ${y - 10 + 170 * (kTacha - 0.5) * 2}`} stroke={ROJO} strokeWidth={16} strokeLinecap="round" />
          ) : null}
        </svg>
      ) : null}
      {tachaEn === undefined && t < elige + 0.6 ? (
        <svg width={70} height={90} viewBox="0 0 70 90" style={{ position: "absolute", left: cx, top: cy, scale: String(pulsado ? 0.85 : 1) }}>
          <path d="M5 5 L5 70 L22 55 L34 84 L46 79 L34 51 L58 51 Z" fill="white" stroke="#111" strokeWidth={5} strokeLinejoin="round" />
        </svg>
      ) : null}
    </div>
  );
};

/* ---------- Tobogán + escalera (prueba 1 y 2) ---------- */
// Niveles: y(100) = 470, y(50) = 950 → 9,6 px por unidad.
const Y = (v: number) => 950 - (v - 50) * 9.6;
const ESC_X0 = 480;
const PASO_W = 44;
const pasoX = (i: number) => ESC_X0 + i * PASO_W; // escalón i (0 = suelo a nivel 50)
const pasoY = (i: number) => Y(50 + i * 5);

const Rampa: React.FC<{ t: number; kDib: number; kEsc: number; pasos: number; colorEsc?: string }> = ({ kDib, kEsc, pasos, colorEsc = GIS }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    {/* tobogán: plataforma arriba y curva hasta el suelo */}
    <g opacity={Math.min(1, kDib * 1.5)}>
      <path d={`M120 ${Y(100)} L 200 ${Y(100)}`} stroke={GIS} strokeWidth={10} strokeLinecap="round" />
      <path
        d={`M200 ${Y(100)} C 300 ${Y(100)}, 330 ${Y(50) - 40}, 450 ${Y(50)}`}
        fill="none"
        stroke={AMARILLO}
        strokeWidth={12}
        strokeLinecap="round"
        strokeDasharray={700}
        strokeDashoffset={700 * (1 - kDib)}
      />
      <path d={`M130 ${Y(100)} L 130 ${Y(50)} M 190 ${Y(100)} L 190 ${Y(50)}`} stroke={GIS} strokeWidth={6} opacity={0.6} />
      <line x1={100} y1={Y(50) + 4} x2={990} y2={Y(50) + 4} stroke={GIS} strokeWidth={6} opacity={0.5} />
    </g>
    {/* escalera */}
    {Array.from({ length: pasos }, (_, i) => {
      const k = interpolate(kEsc * pasos, [i, i + 1], [0, 1], clamp);
      if (k <= 0) return null;
      const x = pasoX(i);
      const y = pasoY(i + 1);
      return (
        <path
          key={i}
          d={`M${x} ${pasoY(i)} L ${x} ${y} L ${x + PASO_W} ${y}`}
          fill="none"
          stroke={colorEsc}
          strokeWidth={8}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={k}
        />
      );
    })}
  </svg>
);

/* ---------- Gráfica a mano alzada (prueba 3) ---------- */
const PUNTOS = [
  [150, 470],
  [200, 455],
  [250, 500],
  [300, 480],
  [350, 560],
  [400, 540],
  [450, 640],
  [500, 610],
  [560, 720],
  [610, 700],
  [670, 830],
] as const;
const dGrafica = "M" + PUNTOS.map(([x, y]) => `${x} ${y}`).join(" L ");

/* ---------- Bocadillo de Alain = subtítulo ---------- */
const Bocadillo: React.FC<{ t: number; palabras: Palabra[]; desde: number; hasta: number }> = ({ t, palabras, desde, hasta }) => {
  const k = entrada(t, desde, 0.22) * interpolate(t, [hasta - 0.12, hasta], [1, 0], clamp);
  if (k <= 0) return null;
  const tl = t - desde;
  const sig = palabras.findIndex((p) => p.inicio > tl);
  const pag = sig === -1 ? palabras.length - 1 : Math.max(0, sig - 1);
  const ini = Math.floor(pag / 8) * 8;
  const trozo = palabras.slice(ini, ini + 8);
  return (
    <div
      style={{
        position: "absolute",
        top: 1170,
        left: 70,
        width: 560,
        padding: "22px 28px",
        borderRadius: 32,
        background: "white",
        color: "#0F172A",
        fontFamily: F.inter,
        fontSize: 46,
        fontWeight: 800,
        lineHeight: 1.16,
        boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
        opacity: Math.min(1, k),
        scale: String(0.85 + 0.15 * Math.min(1, k)),
        transformOrigin: "100% 50%",
      }}
    >
      <div style={{ position: "absolute", right: -28, top: 50, width: 0, height: 0, borderTop: "20px solid transparent", borderBottom: "20px solid transparent", borderLeft: "30px solid white" }} />
      {trozo.map((p, i) => {
        const visible = tl >= p.inicio - 0.05;
        const suena = tl >= p.inicio && tl < p.fin + 0.05;
        return (
          <span key={i} style={{ opacity: visible ? 1 : 0.12, color: suena ? "#B45309" : undefined }}>
            {p.t}{" "}
          </span>
        );
      })}
    </div>
  );
};

/* ---------- Poses de Alain, ancladas a palabras ---------- */
type Ancla = number | `${"ini" | "fin"}:${string}`;
type Tramo = { id: string; poses: [Ancla, PoseAlain][] };
const TRAMOS: Tramo[] = [
  { id: "hook", poses: [[0, "habla"], ["ini:vuelves", "idea"]] },
  { id: "promesa", poses: [[0, "habla"], ["fin:no", "pulgar"]] },
  { id: "prueba1", poses: [[0, "habla"], ["fin:cinco", "carcajada"], ["ini:te", "habla"]] },
  { id: "doble", poses: [[0, "habla"], ["ini:hace", "senala"]] },
  { id: "bucle", poses: [[0, "piensa"]] },
  { id: "real", poses: [[0, "habla"], ["ini:cayó", "panico"], ["ini:para", "habla"]] },
  { id: "wow", poses: [[0, "habla"], ["ini:novecientos", "sorpresa"], ["ini:la", "habla"]] },
  { id: "cierre", poses: [[0, "habla"], ["fin:principio", "carcajada"]] },
];
const segAncla = (a: Ancla, palabras: Palabra[]) => {
  if (typeof a === "number") return a;
  const [lado, pre] = a.split(":");
  const p = palabras.find((x) => limpia(x.t).startsWith(pre));
  return p ? (lado === "ini" ? p.inicio : p.fin) : 0;
};

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const { durationInFrames, fps } = useVideoConfig();
  const fin = durationInFrames / fps;
  const w = usaPalabra(voz, inicios);
  const ini = (id: string) => inicios[id].escena / fps;

  const tVuelves = w("hook", "vuelves", 3.7);
  const tElige = tVuelves + 0.9;
  const tProm = ini("promesa");
  const tP1 = ini("prueba1");
  const tBajan = w("prueba1", "bajan", 0.8);
  const tCincuenta = w("prueba1", "cincuenta", 2);
  const tSuben = w("prueba1", "suben", 3.1);
  const tSetenta = w("prueba1", "setenta", 6);
  const tFaltan = w("prueba1", "te", 7.5);
  const tDoble = ini("doble");
  const tHace = w("doble", "hace", 2.8);
  const tBucle = ini("bucle");
  const tMenos = w("bucle", "menos", 1.7);
  const tReal = ini("real");
  const tCayo = w("real", "cayó", 2.6);
  const tPara = w("real", "para", 4.9);
  const tWow = ini("wow");
  const tPide = w("wow", "pide", 1.5);
  const tEscalera = w("wow", "escalera", 3.8);
  const tPorEso = w("wow", "por", 5.7);
  const tCierre = ini("cierre");
  const tHonesto = w("cierre", "sé", 2);

  // escena actual y pose de Alain
  const ids = voz.escenas.map((e) => e.id);
  const actual = [...ids].reverse().find((id) => t >= inicios[id].escena / fps) ?? ids[0];
  const ev = voz.escenas.find((e) => e.id === actual)!;
  const v0 = en(inicios, actual, 0);
  const tramo = TRAMOS.find((x) => x.id === actual)!;
  const previo = TRAMOS[TRAMOS.indexOf(tramo) - 1];
  const pose =
    t < v0 && previo ? previo.poses[previo.poses.length - 1][1] : [...tramo.poses].reverse().find(([a]) => t - v0 >= segAncla(a, ev.palabras))?.[1] ?? "habla";
  const palabrasAbs = ev.palabras.map((p) => ({ ...p, inicio: p.inicio + v0, fin: p.fin + v0 }));
  const siguiente = ids[ids.indexOf(actual) + 1];
  const finEscena = siguiente ? inicios[siguiente].escena / fps : fin;

  // ---- progreso ----
  const prueba = t < tP1 || t >= tPorEso ? 0 : t < tBucle ? 1 : t < tReal ? 2 : 3;
  const cambioPrueba = t < tBucle ? tP1 : t < tReal ? tBucle : tReal;
  const golpePrueba = t >= cambioPrueba ? Math.exp(-(t - cambioPrueba) * 7) : 0;

  // ---- hook / promesa ----
  const kHook = interpolate(t, [tP1 - 0.25, tP1 + 0.05], [1, 0], clamp);
  const kInterroga = entrada(t, tProm + 0.2, 0.3) * kHook;

  // ---- prueba 1 + doble: tobogán y escalera ----
  const kRampa = ventana(t, tP1, tBucle + 0.05, 0.3);
  const kTobogan = interpolate(t, [tP1, tP1 + 0.6], [0, 1], clamp);
  const kEsc = interpolate(t, [tP1 + 0.3, tP1 + 1.2], [0, 1], clamp);
  const kEscDoble = interpolate(t, [tHace, tHace + 0.8], [0, 1], clamp);
  // billete: arriba (100) → baja por el tobogán en 0,6 s → camina a la escalera → sube escalón a escalón hasta 75 (5 escalones)
  const bajada = interpolate(t, [tBajan, tBajan + 0.6], [0, 1], { ...clamp, easing: (x) => x * x });
  const curva = (u: number) => {
    // bezier del tobogán
    const p0 = [200, Y(100)], p1 = [300, Y(100)], p2 = [330, Y(50) - 40], p3 = [450, Y(50)];
    const m = 1 - u;
    return [0, 1].map((j) => m * m * m * p0[j] + 3 * m * m * u * p1[j] + 3 * m * u * u * p2[j] + u * u * u * p3[j]);
  };
  const subida = interpolate(t, [tSuben, tSetenta + 0.2], [0, 5], clamp);
  const escalon = Math.floor(subida);
  const frac = subida - escalon;
  let bx: number, by: number;
  if (t < tBajan) {
    bx = 160;
    by = Y(100);
  } else if (t < tSuben) {
    const [cx, cy] = curva(Math.min(1, bajada));
    const caminar = interpolate(t, [tBajan + 0.7, tBajan + 1.4], [0, 1], clamp);
    bx = cx + caminar * (pasoX(0) + PASO_W / 2 - 450);
    by = cy;
  } else {
    const salto = Math.sin(frac * Math.PI) * 26;
    bx = pasoX(escalon) + PASO_W / 2 + frac * PASO_W;
    by = pasoY(escalon) - frac * (pasoY(escalon) - pasoY(Math.min(10, escalon + 1))) - salto;
    if (subida >= 5) {
      bx = pasoX(5) + PASO_W / 2;
      by = pasoY(5);
    }
  }
  const nivel = t < tBajan + 0.3 ? 100 : t < tSuben ? 50 : Math.round(50 + Math.min(5, subida) * 5);
  const kFaltan = ventana(t, tFaltan, tBucle, 0.3);
  const kBocBillete = ventana(t, tFaltan + 0.6, tDoble + 0.1, 0.25);

  // ---- bucle: −90 % → ¿? tapado ----
  const kBucle = ventana(t, tBucle + 0.05, tReal + 0.05, 0.3);
  const tapa = interpolate(t, [tMenos + 0.4, tMenos + 0.8], [0, 1], clamp);

  // ---- real: gráfica ----
  const kReal = ventana(t, tReal + 0.05, tWow + 0.05, 0.3);
  const kLinea = interpolate(t, [tReal + 0.3, tCayo + 0.8], [0, 1], clamp);
  const kEscReal = interpolate(t, [tPara, tPara + 1.0], [0, 1], clamp);

  // ---- wow: la escalera del −90 % no cabe ----
  const kWow = ventana(t, tWow + 0.05, tCierre + 0.05, 0.3);
  const camWow = interpolate(t, [tPide - 0.2, tEscalera + 1.2], [0, 2700], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  const camVuelve = interpolate(t, [tPorEso - 0.2, tPorEso + 0.5], [0, 1], clamp);
  const cam = camWow * (1 - camVuelve);
  const kSello = entrada(t, tPorEso + 0.2, 0.35);

  // ---- cierre ----
  const kCierre = entrada(t, tCierre + 0.05, 0.3);

  // sacudida
  const sac = [0.02, tElige, tBajan + 0.6, tCayo, tPide + 0.4, tPorEso + 0.2].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 10 * sac;
  const dy = Math.cos(t * 77) * 8 * sac;

  return (
    <>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        <Pizarron x={60} y={220} w={960} h={900}>
          <div style={{ position: "absolute", left: -82, top: -242, width: 1080, height: 1920 }}>
            {/* ===== hook + promesa ===== */}
            {kHook > 0 ? (
              <div style={{ position: "absolute", inset: 0, opacity: kHook }}>
                <Gis x={110} y={262} size={104} color={AMARILLO}>−50 % y luego +50 %</Gis>
                <Gis x={110} y={378} size={118} rot={1}>¿vuelves a 100?</Gis>
                {/* billete arriba del tobogán */}
                <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
                  <path d="M150 700 C 330 700, 420 860, 620 880" fill="none" stroke={AMARILLO} strokeWidth={10} strokeLinecap="round" opacity={0.85} />
                  <path d="M110 700 L 160 700" stroke={GIS} strokeWidth={9} strokeLinecap="round" />
                </svg>
                <Billete x={140} y={700} escala={0.8} t={t} />
                <Gis x={640} y={720} size={70} color={ROJO} w={340} rot={4} k={kInterroga}>¡trampa!</Gis>
                <Botones t={t} y={905} k={1} elige={tElige} />
              </div>
            ) : null}

            {/* progreso */}
            {prueba > 0 ? (
              <div
                style={{
                  position: "absolute",
                  left: 640,
                  top: 258,
                  padding: "4px 22px",
                  border: `5px solid ${AMARILLO}`,
                  borderRadius: 18,
                  fontFamily: F.caveat,
                  fontWeight: 700,
                  fontSize: 58,
                  color: AMARILLO,
                  rotate: "3deg",
                  scale: String(1 + 0.25 * golpePrueba),
                }}
              >
                PRUEBA {prueba} de 3
              </div>
            ) : null}

            {/* ===== prueba 1 + doble ===== */}
            {kRampa > 0 ? (
              <div style={{ position: "absolute", inset: 0, opacity: kRampa }}>
                <Gis x={100} y={268} size={76} w={560} align="left" rot={-3}>
                  <span style={{ color: GIS }}>100</span>
                  <span style={{ opacity: t >= tCincuenta ? 1 : 0 }}> → <span style={{ color: ROJO }}>50</span></span>
                  <span style={{ opacity: t >= tSetenta ? 1 : 0 }}> → <span style={{ color: VERDE }}>75</span></span>
                </Gis>
                <Rampa t={t} kDib={kTobogan} kEsc={kEsc * (1 - kEscDoble) + kEsc * kEscDoble} pasos={t >= tHace ? 10 : 5} colorEsc={GIS} />
                {/* tramo que falta (doble): escalones 6-10 en amarillo */}
                {t >= tHace ? (
                  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
                    {Array.from({ length: 5 }, (_, j) => {
                      const i = j + 5;
                      const k = interpolate(kEscDoble * 5, [j, j + 1], [0, 1], clamp);
                      return k > 0 ? (
                        <path key={i} d={`M${pasoX(i)} ${pasoY(i)} L ${pasoX(i)} ${pasoY(i + 1)} L ${pasoX(i) + PASO_W} ${pasoY(i + 1)}`} fill="none" stroke={AMARILLO} strokeWidth={9} strokeLinecap="round" opacity={k} />
                      ) : null;
                    })}
                  </svg>
                ) : null}
                {/* línea de 100 */}
                {t >= tSuben ? (
                  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
                    <line x1={120} y1={Y(100)} x2={990} y2={Y(100)} stroke={GIS} strokeWidth={5} strokeDasharray="18 14" opacity={entrada(t, tSuben, 0.4)} />
                  </svg>
                ) : null}
                <Gis x={890} y={Y(100) - 70} size={56} w={110} rot={0} k={entrada(t, tSuben, 0.4)}>100</Gis>
                {/* lo que falta */}
                {kFaltan > 0 ? (
                  <>
                    <Trazo d={`M ${pasoX(5) + 90} ${pasoY(5)} L ${pasoX(5) + 90} ${Y(100) + 10}`} en={tFaltan} dur={0.35} color={ROJO} grosor={9} punta />
                    <Gis x={520} y={372} size={64} w={300} color={ROJO} align="left" rot={-4} k={kFaltan}>
                      faltan 25
                    </Gis>
                  </>
                ) : null}
                {/* doble: −50 % → +100 % */}
                {t >= tDoble ? (
                  <>
                    <Gis x={110} y={1000} size={86} w={860} k={entrada(t, tDoble + 0.1, 0.35)}>
                      <span style={{ color: ROJO }}>−50 %</span> pide <span style={{ color: AMARILLO }}>+100 %</span>
                    </Gis>
                    {t < tHace ? null : <Gis x={pasoX(10) - 210} y={Y(100) - 150} size={64} w={260} color={AMARILLO} rot={-6} k={entrada(t, tHace + 0.5, 0.3)}>+100 %</Gis>}
                  </>
                ) : null}
                <Billete x={bx} y={by} escala={0.62} t={t} anda={(t > tBajan + 0.7 && t < tBajan + 1.4) || (t > tSuben && subida < 5)} cansado={subida >= 5 && t < tDoble} mira={t >= tDoble ? "arriba" : "frente"} />
                {/* nivel del billete */}
                {t >= tBajan ? (
                  <Gis x={bx - 70} y={by - 170} size={54} w={140} rot={0} color={nivel >= 100 ? GIS : nivel <= 50 ? ROJO : VERDE}>
                    {nivel}
                  </Gis>
                ) : null}
                {/* bocadillo del billete */}
                {kBocBillete > 0 ? (
                  <div style={{ position: "absolute", left: 120, top: 560, width: 400, padding: "16px 22px", background: GIS, color: "#1C3A2E", borderRadius: 26, fontFamily: F.caveat, fontWeight: 700, fontSize: 52, lineHeight: 1.0, rotate: "-3deg", scale: String(kBocBillete), opacity: Math.min(1, kBocBillete) }}>
                    ¿Me mintieron en la escuela?
                    <div style={{ position: "absolute", right: 40, bottom: -24, width: 0, height: 0, borderLeft: "16px solid transparent", borderRight: "16px solid transparent", borderTop: `26px solid ${GIS}` }} />
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* ===== bucle ===== */}
            {kBucle > 0 ? (
              <div style={{ position: "absolute", inset: 0, opacity: kBucle }}>
                <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
                  {/* tobogán que sale por arriba */}
                  <path d="M180 240 C 240 600, 300 900, 520 1000" fill="none" stroke={AMARILLO} strokeWidth={12} strokeLinecap="round" strokeDasharray={1000} strokeDashoffset={1000 * (1 - interpolate(t, [tBucle, tBucle + 0.8], [0, 1], clamp))} />
                  <path d="M140 240 L 140 1000 M 220 240 L 220 1000" stroke={GIS} strokeWidth={6} opacity={0.5} />
                </svg>
                <Gis x={330} y={470} size={150} w={640} rot={-3}>
                  <span style={{ color: ROJO }}>−90 %</span> →
                </Gis>
                <div style={{ position: "absolute", left: 640, top: 640 }}>
                  <div style={{ fontFamily: F.caveat, fontWeight: 700, fontSize: 200, color: AMARILLO, rotate: `${Math.sin(t * 14) * 4}deg` }}>¿?</div>
                  {/* borrador que lo tapa */}
                  <div
                    style={{
                      position: "absolute",
                      left: interpolate(tapa, [0, 1], [380, -20]),
                      top: 50,
                      width: 260,
                      height: 120,
                      borderRadius: 14,
                      background: "#8B5A2B",
                      borderBottom: "34px solid #374151",
                      boxShadow: "0 12px 24px rgba(0,0,0,0.5)",
                      rotate: "-8deg",
                      opacity: tapa > 0 ? 1 : 0,
                    }}
                  />
                </div>
              </div>
            ) : null}

            {/* ===== real: la gráfica ===== */}
            {kReal > 0 ? (
              <div style={{ position: "absolute", inset: 0, opacity: kReal }}>
                <Gis x={100} y={268} size={56} w={560} align="left" rot={-2}>la acción estrella de la IA</Gis>
                <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
                  <path d="M130 400 L 130 880 L 720 880" stroke={GIS} strokeWidth={6} fill="none" opacity={0.7} />
                  <line x1={130} y1={470} x2={980} y2={470} stroke={GIS} strokeWidth={4} strokeDasharray="14 12" opacity={0.5} />
                </svg>
                <Trazo d={dGrafica} en={tReal + 0.3} dur={tCayo + 0.8 - tReal - 0.3} color={ROJO} grosor={10} largo={1100} />
                <Gis x={110} y={890} size={46} w={200} rot={0}>6 oct</Gis>
                <Gis x={580} y={890} size={46} w={200} rot={0}>15 dic</Gis>
                <Gis x={150} y={690} size={110} w={330} color={ROJO} rot={-6} k={entrada(t, tCayo + 0.3, 0.35)}>−50 %</Gis>
                {/* escalera +100 % pegada */}
                <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
                  {Array.from({ length: 8 }, (_, i) => {
                    const k = interpolate(kEscReal * 8, [i, i + 1], [0, 1], clamp);
                    const x0 = 710 + i * 32;
                    const y0 = 830 - i * 45;
                    return k > 0 ? <path key={i} d={`M${x0} ${y0} L ${x0} ${y0 - 45} L ${x0 + 32} ${y0 - 45}`} stroke={AMARILLO} strokeWidth={8} fill="none" strokeLinecap="round" opacity={k} /> : null;
                  })}
                </svg>
                <Gis x={470} y={472} size={64} w={300} color={AMARILLO} rot={-4} k={entrada(t, tPara + 0.8, 0.3)}>+100 %</Gis>
                <Gis x={470} y={540} size={40} w={300} rot={-4} k={entrada(t, tPara + 0.8, 0.3)}>para volver</Gis>
                <div style={{ position: "absolute", left: 110, right: 100, top: 970, fontFamily: F.inter, fontWeight: 700, fontSize: 26, color: "rgba(241,245,249,0.85)", textAlign: "center", lineHeight: 1.3 }}>
                  Cierre 15 dic 2026: −50 % desde su máximo de cierre del 6 oct · Fuente: Investing.com
                  <br />
                  Datos pasados: no garantizan nada
                </div>
                {kLinea < 0 ? null : null}
              </div>
            ) : null}

            {/* ===== wow: la escalera que no cabe ===== */}
            {kWow > 0 ? (
              <div style={{ position: "absolute", inset: 0, opacity: kWow }}>
                <div style={{ position: "absolute", inset: 0, translate: `0px ${cam}px` }}>
                  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
                    {Array.from({ length: 40 }, (_, i) => {
                      const x0 = 720 + i * 5;
                      const y0 = 1000 - i * 90;
                      return <path key={i} d={`M${x0} ${y0} L ${x0} ${y0 - 90} L ${x0 + 65} ${y0 - 90}`} stroke={i < 4 ? GIS : AMARILLO} strokeWidth={8} fill="none" strokeLinecap="round" />;
                    })}
                    <line x1={100} y1={1004} x2={990} y2={1004} stroke={GIS} strokeWidth={6} opacity={0.5} />
                  </svg>
                  <Billete x={660} y={1000} escala={0.42} t={t} cansado cantimplora mira="arriba" />
                  {/* rótulos a lo largo de la subida */}
                  <Gis x={260} y={-600} size={70} w={420} rot={4}>¿falta mucho?</Gis>
                  <Gis x={220} y={-1500} size={70} w={420} rot={-3}>sigue subiendo…</Gis>
                  <Gis x={160} y={-2380} size={90} w={560} color={AMARILLO} rot={-2}>100 (por fin)</Gis>
                </div>
                <Gis x={100} y={560} size={120} w={580} align="left" rot={-3} k={entrada(t, tWow + 0.1, 0.3)}>
                  <span style={{ color: ROJO }}>−90 %</span> pide
                </Gis>
                <Gis x={100} y={700} size={160} w={580} align="left" color={AMARILLO} rot={2} k={entrada(t, tPide + 0.4, 0.35)}>+900 %</Gis>
                {kSello > 0 ? (
                  <div style={{ position: "absolute", left: 120, right: 110, top: 300, textAlign: "center", scale: String(kSello), rotate: "-4deg" }}>
                    <div style={{ display: "inline-block", border: `8px solid ${AMARILLO}`, borderRadius: 24, padding: "10px 24px", fontFamily: F.caveat, fontWeight: 700, fontSize: 84, lineHeight: 1.0, color: AMARILLO, background: "rgba(28,58,46,0.92)" }}>
                      nunca todo en
                      <br />
                      una sola acción
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* ===== cierre: vuelven los botones ===== */}
            {kCierre > 0 ? (
              <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kCierre) }}>
                <Gis x={110} y={300} size={130} w={860} rot={-2}>¿sí o no?</Gis>
                <Gis x={110} y={460} size={64} w={860} color={AMARILLO} rot={1} k={entrada(t, tHonesto, 0.3)}>dilo en comentarios</Gis>
                <Botones t={t} y={640} k={1} elige={tCierre} tachaEn={tCierre + 0.6} />
                <div style={{ position: "absolute", left: 110, right: 100, top: 920, fontFamily: F.inter, fontWeight: 600, fontSize: 27, color: "rgba(241,245,249,0.9)", textAlign: "center", lineHeight: 1.3 }}>
                  Esto no es una recomendación de inversión.
                  <br />
                  Contenido informativo, no es asesoramiento financiero.
                </div>
              </div>
            ) : null}
          </div>
        </Pizarron>
      </div>

      <Alain pose={pose} palabras={pose === "habla" ? palabrasAbs : undefined} alto={720} x={560} entrada={false} />
      <Bocadillo t={t} palabras={ev.palabras} desde={v0} hasta={finEscena} />

      {/* efectos */}
      <Sfx s="impacto" en={0.05} volumen={0.45} />
      <Sfx s="click" en={tElige} volumen={0.45} />
      <Sfx s="pop" en={tProm + 0.2} volumen={0.35} />
      <Sfx s="ding" en={tP1 + 0.1} volumen={0.3} />
      <Sfx s="swoosh" en={tBajan} volumen={0.4} />
      <Sfx s="impacto" en={tBajan + 0.6} volumen={0.35} />
      <Sfx s="tick" en={tSuben + 0.3} volumen={0.2} />
      <Sfx s="tick" en={tSuben + 1.0} volumen={0.2} />
      <Sfx s="tick" en={tSuben + 1.7} volumen={0.2} />
      <Sfx s="tick" en={tSuben + 2.4} volumen={0.2} />
      <Sfx s="pop" en={tFaltan + 0.6} volumen={0.35} />
      <Sfx s="ding" en={tHace + 0.5} volumen={0.3} />
      <Sfx s="riser" en={tBucle} volumen={0.3} />
      <Sfx s="pop" en={tMenos + 0.5} volumen={0.35} />
      <Sfx s="ding" en={tReal} volumen={0.3} />
      <Sfx s="impacto" en={tCayo} volumen={0.4} />
      <Sfx s="riser" en={tPide - 0.6} volumen={0.3} />
      <Sfx s="impacto" en={tPide + 0.4} volumen={0.45} />
      <Chispas en={tPide + 0.4} x={540} y={900} color={AMARILLO} n={26} />
      <Sfx s="swoosh" en={tEscalera} volumen={0.3} />
      <Sfx s="impacto" en={tPorEso + 0.2} volumen={0.4} />
      <Sfx s="click" en={tCierre + 0.05} volumen={0.4} />
      <Sfx s="swoosh" en={tCierre + 0.6} volumen={0.3} />
    </>
  );
};

const ESCENAS: DefEscena[] = TRAMOS.map(({ id }) => ({ id, render: () => null }));

const FondoAula: React.FC = () => {
  const t = useSeg();
  return (
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 70% at 50% 30%, #3B2F2A 0%, #241B17 60%, #120D0B 100%)" }}>
      {Array.from({ length: 24 }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: (i * 211) % 1080,
            top: 180 + ((i * 337) % 1500),
            width: 6,
            height: 6,
            borderRadius: 3,
            background: "#F5E6C8",
            opacity: 0.08 + 0.08 * Math.sin(t * 1.3 + i),
          }}
        />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1160, bottom: 0, background: "linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.5))" }} />
    </div>
  );
};

export const W5202: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5202}
      pista="lofi-polaroids.mp3"
      nivelMusica={0.8}
      subtitulos="ninguno"
      fondoFijo={() => <FondoAula />}
      capa={({ inicios }) => <Escenario inicios={inicios} voz={voz} />}
    />
  ) : null;
