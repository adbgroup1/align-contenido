// W53-11 · «Enero de 2026, 10.000 $ y 500 frutas: coge una» (ETF) · elección a ciegas con contador · narradora Valeria (v3)
// (H62 + H64). Encargo E-40, casilla ETF. Estilo nuevo «objetos-dibujo»: objetos planos dibujados en código (frutero, manos,
// frutas, mosca) sobre pared crema y mantel; una sola metáfora: el frutero = el índice. PROGRESO: MANO 1 · 2 · 3.
// Cifras reales (Inc., Phil Rosen, 23 dic 2026, del cierre del 31 dic 2025 al 22 dic 2026): mejor acción del S&P 500
// +745,4 %; peor −63,1 %; el índice +6,9 %. 47,3 % de las acciones le ganó al índice (Finect, dic 2026).
// Cálculo: 10.000 × 8,45 = 84.500; × 0,37 = 3.700; × 1,069 = 10.690. Cierre del 31 dic aún sin publicar: «hasta el 22 dic».
// Ninguna empresa, ETF, gestora ni ticker con nombre. Lo pasado no garantiza nada.
import React from "react";
import { interpolate } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, clamp, en, entrada, F, useSeg } from "../estilos";

export const EXTRA_W5311: Record<string, number> = { hook: 0, cierre: 1.3 };

const TINTA = "#1E293B";
const VERDE = "#16A34A";
const ROJO = "#DC2626";
const ORO = "#F59E0B";
const AZUL = "#2563EB";

const limpia = (s: string) => s.replace(/[¡¿«»…!?:;.,\[\]]/g, "").toLowerCase();
const miles = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const pulso = (t: number, g: number, k = 6) => (t >= g ? Math.exp(-(t - g) * k) : 0);

/* ======================= Piezas del estilo «objetos-dibujo» ======================= */

/** Pared crema + mantel de cuadros (la franja de abajo oscurece para los subtítulos). */
export const FondoCocina: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #FFF7E6 0%, #FDEBC8 70%)" }}>
    {Array.from({ length: 7 }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: 60 + i * 150, top: 0, bottom: 760, width: 4, background: "rgba(180,120,60,0.08)" }} />
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 1160, bottom: 0, backgroundColor: "#F8FAFC", backgroundImage: "linear-gradient(45deg, rgba(220,38,38,0.85) 25%, transparent 25%, transparent 75%, rgba(220,38,38,0.85) 75%), linear-gradient(45deg, rgba(220,38,38,0.85) 25%, transparent 25%, transparent 75%, rgba(220,38,38,0.85) 75%)", backgroundSize: "120px 120px", backgroundPosition: "0 0, 60px 60px" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 1160, bottom: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.05), rgba(0,0,0,0.55))" }} />
  </div>
);

type TipoFruta = "manzana" | "pera" | "naranja" | "limon" | "uva";
const COL: Record<TipoFruta, string> = { manzana: "#EF4444", pera: "#A3E635", naranja: "#FB923C", limon: "#FACC15", uva: "#8B5CF6" };

