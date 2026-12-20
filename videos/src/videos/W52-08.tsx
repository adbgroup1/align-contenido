// W52-08 · «¿Qué te quita más: 0,5 % al año o 10.000 $?» · pregunta trampa + contador de años · narra Alain
// (H75 variación 1 de 2 tras W52-02 + H62 + H65). Encargo E-17. Estilo pizarrón (variante de `libreta`), una sola
// metáfora: el pastel (el dinero que crece) y la Hormiga Comisión que se lleva su rebanada. PROGRESO: AÑO 0 → 30.
// Bucle: los botones del fotograma 0 vuelven al final con el «10.000 $» tachado con gis.
// Cifras (ejemplo hipotético, cálculo del guion): 10.000 × 1,07^30 = 76.123; × 1,065^30 = 66.144 → 9.979.
// Años: 1 → 50; 10 → 900; 20 → 3.460. La rebanada que falta = pérdida / valor al 7 % (13 % en el año 30).
// Sin administradoras, fondos ni bancos con nombre; nada de «cámbiate».
import React from "react";
import { interpolate, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz, type Palabra } from "../kit";
import { Aviso, clamp, en, entrada, F, GIS, Pizarron, useSeg } from "../estilos";
import { Alain, type PoseAlain } from "../estilos/alain";

export const EXTRA_W5208: Record<string, number> = { hook: 0, hormiga: 0, relajaste: 0, muerde: 0, wow: 0.15, cierre: 0.5 };

const AMARILLO = "#FDE68A";
const ROJO = "#FCA5A5";
const ROJO_F = "#EF4444";
const VERDE = "#86EFAC";
const PASTEL = "#F5D0A9";
const CREMA = "#FFF1F2";

const limpia = (s: string) => s.replace(/[¡¿«»…!?:.,]/g, "").toLowerCase();
const ventana = (t: number, a: number, b: number, f = 0.3) => Math.min(entrada(t, a, f), interpolate(t, [b - 0.25, b], [1, 0], clamp));
const miles = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const v7 = (y: number) => 10000 * 1.07 ** y;
const perdida = (y: number) => 10000 * (1.07 ** y - 1.065 ** y);

/* ---------- Texto de gis ---------- */
const Gis: React.FC<{ x: number; y: number; size?: number; color?: string; k?: number; w?: number; rot?: number; children: React.ReactNode }> = ({ x, y, size = 80, color = GIS, k = 1, w = 860, rot = -2, children }) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: size, lineHeight: 1.02, color, rotate: `${rot}deg`, opacity: Math.min(1, k), scale: String(0.7 + 0.3 * k), textShadow: "0 0 2px rgba(255,255,255,0.35)" }}>
      {children}
    </div>
  );

/* ---------- Botones ---------- */
const Botones: React.FC<{ t: number; y: number; k: number; elige: number; iguales: number; tachaEn?: number; cursor?: boolean }> = ({ t, y, k, elige, iguales, tachaEn, cursor = true }) => {
  if (k <= 0.01) return null;
  const pulsado = t >= elige;
  const golpe = pulsado ? Math.exp(-(t - elige) * 8) : 0;
  const cx = interpolate(t, [0.3, elige - 0.15], [430, 700], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const cy = interpolate(t, [0.3, elige - 0.15], [y + 300, y + 90], clamp);
  const kTacha = tachaEn !== undefined ? interpolate(t, [tachaEn, tachaEn + 0.45], [0, 1], clamp) : 0;
  // el de 10.000 es enorme y el de 0,5 % pequeño; en el wow se igualan
  const sIzq = interpolate(iguales, [0, 1], [0.72, 1]);
  const sDer = interpolate(iguales, [0, 1], [1.18, 1]);
  const boton = (x: number, w: number, txt: string, sub: string, s: number, activo: boolean, color: string, rot: number) => (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 190, borderRadius: 28, border: `7px solid ${GIS}`, background: activo ? color : "rgba(255,255,255,0.06)", color: activo ? "#14321F" : GIS, fontFamily: F.caveat, fontWeight: 700, textAlign: "center", scale: String(s * (activo ? 1 + 0.1 * golpe : 1)), rotate: `${rot}deg` }}>
      <div style={{ fontSize: 104, lineHeight: "120px" }}>{txt}</div>
      <div style={{ fontSize: 46, lineHeight: "50px" }}>{sub}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, k) }}>
      {boton(40, 380, "0,5 %", "al año", sIzq, false, ROJO, -3)}
      {boton(480, 400, "10.000 $", "de una vez", sDer, pulsado, VERDE, 2)}
      {kTacha > 0 ? (
        <svg width={916} height={900} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <path d={`M470 ${y - 10} L ${470 + 420 * kTacha} ${y - 10 + 210 * kTacha}`} stroke={ROJO_F} strokeWidth={16} strokeLinecap="round" />
          {kTacha > 0.5 ? <path d={`M890 ${y - 10} L ${890 - 420 * (kTacha - 0.5) * 2} ${y - 10 + 210 * (kTacha - 0.5) * 2}`} stroke={ROJO_F} strokeWidth={16} strokeLinecap="round" /> : null}
        </svg>
      ) : null}
      {cursor && t < elige + 0.6 ? (
        <svg width={70} height={90} viewBox="0 0 70 90" style={{ position: "absolute", left: cx, top: cy, scale: String(pulsado ? 0.85 : 1) }}>
          <path d="M5 5 L5 70 L22 55 L34 84 L46 79 L34 51 L58 51 Z" fill="white" stroke="#111" strokeWidth={5} strokeLinejoin="round" />
        </svg>
      ) : null}
    </div>
  );
};

