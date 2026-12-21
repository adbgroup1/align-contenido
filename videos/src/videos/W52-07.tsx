// W52-07 · «La bolsa cae 12 %. ¿Vendes?» · la regla prudente que pierde (perderse los mejores días) · narra Alain
// (H79 + H64 + H65). Encargo E-27. Estilo pizarrón (variante de `libreta`), una sola metáfora: el calendario de pared
// y la puerta. La Liebre (vende «hasta que pase») y la Tortuga (se queda con su café), HUD doble arriba con lo que
// lleva cada una y PROGRESO: MARTES → JUEVES → 20 AÑOS. Bucle: los botones SÍ / NO del fotograma 0 vuelven al final
// con el SÍ tachado con gis.
// Cifras (fuentes en la página de Notion): S&P 500 6.893,46 el 15 dic 2026 (≈ −11,8 % desde su récord); +3,19 % el
// 17 dic; del martes al jueves ≈ +4,4 %. J.P. Morgan AM, Guide to Retirement 2025: 7 de los 10 mejores días de 20
// años, a menos de 15 días de los 10 peores; sin esos 10 días, la rentabilidad anualizada se queda en casi la mitad.
// La cuadrícula de 20 años es un dibujo (no sitúa días reales). Sin empresas ni fondos con nombre; nada de
// «no vendas nunca» ni «compra ahora».
import React from "react";
import { interpolate, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz, type Palabra } from "../kit";
import { Aviso, clamp, en, entrada, F, GIS, Pizarron, useSeg } from "../estilos";
import { Alain, type PoseAlain } from "../estilos/alain";

export const EXTRA_W5207: Record<string, number> = { hook: 0, martes: 0, bucle: 0, veinte: 0.8, wow: 0.1, cierre: 0.4 };

const AMARILLO = "#FDE68A";
const ROJO = "#FCA5A5";
const ROJO_F = "#EF4444";
const VERDE = "#86EFAC";
const VERDE_F = "#22C55E";
const CREMA = "#FFF1F2";
const LIEBRE = "#D9CBB8";
const CONCHA = "#4D7C0F";

const limpia = (s: string) => s.replace(/[¡¿«»…!?:.,]/g, "").toLowerCase();
const ventana = (t: number, a: number, b: number, f = 0.3) => Math.min(entrada(t, a, f), interpolate(t, [b - 0.25, b], [1, 0], clamp));

/* ---------- Texto de gis ---------- */
const Gis: React.FC<{ x: number; y: number; size?: number; color?: string; k?: number; w?: number; rot?: number; children: React.ReactNode }> = ({ x, y, size = 80, color = GIS, k = 1, w = 860, rot = -2, children }) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: size, lineHeight: 1.02, color, rotate: `${rot}deg`, opacity: Math.min(1, k), scale: String(0.7 + 0.3 * Math.min(1, k)), textShadow: "0 0 2px rgba(255,255,255,0.35)" }}>
      {children}
    </div>
  );

/* ---------- Botones SÍ / NO ---------- */
const Botones: React.FC<{ t: number; y: number; k: number; pulsa: number; tachaEn?: number }> = ({ t, y, k, pulsa, tachaEn }) => {
  if (k <= 0.01) return null;
  const pulsado = t >= pulsa;
  const golpe = pulsado ? Math.exp(-(t - pulsa) * 8) : 0;
  const kTacha = tachaEn !== undefined ? interpolate(t, [tachaEn, tachaEn + 0.45], [0, 1], clamp) : 0;
  const boton = (x: number, txt: string, activo: boolean, color: string, rot: number) => (
    <div style={{ position: "absolute", left: x, top: y, width: 330, height: 170, borderRadius: 30, border: `8px solid ${GIS}`, background: activo ? color : "rgba(255,255,255,0.06)", color: activo ? "#3B0D0D" : GIS, fontFamily: F.caveat, fontWeight: 700, fontSize: 130, lineHeight: "152px", textAlign: "center", rotate: `${rot}deg`, scale: String(activo ? 1 + 0.12 * golpe - 0.06 * Math.min(1, (t - pulsa) * 6) * (t - pulsa < 0.2 ? 1 : 0) : 1) }}>
      {txt}
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, k), scale: String(0.85 + 0.15 * Math.min(1, k)), transformOrigin: `458px ${y + 85}px` }}>
      {boton(190, "SÍ", pulsado, ROJO, -3)}
      {boton(560, "NO", false, VERDE, 2)}
      {kTacha > 0 ? (
        <svg width={916} height={856} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <path d={`M180 ${y - 6} L ${180 + 350 * kTacha} ${y - 6 + 190 * kTacha}`} stroke={GIS} strokeWidth={18} strokeLinecap="round" />
          {kTacha > 0.5 ? <path d={`M530 ${y - 6} L ${530 - 350 * (kTacha - 0.5) * 2} ${y - 6 + 190 * (kTacha - 0.5) * 2}`} stroke={GIS} strokeWidth={18} strokeLinecap="round" /> : null}
        </svg>
      ) : null}
    </div>
  );
};