/** Una fruta plana. `oro` = dorada con brillo; `podrida` = marrón con manchas. */
export const Fruta: React.FC<{ x: number; y: number; r?: number; tipo?: TipoFruta; oro?: boolean; podrida?: boolean; tinte?: string; t?: number; rot?: number }> = ({ x, y, r = 34, tipo = "manzana", oro, podrida, tinte, t = 0, rot = 0 }) => {
  const c = oro ? "#FBBF24" : podrida ? "#8B5A2B" : tinte ?? COL[tipo];
  const cuerpo =
    tipo === "pera" ? `M 0 ${-r * 1.1} C ${r * 0.5} ${-r * 1.1} ${r * 0.45} ${-r * 0.3} ${r * 0.95} ${r * 0.3} C ${r * 1.1} ${r} ${-r * 1.1} ${r} ${-r * 0.95} ${r * 0.3} C ${-r * 0.45} ${-r * 0.3} ${-r * 0.5} ${-r * 1.1} 0 ${-r * 1.1} Z` : null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {oro ? <circle r={r * (1.6 + 0.15 * Math.sin(t * 6))} fill="rgba(251,191,36,0.3)" /> : null}
      {cuerpo ? <path d={cuerpo} fill={c} /> : tipo === "uva" ? (
        [[-0.4, -0.3], [0.4, -0.3], [0, 0.1], [-0.4, 0.5], [0.4, 0.5], [0, 0.85]].map(([a, b], i) => <circle key={i} cx={a * r} cy={b * r} r={r * 0.42} fill={c} />)
      ) : (
        <circle r={r} fill={c} />
      )}
      <ellipse cx={-r * 0.35} cy={-r * 0.35} rx={r * 0.22} ry={r * 0.14} fill="rgba(255,255,255,0.55)" />
      {tipo !== "uva" && tipo !== "naranja" ? (
        <>
          <line x1={0} y1={-r * (cuerpo ? 1.1 : 0.9)} x2={r * 0.1} y2={-r * (cuerpo ? 1.45 : 1.25)} stroke="#78350F" strokeWidth={r * 0.14} strokeLinecap="round" />
          <ellipse cx={r * 0.35} cy={-r * (cuerpo ? 1.35 : 1.15)} rx={r * 0.28} ry={r * 0.13} fill={podrida ? "#57534E" : "#22C55E"} transform={`rotate(-25 ${r * 0.35} ${-r * (cuerpo ? 1.35 : 1.15)})`} />
        </>
      ) : null}
      {podrida ? (
        <g fill="#3F2A14">
          <circle cx={r * 0.3} cy={r * 0.2} r={r * 0.18} />
          <circle cx={-r * 0.35} cy={r * 0.45} r={r * 0.12} />
          <circle cx={r * 0.05} cy={-r * 0.35} r={r * 0.1} />
        </g>
      ) : null}
      {oro ? <path d={`M ${r * 0.5} ${-r * 0.9} l 6 14 l 14 6 l -14 6 l -6 14 l -6 -14 l -14 -6 l 14 -6 z`} fill="#fff" opacity={0.6 + 0.4 * Math.sin(t * 8)} /> : null}
    </g>
  );
};

// 44 frutas visibles del montón (el resto, «500», va en la etiqueta)
const MONTON = Array.from({ length: 44 }, (_, i) => {
  const fila = i < 13 ? 0 : i < 24 ? 1 : i < 33 ? 2 : i < 40 ? 3 : 4;
  const enFila = [13, 11, 9, 7, 4][fila];
  const idx = i - [0, 13, 24, 33, 40][fila];
  const ancho = [520, 450, 380, 300, 180][fila];
  const tipos: TipoFruta[] = ["manzana", "naranja", "pera", "limon", "uva", "manzana", "naranja"];
  return { x: -ancho / 2 + (idx + 0.5) * (ancho / enFila) + ((i * 37) % 11) - 5, y: -fila * 48 - ((i * 13) % 9), tipo: tipos[(i * 5 + fila) % tipos.length], rot: ((i * 47) % 50) - 25 };
});