/* ---------- El pastel ---------- */
const sector = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const p = (a: number) => `${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}`;
  return `M ${cx} ${cy} L ${p(a0)} A ${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)} Z`;
};
const Pastel: React.FC<{ cx: number; cy: number; r: number; falta: number; borrador: number; t: number }> = ({ cx, cy, r, falta, borrador }) => {
  const a0 = -Math.PI / 2;
  const aF = a0 + falta * Math.PI * 2;
  const p = (a: number, rr = r) => [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
  return (
    <svg width={916} height={900} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {/* el resto del pastel */}
      <path d={sector(cx, cy, r, aF, a0 + Math.PI * 2 - 0.0001)} fill={PASTEL} stroke={GIS} strokeWidth={7} strokeLinejoin="round" />
      {/* capas de gis */}
      <circle cx={cx} cy={cy} r={r * 0.62} fill="none" stroke="#C2410C" strokeWidth={5} strokeDasharray="10 12" opacity={0.6} />
      <circle cx={cx} cy={cy} r={r * 0.3} fill="none" stroke="#C2410C" strokeWidth={5} strokeDasharray="8 10" opacity={0.6} />
      {/* fresas */}
      {[0.35, 0.55, 0.75, 0.92].map((u, i) => {
        const [x, y] = p(a0 + u * Math.PI * 2, r * 0.8);
        return <circle key={i} cx={x} cy={y} r={r * 0.07} fill="#E11D48" />;
      })}
      {/* hueco de la rebanada (contorno de gis) */}
      {falta > 0.004 ? <path d={sector(cx, cy, r, a0, aF)} fill="none" stroke={GIS} strokeWidth={4} strokeDasharray="12 10" opacity={0.7} /> : null}
      {/* borrador que tapa el hueco */}
      {borrador > 0 ? (
        <g transform={`translate(${p(a0 + falta * Math.PI, r * 0.55)[0]} ${p(a0 + falta * Math.PI, r * 0.55)[1] - 30 * (1 - borrador)}) rotate(-12) scale(${borrador})`}>
          <rect x={-110} y={-48} width={220} height={96} rx={14} fill="#1E3A8A" stroke={GIS} strokeWidth={5} />
          <rect x={-110} y={18} width={220} height={30} rx={8} fill="#D6D3D1" />
          <text x={0} y={4} textAnchor="middle" fontFamily={F.caveat} fontWeight={700} fontSize={60} fill={GIS}>¿ ?</text>
        </g>
      ) : null}
    </svg>
  );
};

/* ---------- La Hormiga Comisión ---------- */
const Hormiga: React.FC<{ x: number; y: number; s: number; t: number; anda: boolean; casco?: number; gorra?: number; carretilla?: number; carga?: number; espejo?: boolean }> = ({ x, y, s, t, anda, casco = 0, gorra = 0, carretilla = 0, carga = 0, espejo }) => {
  const paso = anda ? Math.sin(t * 16) : 0;
  return (
    <svg width={300} height={260} viewBox="-150 -200 300 260" style={{ position: "absolute", left: x - 150, top: y - 200, overflow: "visible", scale: `${espejo ? -s : s} ${s}`, transformOrigin: "150px 200px" }}>
      {/* carretilla vacía */}
      {carretilla > 0 ? (
        <g opacity={carretilla} transform="translate(-120 0)">
          <path d="M -70 -60 L 40 -60 L 20 -10 L -50 -10 Z" fill="#78716C" stroke={GIS} strokeWidth={5} />
          <circle cx={-15} cy={10} r={16} fill="#292524" stroke={GIS} strokeWidth={5} />
          <line x1={40} y1={-60} x2={90} y2={-40} stroke={GIS} strokeWidth={6} />
        </g>
      ) : null}
      {/* patas */}
      <g stroke="#111" strokeWidth={7} strokeLinecap="round">
        {[-40, 0, 40].map((dx, i) => (
          <React.Fragment key={i}>
            <line x1={dx} y1={-40} x2={dx - 18 + paso * (i % 2 ? 10 : -10)} y2={20} />
          </React.Fragment>
        ))}
      </g>
      {/* cuerpo */}
      <ellipse cx={-70} cy={-60} rx={58} ry={46} fill="#111" stroke={GIS} strokeWidth={4} />
      <ellipse cx={0} cy={-62} rx={34} ry={28} fill="#111" stroke={GIS} strokeWidth={4} />
      <circle cx={62} cy={-92} r={42} fill="#111" stroke={GIS} strokeWidth={4} />
      {/* corbata */}
      <path d="M 30 -70 l 14 -8 l 14 8 l -8 40 l -6 8 l -6 -8 z" fill="#DC2626" />
      {/* ojos */}
      <circle cx={52} cy={-100} r={11} fill="white" />
      <circle cx={80} cy={-100} r={11} fill="white" />
      <circle cx={55 + Math.sin(t * 2) * 2} cy={-98} r={5} fill="#111" />
      <circle cx={83 + Math.sin(t * 2) * 2} cy={-98} r={5} fill="#111" />
      <path d="M 54 -78 q 14 10 28 0" stroke="white" strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* antenas */}
      <path d={`M 50 -130 q -10 -40 -30 -${44 + 4 * Math.sin(t * 6)}`} stroke="#111" strokeWidth={5} fill="none" />
      <path d={`M 76 -130 q 10 -40 30 -${44 + 4 * Math.sin(t * 6 + 1)}`} stroke="#111" strokeWidth={5} fill="none" />
      {/* calculadora bajo el brazo */}
      <g transform="translate(-20 -50) rotate(-10)">
        <rect x={-22} y={-30} width={44} height={56} rx={6} fill="#E5E7EB" stroke="#111" strokeWidth={3} />
        <rect x={-16} y={-24} width={32} height={12} fill="#86EFAC" />
      </g>
      {/* casco de obra */}
      {casco > 0 ? (
        <g opacity={casco} transform="translate(62 -128)">
          <path d="M -46 0 a 46 40 0 0 1 92 0 z" fill="#FACC15" stroke="#111" strokeWidth={4} />
          <rect x={-54} y={-4} width={108} height={10} rx={4} fill="#EAB308" stroke="#111" strokeWidth={3} />
        </g>
      ) : null}
      {/* gorra de empleado del mes */}
      {gorra > 0 ? (
        <g opacity={gorra} transform="translate(62 -128)">
          <path d="M -44 2 a 44 36 0 0 1 88 0 z" fill="#2563EB" stroke="#111" strokeWidth={4} />
          <rect x={30} y={-4} width={50} height={10} rx={4} fill="#1D4ED8" stroke="#111" strokeWidth={3} />
          <circle cx={0} cy={-16} r={10} fill="#FACC15" />
        </g>
      ) : null}
      {/* rebanada en brazos */}
      {carga > 0 ? (
        <g transform={`translate(${carga > 0.2 ? 110 : 40} ${carga > 0.2 ? -60 : -150}) rotate(${carga > 0.2 ? -30 : -15}) scale(${carga > 0.2 ? 0.6 + 2.2 * carga : 0.4})`}>
          <path d="M 0 0 L 90 -26 A 94 94 0 0 1 90 26 Z" fill={PASTEL} stroke={GIS} strokeWidth={4} />
          <circle cx={70} cy={0} r={8} fill="#E11D48" />
        </g>
      ) : null}
    </svg>
  );
};

