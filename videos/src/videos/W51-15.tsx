// W51-15 · «Le pusieron precio a un hombre… y el precio se quedó viejo» · EXPRÉS (E-18) · H43 + H49 + H61 + H62.
// Estilo split en variante izquierda/derecha (dos columnas continuas, sin cortes) + etiqueta de precio con cara.
// Cifras (fuentes en Notion): 6 M US$ de 1974 → 38.396.714 US$ de dic 2024 por IPC EE. UU. (Money Metals, 19 dic 2024);
// S&P 500 con dividendos 1974–2024: ×249,44 (officialdata.org) → 1.496.640.000; 1974: −26 % con dividendos (Damodaran).
// La forma de la línea entre 1974 y 2024 es ilustrativa: en pantalla solo salen los extremos con fuente.
// Sin imagen de Lee Majors ni de la serie: silueta biónica genérica sin cara.
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile } from "remotion";
import { COLORS } from "../brand";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx } from "../kit";
import { Aviso, clamp, en, entrada, F, useSeg } from "../estilos";

export const EXTRA_W5115: Record<string, number> = { wow: 0.3 };

const AMARILLO_VIEJO = "#E9D58A";
const PAPEL = "#FFF8E7";
const VERDE = "#4ADE80";
const ROJO = "#F87171";
const BASE = 1200; // suelo de las columnas
const XL = 280;
const XR = 800;