/** El frutero lleno. `mitades` (0–1) tiñe la mitad izquierda de verde y la derecha de rojo. `gafas` = gafas de sol. */
export const Frutero: React.FC<{ x: number; y: number; s?: number; t: number; mitades?: number; gafas?: number; rot?: number; esfuerzo?: number }> = ({ x, y, s = 1, t, mitades = 0, gafas = 0, rot = 0, esfuerzo = 0 }) => (
  <svg width={760} height={560} viewBox="-380 -400 760 560" style={{ position: "absolute", left: x - 380, top: y - 400, overflow: "visible", scale: String(s), rotate: `${rot}deg`, transformOrigin: "380px 400px" }}>
    <ellipse cx={0} cy={150} rx={300} ry={26} fill="rgba(0,0,0,0.15)" />
    {MONTON.map((f, i) => {
      const izq = f.x < 0;
      const tinte = mitades > 0 ? (izq ? "#22C55E" : "#EF4444") : undefined;
      return (
        <g key={i} opacity={1}>
          <Fruta x={f.x + (mitades * (izq ? -40 : 40))} y={f.y - 10 + Math.sin(t * 3 + i) * 1.5 * esfuerzo * 4} r={32} tipo={f.tipo} rot={f.rot} tinte={mitades > 0.5 ? tinte : undefined} />
        </g>
      );
    })}
    {/* cuenco */}
    <path d="M -320 20 Q -300 150 0 150 Q 300 150 320 20 Z" fill="#2563EB" />
    <path d="M -320 20 Q 0 60 320 20" stroke="#1D4ED8" strokeWidth={12} fill="none" />
    <path d="M -250 60 Q -200 120 -120 135" stroke="rgba(255,255,255,0.35)" strokeWidth={14} fill="none" strokeLinecap="round" />
    <rect x={-70} y={140} width={140} height={22} rx={8} fill="#1D4ED8" />
    {/* cara del frutero (tranquila) con gafas */}
    <g transform="translate(0 85)">
      {gafas > 0 ? (
        <g opacity={gafas} transform={`translate(0 ${(1 - gafas) * -80})`}>
          <rect x={-78} y={-22} width={62} height={34} rx={12} fill="#111" />
          <rect x={16} y={-22} width={62} height={34} rx={12} fill="#111" />
          <line x1={-16} y1={-8} x2={16} y2={-8} stroke="#111" strokeWidth={6} />
        </g>
      ) : (
        <g fill="#fff">
          <circle cx={-40} cy={-6} r={9} />
          <circle cx={40} cy={-6} r={9} />
        </g>
      )}
      <path d={gafas > 0 ? "M -22 26 Q 0 40 22 26" : "M -18 26 Q 0 32 18 26"} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  </svg>
);

/** Mano que baja desde arriba (manga + mano con 4 dedos). `venda` = venda en los «ojos» con el nudo en la muñeca.
 *  (x, y) = centro de la palma. `children` se dibuja en los dedos (lo que sostiene). */
export const Mano: React.FC<{ x: number; y: number; s?: number; t: number; manga?: string; venda?: number; rot?: number; children?: React.ReactNode; num?: number }> = ({ x, y, s = 1, t, manga = "#64748B", venda = 1, rot = 0, children, num }) => (
  <svg width={300} height={1400} viewBox="-150 -1200 300 1400" style={{ position: "absolute", left: x - 150, top: y - 1200, overflow: "visible", scale: String(s), rotate: `${rot}deg`, transformOrigin: "150px 1200px" }}>
    <rect x={-52} y={-1200} width={104} height={1120} rx={30} fill={manga} />
    <rect x={-58} y={-110} width={116} height={36} rx={12} fill="#F8FAFC" />
    {num ? <text x={0} y={-160} textAnchor="middle" fontFamily={F.anton} fontSize={64} fill="#fff">{num}</text> : null}
    {/* palma y dedos (hacia abajo) */}
    <rect x={-62} y={-80} width={124} height={110} rx={40} fill="#F2C29B" />
    {[-45, -15, 15, 45].map((dx, i) => (
      <rect key={i} x={dx - 13} y={10} width={26} height={70 + (i === 1 || i === 2 ? 10 : 0) + Math.sin(t * 5 + i) * 4} rx={13} fill="#F2C29B" />
    ))}
    <rect x={56} y={-40} width={26} height={60} rx={13} fill="#E8B48C" transform="rotate(-25 56 -40)" />
    {/* ojos tapados con la venda (y nudo en la muñeca) */}
    {venda > 0 ? (
      <g opacity={venda}>
        <rect x={-66} y={-58} width={132} height={34} rx={8} fill="#1E293B" />
        <path d={`M 60 -50 q 40 ${-10 + 8 * Math.sin(t * 7)} 70 ${10 + 6 * Math.sin(t * 6)}`} stroke="#1E293B" strokeWidth={12} fill="none" strokeLinecap="round" />
        <path d={`M 60 -36 q 30 ${18 + 6 * Math.sin(t * 5)} 58 ${34 + 6 * Math.sin(t * 7)}`} stroke="#1E293B" strokeWidth={12} fill="none" strokeLinecap="round" />
      </g>
    ) : (
      <g fill="#1E293B">
        <circle cx={-22} cy={-40} r={8} />
        <circle cx={22} cy={-40} r={8} />
      </g>
    )}
    <path d="M -14 -6 Q 0 2 14 -6" stroke="#9A3412" strokeWidth={4} fill="none" strokeLinecap="round" />
    {children}
  </svg>
);