/* ---------- La Liebre (pies en x, y) ---------- */
const Liebre: React.FC<{ x: number; y: number; s?: number; t: number; anda?: boolean; maleta?: number; espejo?: boolean; cara?: "nervio" | "pena" | "duda"; brazo?: number; movil?: boolean }> = ({ x, y, s = 1, t, anda = false, maleta = 0, espejo = false, cara = "nervio", brazo = 0, movil = true }) => {
  const bote = anda ? Math.abs(Math.sin(t * 12)) * 16 : Math.sin(t * 3) * 2;
  const tiembla = cara === "nervio" ? Math.sin(t * 40) * 1.5 : 0;
  const oreja = Math.sin(t * 5) * 5;
  return (
    <svg width={260} height={330} viewBox="-130 -310 260 330" style={{ position: "absolute", left: x - 130, top: y - 310, overflow: "visible", scale: `${espejo ? -s : s} ${s}`, transformOrigin: "130px 310px" }}>
      <g transform={`translate(${tiembla} ${-bote})`}>
        {/* orejas */}
        <g transform={`rotate(${-10 + oreja} -22 -200)`}>
          <ellipse cx={-22} cy={-262} rx={18} ry={58} fill={LIEBRE} stroke={GIS} strokeWidth={4} />
          <ellipse cx={-22} cy={-258} rx={8} ry={42} fill="#F9A8D4" />
        </g>
        <g transform={`rotate(${14 - oreja} 20 -200)`}>
          <ellipse cx={22} cy={-262} rx={18} ry={58} fill={LIEBRE} stroke={GIS} strokeWidth={4} />
          <ellipse cx={22} cy={-258} rx={8} ry={42} fill="#F9A8D4" />
        </g>
        {/* cuerpo */}
        <ellipse cx={0} cy={-80} rx={58} ry={74} fill={LIEBRE} stroke={GIS} strokeWidth={4} />
        <ellipse cx={0} cy={-66} rx={34} ry={46} fill="#F5F0E8" />
        {/* patas */}
        <ellipse cx={-30} cy={-6} rx={34} ry={14} fill={LIEBRE} stroke={GIS} strokeWidth={4} />
        <ellipse cx={30} cy={-6} rx={34} ry={14} fill={LIEBRE} stroke={GIS} strokeWidth={4} />
        {/* cabeza */}
        <circle cx={0} cy={-178} r={52} fill={LIEBRE} stroke={GIS} strokeWidth={4} />
        <circle cx={-18} cy={-188} r={13} fill="white" />
        <circle cx={18} cy={-188} r={13} fill="white" />
        <circle cx={-16} cy={-186} r={6} fill="#111" />
        <circle cx={20} cy={-186} r={6} fill="#111" />
        {cara === "pena" ? (
          <>
            <path d="M -30 -206 l 20 6" stroke="#111" strokeWidth={4} strokeLinecap="round" />
            <path d="M 30 -206 l -20 6" stroke="#111" strokeWidth={4} strokeLinecap="round" />
            <path d="M -14 -146 q 14 -10 28 0" stroke="#111" strokeWidth={4} fill="none" strokeLinecap="round" />
            <ellipse cx={-28} cy={-168} rx={4} ry={8} fill="#7DD3FC" />
          </>
        ) : cara === "duda" ? (
          <>
            <path d="M -30 -210 l 22 -4" stroke="#111" strokeWidth={4} strokeLinecap="round" />
            <path d="M -12 -148 q 10 4 24 -4" stroke="#111" strokeWidth={4} fill="none" strokeLinecap="round" />
          </>
        ) : (
          <path d="M -16 -150 q 4 -6 8 0 q 4 6 8 0 q 4 -6 8 0 q 4 6 8 0" stroke="#111" strokeWidth={4} fill="none" strokeLinecap="round" />
        )}
        <ellipse cx={0} cy={-164} rx={7} ry={5} fill="#F472B6" />
        {/* brazo con el celular en rojo */}
        {movil ? (
          <g transform={`rotate(${-20 - brazo * 40} 40 -110)`}>
            <path d="M 40 -110 q 30 -10 48 -40" stroke={LIEBRE} strokeWidth={18} fill="none" strokeLinecap="round" />
            <rect x={74} y={-200} width={40} height={66} rx={7} fill="#111" stroke={GIS} strokeWidth={3} />
            <rect x={79} y={-194} width={30} height={52} rx={3} fill={ROJO_F} />
            <path d="M 94 -186 l 0 30 m -9 -10 l 9 10 l 9 -10" stroke="white" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        ) : null}
        {/* maleta */}
        {maleta > 0 ? (
          <g opacity={maleta} transform="translate(-92 -40)">
            <rect x={-34} y={-46} width={68} height={56} rx={8} fill="#92400E" stroke={GIS} strokeWidth={4} />
            <path d="M -14 -46 l 0 -12 l 28 0 l 0 12" stroke={GIS} strokeWidth={4} fill="none" />
            <rect x={-34} y={-24} width={68} height={6} fill="#78350F" />
          </g>
        ) : null}
      </g>
    </svg>
  );
};

/* ---------- La Tortuga con su café (pies en x, y) ---------- */
const Tortuga: React.FC<{ x: number; y: number; s?: number; t: number; baila?: number; cafe?: boolean }> = ({ x, y, s = 1, t, baila = 0, cafe = true }) => {
  const giro = baila * Math.sin(t * 9) * 12;
  const salto = baila * Math.abs(Math.sin(t * 9)) * 26;
  const vapor = (i: number) => `M ${150 + i * 14} -130 q -10 -18 0 -34 q 10 -16 0 -32`;
  return (
    <svg width={340} height={260} viewBox="-170 -230 340 260" style={{ position: "absolute", left: x - 170, top: y - 230, overflow: "visible", scale: String(s), transformOrigin: "170px 230px" }}>
      <g transform={`translate(0 ${-salto}) rotate(${giro} 0 -40)`}>
        {/* patas */}
        {[-70, -25, 25, 70].map((dx, i) => (
          <ellipse key={i} cx={dx} cy={-8 - (baila > 0 && i % 2 === 0 ? Math.abs(Math.sin(t * 9)) * 12 : 0)} rx={20} ry={14} fill="#A3E635" stroke={GIS} strokeWidth={4} />
        ))}
        {/* cabeza */}
        <circle cx={118} cy={-96} r={38} fill="#A3E635" stroke={GIS} strokeWidth={4} />
        <circle cx={128} cy={-106} r={9} fill="white" />
        <circle cx={130 + Math.sin(t * 1.5) * 1.5} cy={-105} r={5} fill="#111" />
        <path d={baila > 0 ? "M 108 -82 q 16 18 32 0 z" : "M 110 -80 q 12 8 26 0"} stroke="#111" strokeWidth={4} fill={baila > 0 ? "#7F1D1D" : "none"} strokeLinecap="round" />
        {/* concha */}
        <path d="M -110 -20 Q -110 -150 0 -150 Q 110 -150 110 -20 Z" fill={CONCHA} stroke={GIS} strokeWidth={5} />
        <path d="M -60 -30 l 20 -40 l 40 0 l 20 40 M -40 -70 l -20 -40 M 20 -70 l 20 -40 M -100 -40 l 40 -30 M 100 -40 l -40 -30" stroke="#365314" strokeWidth={5} fill="none" />
        <rect x={-118} y={-28} width={236} height={14} rx={7} fill="#3F6212" />
        {/* termo de café */}
        {cafe && baila === 0 ? (
          <g>
            <rect x={140} y={-70} width={40} height={56} rx={8} fill="#E5E7EB" stroke={GIS} strokeWidth={3} />
            <rect x={140} y={-58} width={40} height={10} fill="#DC2626" />
            {[0, 1].map((i) => (
              <path key={i} d={vapor(i)} stroke={GIS} strokeWidth={3} fill="none" opacity={0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 3 + i * 2))} transform={`translate(0 ${-((t * 20 + i * 10) % 12)})`} />
            ))}
          </g>
        ) : null}
      </g>
    </svg>
  );
};