const millones = (m: number) => `$${Math.round(m).toLocaleString("es-ES").replace(/,/g, ".")} M`;
const puntos = (n: number) => `$${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;

/* ---------- valor del índice (en M US$) según el año: extremos reales, baches ilustrativos ---------- */
const CURVA: [number, number][] = [
  [1974, 6],
  [1974.9, 4.4],
  [1980, 11],
  [1987.6, 30],
  [1987.9, 23],
  [1995, 70],
  [2000, 220],
  [2002.8, 120],
  [2007.8, 260],
  [2009.2, 140],
  [2013, 300],
  [2020, 640],
  [2020.2, 470],
  [2021.9, 860],
  [2022.8, 650],
  [2024, 1496.6],
];
const indice = (anio: number) => {
  for (let i = 1; i < CURVA.length; i++) {
    const [a0, v0] = CURVA[i - 1];
    const [a1, v1] = CURVA[i];
    if (anio <= a1) return v0 * Math.pow(v1 / v0, Math.max(0, (anio - a0) / (a1 - a0)));
  }
  return CURVA[CURVA.length - 1][1];
};

/* ---------- La etiqueta de precio con cara ---------- */
type Gesto = "feliz" | "triste" | "panico" | "miraArriba" | "orgullo";
const Etiqueta: React.FC<{
  x: number;
  y: number;
  escala?: number;
  texto: string;
  gesto?: Gesto;
  vejez?: number; // 0 nueva → 1 arrugada, amarilla y con canas
  gafas?: number; // 0 sin gafas · 1 puestas · 2 caídas en la nariz
  brillo?: number;
  giro?: number;
  hilo?: boolean;
  habla?: boolean;
}> = ({ x, y, escala = 1, texto, gesto = "feliz", vejez = 0, gafas = 0, brillo = 0, giro = 0, hilo = true, habla = false }) => {
  const t = useSeg();
  const parpadeo = Math.floor(t * 9) % 31 === 0;
  const tiembla = gesto === "panico" ? Math.sin(t * 60) * 3 : 0;
  const mezcla = (a: string, b: string, k: number) => {
    const pa = a.match(/\w\w/g)!.map((h) => parseInt(h, 16));
    const pb = b.match(/\w\w/g)!.map((h) => parseInt(h, 16));
    return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * k)).join(",")})`;
  };
  const fondo = mezcla(PAPEL, AMARILLO_VIEJO, vejez);
  const ojoY = gesto === "miraArriba" ? -10 : 0;
  const ojoX = gesto === "miraArriba" ? 6 : 0;
  const boca = habla ? 6 + Math.abs(Math.sin(t * 22)) * 10 : 0;
  return (
    <svg
      width={300}
      height={240}
      viewBox="-150 -140 300 240"
      style={{ position: "absolute", left: x - 150 * escala + tiembla, top: y - 140 * escala, width: 300 * escala, height: 240 * escala, overflow: "visible", rotate: `${giro}deg` }}
    >
      <defs>
        <filter id="sombraEtq" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#000" floodOpacity="0.45" />
        </filter>
      </defs>
      {brillo > 0 ? <ellipse cx={0} cy={0} rx={190} ry={140} fill={COLORS.gold} opacity={0.18 * brillo * (0.7 + 0.3 * Math.sin(t * 6))} /> : null}
      {/* hilo */}
      {hilo ? <path d="M-118 -62 Q -150 -110 -170 -150" fill="none" stroke="#CBD5E1" strokeWidth={4} /> : null}
      {/* cartón: forma de etiqueta con agujero */}
      <path d="M-140 -40 L -100 -88 L 135 -88 Q 145 -88 145 -78 L 145 78 Q 145 88 135 88 L -100 88 L -140 40 Z" fill={fondo} filter="url(#sombraEtq)" stroke={mezcla("CBD5E1", "A8925A", vejez)} strokeWidth={4} />
      <circle cx={-112} cy={0} r={11} fill="#0B1224" stroke="#94A3B8" strokeWidth={3} />
      {/* arrugas */}
      {vejez > 0.05 ? (
        <g stroke="#A8925A" strokeWidth={3} fill="none" opacity={vejez}>
          <path d="M-80 -70 l 18 14 l -10 12" />
          <path d="M100 60 l -16 -10 l 12 -14" />
          <path d="M60 -78 l -6 18" />
          <path d="M-60 70 l 14 -14 l 10 10" />
        </g>
      ) : null}
      {/* canas */}
      {vejez > 0.3 ? (
        <g stroke="#F1F5F9" strokeWidth={4} strokeLinecap="round" fill="none" opacity={Math.min(1, (vejez - 0.3) * 2)}>
          <path d="M-20 -88 q -8 -30 -26 -34" />
          <path d="M5 -88 q 2 -36 -6 -44" />
          <path d="M28 -88 q 12 -28 30 -30" />
          <path d="M48 -88 q 18 -18 34 -16" />
        </g>
      ) : null}
      {/* texto */}
      <text x={12} y={-38} textAnchor="middle" fontFamily={F.anton} fontSize={48} fill={mezcla("0F172A", "6B5B2E", vejez)}>
        {texto}
      </text>
      {/* cara */}
      <g transform={`translate(${12 + ojoX} ${20 + ojoY})`}>
        {gesto === "panico" ? (
          <>
            <circle cx={-30} cy={0} r={15} fill="white" stroke="#0F172A" strokeWidth={3} />
            <circle cx={30} cy={0} r={15} fill="white" stroke="#0F172A" strokeWidth={3} />
            <circle cx={-30} cy={0} r={4} fill="#0F172A" />
            <circle cx={30} cy={0} r={4} fill="#0F172A" />
          </>
        ) : parpadeo ? (
          <>
            <line x1={-40} y1={0} x2={-20} y2={0} stroke="#0F172A" strokeWidth={5} />
            <line x1={20} y1={0} x2={40} y2={0} stroke="#0F172A" strokeWidth={5} />
          </>
        ) : gesto === "triste" ? (
          <>
            <path d="M-42 4 q 12 -10 24 0" stroke="#0F172A" strokeWidth={5} fill="none" strokeLinecap="round" />
            <path d="M18 4 q 12 -10 24 0" stroke="#0F172A" strokeWidth={5} fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx={-30} cy={0} r={8} fill="#0F172A" />
            <circle cx={30} cy={0} r={8} fill="#0F172A" />
            <circle cx={-27} cy={-3} r={2.5} fill="white" />
            <circle cx={33} cy={-3} r={2.5} fill="white" />
          </>
        )}
        {/* gafas */}
        {gafas > 0 ? (
          <g transform={`translate(0 ${gafas > 1 ? 14 * (gafas - 1) : 0})`} stroke="#334155" strokeWidth={4} fill="rgba(186,230,253,0.25)">
            <circle cx={-30} cy={0} r={18} />
            <circle cx={30} cy={0} r={18} />
            <line x1={-12} y1={0} x2={12} y2={0} />
          </g>
        ) : null}
        {/* boca */}
        {habla ? (
          <ellipse cx={0} cy={38} rx={14} ry={boca / 2 + 3} fill="#7F1D1D" />
        ) : gesto === "panico" ? (
          <ellipse cx={0} cy={40} rx={16} ry={14} fill="#7F1D1D" />
        ) : gesto === "triste" ? (
          <path d="M-20 44 q 20 -16 40 0" stroke="#0F172A" strokeWidth={5} fill="none" strokeLinecap="round" />
        ) : gesto === "miraArriba" ? (
          <ellipse cx={0} cy={38} rx={8} ry={9} fill="#7F1D1D" />
        ) : (
          <path d="M-24 30 q 24 22 48 0" stroke="#0F172A" strokeWidth={5} fill="none" strokeLinecap="round" />
        )}
        {gesto === "panico" ? <path d={`M58 ${-30 + ((t * 50) % 26)} q 8 14 0 20 q -8 -6 0 -20 Z`} fill="#7DD3FC" /> : null}
      </g>
      {brillo > 0.3 ? (
        <g fill="#FDE68A" opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 7))}>
          <path d="M120 -110 l 5 13 l 13 5 l -13 5 l -5 13 l -5 -13 l -13 -5 l 13 -5 Z" />
          <path d="M-60 -120 l 3 9 l 9 3 l -9 3 l -3 9 l -3 -9 l -9 -3 l 9 -3 Z" />
        </g>
      ) : null}
    </svg>
  );
};