/** Mosca que da vueltas alrededor de (x, y). */
export const Mosca: React.FC<{ x: number; y: number; t: number; radio?: number }> = ({ x, y, t, radio = 60 }) => {
  const a = t * 7;
  const mx = x + radio * Math.cos(a);
  const my = y + radio * 0.6 * Math.sin(a * 1.3);
  return (
    <svg width={60} height={50} viewBox="-30 -25 60 50" style={{ position: "absolute", left: mx - 30, top: my - 25, overflow: "visible" }}>
      <ellipse cx={-8} cy={-10} rx={12} ry={8} fill="rgba(148,163,184,0.7)" transform={`rotate(${-30 + 20 * Math.sin(t * 60)} -8 -10)`} />
      <ellipse cx={8} cy={-10} rx={12} ry={8} fill="rgba(148,163,184,0.7)" transform={`rotate(${30 - 20 * Math.sin(t * 60)} 8 -10)`} />
      <ellipse cx={0} cy={0} rx={10} ry={13} fill="#111" />
    </svg>
  );
};

/* ======================= El vídeo ======================= */

const Etiqueta: React.FC<{ x: number; y: number; k: number; children: React.ReactNode; fondo?: string; color?: string; size?: number; rot?: number }> = ({ x, y, k, children, fondo = TINTA, color = "#fff", size = 56, rot = -2 }) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", left: x, top: y, padding: "6px 22px", borderRadius: 16, background: fondo, color, fontFamily: F.anton, fontSize: size, lineHeight: 1.1, rotate: `${rot}deg`, scale: String(Math.min(1, k)), opacity: Math.min(1, k), transformOrigin: "0 50%", whiteSpace: "nowrap", boxShadow: "0 8px 20px rgba(0,0,0,0.15)" }}>
      {children}
    </div>
  );

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = (id: string, pre: string, def = 0, n = 0) => {
    const ps = voz.escenas.find((e) => e.id === id)?.palabras.filter((x) => limpia(x.t).startsWith(pre.toLowerCase())) ?? [];
    return en(inicios, id, ps[n]?.inicio ?? def);
  };
  const ini = (id: string) => inicios[id].escena / 30;

  const tDiez = w("hook", "diez", 2.36);
  const tQuin = w("hook", "quinientas", 3.71);
  const tCoge = w("hook", "coge", 4.94);
  const tProm = ini("promesa");
  const tTu = w("promesa", "tú", 2.34);
  const tDor = ini("dorada");
  const tDorW = w("dorada", "dorada", 1.02);
  const tMas = w("dorada", "más", 2.12);
  const tOchenta = w("dorada", "ciento", 3.92) + 0.3;
  const tBucle = ini("bucle");
  const tPodW = w("bucle", "podrida", 2.14);
  const tPod = ini("podrida");
  const tTresMil = w("podrida", "tres", 1.95, 1);
  const tNoSab = w("podrida", "no", 3.97);
  const tB2 = ini("bucle2");
  const tLlevo = w("bucle2", "llevó", 1.6);
  const tCesta = ini("cesta");
  const tAburr = w("cesta", "aburrido", 2.85);
  const tCasi = w("cesta", "casi", 4.26);
  const tPeor = w("cesta", "peor", 8.13);
  const tEtf = ini("etf");
  const tEtfW = w("etf", "etf", 0.76);
  const tQuita = w("etf", "quita", 4.45);
  const tCierre = ini("cierre");

  // contador
  let valor = 10000;
  let color = TINTA;
  if (t >= tMas) { valor = interpolate(t, [tMas, tOchenta + 0.4], [10000, 84500], clamp); color = VERDE; }
  if (t >= tBucle) { valor = 10000; color = TINTA; }
  if (t >= tPod) { valor = interpolate(t, [tPod, tTresMil + 0.3], [10000, 3700], clamp); color = ROJO; }
  if (t >= tB2) { valor = 10000; color = TINTA; }
  if (t >= tCesta) { valor = interpolate(t, [tCesta, tCesta + 1.2], [10000, 10690], clamp); color = AZUL; }
  const pct = t >= tCesta ? "+6,9 %" : t >= tPod ? "−63 %" : t >= tMas && t < tBucle ? "+745 %" : null;
  const kCont = entrada(t, tDiez - 0.1, 0.3);
  const mostrarCont = t < tEtf;
  const manoActual = t >= tB2 ? 3 : t >= tBucle ? 2 : t >= tDor ? 1 : 0;

  // frutero
  const FX = 540, FY = 1130;
  const levanta = t >= tB2 && t < tCesta + 0.5 ? interpolate(t, [tLlevo - 0.2, tLlevo + 0.8], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 }) : 0;
  const bajaCesta = t >= tCesta ? interpolate(t, [tCesta + 0.1, tCesta + 0.6], [1, 0], clamp) * (t < tCesta + 0.6 ? 1 : 0) : 0;
  const alza = t >= tCesta ? bajaCesta : levanta;
  const tiembla = alza > 0.2 ? Math.sin(t * 40) * 3 : 0;
  const mitades = interpolate(t, [tCasi + 0.1, tCasi + 0.8], [0, 1], clamp) * (t < tEtf ? 1 : 0);
  const gafas = t >= tAburr ? entrada(t, tAburr, 0.35) : 0;

  // manos
  const baja = (a: number, b: number) => interpolate(t, [a, b], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  // mano 1 (gancho + dorada)
  const m1Dive = t >= tDor && t < tBucle + 0.2 ? baja(tDor, tDorW) - baja(tDorW + 0.2, tMas + 0.3) : 0;
  const m1Y = t < tProm ? 640 + Math.sin(t * 3) * 25 : t < tDor ? 560 : 560 + 300 * m1Dive;
  const m1X = t < tProm ? 600 + Math.sin(t * 2.1) * 160 : t < tDor ? 660 : interpolate(t, [tDor, tDor + 0.5], [660, 600], clamp);
  const m1Sale = t >= tBucle ? interpolate(t, [tBucle, tBucle + 0.5], [0, -900], clamp) : 0;
  const tieneOro = t >= tDorW + 0.2;
  // mano 2 (podrida)
  const m2X = t < tBucle ? 790 : interpolate(t, [tBucle, tBucle + 0.5], [790, 660], clamp) + (t < tPod ? Math.sin(t * 9) * 30 : 0);
  const m2Dive = t >= tPod ? baja(tPod - 0.1, tPod + 0.35) - baja(tPod + 0.45, tPod + 0.9) : 0;
  const m2Y = 560 + 300 * m2Dive;
  const tienePera = t >= tPod + 0.4;
  const m2Sale = t >= tNoSab ? interpolate(t, [tNoSab, tNoSab + 1.0], [0, 900], { ...clamp, easing: (x) => x * x }) : 0;
  const m2Sacude = t >= tPod + 1.2 && t < tNoSab ? Math.sin(t * 30) * 14 : 0;
  // mano 3 (el frutero entero)
  const m3X = t < tB2 ? 920 : interpolate(t, [tB2, tB2 + 0.6], [920, 540], clamp);
  const m3Y = t < tB2 ? 560 : interpolate(t, [tB2, tLlevo - 0.2], [560, FY - 330], clamp) - 300 * alza;
  const m3Sale = t >= tCesta + 0.5 ? interpolate(t, [tCesta + 0.5, tCesta + 1.0], [0, -1000], clamp) : 0;

  const verManos = t >= tProm && t < tCesta + 1.0;
  const sac = [tDorW, tMas, tPodW, tTresMil, tLlevo, tAburr].reduce((a, g) => a + pulso(t, g, 10), 0);
  const dx = Math.sin(t * 90) * 8 * sac;

  return (
    <div style={{ position: "absolute", inset: 0, translate: `${dx}px 0` }}>
      {/* frutero (se levanta con la mano 3) */}
      {true ? (
        <div style={{ position: "absolute", inset: 0, opacity: 1 }}>
          <Frutero x={FX + tiembla} y={FY - 300 * alza} s={1.3} t={t} mitades={mitades} gafas={gafas} esfuerzo={alza} />
          {t < tCesta ? <Etiqueta x={90} y={720} k={entrada(t, tQuin - 0.1, 0.25)} fondo="#fff" color={TINTA} size={46} rot={6}>500 FRUTAS</Etiqueta> : null}
        </div>
      ) : null}

      {/* mitades: 47 % / 53 % */}
      {mitades > 0 ? (
        <>
          <Etiqueta x={90} y={600} k={mitades} fondo={VERDE} size={52}>47 % LO HIZO MEJOR</Etiqueta>
          <Etiqueta x={500} y={690} k={entrada(t, tPeor - 0.4, 0.25)} fondo={ROJO} size={52} rot={3}>53 % PEOR</Etiqueta>
        </>
      ) : null}

      {/* manos */}
      {t < tProm ? (
        <Mano x={m1X} y={m1Y} t={t} manga="#475569" rot={Math.sin(t * 2.1) * 8} />
      ) : null}
      {verManos ? (
        <>
          <div style={{ position: "absolute", inset: 0, translate: `0 ${m1Sale}px` }}>
            <Mano x={m1X} y={m1Y} t={t} s={0.8} manga="#0EA5E9" num={1}>
              {tieneOro ? <Fruta x={0} y={150} r={95} oro t={t} /> : null}
            </Mano>
          </div>
          <div style={{ position: "absolute", inset: 0, translate: `${m2Sale}px 0` }}>
            <Mano x={m2X} y={m2Y} t={t} s={0.8} manga="#F97316" num={2} rot={m2Sacude}>
              {tienePera ? <Fruta x={0} y={150} r={85} tipo="pera" podrida /> : null}
            </Mano>
            {t >= tBucle ? <Mosca x={m2X + 40} y={m2Y + (tienePera ? 80 : -40)} t={t} radio={tienePera ? 70 : 110} /> : null}
          </div>
          <div style={{ position: "absolute", inset: 0, translate: `0 ${m3Sale}px` }}>
            <Mano x={m3X + tiembla} y={m3Y} t={t} s={0.8} manga="#A855F7" num={3} />
          </div>
        </>
      ) : null}
      {t >= tDorW + 0.2 && t < tBucle ? <Chispas en={tDorW + 0.3} x={600} y={720} color={ORO} n={22} /> : null}

      {/* cabecera: progreso MANO 1 · 2 · 3 */}
      {t >= tProm && t < tEtf ? (
        <div style={{ position: "absolute", left: 90, top: 236, display: "flex", gap: 14 }}>
          {[1, 2, 3].map((n) => (
            <div key={n} style={{ padding: "4px 18px", borderRadius: 999, fontFamily: F.anton, fontSize: 40, background: manoActual === n ? TINTA : "rgba(30,41,59,0.12)", color: manoActual === n ? "#fff" : TINTA, scale: String(entrada(t, tProm + 0.1 * n, 0.25) * (1 + 0.12 * (manoActual === n ? pulso(t, [tDor, tBucle, tB2][n - 1], 5) : 0))) }}>
              MANO {n}
            </div>
          ))}
        </div>
      ) : null}

      {/* gancho: texto */}
      {t < tProm + 0.3 ? (
        <div style={{ position: "absolute", inset: 0, opacity: interpolate(t, [tProm, tProm + 0.3], [1, 0], clamp) }}>
          <Etiqueta x={90} y={250} k={entrada(t, -0.1, 0.25)} size={72}>ENERO 2026</Etiqueta>
          <Etiqueta x={560} y={250} k={entrada(t, tCoge - 0.1, 0.25)} fondo={ORO} color={TINTA} size={72} rot={4}>COGE UNA</Etiqueta>
        </div>
      ) : null}

      {/* contador */}
      {mostrarCont && kCont > 0 ? (
        <div style={{ position: "absolute", left: 90, top: 330, opacity: Math.min(1, kCont) }}>
          <div style={{ fontFamily: F.anton, fontSize: 116, lineHeight: 1, color, textShadow: "0 4px 0 rgba(0,0,0,0.08)", scale: String(1 + 0.1 * (pulso(t, tOchenta, 5) + pulso(t, tTresMil, 5))), transformOrigin: "0 50%" }}>{miles(valor)} $</div>
          {pct ? <div style={{ fontFamily: F.anton, fontSize: 64, color, marginTop: 4 }}>{pct}</div> : null}
        </div>
      ) : null}
      {t >= tMas && t < tEtf ? (
        <div style={{ position: "absolute", left: 90, width: 470, top: 540, fontFamily: F.inter, fontWeight: 800, fontSize: 24, lineHeight: 1.25, color: TINTA, background: "rgba(255,255,255,0.85)", padding: "6px 12px", borderRadius: 10 }}>
          {t >= tCesta ? "El índice entero (S&P 500)" : "Acciones del S&P 500"}: 31 dic 2025 – 22 dic 2026 (Inc.). Lo pasado no garantiza nada.
        </div>
      ) : null}

      {/* bucles */}
      {t >= tPodW - 0.1 && t < tPod ? <Etiqueta x={460} y={330} k={entrada(t, tPodW - 0.1, 0.2)} fondo="#78350F" size={70} rot={3}>¿Y LA PODRIDA?</Etiqueta> : null}
      {t >= tNoSab && t < tB2 ? <Etiqueta x={500} y={470} k={entrada(t, tNoSab, 0.25)} fondo="#fff" color={TINTA} size={46} rot={-4}>¿CUÁL ERA CUÁL? 🙈</Etiqueta> : null}
      {t >= tB2 && t < tCesta ? <Etiqueta x={90} y={480} k={entrada(t, tB2 + 0.2, 0.25)} fondo={AZUL} size={54}>¿Y SI TE LLEVAS EL FRUTERO?</Etiqueta> : null}
      {t >= tAburr && t < tCasi ? <Etiqueta x={560} y={500} k={entrada(t, tAburr, 0.2)} fondo="#fff" color={TINTA} size={64} rot={6}>ABURRIDO 😎</Etiqueta> : null}

      {/* ETF = la cesta entera */}
      {t >= tEtf && t < tCierre + 0.3 ? (
        <div style={{ position: "absolute", inset: 0, opacity: Math.min(entrada(t, tEtf, 0.3), interpolate(t, [tCierre, tCierre + 0.3], [1, 0], clamp)) }}>
          <div style={{ position: "absolute", left: 90, right: 120, top: 300, textAlign: "center", fontFamily: F.anton, fontSize: 120, lineHeight: 1, color: TINTA, scale: String(entrada(t, tEtfW - 0.1, 0.3)) }}>ETF</div>
          <div style={{ position: "absolute", left: 90, right: 120, top: 440, textAlign: "center", fontFamily: F.anton, fontSize: 76, lineHeight: 1.05, color: AZUL }}>= EL FRUTERO ENTERO</div>
          <div style={{ position: "absolute", left: 90, right: 120, top: 600, textAlign: "center", fontFamily: F.inter, fontWeight: 900, fontSize: 52, lineHeight: 1.2, color: TINTA }}>
            <div style={{ opacity: entrada(t, tEtfW + 1.8, 0.3), textDecoration: "line-through", textDecorationColor: ROJO, textDecorationThickness: 8 }}>no te hace acertar</div>
            <div style={{ opacity: entrada(t, tQuita - 0.2, 0.3), color: VERDE, scale: String(entrada(t, tQuita - 0.2, 0.3)) }}>te quita la necesidad de acertar</div>
          </div>
        </div>
      ) : null}

      {/* cierre: la venda cae y las tres opciones */}
      {t >= tCierre ? (
        <div style={{ position: "absolute", inset: 0, opacity: entrada(t, tCierre, 0.3) }}>
          <div style={{ position: "absolute", left: 90, right: 120, top: 250, textAlign: "center", fontFamily: F.anton, fontSize: 92, lineHeight: 1.02, color: TINTA }}>¿QUÉ HABRÍAS<br />COGIDO TÚ?</div>
          {[{ k: "DORADA", c: ORO }, { k: "PODRIDA", c: "#8B5A2B" }, { k: "FRUTERO", c: AZUL }].map((b, i) => (
            <div key={b.k} style={{ position: "absolute", left: 90 + i * 300, top: 470, width: 270, height: 230, borderRadius: 30, background: "#fff", border: `7px solid ${b.c}`, scale: String(entrada(t, tCierre + 0.2 + i * 0.15, 0.25)), textAlign: "center" }}>
              <svg width={120} height={120} viewBox="-60 -70 120 120" style={{ marginTop: 10 }}>
                {i === 2 ? (
                  <g>
                    <Fruta x={-28} y={-8} r={20} tipo="naranja" />
                    <Fruta x={20} y={-12} r={20} />
                    <Fruta x={0} y={-30} r={18} tipo="limon" />
                    <path d="M -54 0 Q -50 45 0 45 Q 50 45 54 0 Z" fill={AZUL} />
                  </g>
                ) : (
                  <Fruta x={0} y={0} r={40} oro={i === 0} podrida={i === 1} tipo={i === 1 ? "pera" : "manzana"} t={t} />
                )}
              </svg>
              <div style={{ fontFamily: F.anton, fontSize: 50, color: TINTA }}>{b.k}</div>
            </div>
          ))}
          {/* la venda cae */}
          <svg width={300} height={200} style={{ position: "absolute", left: 390, top: interpolate(t, [tCierre + 0.2, tCierre + 1.4], [140, 980], { ...clamp, easing: (x) => x * x }), rotate: `${interpolate(t, [tCierre + 0.2, tCierre + 1.4], [0, 40], clamp)}deg`, overflow: "visible" }}>
            <rect x={20} y={60} width={220} height={40} rx={10} fill="#1E293B" />
            <path d="M 240 70 q 40 -20 60 10 M 240 90 q 30 30 50 50" stroke="#1E293B" strokeWidth={12} fill="none" strokeLinecap="round" />
          </svg>
          <Aviso y={730} caja texto="Lo pasado no garantiza nada. Contenido informativo, no es asesoramiento financiero." />
        </div>
      ) : null}

      {/* efectos */}
      <Sfx s="impacto" en={0.05} volumen={0.4} />
      <Sfx s="pop" en={tDiez} volumen={0.35} />
      <Sfx s="pop" en={tCoge} volumen={0.35} />
      <Sfx s="swoosh" en={tProm + 0.1} volumen={0.3} />
      <Sfx s="pop" en={tTu} volumen={0.3} />
      <Sfx s="whoosh" en={tDor + 0.1} volumen={0.3} />
      <Sfx s="ding" en={tDorW + 0.3} volumen={0.4} />
      <Sfx s="riser" en={tMas - 0.6} volumen={0.25} />
      <Sfx s="ding" en={tOchenta + 0.4} volumen={0.35} />
      <Sfx s="swoosh" en={tBucle + 0.1} volumen={0.3} />
      <Sfx s="impacto" en={tPod + 0.4} volumen={0.45} />
      <Sfx s="swoosh" en={tNoSab + 0.2} volumen={0.3} />
      <Sfx s="whoosh" en={tB2 + 0.1} volumen={0.3} />
      <Sfx s="impacto" en={tLlevo + 0.2} volumen={0.4} />
      <Sfx s="pop" en={tAburr} volumen={0.35} />
      <Sfx s="swoosh" en={tCasi + 0.1} volumen={0.3} />
      <Sfx s="ding" en={tQuita} volumen={0.4} />
      <Sfx s="click" en={tCierre + 0.2} volumen={0.4} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "promesa", "dorada", "bucle", "podrida", "bucle2", "cesta", "etf", "cierre"].map((id) => ({ id, render: () => null }));

export const W5311: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje videoId={videoId} voz={voz} escenas={ESCENAS} extra={EXTRA_W5311} pista="lay-back.mp3" subtitulos="caja" subY={430} fondoFijo={() => <FondoCocina />} capa={({ inicios }) => <Escenario inicios={inicios} voz={voz} />} />
  ) : null;