/* ---------- Puerta (giratoria en el wow) ---------- */
const Puerta: React.FC<{ x: number; y: number; abre: number; k: number }> = ({ x, y, abre, k }) =>
  k <= 0.01 ? null : (
    <svg width={160} height={260} viewBox="0 0 160 290" style={{ position: "absolute", left: x, top: y, opacity: Math.min(1, k), overflow: "visible" }}>
      <rect x={0} y={0} width={160} height={290} rx={8} fill="#0B1F17" stroke={GIS} strokeWidth={6} />
      <g transform={`translate(${abre * 6} 0)`}>
        <path d={`M 6 6 L ${154 - abre * 110} ${6 + abre * 18} L ${154 - abre * 110} ${284 - abre * 18} L 6 284 Z`} fill="#7A4A2A" stroke={GIS} strokeWidth={5} />
        <circle cx={130 - abre * 100} cy={150} r={8} fill={AMARILLO} />
      </g>
      <text x={80} y={-14} textAnchor="middle" fontFamily={F.caveat} fontWeight={700} fontSize={40} fill={GIS}>SALIDA</text>
    </svg>
  );

const PuertaGiratoria: React.FC<{ x: number; y: number; t: number; k: number }> = ({ x, y, t, k }) => {
  if (k <= 0.01) return null;
  const a = t * 3.2;
  const hoja = (fase: number) => {
    const c = Math.cos(a + fase);
    return <line x1={80} y1={40} x2={80 + 70 * c} y2={40} stroke={GIS} strokeWidth={6} opacity={0.4 + 0.6 * Math.abs(Math.sin(a + fase))} />;
  };
  return (
    <svg width={160} height={200} viewBox="0 0 160 200" style={{ position: "absolute", left: x, top: y, opacity: Math.min(1, k), overflow: "visible" }}>
      <ellipse cx={80} cy={40} rx={76} ry={18} fill="none" stroke={GIS} strokeWidth={5} />
      <ellipse cx={80} cy={180} rx={76} ry={18} fill="none" stroke={GIS} strokeWidth={5} />
      <line x1={4} y1={40} x2={4} y2={180} stroke={GIS} strokeWidth={5} />
      <line x1={156} y1={40} x2={156} y2={180} stroke={GIS} strokeWidth={5} />
      {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((f, i) => (
        <g key={i} transform={`translate(0 ${70})`}>{hoja(f)}</g>
      ))}
      <line x1={80} y1={40} x2={80} y2={180} stroke={GIS} strokeWidth={4} />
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

/* ---------- Bocadillo pequeño de un personaje ---------- */
const Dice: React.FC<{ x: number; y: number; k: number; txt: React.ReactNode; size?: number; cola?: number }> = ({ x, y, k, txt, size = 50, cola = 40 }) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", left: x, top: y, padding: "10px 22px", background: CREMA, color: "#1C3A2E", borderRadius: 26, fontFamily: F.caveat, fontWeight: 700, fontSize: size, lineHeight: 1.02, rotate: "-3deg", scale: String(Math.min(1.08, k)), opacity: Math.min(1, k), whiteSpace: "nowrap", textAlign: "center" }}>
      {txt}
      <div style={{ position: "absolute", left: cola, bottom: -22, width: 0, height: 0, borderLeft: "14px solid transparent", borderRight: "14px solid transparent", borderTop: `24px solid ${CREMA}` }} />
    </div>
  );

/* ---------- HUD doble ---------- */
const Hud: React.FC<{ t: number; k: number; liebre: string; tortuga: string; colL: string; colT: string; golpeT: number; barras?: number; nota?: string }> = ({ k, liebre, tortuga, colL, colT, golpeT, barras = 0, nota }) => {
  if (k <= 0.01) return null;
  const caja = (x: number, nombre: string, valor: string, col: string, golpe: number, lleno: number) => (
    <div style={{ position: "absolute", left: x, top: 14, width: 418, height: 112, borderRadius: 18, background: "rgba(0,0,0,0.35)", border: `4px solid ${GIS}`, padding: "6px 18px", boxSizing: "border-box", fontFamily: F.caveat, fontWeight: 700, color: GIS }}>
      <div style={{ fontSize: 40, lineHeight: "40px", opacity: 0.85 }}>{nombre}</div>
      <div style={{ fontSize: 66, lineHeight: "62px", color: col, scale: String(1 + 0.18 * golpe), transformOrigin: "0 50%", display: "inline-block" }}>{valor}</div>
      {barras > 0 ? (
        <div style={{ position: "absolute", left: 18, right: 18, bottom: 10, height: 14, borderRadius: 7, background: "rgba(255,255,255,0.15)" }}>
          <div style={{ width: `${lleno * 100 * barras}%`, height: 14, borderRadius: 7, background: col }} />
        </div>
      ) : null}
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, k) }}>
      {caja(20, "LIEBRE", liebre, colL, 0, 0.53)}
      {caja(478, "TORTUGA", tortuga, colT, golpeT, 1)}
      {nota ? <div style={{ position: "absolute", left: 0, right: 0, top: 128, textAlign: "center", fontFamily: F.inter, fontWeight: 700, fontSize: 24, color: GIS, opacity: 0.7 }}>{nota}</div> : null}
    </div>
  );
};