/* ---------- Silueta biónica genérica (sin cara) ---------- */
const Bionico: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => {
  const t = useSeg();
  const resp = Math.sin(t * 2.4) * 4;
  const scan = (t * 0.8) % 1;
  return (
    <svg width={460} height={860} viewBox="-230 -60 460 860" style={{ position: "absolute", left: x - 230, top: y - 60, opacity: k, overflow: "visible" }}>
      <defs>
        <linearGradient id="cuerpoBio" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1E3A8A" />
          <stop offset="1" stopColor="#0B1224" />
        </linearGradient>
        <linearGradient id="metalBio" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#94A3B8" />
          <stop offset="0.5" stopColor="#E2E8F0" />
          <stop offset="1" stopColor="#64748B" />
        </linearGradient>
      </defs>
      <g transform={`translate(0 ${resp})`}>
        {/* cabeza sin rasgos */}
        <ellipse cx={0} cy={40} rx={62} ry={74} fill="url(#cuerpoBio)" stroke="#3B82F6" strokeWidth={3} />
        {/* cuello y torso */}
        <rect x={-22} y={104} width={44} height={36} fill="#172554" />
        <path d="M-120 150 Q 0 120 120 150 L 100 420 L -100 420 Z" fill="url(#cuerpoBio)" stroke="#3B82F6" strokeWidth={3} />
        {/* brazo izquierdo (de carne) */}
        <path d="M-120 160 L -165 380 L -140 390 L -98 200 Z" fill="url(#cuerpoBio)" stroke="#3B82F6" strokeWidth={3} />
        {/* brazo derecho biónico, extendido hacia la etiqueta */}
        <g transform="rotate(-38 118 165)">
          <rect x={100} y={160} width={44} height={240} rx={18} fill="url(#metalBio)" />
          {[200, 250, 300, 350].map((yy) => (
            <line key={yy} x1={104} y1={yy} x2={140} y2={yy} stroke="#475569" strokeWidth={3} />
          ))}
          <circle cx={122} cy={410} r={24} fill="url(#metalBio)" stroke="#475569" strokeWidth={3} />
        </g>
        {/* piernas biónicas */}
        <rect x={-92} y={420} width={76} height={330} rx={22} fill="url(#metalBio)" />
        <rect x={16} y={420} width={76} height={330} rx={22} fill="url(#metalBio)" />
        {[480, 540, 600, 660, 720].map((yy) => (
          <g key={yy} stroke="#475569" strokeWidth={3}>
            <line x1={-88} y1={yy} x2={-20} y2={yy} />
            <line x1={20} y1={yy} x2={88} y2={yy} />
          </g>
        ))}
        <circle cx={-54} cy={585} r={14} fill="#38BDF8" opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 5))} />
        <circle cx={54} cy={585} r={14} fill="#38BDF8" opacity={0.4 + 0.6 * Math.abs(Math.cos(t * 5))} />
        {/* línea de escaneo */}
        <rect x={-180} y={-40 + scan * 820} width={360} height={6} fill="#38BDF8" opacity={0.35} />
      </g>
    </svg>
  );
};