/* ---------- Bocadillo de Alain = subtítulo (de W52-02) ---------- */
const Bocadillo: React.FC<{ t: number; palabras: Palabra[]; desde: number; hasta: number }> = ({ t, palabras, desde, hasta }) => {
  const k = entrada(t, desde, 0.22) * interpolate(t, [hasta - 0.12, hasta], [1, 0], clamp);
  if (k <= 0) return null;
  const tl = t - desde;
  const sig = palabras.findIndex((p) => p.inicio > tl);
  const pag = sig === -1 ? palabras.length - 1 : Math.max(0, sig - 1);
  const ini = Math.floor(pag / 8) * 8;
  const trozo = palabras.slice(ini, ini + 8);
  return (
    <div style={{ position: "absolute", top: 1170, left: 70, width: 560, padding: "22px 28px", borderRadius: 32, background: "white", color: "#0F172A", fontFamily: F.inter, fontSize: 46, fontWeight: 800, lineHeight: 1.16, boxShadow: "0 20px 50px rgba(0,0,0,0.45)", opacity: Math.min(1, k), scale: String(0.85 + 0.15 * Math.min(1, k)), transformOrigin: "100% 50%" }}>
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

/* ---------- Bocadillo pequeño de la Hormiga ---------- */
const Dice: React.FC<{ x: number; y: number; k: number; txt: string }> = ({ x, y, k, txt }) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", left: x, top: y, padding: "10px 22px", background: CREMA, color: "#1C3A2E", borderRadius: 26, fontFamily: F.caveat, fontWeight: 700, fontSize: 52, lineHeight: 1, rotate: "-3deg", scale: String(k), opacity: Math.min(1, k), whiteSpace: "nowrap" }}>
      {txt}
      <div style={{ position: "absolute", left: 40, bottom: -22, width: 0, height: 0, borderLeft: "14px solid transparent", borderRight: "14px solid transparent", borderTop: `24px solid ${CREMA}` }} />
    </div>
  );

/* ---------- Poses de Alain ---------- */
type Ancla = number | `${"ini" | "fin"}:${string}`;
type Tramo = { id: string; poses: [Ancla, PoseAlain][] };
const TRAMOS: Tramo[] = [
  { id: "hook", poses: [[0, "piensa"], ["ini:o", "habla"]] },
  { id: "promesa", poses: [[0, "habla"], ["ini:pastel", "idea"]] },
  { id: "hormiga", poses: [[0, "senala"], ["ini:año", "habla"]] },
  { id: "relajaste", poses: [[0, "pulgar"], ["ini:espera", "senala"]] },
  { id: "diez", poses: [[0, "habla"], ["ini:veinte", "sorpresa"], ["ini:tres", "habla"]] },
  { id: "muerde", poses: [[0, "habla"], ["ini:mira", "senala"]] },
  { id: "wow", poses: [[0, "sorpresa"], ["ini:casi", "habla"]] },
  { id: "cierre", poses: [[0, "habla"], ["fin:elegido", "carcajada"]] },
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
  const w = (id: string, pre: string, def = 0) => {
    const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => limpia(x.t).startsWith(pre.toLowerCase()));
    return en(inicios, id, p?.inicio ?? def);
  };
  const ini = (id: string) => inicios[id].escena / fps;

  const tElige = w("hook", "diez", 4.4) + 0.2;
  const tProm = ini("promesa");
  const tPastel = w("promesa", "pastel", 3.84);
  const tHor = ini("hormiga");
  const tUno = w("hormiga", "uno", 4.48);
  const tLleva = w("hormiga", "lleva", 5.41);
  const tRel = ini("relajaste");
  const tDiezW = w("diez", "diez", 0.32);
  const tVeinte = w("diez", "veinte", 2.72);
  const tMuerde = ini("muerde");
  const tTreinta = w("muerde", "treinta", 5.52);
  const tMira = w("muerde", "mira", 6.48);
  const tDol = w("wow", "dólares", 2.0);
  const tCasi = w("wow", "casi", 2.88);
  const tInteres = w("wow", "interés", 4.88);
  const tCierre = ini("cierre");
  const tHonesto = w("cierre", "sé", 1.44);

  // escena actual y pose
  const ids = voz.escenas.map((e) => e.id);
  const actual = [...ids].reverse().find((id) => t >= inicios[id].escena / fps) ?? ids[0];
  const ev = voz.escenas.find((e) => e.id === actual)!;
  const v0 = en(inicios, actual, 0);
  const tramo = TRAMOS.find((x) => x.id === actual)!;
  const previo = TRAMOS[TRAMOS.indexOf(tramo) - 1];
  const pose = t < v0 && previo ? previo.poses[previo.poses.length - 1][1] : [...tramo.poses].reverse().find(([a]) => t - v0 >= segAncla(a, ev.palabras))?.[1] ?? "habla";
  const palabrasAbs = ev.palabras.map((p) => ({ ...p, inicio: p.inicio + v0, fin: p.fin + v0 }));
  const siguiente = ids[ids.indexOf(actual) + 1];
  const finEscena = siguiente ? inicios[siguiente].escena / fps : fin;

  // ---- año (progreso) ----
  let anio = 0;
  if (t >= tUno) anio = 1;
  if (t >= tRel + 0.3) anio = interpolate(t, [tRel + 0.3, tDiezW], [1, 10], clamp);
  if (t >= tDiezW) anio = interpolate(t, [tDiezW + 1.5, tVeinte], [10, 20], clamp);
  if (t >= tVeinte) anio = 20;
  if (t >= tMuerde + 0.6) anio = interpolate(t, [tMuerde + 0.6, tTreinta], [20, 30], clamp);
  const anioEnt = Math.floor(anio + 0.0001);
  const corriendo = anio !== anioEnt;
  const kAnio = entrada(t, tProm + 0.3, 0.3);
  const perd = perdida(anioEnt);
  const perdTxt = anioEnt === 30 ? miles(perd) : miles(Math.round(perd / 10) * 10);
  const tapado = (t >= tRel && t < tDiezW) || (t >= tMuerde && t < tDol - 0.6);
  const golpeAnio = [tUno, tDiezW, tVeinte, tDol - 0.6].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 7) : 0), 0);

  // ---- pastel ----
  const kPastel = ventana(t, tPastel - 0.2, tCasi + 0.3, 0.35);
  const anioPastel = anio;
  const r = 118 * (v7(anioPastel) / 10000) ** 0.42;
  const faltaReal = perdida(anioPastel) / v7(anioPastel);
  const falta = Math.max(faltaReal, t >= tLleva ? 0.012 : 0);
  const borrador = t >= tMuerde + 0.4 && t < tDol - 0.6 ? entrada(t, tMuerde + 0.4, 0.3) : 0;

  // ---- hormiga ----
  const kHor = t >= tHor ? 1 : 0;
  const sHor = interpolate(anio, [0, 30], [0.85, 1.35]);
  let hx = interpolate(t, [tHor, tHor + 1.0], [1000, 700], clamp);
  if (t >= tLleva) hx = interpolate(t, [tLleva + 0.2, tLleva + 1.0], [700, 1050], clamp);
  if (t >= tRel) hx = interpolate(t, [tRel, tRel + 0.8], [1050, 690], clamp);
  if (t >= tDiezW) hx = 690 + 20 * Math.sin(t * 2);
  if (t >= tDol - 0.8) hx = interpolate(t, [tDol - 0.8, tInteres - 0.3], [690, 640], clamp);
  const anda = (t >= tHor && t < tHor + 1.0) || (t >= tLleva + 0.2 && t < tLleva + 1.0) || (t >= tRel && t < tRel + 0.8) || (t >= tDol - 0.8 && t < tInteres - 0.3);
  const espejoHor = !(t >= tLleva + 0.2 && t < tLleva + 1.0);
  const carga = t >= tDol - 0.6 && t < tCierre ? entrada(t, tDol - 0.6, 0.4) : t >= tLleva && t < tLleva + 1.0 ? 0.08 : 0;
  const kPoquito = ventana(t, tUno + 0.2, tRel + 0.05, 0.25);
  const kGracias = ventana(t, tInteres - 0.2, tCierre + 0.05, 0.25);

  // ---- botones ----
  const kBot = Math.max(ventana(t, -1, tPastel - 0.3, 0.3), t >= tCierre ? entrada(t, tCierre + 0.05, 0.3) : 0);
  const kBotWow = ventana(t, tCasi, tCierre + 0.05, 0.3);
  const iguales = interpolate(t, [tCasi + 0.2, tCasi + 0.9], [0, 1], clamp);

  const sac = [0.02, tElige, tLleva, tDol - 0.6, tHonesto].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 10 * sac;
  const dy = Math.cos(t * 77) * 8 * sac;
  const PX = 458;
  const PY = 470;

  return (
    <>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        <Pizarron x={60} y={220} w={960} h={900}>
          {/* gancho y cierre: la pregunta */}
          <Gis x={28} y={40} size={96} k={Math.max(ventana(t, -1, tProm + 0.4, 0.3), t >= tCierre ? entrada(t, tCierre, 0.3) : 0)}>
            ¿Qué te quita más?
          </Gis>
          <Botones t={t} y={300} k={kBot} elige={tElige} iguales={t >= tCierre ? 1 : 0} tachaEn={t >= tCierre ? tCierre + 0.6 : undefined} cursor={t < tCierre} />
          {t < tPastel ? <Gis x={28} y={560} size={60} color={AMARILLO} k={entrada(t, tProm + 0.6, 0.3)}>Casi todos: 10.000 $</Gis> : null}

          {/* contador de años */}
          {kAnio > 0 && t < tCierre ? (
            <div style={{ position: "absolute", left: 30, top: 24, right: 30, opacity: kAnio }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontFamily: F.caveat, fontWeight: 700, color: GIS }}>
                <span style={{ fontSize: 84, scale: String(1 + 0.15 * Math.min(1, golpeAnio)), display: "inline-block", transformOrigin: "0 50%" }}>
                  AÑO {anioEnt} <span style={{ fontSize: 50, opacity: 0.7 }}>de 30</span>
                </span>
                <span style={{ fontSize: 84, color: anioEnt === 0 ? GIS : ROJO }}>{anioEnt === 0 ? "10.000 $" : tapado || corriendo ? "−¿? $" : `−${perdTxt} $`}</span>
              </div>
              <div style={{ height: 14, borderRadius: 7, background: "rgba(255,255,255,0.12)", marginTop: 4 }}>
                <div style={{ width: `${(anio / 30) * 100}%`, height: 14, borderRadius: 7, background: AMARILLO }} />
              </div>
              <div style={{ fontFamily: F.inter, fontWeight: 700, fontSize: 26, color: GIS, opacity: 0.75, marginTop: 8 }}>Ejemplo hipotético · 10.000 $ al 7 % anual contra 6,5 % (comisión de 0,5 %)</div>
            </div>
          ) : null}

          {/* el pastel */}
          {kPastel > 0 ? (
            <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kPastel), scale: String(0.8 + 0.2 * Math.min(1, kPastel)), transformOrigin: `${PX}px ${PY}px` }}>
              <Pastel cx={PX} cy={PY} r={r} falta={falta} borrador={borrador} t={t} />
              <Gis x={PX - 200} y={PY + r + 6} w={400} size={54} rot={0}>
                {miles(v7(anioPastel))} $
              </Gis>
            </div>
          ) : null}

          {/* la Hormiga */}
          {kHor && t < tCierre ? (
            <>
              <Hormiga x={hx} y={800} s={sHor} t={t} anda={anda} espejo={espejoHor} casco={t >= tVeinte - 0.3 && t < tInteres - 0.2 ? 1 : 0} gorra={t >= tInteres - 0.2 ? 1 : 0} carretilla={t >= tRel && t < tDiezW + 0.6 ? 1 : 0} carga={carga} />
              <Dice x={hx - 360} y={560} k={kPoquito} txt="Tranquilo, es poquito" />
              <Dice x={hx - 420} y={500} k={kGracias} txt="Gracias por su preferencia" />
            </>
          ) : null}

          {/* wow: la cifra grande + los botones igualados */}
          {kBotWow > 0 ? (
            <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", opacity: Math.min(1, kBotWow) }}>
              <div style={{ display: "inline-block", fontFamily: F.caveat, fontWeight: 700, fontSize: 64, color: GIS, background: "rgba(28,58,46,0.85)", padding: "0 20px", borderRadius: 16 }}>
                <span style={{ color: ROJO }}>0,5 %</span> ≈ <span style={{ color: VERDE }}>10.000 $</span>
              </div>
            </div>
          ) : null}
          {t >= tDol - 0.6 && t < tCasi + 0.1 ? (
            <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
              <div style={{ display: "inline-block", fontFamily: F.caveat, fontWeight: 700, fontSize: 150, lineHeight: 1, color: ROJO, scale: String(entrada(t, tDol - 0.6, 0.3)), textShadow: "0 0 30px rgba(239,68,68,0.6)", background: "rgba(28,58,46,0.85)", padding: "0 24px", borderRadius: 20 }}>
                −9.979 $
              </div>
            </div>
          ) : null}
          {kBotWow > 0 ? <Botones t={t} y={300} k={kBotWow * 0.95} elige={9999} iguales={iguales} cursor={false} /> : null}
        </Pizarron>
      </div>

      <Alain pose={pose} palabras={pose === "habla" ? palabrasAbs : undefined} alto={720} x={560} entrada={false} />
      <Bocadillo t={t} palabras={ev.palabras} desde={v0} hasta={finEscena} />
      {t >= tHonesto ? <Aviso y={1130} texto="Ejemplo hipotético. Contenido informativo, no es asesoramiento financiero." /> : null}

      {/* efectos */}
      <Sfx s="impacto" en={0.05} volumen={0.4} />
      <Sfx s="click" en={tElige} volumen={0.45} />
      <Sfx s="pop" en={tPastel} volumen={0.35} />
      <Sfx s="swoosh" en={tHor + 0.1} volumen={0.3} />
      <Sfx s="pop" en={tLleva} volumen={0.4} />
      <Sfx s="pop" en={tUno + 0.2} volumen={0.3} />
      <Sfx s="tick" en={tRel + 0.5} volumen={0.2} />
      <Sfx s="tick" en={tRel + 1.1} volumen={0.2} />
      <Sfx s="tick" en={tRel + 1.7} volumen={0.2} />
      <Sfx s="ding" en={tDiezW} volumen={0.3} />
      <Sfx s="ding" en={tVeinte} volumen={0.3} />
      <Sfx s="pop" en={tMuerde + 0.4} volumen={0.35} />
      <Sfx s="riser" en={tMira - 0.6} volumen={0.3} />
      <Sfx s="impacto" en={tDol - 0.6} volumen={0.45} />
      <Chispas en={tDol - 0.6} x={540} y={420} color={ROJO_F} n={26} />
      <Sfx s="swoosh" en={tCasi + 0.2} volumen={0.3} />
      <Sfx s="pop" en={tInteres - 0.2} volumen={0.35} />
      <Sfx s="click" en={tCierre + 0.05} volumen={0.4} />
      <Sfx s="swoosh" en={tCierre + 0.6} volumen={0.3} />
    </>
  );
};

const ESCENAS: DefEscena[] = TRAMOS.map(({ id }) => ({ id, render: () => null }));

const FondoAula: React.FC = () => {
  const t = useSeg();
  return (
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 70% at 50% 30%, #2A3340 0%, #1A2029 60%, #0D1117 100%)" }}>
      {Array.from({ length: 24 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: (i * 211) % 1080, top: 180 + ((i * 337) % 1500), width: 6, height: 6, borderRadius: 3, background: "#E2E8F0", opacity: 0.08 + 0.08 * Math.sin(t * 1.3 + i) }} />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1160, bottom: 0, background: "linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.5))" }} />
    </div>
  );
};

export const W5208: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5208}
      pista="piano-strings-light.mp3"
      nivelMusica={0.8}
      subtitulos="ninguno"
      fondoFijo={() => <FondoAula />}
      capa={({ inicios }) => <Escenario inicios={inicios} voz={voz} />}
    />
  ) : null;