/* ---------- Chapas de progreso ---------- */
const Chapas: React.FC<{ k: number; n: number; golpe: number }> = ({ k, n, golpe }) => {
  if (k <= 0.01) return null;
  const nombres = ["MARTES", "JUEVES", "20 AÑOS"];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 158, display: "flex", justifyContent: "center", gap: 14, opacity: Math.min(1, k) }}>
      {nombres.map((txt, i) => {
        const on = i < n;
        const ultima = i === n - 1;
        return (
          <div key={i} style={{ padding: "4px 20px", borderRadius: 30, border: `4px solid ${on ? AMARILLO : "rgba(241,245,249,0.35)"}`, background: on ? "rgba(253,230,138,0.18)" : "transparent", color: on ? AMARILLO : "rgba(241,245,249,0.45)", fontFamily: F.caveat, fontWeight: 700, fontSize: 40, lineHeight: "44px", scale: String(ultima ? 1 + 0.2 * golpe : 1) }}>
            {i + 1}·{txt}
          </div>
        );
      })}
      <div style={{ color: GIS, fontFamily: F.caveat, fontWeight: 700, fontSize: 40, lineHeight: "52px", opacity: 0.75 }}>{n} de 3</div>
    </div>
  );
};

/* ---------- Calendario de pared ---------- */
const DIAS = [
  { d: "LUN", n: 14 },
  { d: "MAR", n: 15 },
  { d: "MIÉ", n: 16 },
  { d: "JUE", n: 17 },
  { d: "VIE", n: 18 },
];
const Calendario: React.FC<{ t: number; x: number; y: number; k: number; rojo: number; verde: number; tapa: number; viernes: number }> = ({ t, x, y, k, rojo, verde, tapa, viernes }) => {
  if (k <= 0.01) return null;
  const W = 166;
  const G = 8;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 5 * W + 4 * G, opacity: Math.min(1, k) }}>
      {/* cabecera con anillas */}
      <div style={{ height: 56, borderRadius: "12px 12px 0 0", background: "#B91C1C", border: `4px solid ${GIS}`, borderBottom: "none", fontFamily: F.caveat, fontWeight: 700, fontSize: 46, color: GIS, textAlign: "center", lineHeight: "54px", position: "relative" }}>
        DICIEMBRE
        {[0.12, 0.88].map((u, i) => (
          <div key={i} style={{ position: "absolute", left: `${u * 100}%`, top: -16, width: 16, height: 34, borderRadius: 8, border: `4px solid ${GIS}`, background: "#1C3A2E", translate: "-50% 0" }} />
        ))}
      </div>
      <div style={{ display: "flex", gap: G, padding: G, border: `4px solid ${GIS}`, borderRadius: "0 0 12px 12px", background: "rgba(255,255,255,0.05)" }}>
        {DIAS.map((dia, i) => {
          const esMar = i === 1;
          const esJue = i === 3;
          const esVie = i === 4;
          const bg = esMar && rojo > 0 ? `rgba(239,68,68,${0.55 * Math.min(1, rojo)})` : esJue && verde > 0 ? `rgba(34,197,94,${0.6 * Math.min(1, verde)})` : esVie && viernes > 0 ? `rgba(253,230,138,${0.25 * Math.min(1, viernes)})` : "transparent";
          const golpe = esJue && verde > 0 ? 1 + 0.12 * Math.exp(-verde * 3) * Math.min(1, verde * 8) : 1;
          return (
            <div key={i} style={{ position: "relative", width: W - G - 2, height: 170, borderRadius: 10, border: `3px solid rgba(241,245,249,0.6)`, background: bg, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, color: GIS, scale: String(golpe) }}>
              <div style={{ fontSize: 40, lineHeight: "50px", opacity: 0.85 }}>{dia.d}</div>
              <div style={{ fontSize: 86, lineHeight: "92px" }}>{dia.n}</div>
              {esMar && rojo > 0.5 ? <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "flex-end", justifyContent: "center", fontSize: 34, color: "#FEE2E2", paddingBottom: 4 }}>cae</div> : null}
              {esJue && tapa > 0.01 ? (
                <div style={{ position: "absolute", left: -10, right: -10, top: 26 - 30 * (1 - Math.min(1, tapa)), height: 120, borderRadius: 14, background: "#1E3A8A", border: `4px solid ${GIS}`, opacity: Math.min(1, tapa), rotate: `${-8 + Math.sin(t * 4) * 2}deg`, fontSize: 74, lineHeight: "92px", color: GIS }}>
                  ¿?
                  <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 26, borderRadius: "0 0 10px 10px", background: "#D6D3D1" }} />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- 20 años de casillas ---------- */
const FILAS = 20;
const COLS = 24;
// 10 mejores días (verde) y 10 peores (rojo): 7 parejas pegadas y 3 sueltas. Dibujo, no datos de días reales.
const MEJORES: [number, number][] = [[1, 18], [4, 6], [6, 14], [8, 3], [10, 20], [12, 9], [14, 16], [16, 4], [18, 21], [3, 11]];
const PEORES: [number, number][] = [[1, 17], [4, 5], [6, 13], [8, 2], [10, 19], [12, 8], [14, 15], [9, 13], [17, 10], [5, 22]];
const Cuadricula: React.FC<{ t: number; k: number; marca: number; rojos: number; perdidos: number }> = ({ t, k, marca, rojos, perdidos }) => {
  if (k <= 0.01) return null;
  const X0 = 64;
  const Y0 = 272;
  const CW = 28;
  const CH = 22;
  const celda = (f: number, c: number) => ({ x: X0 + c * CW, y: Y0 + f * CH });
  return (
    <svg width={916} height={856} style={{ position: "absolute", inset: 0, opacity: Math.min(1, k) }}>
      {Array.from({ length: FILAS }, (_, f) =>
        Array.from({ length: COLS }, (_, c) => {
          const { x, y } = celda(f, c);
          const aparece = interpolate(k, [((f * COLS + c) / (FILAS * COLS)) * 0.8, ((f * COLS + c) / (FILAS * COLS)) * 0.8 + 0.2], [0, 1], clamp);
          return <rect key={`${f}-${c}`} x={x} y={y} width={CW - 4} height={CH - 5} rx={2} fill="none" stroke={GIS} strokeOpacity={0.4 * aparece} strokeWidth={2} />;
        }),
      )}
      {PEORES.map(([f, c], i) => {
        const { x, y } = celda(f, c);
        const kk = interpolate(rojos, [i * 0.07, i * 0.07 + 0.3], [0, 1], clamp);
        return kk > 0 ? <rect key={`r${i}`} x={x - 1} y={y - 1} width={CW - 2} height={CH - 3} rx={3} fill={ROJO_F} opacity={kk} /> : null;
      })}
      {MEJORES.map(([f, c], i) => {
        const { x, y } = celda(f, c);
        const kk = interpolate(marca, [i * 0.07, i * 0.07 + 0.3], [0, 1], clamp);
        const brillo = 0.75 + 0.25 * Math.sin(t * 8 + i);
        const perdido = interpolate(perdidos, [i * 0.06, i * 0.06 + 0.25], [0, 1], clamp);
        return kk > 0 ? (
          <g key={`v${i}`}>
            <rect x={x - 1} y={y - 1} width={CW - 2} height={CH - 3} rx={3} fill={perdido > 0.5 ? "#1C3A2E" : VERDE_F} stroke={perdido > 0.5 ? VERDE_F : "none"} strokeWidth={2} strokeDasharray="3 3" opacity={kk * (perdido > 0.5 ? 0.9 : brillo)} />
            {/* las parejas pegadas: aro de gis alrededor */}
            {i < 7 && rojos > 0.75 ? <rect x={x - CW - 5} y={y - 5} width={2 * CW + 6} height={CH + 5} rx={10} fill="none" stroke={AMARILLO} strokeWidth={3} opacity={interpolate(rojos, [0.75 + i * 0.03, 0.9 + i * 0.03], [0, 1], clamp)} /> : null}
          </g>
        ) : null;
      })}
      <text x={X0 - 8} y={Y0 + 15} textAnchor="end" fontFamily={F.caveat} fontWeight={700} fontSize={24} fill={GIS} opacity={0.7}>1</text>
      <text x={X0 - 8} y={Y0 + (FILAS - 1) * CH + 15} textAnchor="end" fontFamily={F.caveat} fontWeight={700} fontSize={24} fill={GIS} opacity={0.7}>20</text>
    </svg>
  );
};

/* ---------- Remate: todos los días contra sin los 10 mejores ---------- */
const Barras: React.FC<{ t: number; k: number; desde: number }> = ({ t, k, desde }) => {
  if (k <= 0.01) return null;
  const l1 = interpolate(t, [desde, desde + 0.5], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const l2 = interpolate(t, [desde + 0.25, desde + 0.9], [0, 0.52], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const W = 720;
  const fila = (y: number, nombre: string, sub: string, largo: number, col: string, valor: string) => (
    <div style={{ position: "absolute", left: 70, top: y, width: W }}>
      <div style={{ fontFamily: F.caveat, fontWeight: 700, fontSize: 50, color: GIS, lineHeight: "54px" }}>
        {nombre} <span style={{ fontSize: 36, opacity: 0.75 }}>{sub}</span>
      </div>
      <div style={{ position: "relative", height: 84, borderRadius: 16, border: `4px solid ${GIS}`, background: "rgba(0,0,0,0.3)" }}>
        <div style={{ width: `${largo * 100}%`, height: "100%", borderRadius: 12, background: col }} />
        <div style={{ position: "absolute", left: `${Math.max(largo * 100, 8)}%`, top: 0, marginLeft: 16, fontFamily: F.caveat, fontWeight: 700, fontSize: 74, lineHeight: "80px", color: col }}>{valor}</div>
      </div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 916, height: 856, opacity: Math.min(1, k) }}>
      <div style={{ position: "absolute", left: 40, right: 40, top: 300, height: 400, borderRadius: 24, background: "rgba(20,44,34,0.92)", border: `4px dashed rgba(241,245,249,0.5)` }} />
      {fila(330, "TORTUGA", "· todos los días", l1, VERDE_F, "")}
      {fila(510, "LIEBRE", "· sin los 10 mejores", l2, ROJO_F, l2 > 0.4 ? "≈ ½" : "")}
      <div style={{ position: "absolute", left: 70, top: 660, fontFamily: F.inter, fontWeight: 700, fontSize: 24, color: GIS, opacity: 0.75 }}>Rentabilidad anual en 20 años (proporción del estudio)</div>
    </div>
  );
};

/* ---------- Poses de Alain ---------- */
type Ancla = number | `${"ini" | "fin"}:${string}`;
type Tramo = { id: string; poses: [Ancla, PoseAlain][] };
const TRAMOS: Tramo[] = [
  { id: "hook", poses: [[0, "piensa"], ["ini:vendes", "habla"]] },
  { id: "promesa", poses: [[0, "habla"], ["ini:veinte", "senala"]] },
  { id: "martes", poses: [[0, "habla"]] },
  { id: "bucle", poses: [[0, "senala"], ["ini:pasó", "habla"]] },
  { id: "jueves", poses: [[0, "sorpresa"], ["ini:tortuga", "habla"], ["ini:celular", "carcajada"]] },
  { id: "veinte", poses: [[0, "habla"], ["fin:pasa", "piensa"]] },
  { id: "wow", poses: [[0, "sorpresa"], ["ini:llegaron", "habla"]] },
  { id: "cierre", poses: [[0, "habla"], ["fin:honesto", "carcajada"]] },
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

  const tPulsa = w("hook", "vendes", 2.24) + 0.25;
  const tProm = ini("promesa");
  const tDos = w("promesa", "dos", 1.28);
  const tMar = ini("martes");
  const tMarV = w("martes", "vendió", 0);
  const tPara = w("martes", "para", 1.28);
  const tBuc = ini("bucle");
  const tJueW = w("bucle", "jueves", 0.32);
  const tJue = ini("jueves");
  const tMejor = w("jueves", "mejor", 0.24);
  const tTort = w("jueves", "tortuga", 2.28);
  const tLieb = w("jueves", "liebre", 3.84);
  const tCel = w("jueves", "celular", 5.52);
  const tVei = ini("veinte");
  const tRaro = w("veinte", "pasa", 2.0);
  const tWow = ini("wow");
  const tSiete = w("wow", "siete", 0);
  const tPeores = w("wow", "peores", 4.0);
  const tPerdio = w("wow", "perdió", 5.56);
  const tMitad = w("wow", "mitad", 8.08);
  const tCierre = ini("cierre");
  const tSe = w("cierre", "sé", 2.0);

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

  // ---- HUD ----
  const enWow = t >= tWow - 0.1 && t < tCierre;
  const tortPct = interpolate(t, [tMejor, tMejor + 1.2], [0, 4.4], clamp);
  const tortTxt = t < tMejor ? "0 %" : `+${tortPct.toFixed(1).replace(".", ",")} %`;
  const liebTxt = t < tMarV + 0.4 ? "0 %" : "FUERA · 0 %";
  const kBarras = interpolate(t, [tMitad - 0.3, tMitad + 0.6], [0, 1], clamp);
  const golpeT = t >= tMejor + 1.2 ? Math.exp(-(t - tMejor - 1.2) * 6) : 0;
  const kHud = t < tCierre ? 1 : interpolate(t, [tCierre, tCierre + 0.3], [1, 0], clamp);

  // ---- progreso ----
  let n = 0;
  if (t >= tDos) n = 1;
  if (t >= tJue) n = 2;
  if (t >= tVei + 0.1) n = 3;
  const golpeChapa = [tDos, tJue, tVei + 0.1].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 6) : 0), 0);
  const kChapas = t >= tProm && t < tWow - 0.1 ? entrada(t, tProm + 0.1, 0.3) : 0;

  // ---- botones ----
  const kBot = Math.max(ventana(t, -1, tProm + 0.35, 0.3), t >= tCierre ? entrada(t, tCierre + 0.05, 0.3) : 0);

  // ---- calendario y su zoom hacia los 20 años ----
  const kCal = t >= tProm + 0.2 ? entrada(t, tProm + 0.2, 0.35) : 0;
  const aleja = interpolate(t, [tRaro - 0.2, tRaro + 1.0], [0, 1], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  const kCalVis = kCal * (1 - aleja) * (t < tCierre ? 1 : 0);
  const rojo = t >= tMarV ? interpolate(t, [tMarV, tMarV + 0.3], [0, 1], clamp) : t >= tProm + 0.4 ? 0.6 : 0;
  const verde = t >= tMejor - 0.1 ? interpolate(t, [tMejor - 0.1, tMejor + 0.4], [0, 1], clamp) : 0;
  const tapa = t >= tJueW && t < tMejor - 0.1 ? entrada(t, tJueW, 0.3) : 0;
  const viernes = t >= tVei && t < tRaro ? 1 : 0;
  const kGrid = interpolate(t, [tRaro + 0.1, tRaro + 1.3], [0, 1], clamp) * (t < tCierre ? 1 : 0);
  const marca = interpolate(t, [tSiete + 0.4, tSiete + 1.8], [0, 1], clamp);
  const rojos = interpolate(t, [tPeores - 1.1, tPeores + 0.6], [0, 1], clamp);
  const perdidos = interpolate(t, [tPerdio, tPerdio + 1.2], [0, 1], clamp);

  // ---- personajes ----
  // Liebre: hook junto al SÍ; martes se va por la puerta con la maleta; jueves pegada a la ventana; viernes vuelve
  let lx = 100;
  let ly = 846;
  let lVis = t < tMar + 2.6;
  let lAnda = false;
  if (t >= tProm && t < tMar) lx = interpolate(t, [tProm, tProm + 0.6], [100, 260], clamp);
  if (t >= tMar) {
    lx = interpolate(t, [tMar + 0.6, tMar + 2.2], [260, 90], clamp);
    lAnda = t >= tMar + 0.6 && t < tMar + 2.2;
  }
  const lMaleta = t >= tMar ? entrada(t, tMar, 0.3) : 0;
  const abrePuerta = t >= tMar + 0.5 && t < tMar + 2.6 ? interpolate(t, [tMar + 0.5, tMar + 0.9, tMar + 2.2, tMar + 2.6], [0, 1, 1, 0], clamp) : 0;
  const kPuerta = t >= tMar - 0.2 && t < tJue ? entrada(t, tMar - 0.2, 0.3) : 0;
  const lOpac = t >= tMar ? interpolate(t, [tMar + 1.9, tMar + 2.3], [1, 0], clamp) : 1;
  const kVentana = t >= tLieb - 0.3 && t < tVei ? entrada(t, tLieb - 0.3, 0.3) : 0;
  const kVuelve = t >= tVei && t < tRaro ? entrada(t, tVei, 0.3) : 0;
  if (t >= tVei) {
    lVis = t < tRaro;
    lx = interpolate(t, [tVei, tVei + 0.8], [90, 240], clamp);
    lAnda = t < tVei + 0.8;
  }

  const tVis = t >= tMar - 0.1 && t < tRaro;
  const baila = t >= tTort - 0.1 && t < tVei ? 1 : 0;
  const kTortuga = t >= tMar - 0.1 ? entrada(t, tMar - 0.1, 0.35) : 0;

  const sac = [0.02, tPulsa, tMejor, tPeores, tMitad, tSe].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 10 * sac;
  const dy = Math.cos(t * 77) * 8 * sac;

  return (
    <>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        <Pizarron x={60} y={220} w={960} h={900}>
          {/* HUD doble */}
          <Hud
            t={t}
            k={kHud}
            liebre={enWow && t >= tMitad - 0.3 ? "≈ LA MITAD" : liebTxt}
            tortuga={enWow && t >= tMitad - 0.3 ? "TODA" : tortTxt}
            colL={enWow && t >= tMitad - 0.3 ? ROJO : t >= tMarV + 0.4 ? ROJO : GIS}
            colT={tortPct > 0 ? VERDE : GIS}
            golpeT={golpeT + (t >= tMitad ? Math.exp(-(t - tMitad) * 6) : 0)}
            barras={0}
            nota={enWow ? (t >= tMitad - 0.3 ? "rentabilidad anual" : "") : t >= tMejor ? "desde el martes" : undefined}
          />
          <Chapas k={kChapas} n={n} golpe={golpeChapa} />

          {/* gancho: la pregunta + SÍ / NO */}
          <Gis x={28} y={190} size={100} k={Math.max(ventana(t, -1, tProm + 0.35, 0.3), 0)}>
            La bolsa cae <span style={{ color: ROJO }}>12 %</span>.
            <br />
            ¿Vendes?
          </Gis>
          <Gis x={28} y={210} size={110} k={t >= tCierre ? entrada(t, tCierre, 0.3) : 0}>
            ¿SÍ o NO?
          </Gis>
          <Botones t={t} y={420} k={kBot} pulsa={t < tCierre ? tPulsa : 9999} tachaEn={t >= tCierre ? tSe : undefined} />

          {/* rótulos de cada tramo */}
          <Gis x={28} y={218} size={58} color={ROJO} k={ventana(t, tMar + 0.05, tBuc + 0.1, 0.3)}>
            MARTES 15 DIC · S&amp;P 500: 6.893
          </Gis>
          <Gis x={28} y={218} size={62} k={ventana(t, tBuc + 0.1, tJue + 0.1, 0.3)}>
            JUEVES 17 · ¿?
          </Gis>
          <Gis x={28} y={218} size={66} color={VERDE} k={ventana(t, tJue + 0.05, tVei + 0.1, 0.3)}>
            JUEVES 17 · +3,19 %
          </Gis>
          <Gis x={28} y={218} size={58} color={AMARILLO} k={ventana(t, tVei + 0.1, tRaro + 0.2, 0.3)}>
            VIERNES 18 · sigue subiendo
          </Gis>
          <Gis x={28} y={218} size={66} color={AMARILLO} k={ventana(t, tRaro + 0.2, tWow + 0.1, 0.3)}>
            20 AÑOS · ¿?
          </Gis>
          {(t >= tMar && t < tVei) ? (
            <div style={{ position: "absolute", left: 0, right: 0, top: 288, textAlign: "center", fontFamily: F.inter, fontWeight: 700, fontSize: 22, color: GIS, opacity: 0.6 }}>Fuente: Reuters, Finviz y TheStreet (15–17 dic 2026)</div>
          ) : null}

          {/* calendario de pared */}
          <div style={{ position: "absolute", inset: 0, scale: String(1 - 0.75 * aleja), transformOrigin: "458px 460px" }}>
            <Calendario t={t} x={23} y={330} k={kCalVis} rojo={rojo} verde={verde} tapa={tapa} viernes={viernes} />
          </div>
          {t >= tMejor && t < tVei ? <Chispas en={tMejor} x={82 + 23 + 3 * 174 + 80} y={242 + 460} color={VERDE_F} n={30} /> : null}

          {/* 20 años de casillas */}
          <Cuadricula t={t} k={kGrid} marca={marca} rojos={rojos} perdidos={perdidos} />
          {enWow ? (
            <>
              <Gis x={10} y={150} w={896} size={54} color={GIS} rot={-1} k={ventana(t, tWow + 0.05, tPerdio - 0.1, 0.3)}>
                <span style={{ color: VERDE }}>7 de 10 MEJORES DÍAS</span>
                <br />a menos de 15 días de <span style={{ color: ROJO }}>LOS PEORES</span>
              </Gis>
              <Gis x={10} y={150} w={896} size={56} color={GIS} rot={-1} k={entrada(t, tPerdio - 0.1, 0.3)}>
                SIN ESOS 10 DÍAS:
                <br />
                <span style={{ color: ROJO }}>rentabilidad anual ≈ LA MITAD</span>
              </Gis>
              <Barras t={t} k={kBarras} desde={tMitad - 0.3} />
              {/* la Liebre en la puerta giratoria, siempre tarde a las verdes */}
              <PuertaGiratoria x={748} y={600} t={t} k={entrada(t, tWow + 0.3, 0.3)} />
              <div style={{ position: "absolute", left: 0, top: 0 }}>
                <Liebre x={828 + Math.sin(t * 3.2) * 50} y={790} s={0.5} t={t} cara="pena" brazo={0} />
              </div>
              <Dice x={440} y={730} k={ventana(t, tPerdio + 0.2, tMitad - 0.4, 0.3)} txt="¿Ya pasó lo bueno?" size={44} cola={250} />
              <div style={{ position: "absolute", left: 20, right: 200, top: 800, fontFamily: F.inter, fontWeight: 700, fontSize: 23, lineHeight: 1.25, color: GIS, opacity: 0.8 }}>
                Fuente: J.P. Morgan AM, Guide to Retirement 2025 · Datos pasados: no garantizan nada
              </div>
            </>
          ) : null}

          {/* la puerta de salida */}
          <Puerta x={20} y={590} abre={abrePuerta} k={kPuerta} />

          {/* ventana del jueves con la Liebre fuera */}
          {kVentana > 0 ? (
            <div style={{ position: "absolute", left: 670, top: 590, width: 220, height: 230, opacity: Math.min(1, kVentana), scale: String(0.8 + 0.2 * Math.min(1, kVentana)) }}>
              <div style={{ position: "absolute", inset: 0, borderRadius: 10, background: "#0E2A44", border: `6px solid ${GIS}`, overflow: "hidden" }}>
                <div style={{ position: "absolute", left: 0, top: 0 }}>
                  <Liebre x={110} y={320} s={0.8} t={t} cara="pena" brazo={1} />
                </div>
                <div style={{ position: "absolute", left: 109, top: 0, bottom: 0, width: 6, background: GIS }} />
                <div style={{ position: "absolute", top: 114, left: 0, right: 0, height: 6, background: GIS }} />
              </div>
              {t >= tCel - 0.1 ? (
                <div style={{ position: "absolute", left: -40, top: -64, fontFamily: F.caveat, fontWeight: 700, fontSize: 44, color: CREMA, background: "#B91C1C", padding: "2px 16px", borderRadius: 14, rotate: "-4deg", scale: String(entrada(t, tCel - 0.1, 0.25)) }}>
                  …en el celular
                </div>
              ) : null}
            </div>
          ) : null}

          {/* personajes */}
          {lVis && (t < tMar || t < tMar + 2.6) && t < tVei ? (
            <div style={{ position: "absolute", left: 0, top: 0, opacity: lOpac }}>
              <Liebre x={lx} y={ly} s={t < tProm ? 1.05 : 0.82} t={t} anda={lAnda} maleta={lMaleta} espejo={t >= tMar + 0.6} cara={t >= tPulsa && t < tMar ? "nervio" : "nervio"} brazo={t >= tPulsa - 0.4 && t < tMar ? interpolate(t, [tPulsa - 0.4, tPulsa], [0, 1], clamp) : 0} />
            </div>
          ) : null}
          {lVis && t >= tVei ? (
            <div style={{ position: "absolute", left: 0, top: 0, opacity: kVuelve }}>
              <Liebre x={lx} y={ly} s={0.82} t={t} anda={lAnda} cara="duda" />
            </div>
          ) : null}
          <Dice x={120} y={560} k={ventana(t, tMarV + 0.3, tBuc + 0.05, 0.25)} txt="Vendo hasta que pase" />
          <Dice x={260} y={540} k={ventana(t, tVei + 0.3, tRaro - 0.1, 0.25)} txt={<>¿Ya se calmó?<br />¿Por qué está más caro?</>} size={46} />
          {tVis ? (
            <div style={{ position: "absolute", left: 0, top: 0, opacity: Math.min(1, kTortuga) * (1 - aleja) }}>
              <Tortuga x={t >= tVei ? 620 : (t >= tLieb - 0.3 ? 430 : 560)} y={846} s={1} t={t} baila={baila} />
            </div>
          ) : null}
          <Dice x={470} y={600} k={ventana(t, tPara, tBuc + 0.05, 0.25)} txt="Yo me quedo" size={44} cola={140} />
        </Pizarron>
      </div>

      <Alain pose={pose} palabras={pose === "habla" ? palabrasAbs : undefined} alto={720} x={560} entrada={false} />
      <Bocadillo t={t} palabras={ev.palabras} desde={v0} hasta={finEscena} />
      {t >= tSe ? <Aviso y={1130} texto="Contenido informativo, no es asesoramiento financiero." /> : null}

      {/* efectos */}
      <Sfx s="impacto" en={0.05} volumen={0.4} />
      <Sfx s="click" en={tPulsa} volumen={0.45} />
      <Sfx s="pop" en={tDos} volumen={0.3} />
      <Sfx s="swoosh" en={tMar + 0.6} volumen={0.3} />
      <Sfx s="pop" en={tMarV + 0.3} volumen={0.35} />
      <Sfx s="pop" en={tJueW} volumen={0.35} />
      <Sfx s="riser" en={tMejor - 1.4} volumen={0.3} />
      <Sfx s="ding" en={tMejor} volumen={0.4} />
      <Sfx s="pop" en={tLieb - 0.3} volumen={0.3} />
      <Sfx s="swoosh" en={tVei + 0.05} volumen={0.3} />
      <Sfx s="whoosh" en={tRaro} volumen={0.3} />
      <Sfx s="pop" en={tSiete + 0.4} volumen={0.3} />
      <Sfx s="impacto" en={tPeores} volumen={0.4} />
      <Sfx s="riser" en={tMitad - 1.6} volumen={0.3} />
      <Sfx s="ding" en={tMitad} volumen={0.4} />
      <Chispas en={tMitad} x={82 + 230} y={242 + 70} color={ROJO_F} n={20} />
      <Sfx s="click" en={tCierre + 0.05} volumen={0.4} />
      <Sfx s="swoosh" en={tSe} volumen={0.3} />
    </>
  );
};

const ESCENAS: DefEscena[] = TRAMOS.map(({ id }) => ({ id, render: () => null }));

const FondoAula: React.FC = () => {
  const t = useSeg();
  return (
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 70% at 50% 30%, #3A2E28 0%, #221A16 60%, #0F0B09 100%)" }}>
      {Array.from({ length: 24 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: (i * 211) % 1080, top: 180 + ((i * 337) % 1500), width: 6, height: 6, borderRadius: 3, background: "#FDE68A", opacity: 0.06 + 0.07 * Math.sin(t * 1.3 + i) }} />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1160, bottom: 0, background: "linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.5))" }} />
    </div>
  );
};

export const W5207: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5207}
      pista="lofi-polaroids.mp3"
      nivelMusica={0.8}
      subtitulos="ninguno"
      fondoFijo={() => <FondoAula />}
      capa={({ inicios }) => <Escenario inicios={inicios} voz={voz} />}
    />
  ) : null;