/* ---------- Pastilla de año (HUD) ---------- */
const Hud: React.FC<{ anio: number; k: number; rojo?: boolean }> = ({ anio, k, rojo }) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", opacity: Math.min(1, k), scale: String(0.8 + 0.2 * Math.min(1, k)) }}>
      <span
        style={{
          display: "inline-block",
          background: "#0B1224",
          border: `4px solid ${rojo ? ROJO : COLORS.accent}`,
          color: "#fff",
          fontFamily: "JetBrains Mono, Menlo, monospace",
          fontWeight: 800,
          fontSize: 58,
          padding: "4px 30px",
          borderRadius: 18,
          boxShadow: `0 0 30px ${rojo ? ROJO : COLORS.accent}66`,
        }}
      >
        {Math.floor(anio)}
      </span>
    </div>
  );

/* ---------- Columna (barra) ---------- */
const Columna: React.FC<{ x: number; alto: number; color: string; k: number }> = ({ x, alto, color, k }) =>
  k <= 0.01 || alto <= 0 ? null : (
    <div
      style={{
        position: "absolute",
        left: x - 120,
        width: 240,
        top: BASE - alto,
        height: alto,
        opacity: k,
        borderRadius: "16px 16px 0 0",
        background: `linear-gradient(180deg, ${color}, ${color}55)`,
        boxShadow: `0 0 40px ${color}44`,
      }}
    />
  );

const Contador: React.FC<{ x: number; y: number; texto: string; color: string; golpe?: number; t: number; size?: number }> = ({ x, y, texto, color, golpe, t, size = 82 }) => {
  const kk = golpe !== undefined && t >= golpe ? 1 + 0.2 * Math.exp(-(t - golpe) * 6) * Math.sin(Math.min(Math.PI, (t - golpe) * 10)) : 1;
  return (
    <div style={{ position: "absolute", left: x - 250, width: 500, top: y, textAlign: "center", fontFamily: F.anton, fontSize: size, color, lineHeight: 1, scale: String(kk), textShadow: "0 4px 18px rgba(0,0,0,0.6)" }}>
      {texto}
    </div>
  );
};

/* ---------- todo el vídeo ---------- */
const Video: React.FC<{ inicios: Inicios }> = ({ inicios }) => {
  const t = useSeg();
  const S = (id: string, s = 0) => en(inicios, id, s);
  const lin = (a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);

  const tProm = S("promesa");
  const tDos = S("promesa", 1.1);
  const tGuard = S("guardados");
  const tTreinta = S("guardados", 2.86);
  const tBroma = S("broma");
  const tBucle = S("bucle");
  const tCayo = S("bucle", 2.6);
  const tWow = S("wow");
  const tVeinti = S("wow", 4.59);
  const tCasi = S("wow", 5.68);
  const tCierre = S("cierre");
  const tDejar = S("cierre", 2.07);

  // fases
  const kHook = 1 - lin(tProm + 0.9, tDos + 0.3);
  const kSplit = lin(tDos, tDos + 0.4);
  const kTitulo = 1 - lin(tProm + 0.9, tProm + 1.2);

  // HUD de año
  let anio = 1974;
  if (t >= tGuard && t < tBucle) anio = 1974 + 50 * lin(tGuard + 0.2, tTreinta + 0.7);
  if (t >= tBucle) anio = interpolate(t, [tBucle, tBucle + 0.45], [2024, 1974], clamp);
  if (t >= tWow) anio = 1974 + 50 * lin(tWow + 0.3, tVeinti + 0.4);

  // valores
  const vIzq = t < tGuard ? 6 : 6 + (38.4 - 6) * lin(tGuard + 0.2, tTreinta + 0.7);
  const caida = lin(tCayo - 0.1, tCayo + 0.4);
  const vDer = t < tWow ? 6 - 1.6 * caida : indice(anio);

  // escala px por millón: 12 → 4 al alejar la cámara en el wow
  const escala = interpolate(t, [tWow + 0.2, tWow + 1.4], [12, 4], clamp);
  const hIzq = vIzq * escala * kSplit;
  const hDer = vDer * escala * kSplit;

  // posiciones de las etiquetas sobre su columna (la derecha se queda arriba si se sale)
  const etqY = (h: number) => Math.max(660, BASE - h - 95);
  const yIzqSplit = etqY(hIzq);
  const yDerSplit = etqY(hDer);
  const mov = lin(tDos, tDos + 0.45);
  const yIzq = interpolate(mov, [0, 1], [760, yIzqSplit]);
  const yDer = interpolate(mov, [0, 1], [760, yDerSplit]);
  const xIzq = interpolate(mov, [0, 1], [700, XL]);
  const xDer = interpolate(mov, [0, 1], [700, XR]);

  const vejez = lin(tGuard + 0.6, tTreinta + 0.6);
  const enBroma = t >= tBroma && t < tBucle;
  const gafas = t < tBroma ? 0 : t < tBroma + 0.5 ? 1 : 1 + lin(tBroma + 0.5, tBroma + 0.9);
  const panico = t >= tBucle + 0.4 && t < tWow + 0.6;
  const gestoIzq: Gesto = t >= tCierre ? "miraArriba" : t >= tGuard + 1.5 ? "triste" : "feliz";
  const gestoDer: Gesto = panico ? "panico" : t >= tWow + 0.6 ? "orgullo" : "feliz";
  const brilloDer = lin(tWow + 1.5, tCasi);

  const kLeyendaIzq = lin(tGuard + 0.8, tGuard + 1.1) * (1 - lin(tWow, tWow + 0.3));
  const kCae = entrada(t, tCayo, 0.3) * (1 - lin(tWow - 0.1, tWow + 0.2));
  const kLegal = lin(tWow + 0.2, tWow + 0.5) * (1 - lin(tCierre, tCierre + 0.2));
  const kFinal = entrada(t, tCasi + 0.2, 0.35) * (1 - lin(tCierre - 0.05, tCierre + 0.15));
  const kRemate = entrada(t, tDejar, 0.3);
  const sacudida = t >= tCayo && t < tCayo + 0.4 ? Math.sin(t * 90) * 10 * (1 - (t - tCayo) / 0.4) : 0;

  // la línea roja de 1974 (dentro de la columna derecha, ilustrativa)
  const kLinea = lin(tBucle + 0.5, tCayo + 0.5) * (1 - lin(tWow, tWow + 0.3));

  return (
    <AbsoluteFill style={{ translate: `${sacudida}px 0px` }}>
      {/* fondo vivo: degradado y rejilla que sube */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 35%, #1E3A8A 0%, #0F172A 55%, #070B16 100%)" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.18 }}>
        {Array.from({ length: 30 }, (_, i) => (
          <line key={`h${i}`} x1={0} x2={1080} y1={((i * 80 - t * 30) % 2400 + 2400) % 2400 - 240} y2={((i * 80 - t * 30) % 2400 + 2400) % 2400 - 240} stroke={COLORS.accent} strokeWidth={1.5} />
        ))}
        {Array.from({ length: 15 }, (_, i) => (
          <line key={`v${i}`} y1={0} y2={1920} x1={i * 80} x2={i * 80} stroke={COLORS.accent} strokeWidth={1.5} />
        ))}
      </svg>

      {/* ---------- GANCHO ---------- */}
      {kTitulo > 0 ? (
        <div style={{ position: "absolute", left: 90, right: 120, top: 235, textAlign: "center", opacity: kTitulo }}>
          <div style={{ fontFamily: F.anton, fontSize: 82, color: "#fff", lineHeight: 1, letterSpacing: 1 }}>EL HOMBRE NUCLEAR</div>
          <div style={{ fontFamily: F.roboto, fontWeight: 900, fontSize: 44, color: COLORS.gold, marginTop: 8, letterSpacing: 6 }}>· 1974 ·</div>
        </div>
      ) : null}
      {kHook > 0 ? <Bionico x={430} y={430} k={kHook} /> : null}

      {/* ---------- SPLIT ---------- */}
      {kSplit > 0 ? (
        <>
          <div style={{ position: "absolute", left: 537, width: 6, top: 230, height: BASE - 230, background: "rgba(199,215,254,0.5)", opacity: kSplit, transformOrigin: "50% 0%", scale: `1 ${kSplit}` }} />
          <div style={{ position: "absolute", left: 90, width: 420, top: 240, textAlign: "center", fontFamily: F.anton, fontSize: 52, color: t >= tWow + 0.6 ? "#94A3B8" : AMARILLO_VIEJO, opacity: kSplit }}>GUARDADOS</div>
          <div style={{ position: "absolute", left: 570, width: 400, top: 240, textAlign: "center", fontFamily: F.anton, fontSize: 52, color: VERDE, opacity: kSplit }}>EN EL ÍNDICE</div>
          <div style={{ position: "absolute", left: 60, right: 60, top: BASE, height: 6, background: "rgba(199,215,254,0.5)", opacity: kSplit }} />
          <Columna x={XL} alto={hIzq} color={AMARILLO_VIEJO} k={kSplit} />
          <Columna x={XR} alto={hDer} color={t >= tBucle && t < tWow + 0.4 ? ROJO : VERDE} k={kSplit} />
          <Hud anio={anio} k={kSplit} rojo={t >= tBucle && t < tWow} />
          {/* contadores */}
          {t >= tGuard && t < tDejar - 0.1 ? <Contador x={XL} y={Math.max(430, yIzq - 230)} texto={millones(vIzq)} color={AMARILLO_VIEJO} golpe={tTreinta + 0.7} t={t} /> : null}
          {t >= tGuard && t < tCasi + 0.2 ? (
            <Contador x={XR} y={Math.max(430, yDer - 230)} texto={millones(vDer)} color={t >= tBucle && t < tWow ? ROJO : VERDE} golpe={tCayo} t={t} />
          ) : null}
        </>
      ) : null}

      {/* línea de 1974: cae a pique */}
      {kLinea > 0 ? (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <path
            d={`M580 640 L 630 620 L 680 670 L 720 660 L 780 740 L 830 725 L 880 790`}
            fill="none"
            stroke={ROJO}
            strokeWidth={10}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={800}
            strokeDashoffset={800 * (1 - kLinea)}
          />
        </svg>
      ) : null}
      {kCae > 0 ? (
        <div style={{ position: "absolute", left: 560, width: 440, top: 470, textAlign: "center", opacity: Math.min(1, kCae), scale: String(0.7 + 0.3 * kCae), rotate: "-4deg" }}>
          <span style={{ background: ROJO, color: "#fff", fontFamily: F.anton, fontSize: 60, padding: "4px 22px", borderRadius: 14 }}>1974: −20 % y más</span>
        </div>
      ) : null}

      {/* etiquetas */}
      <Etiqueta
        x={kSplit > 0 ? xIzq : 700}
        y={kSplit > 0 ? yIzq : 760 + Math.sin(t * 2.6) * 10}
        escala={kSplit > 0 ? 0.9 : 1.25}
        texto={kSplit > 0 ? "$6 M" : "$6.000.000"}
        gesto={enBroma ? "triste" : gestoIzq}
        vejez={vejez}
        gafas={gafas}
        giro={kSplit > 0 ? (enBroma ? -6 : 0) : Math.sin(t * 2.6) * 6}
        hilo={kSplit === 0}
        habla={enBroma && t > tBroma + 0.45 && t < tBroma + 2.1}
      />
      {kSplit > 0 ? (
        <Etiqueta
          x={xDer}
          y={yDer}
          escala={0.9}
          texto="$6 M"
          gesto={gestoDer}
          brillo={brilloDer}
          giro={panico ? 18 : 0}
          hilo={false}
        />
      ) : null}

      {/* bocadillo del suspiro */}
      {enBroma ? (
        <div style={{ position: "absolute", left: 70, top: yIzq + 120, width: 440, opacity: entrada(t, tBroma + 0.3, 0.25) }}>
          <span style={{ display: "inline-block", background: "#fff", color: COLORS.navy, fontFamily: F.caveat, fontWeight: 700, fontSize: 50, padding: "8px 22px", borderRadius: 26, rotate: "-3deg" }}>
            *suspiro* Yo antes impresionaba…
          </span>
        </div>
      ) : null}

      {/* leyenda izquierda */}
      {kLeyendaIzq > 0 ? (
        <div style={{ position: "absolute", left: 70, width: 430, top: BASE + 14, textAlign: "center", fontFamily: F.roboto, fontWeight: 700, fontSize: 27, color: "#E2E8F0", opacity: kLeyendaIzq }}>
          solo para comprar lo mismo
          <br />
          <span style={{ color: "#94A3B8", fontSize: 24 }}>(inflación EE. UU.)</span>
        </div>
      ) : null}

      {/* pastilla legal del wow */}
      {kLegal > 0 ? (
        <div style={{ position: "absolute", left: 90, right: 120, top: BASE + 14, textAlign: "center", opacity: kLegal }}>
          <span style={{ background: "rgba(11,18,36,0.9)", color: "#E2E8F0", fontFamily: F.roboto, fontWeight: 700, fontSize: 24, padding: "6px 16px", borderRadius: 12, display: "inline-block", lineHeight: 1.3 }}>
            Ejemplo hipotético · S&P 500 con dividendos, 1974–2024
            <br />
            Rentabilidades pasadas no garantizan nada
          </span>
        </div>
      ) : null}

      {/* la cifra final */}
      {kFinal > 0 ? (
        <div style={{ position: "absolute", left: 60, right: 60, top: 430, textAlign: "center", opacity: Math.min(1, kFinal), scale: String(0.6 + 0.4 * kFinal) }}>
          <span style={{ display: "inline-block", background: "rgba(11,18,36,0.92)", border: `5px solid ${VERDE}`, borderRadius: 26, padding: "10px 26px", fontFamily: F.anton, fontSize: 104, color: VERDE, boxShadow: `0 0 60px ${VERDE}55` }}>
            ≈ {puntos(1500000000)}
          </span>
        </div>
      ) : null}

      {/* remate */}
      {kRemate > 0 ? (
        <div style={{ position: "absolute", left: 90, right: 120, top: 640, textAlign: "center", opacity: Math.min(1, kRemate) }}>
          <span style={{ display: "inline-block", background: COLORS.gold, color: COLORS.navy, fontFamily: F.anton, fontSize: 64, padding: "6px 26px", borderRadius: 16, rotate: "-2deg" }}>DEJAR EL DINERO QUIETO</span>
        </div>
      ) : null}
      {t >= tCierre ? <Aviso y={BASE + 20} caja texto="Contenido informativo, no es asesoramiento financiero" /> : null}

      {/* sonido */}
      <Sfx s="impacto" volumen={0.45} en={0} />
      <Sequence from={6} durationInFrames={45} layout="none">
        <Audio src={staticFile("sfx/zumbido.wav")} volume={0.25} />
      </Sequence>
      <Sfx s="pop" volumen={0.35} en={tDos} />
      <Sfx s="swoosh" volumen={0.25} en={tDos + 0.1} />
      <Sequence from={Math.round((tGuard + 0.2) * 30)} durationInFrames={Math.round((tTreinta + 0.5 - tGuard) * 30)} layout="none">
        <Audio src={staticFile("sfx/tictac.mp3")} volume={0.22} />
      </Sequence>
      <Sfx s="ding" volumen={0.3} en={tTreinta + 0.7} />
      <Sfx s="pop" volumen={0.3} en={tBroma + 0.3} />
      <Sequence from={Math.round(tBucle * 30)} durationInFrames={30} layout="none">
        <Audio src={staticFile("sfx/extra/rebobina.wav")} volume={0.3} />
      </Sequence>
      <Sfx s="impacto" volumen={0.45} en={tCayo} />
      <Sfx s="swoosh" volumen={0.25} en={tWow + 0.2} />
      <Sequence from={Math.round((tWow + 0.3) * 30)} durationInFrames={Math.round((tVeinti + 0.4 - tWow - 0.3) * 30)} layout="none">
        <Audio src={staticFile("sfx/tictac.mp3")} volume={0.18} />
      </Sequence>
      <Sfx s="riser" volumen={0.3} en={tCasi - 1.4} />
      <Sfx s="ding" volumen={0.45} en={tCasi + 0.2} />
      <Chispas en={tCasi + 0.2} y={500} color={VERDE} />
      <Sfx s="pop" volumen={0.35} en={tDejar} />
    </AbsoluteFill>
  );
};

const ESCENAS: DefEscena[] = ["hook", "promesa", "guardados", "broma", "bucle", "wow", "cierre"].map((id) => ({
  id,
  render: () => null,
}));

export const W5115: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje videoId={videoId} voz={voz} escenas={ESCENAS} extra={EXTRA_W5115} pista="lay-back.mp3" subtitulos="karaoke" fondoFijo={({ inicios }) => <Video inicios={inicios} />} />
  ) : null;
