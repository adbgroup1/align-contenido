// W51-07 · «La fortuna contra la casa: 160.000 millones y la misma casa desde 1958» · narrado por Alain (H67 + H65 + H63 + H64)
// Encargo E-14 · RADAR #1 (biografía exprés con paradoja). Estilo documental: formas planas, una sola casa de puerta
// verde que es el bucle visual (escenas 1 y 8). Progreso arriba: edades 11 · 28 · 96.
// Cifras: casa de Omaha, 1958, 31.500 $ [Yahoo Finance; La Nación, 7 oct 2024]; patrimonio ≈160.000 M $ al morir
// (Bloomberg vía NBC New York, 1 dic 2026); murió el 1 dic 2026 a los 96 (WOWT); a los 11: 3 acciones a 38 $, bajaron a
// ≈27 $, vendió a 40 $, luego llegaron a 202 $ (CNBC, 2017 y 2018). 160.000.000.000 / 31.500 = 5.079.365.
// Respeto: silueta sin rasgos reconocibles; la broma es siempre de Alain sobre sí mismo.
import React from "react";
import { interpolate, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz, type Palabra } from "../kit";
import { Aviso, clamp, en, entrada, F, useSeg } from "../estilos";
import { DOC, FD, PersonaPlana } from "../estilos/documental";
import { Alain, type PoseAlain } from "../estilos/alain";

export const EXTRA_W5107: Record<string, number> = { giro: 0.2, wow: 0.3, cierre: 1.2 };

const VERDE_PUERTA = "#1F9D55";
const BILLETE = "#4ADE80";
const BILLETE_OSC = "#15803D";

const usaPalabra = (voz: Voz, inicios: Inicios) => (id: string, pre: string, def = 0) => {
  const p = voz.escenas
    .find((e) => e.id === id)
    ?.palabras.find((x) => x.t.replace(/[¡¿«»…!?:.,]/g, "").toLowerCase().startsWith(pre.toLowerCase()));
  return en(inicios, id, p?.inicio ?? def);
};
const ventana = (t: number, a: number, b: number, f = 0.3) => Math.min(entrada(t, a, f), interpolate(t, [b - 0.2, b], [1, 0], clamp));

/* ---------- La casa de la puerta verde (dibujo plano, 400×340, pies en y) ---------- */
const Casa: React.FC<{ luz?: number; mini?: boolean }> = ({ luz = 0.6, mini = false }) => (
  <svg width={400} height={340} viewBox="0 0 400 340" style={{ overflow: "visible" }}>
    <defs>
      <linearGradient id="w5107pared" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={DOC.crema} />
        <stop offset="1" stopColor="#F1D9B5" />
      </linearGradient>
      <linearGradient id="w5107tejado" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={DOC.coral} />
        <stop offset="1" stopColor={DOC.coralOsc} />
      </linearGradient>
    </defs>
    <ellipse cx={200} cy={336} rx={210} ry={14} fill="rgba(0,0,0,0.35)" />
    <rect x={40} y={140} width={320} height={196} rx={10} fill="url(#w5107pared)" />
    <path d="M10 150 L200 40 L390 150 Z" fill="url(#w5107tejado)" />
    <path d="M30 140 L200 50" stroke={DOC.rim} strokeWidth={4} />
    {!mini ? <rect x={300} y={58} width={34} height={70} fill={DOC.coralOsc} /> : null}
    {/* porche */}
    <rect x={110} y={176} width={180} height={14} rx={4} fill="#E9C46A" />
    <rect x={118} y={190} width={10} height={146} fill="#E9C46A" />
    <rect x={272} y={190} width={10} height={146} fill="#E9C46A" />
    {/* puerta verde */}
    <rect x={168} y={214} width={64} height={122} rx={8} fill={VERDE_PUERTA} />
    <circle cx={220} cy={280} r={5} fill={DOC.ambar} />
    {/* ventanas con luz */}
    {[70, 300].map((x) => (
      <g key={x}>
        <rect x={x} y={220} width={44} height={44} rx={6} fill={DOC.ambar} opacity={0.35 + 0.65 * luz} />
        <path d={`M${x + 22} 220 V264 M${x} 242 H${x + 44}`} stroke="#F1D9B5" strokeWidth={4} />
      </g>
    ))}
  </svg>
);

/* ---------- Torre de billetes que sale por arriba ---------- */
const Torre: React.FC<{ t: number; desde: number }> = ({ t, desde }) => {
  const n = 26;
  return (
    <div style={{ position: "absolute", left: 640, bottom: 0, width: 300, height: 1400 }}>
      {Array.from({ length: n }, (_, i) => {
        const k = entrada(t, desde + i * 0.06, 0.25);
        if (k <= 0) return null;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 10 + Math.sin(i * 1.7) * 14,
              bottom: i * 52,
              width: 280,
              height: 46,
              borderRadius: 8,
              background: `linear-gradient(180deg, ${BILLETE}, ${BILLETE_OSC})`,
              border: "3px solid rgba(255,255,255,0.35)",
              opacity: Math.min(1, k),
              translate: `0px ${(1 - Math.min(1, k)) * -120}px`,
              boxShadow: "0 6px 14px rgba(0,0,0,0.3)",
            }}
          >
            <div style={{ position: "absolute", left: 120, top: 8, width: 30, height: 24, borderRadius: 12, border: "3px solid rgba(255,255,255,0.5)" }} />
          </div>
        );
      })}
    </div>
  );
};

/* ---------- Chapas de edad: 11 · 28 · 96 ---------- */
const Edades: React.FC<{ t: number; desde: number; tiempos: [number, number, number] }> = ({ t, desde, tiempos }) => {
  const k = entrada(t, desde, 0.4);
  if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", top: 222, left: "50%", translate: "-50% 0px", padding: "10px 22px", borderRadius: 60, background: "rgba(11,16,38,0.85)", display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: Math.min(1, k) }}>
      {["11", "28", "96"].map((n, i) => {
        const on = t >= tiempos[i];
        const pulso = on ? 1 + 0.2 * Math.max(0, 1 - (t - tiempos[i]) * 3) : 1;
        return (
          <React.Fragment key={n}>
            {i > 0 ? <div style={{ width: 60, height: 6, borderRadius: 3, background: on ? DOC.ambar : "rgba(255,255,255,0.25)" }} /> : null}
            <div
              style={{
                width: 132,
                height: 96,
                borderRadius: 48,
                background: on ? DOC.ambar : "rgba(255,255,255,0.08)",
                border: `4px solid ${on ? DOC.ambar : "rgba(255,255,255,0.35)"}`,
                color: on ? DOC.noche : "rgba(255,255,255,0.75)",
                fontFamily: F.anton,
                fontSize: 56,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                scale: String(pulso),
              }}
            >
              {n}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/* ---------- Rótulo grande (Fraunces) ---------- */
const Titular: React.FC<{ t: number; desde: number; hasta: number; y: number; tam?: number; color?: string; children: React.ReactNode; ya?: boolean }> = ({
  t,
  desde,
  hasta,
  y,
  tam = 84,
  color = "white",
  children,
  ya = false,
}) => {
  const k = ya ? interpolate(t, [hasta - 0.2, hasta], [1, 0], clamp) : ventana(t, desde, hasta);
  if (k <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: 70,
        right: 70,
        textAlign: "center",
        fontFamily: FD.fraunces,
        fontWeight: 800,
        fontSize: tam,
        lineHeight: 1.05,
        color,
        opacity: Math.min(1, k),
        scale: String(0.85 + 0.15 * Math.min(1, k)),
        textShadow: "0 8px 30px rgba(0,0,0,0.6)",
      }}
    >
      {children}
    </div>
  );
};

/* ---------- Gráfica de la primera compra (38 → 27 → vende a 40 → … 202) ---------- */
const Grafica: React.FC<{ t: number; desde: number; tBaja: number; tVende: number; tCortina: number; tCae: number; tSube: number; hasta: number }> = ({
  t,
  desde,
  tBaja,
  tVende,
  tCortina,
  tCae,
  tSube,
  hasta,
}) => {
  const k = ventana(t, desde, hasta, 0.4);
  if (k <= 0) return null;
  // caja de 760×430 en x=160, y=390; precios 0..220 → y
  const W = 760;
  const H = 430;
  const py = (p: number) => H - 30 - (p / 220) * (H - 70);
  const pts1: [number, number][] = [
    [40, py(38)],
    [200, py(27)],
    [330, py(40)],
  ];
  const kBaja = interpolate(t, [tBaja, tBaja + 0.6], [0, 1], clamp);
  const kVende = interpolate(t, [tVende - 0.2, tVende + 0.4], [0, 1], clamp);
  const kSube = interpolate(t, [tSube, tSube + 1.2], [0, 1], clamp);
  const fin: [number, number] = [W - 40, py(202)];
  const p1 = kBaja < 1 ? [pts1[0][0] + (pts1[1][0] - pts1[0][0]) * kBaja, pts1[0][1] + (pts1[1][1] - pts1[0][1]) * kBaja] : pts1[1];
  const p2 = [pts1[1][0] + (pts1[2][0] - pts1[1][0]) * kVende, pts1[1][1] + (pts1[2][1] - pts1[1][1]) * kVende];
  const p3 = [pts1[2][0] + (fin[0] - pts1[2][0]) * kSube, pts1[2][1] + (fin[1] - pts1[2][1]) * kSube];
  let d = `M${pts1[0][0]} ${pts1[0][1]} L${p1[0]} ${p1[1]}`;
  if (kVende > 0) d += ` L${p2[0]} ${p2[1]}`;
  if (kSube > 0) d += ` L${p3[0]} ${p3[1]}`;
  // cortina: baja en tCortina, tiembla, cae en tCae
  const kCort = interpolate(t, [tCortina, tCortina + 0.45], [0, 1], clamp);
  const caida = interpolate(t, [tCae, tCae + 0.5], [0, 1], { ...clamp, easing: (x) => x * x });
  const tiembla = t > tCortina + 0.45 && t < tCae ? Math.sin(t * 38) * 6 : 0;
  const punta = kSube > 0 ? p3 : kVende > 0 ? p2 : p1;
  return (
    <div style={{ position: "absolute", left: 160, top: 390, width: W, height: H, opacity: Math.min(1, k), scale: String(0.9 + 0.1 * Math.min(1, k)) }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 28, background: "rgba(30,42,120,0.55)", border: "3px solid rgba(255,255,255,0.18)" }} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {[50, 100, 150, 200].map((p) => (
          <line key={p} x1={30} x2={W - 30} y1={py(p)} y2={py(p)} stroke="rgba(255,255,255,0.08)" strokeWidth={2} />
        ))}
        <path d={d} stroke={DOC.turquesa} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={punta[0]} cy={punta[1]} r={14} fill={DOC.ambar} />
        {kVende > 0.95 ? (
          <g>
            <circle cx={pts1[2][0]} cy={pts1[2][1]} r={18} fill="none" stroke={DOC.coral} strokeWidth={5} />
            <text x={pts1[2][0]} y={pts1[2][1] - 34} fill={DOC.coral} fontFamily={F.anton} fontSize={42} textAnchor="middle">
              VENDE A 40 $
            </text>
          </g>
        ) : null}
        <text x={pts1[0][0] + 4} y={pts1[0][1] - 24} fill="white" fontFamily={F.anton} fontSize={40}>
          38 $
        </text>
        {kBaja > 0.9 ? (
          <text x={pts1[1][0] - 20} y={pts1[1][1] + 56} fill={DOC.coral} fontFamily={F.anton} fontSize={42}>
            ↓ 27 $
          </text>
        ) : null}
      </svg>
      {/* cortina */}
      {kCort > 0 && caida < 1 ? (
        <div
          style={{
            position: "absolute",
            left: 350,
            top: -10,
            width: W - 340,
            height: (H + 20) * kCort,
            translate: `${tiembla}px ${caida * 700}px`,
            opacity: 1 - caida,
            borderRadius: "10px 10px 26px 26px",
            background: `repeating-linear-gradient(90deg, ${DOC.coralOsc} 0 34px, ${DOC.coral} 34px 70px)`,
            boxShadow: "0 20px 40px rgba(0,0,0,0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <span style={{ fontFamily: F.anton, fontSize: 150, color: "white", textShadow: "0 8px 24px rgba(0,0,0,0.5)", scale: String(1 + 0.04 * Math.sin(t * 9)) }}>?</span>
        </div>
      ) : null}
    </div>
  );
};

/* ---------- Mar de casitas (wow) ---------- */
const COLS = 25;
const FILAS = 45;
const PASO_X = 250;
const PASO_Y = 230;
const MarDeCasas: React.FC<{ t: number; desde: number }> = ({ t, desde }) => {
  const items = [];
  for (let r = 0; r < FILAS; r++) {
    for (let c = 0; c < COLS; c++) {
      const dx = c - (COLS - 1) / 2;
      const dy = r - (FILAS - 1) / 2;
      if (dx === 0 && dy === 0) continue;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const k = entrada(t, desde + dist * 0.1, 0.25);
      if (k <= 0) continue;
      const x = 540 + dx * PASO_X;
      const y = 1000 + dy * PASO_Y;
      const tono = (r * 7 + c * 3) % 3;
      const tejado = tono === 0 ? DOC.coral : tono === 1 ? DOC.indigoClaro : DOC.turquesaOsc;
      items.push(
        <g key={`${r}-${c}`} transform={`translate(${x} ${y}) scale(${0.55 * Math.min(1.05, k)})`}>
          <rect x={-150} y={-190} width={300} height={190} rx={10} fill={DOC.crema} />
          <path d="M-180 -180 L0 -290 L180 -180 Z" fill={tejado} />
          <rect x={-30} y={-110} width={60} height={110} rx={6} fill="#8A6F4D" />
          <rect x={-120} y={-150} width={44} height={44} rx={6} fill={DOC.ambar} opacity={0.8} />
          <rect x={76} y={-150} width={44} height={44} rx={6} fill={DOC.ambar} opacity={0.8} />
        </g>,
      );
    }
  }
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {items}
    </svg>
  );
};

/* ---------- Bocadillo de Alain = subtítulo ---------- */
const Bocadillo: React.FC<{ t: number; palabras: Palabra[]; desde: number; hasta: number }> = ({ t, palabras, desde, hasta }) => {
  const k = entrada(t, desde, 0.25) * interpolate(t, [hasta - 0.12, hasta], [1, 0], clamp);
  if (k <= 0) return null;
  const tl = t - desde;
  // páginas de como mucho 9 palabras
  const sig = palabras.findIndex((p) => p.inicio > tl);
  const pag = sig === -1 ? palabras.length - 1 : Math.max(0, sig - 1);
  const ini = Math.floor(pag / 9) * 9;
  const trozo = palabras.slice(ini, ini + 9);
  return (
    <div
      style={{
        position: "absolute",
        top: 1150,
        left: 470,
        width: 520,
        padding: "24px 30px",
        borderRadius: 34,
        background: "white",
        color: DOC.noche,
        fontFamily: F.inter,
        fontSize: 48,
        fontWeight: 800,
        lineHeight: 1.18,
        boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
        opacity: Math.min(1, k),
        scale: String(0.85 + 0.15 * Math.min(1, k)),
        transformOrigin: "0% 50%",
      }}
    >
      <div style={{ position: "absolute", left: -26, top: 56, width: 0, height: 0, borderTop: "20px solid transparent", borderBottom: "20px solid transparent", borderRight: "30px solid white" }} />
      {trozo.map((p, i) => {
        const visible = tl >= p.inicio - 0.05;
        const suena = tl >= p.inicio && tl < p.fin + 0.05;
        return (
          <span key={i} style={{ opacity: visible ? 1 : 0.12, color: suena ? DOC.ambarOsc : undefined }}>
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
  { id: "hook", poses: [[0, "sorpresa"]] },
  { id: "promesa", poses: [[0, "habla"], ["ini:por", "piensa"]] },
  { id: "nino", poses: [[0, "habla"], ["fin:asustado", "piensa"], ["ini:yo", "habla"], ["fin:niño", "carcajada"]] },
  { id: "bucle1", poses: [[0, "habla"], ["fin:llegaron", "senala"]] },
  { id: "giro", poses: [[0, "panico"], ["ini:ahí", "idea"], ["ini:comprar", "habla"]] },
  { id: "bucle2", poses: [[0, "habla"], ["ini:cuántas", "piensa"]] },
  { id: "wow", poses: [[0, "habla"], ["fin:pagó", "sorpresa"], ["ini:no", "habla"], ["fin:casa", "carcajada"]] },
  { id: "cierre", poses: [[0, "habla"]] },
];
const segAncla = (a: Ancla, palabras: Palabra[]) => {
  if (typeof a === "number") return a;
  const [lado, pre] = a.split(":");
  const p = palabras.find((x) => x.t.replace(/[¡¿«»…!?:.,]/g, "").toLowerCase().startsWith(pre));
  return p ? (lado === "ini" ? p.inicio : p.fin) : 0;
};

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const { durationInFrames, fps } = useVideoConfig();
  const fin = durationInFrames / fps;
  const w = usaPalabra(voz, inicios);
  const ini = (id: string) => inicios[id].escena / fps;

  const tProm = ini("promesa");
  const tNino = ini("nino");
  const tBaja = w("nino", "bajaron", 4);
  const tVende = w("nino", "cuarenta", 6.4);
  const tB1 = ini("bucle1");
  const tGiro = ini("giro");
  const tSube = en(inicios, "giro", 0);
  const tRegla = w("giro", "comprar", 3.8);
  const tB2 = ini("bucle2");
  const tWow = ini("wow");
  const tDolar = w("wow", "cada", 4);
  const tCierre = ini("cierre");
  const tPuerta = w("cierre", "puerta", 3.3);

  // escena actual y pose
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

  // ---- la casa: dónde y de qué tamaño (mundo) ----
  // hook: izquierda-arriba; promesa: centro; niño/bucles: fuera (sube); bucle2: vuelve; wow: centro de un mar; cierre: zoom a la puerta
  const casaX = interpolate(t, [tProm - 0.1, tProm + 0.6], [330, 540], clamp);
  const fueraNino = interpolate(t, [tNino - 0.1, tNino + 0.5, tB2 - 0.1, tB2 + 0.6], [0, 1, 1, 0], clamp);
  const casaY = 1010 + fueraNino * 1300;
  // cámara: en wow se aleja (zoom 1 → 0.2); en cierre vuelve y entra a la puerta
  const zWow = interpolate(t, [tWow + 0.2, tWow + 3.2], [1, 0.2], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const zCierre = interpolate(t, [tCierre, tCierre + 1.4, tPuerta, tPuerta + 1.2], [0.2, 1, 1, 1.45], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  const zoom = t < tCierre ? zWow : zCierre;
  const focoY = t >= tCierre ? interpolate(t, [tPuerta, tPuerta + 1.2], [1000, 940], clamp) : 1000;

  const kHook = interpolate(t, [tProm - 0.2, tProm + 0.2], [1, 0], clamp);
  const kAdulto = ventana(t, tProm + 0.2, tNino, 0.4);
  const kAdulto2 = ventana(t, tB2 + 0.4, tWow + 0.4, 0.4);
  const kNino = ventana(t, tNino + 0.3, tB2, 0.4);
  const ninoSube = interpolate(t, [tSube + 0.3, tSube + 1.5], [0, -330], clamp);
  const ninoX = interpolate(t, [tNino + 0.3, tNino + 1.2], [-200, 150], clamp);
  const kLuz = 0.6 + 0.4 * entrada(t, tPuerta, 0.6);

  // contador × 5.079.365
  const kCont = interpolate(t, [tWow + 0.5, tWow + 2.6], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const cuenta = Math.round(5079365 * kCont).toLocaleString("de-DE");

  return (
    <>
      {/* ---- mundo con cámara ---- */}
      <div style={{ position: "absolute", inset: 0, transformOrigin: `540px ${focoY}px`, scale: String(zoom) }}>
        {t < tProm + 0.6 ? (
          <div style={{ position: "absolute", inset: 0, opacity: kHook, translate: `${(1 - kHook) * 300}px 0px` }}>
            <Torre t={t} desde={-0.6} />
          </div>
        ) : null}
        {t >= tWow - 0.1 ? (
          <div style={{ position: "absolute", inset: 0, opacity: interpolate(t, [tCierre + 0.4, tCierre + 1.6], [1, 0], clamp) }}>
            <MarDeCasas t={t} desde={tWow + 0.3} />
          </div>
        ) : null}
        {/* anillo que marca la casa de la puerta verde mientras la cámara se aleja */}
        {t >= tWow + 0.6 && t < tCierre + 1 ? (
          <div
            style={{
              position: "absolute",
              left: casaX - 160 / zoom,
              top: casaY - 170 - 160 / zoom,
              width: 320 / zoom,
              height: 320 / zoom,
              borderRadius: "50%",
              border: `${8 / zoom}px solid ${DOC.ambar}`,
              boxShadow: `0 0 ${40 / zoom}px ${DOC.ambar}`,
              opacity: ventana(t, tWow + 0.6, tCierre + 1, 0.4) * (0.75 + 0.25 * Math.sin(t * 6)),
            }}
          />
        ) : null}
        <div style={{ position: "absolute", left: casaX - 200, top: casaY - 340 }}>
          <Casa luz={kLuz} />
        </div>
        {/* luz cálida en la puerta al final */}
        {t > tPuerta ? (
          <div style={{ position: "absolute", left: casaX - 160, top: casaY - 260, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,183,3,0.45), transparent 70%)", opacity: entrada(t, tPuerta, 0.8) }} />
        ) : null}
        {/* Buffett adulto (silueta: lentes, traje oscuro, sin rasgos) sale por la puerta */}
        {kAdulto > 0 ? (
          <div style={{ opacity: Math.min(1, kAdulto) }}>
            <PersonaPlana x={interpolate(t, [tProm + 0.2, tProm + 1.6], [540, 760], clamp)} y={1012} escala={0.62} cuerpo="#273469" cuerpo2="#1A2350" piel="#E0B48A" lentes ojos="abiertos" boca="sonrisa" brazoDer={30} semilla={1} />
          </div>
        ) : null}
        {kAdulto2 > 0 ? (
          <div style={{ opacity: Math.min(1, kAdulto2) }}>
            <PersonaPlana x={790} y={1012} escala={0.62} cuerpo="#273469" cuerpo2="#1A2350" piel="#E0B48A" lentes boca="picara" brazoDer={80} semilla={2}>
              {/* llave */}
              <g>
                <circle cx={0} cy={0} r={16} fill="none" stroke={DOC.ambar} strokeWidth={7} />
                <rect x={12} y={-4} width={46} height={8} rx={3} fill={DOC.ambar} />
                <rect x={46} y={4} width={7} height={12} fill={DOC.ambar} />
              </g>
            </PersonaPlana>
          </div>
        ) : null}
      </div>

      {/* ---- hook: cifras desde el fotograma 0 ---- */}
      {kHook > 0 ? (
        <>
          <div style={{ position: "absolute", top: 250, left: 60, right: 60, textAlign: "center", opacity: kHook }}>
            <div style={{ fontFamily: F.anton, fontSize: 118, color: BILLETE, textShadow: "0 8px 30px rgba(0,0,0,0.7)", lineHeight: 1 }}>160.000.000.000 $</div>
          </div>
          <div style={{ position: "absolute", top: 520, left: 150, width: 360, textAlign: "center", opacity: kHook, scale: String(entrada(t, 0.0, 0.01) || 1) }}>
            <div style={{ display: "inline-block", padding: "14px 24px", borderRadius: 22, background: "white", color: DOC.noche, fontFamily: F.anton, fontSize: 52, boxShadow: "0 10px 30px rgba(0,0,0,0.4)" }}>
              CASA: 31.500 $
              <div style={{ fontFamily: FD.fraunces, fontWeight: 800, fontSize: 34, color: DOC.coralOsc }}>1958</div>
            </div>
          </div>
        </>
      ) : null}

      {/* ---- progreso ---- */}
      <Edades t={t} desde={tProm + 0.3} tiempos={[tNino, tB2, tCierre]} />

      {/* ---- textos por escena ---- */}
      <Titular t={t} desde={tProm + 0.1} hasta={tNino} y={380} tam={78}>
        WARREN BUFFETT
        <div style={{ fontSize: 44, color: "rgba(255,255,255,0.8)", marginTop: 8 }}>(1930–2026)</div>
        <div style={{ fontSize: 96, color: DOC.ambar, marginTop: 18, opacity: entrada(t, w("promesa", "por", 3.4), 0.3) }}>¿POR QUÉ?</div>
      </Titular>
      <Titular t={t} desde={tNino + 0.2} hasta={tGiro} y={330} tam={44} color={DOC.crema}>
        11 AÑOS · 3 ACCIONES × 38 $
      </Titular>
      <Grafica t={t} desde={tNino + 0.3} tBaja={tBaja} tVende={tVende} tCortina={en(inicios, "bucle1", 0)} tCae={tGiro} tSube={tSube} hasta={tB2} />
      <Titular t={t} desde={tVende + 1.0} hasta={tB1} y={845} tam={50} color={DOC.coral}>
        GANANCIA: CASI NADA
      </Titular>
      <Titular t={t} desde={tB1 + 0.3} hasta={tGiro} y={845} tam={72} color={DOC.ambar}>
        ¿Y DESPUÉS…?
      </Titular>
      <Titular t={t} desde={tGiro + 0.9} hasta={tB2} y={845} tam={120} color={DOC.ambar}>
        202 $
      </Titular>
      <Titular t={t} desde={tRegla} hasta={tB2} y={990} tam={40} color="white">
        <span style={{ background: DOC.indigo, padding: "8px 18px", borderRadius: 14 }}>REGLA: ALGO BUENO, Y NO TOCARLO</span>
      </Titular>
      {/* niño con gorra que sube con la gráfica */}
      {kNino > 0 ? (
        <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kNino), translate: `0px ${ninoSube}px` }}>
          <PersonaPlana x={ninoX} y={1090} escala={0.42} cuerpo={DOC.turquesa} cuerpo2={DOC.turquesaOsc} piel="#E0B48A" ojos={t > tBaja && t < tVende ? "sorpresa" : "abiertos"} boca={t > tBaja && t < tVende ? "preocupado" : "sonrisa"} brazoIzq={t > tSube ? 150 : 10} brazoDer={t > tSube ? 150 : 20} semilla={3} />
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            {/* gorra */}
            <path d={`M${ninoX - 30} ${1090 - 440 * 0.42 + 26} Q${ninoX} ${1090 - 440 * 0.42 - 10} ${ninoX + 30} ${1090 - 440 * 0.42 + 26} Z`} fill={DOC.coral} />
            <rect x={ninoX + 10} y={1090 - 440 * 0.42 + 20} width={40} height={9} rx={4} fill={DOC.coralOsc} />
          </svg>
        </div>
      ) : null}
      <Titular t={t} desde={tB2 + 0.3} hasta={tWow} y={400} tam={92} color={DOC.ambar}>
        ¿CUÁNTAS CASAS?
      </Titular>
      {/* wow */}
      {t >= tWow + 0.4 && t < tCierre ? (
        <div style={{ position: "absolute", top: 380, width: "100%", textAlign: "center", opacity: ventana(t, tWow + 0.4, tCierre) }}>
          <div style={{ display: "inline-block", padding: "10px 34px", borderRadius: 30, background: "rgba(11,16,38,0.82)" }}>
            <span style={{ fontFamily: F.anton, fontSize: 150, color: DOC.ambar, textShadow: "0 8px 30px rgba(0,0,0,0.6)" }}>× {cuenta}</span>
          </div>
          <div style={{ marginTop: 20, opacity: entrada(t, tDolar, 0.3) }}>
            <span style={{ fontFamily: FD.fraunces, fontWeight: 800, fontSize: 52, color: "white", background: "rgba(11,16,38,0.82)", padding: "8px 22px", borderRadius: 16 }}>
              CADA DÓLAR QUIETO, TRABAJANDO
            </span>
          </div>
        </div>
      ) : null}
      {/* cierre */}
      <Titular t={t} desde={tCierre + 0.3} hasta={fin + 1} y={330} tam={120} color={DOC.ambar}>
        96
      </Titular>
      <Titular t={t} desde={tPuerta} hasta={fin + 1} y={480} tam={72} color="white">
        LA MISMA PUERTA
      </Titular>

      <Alain pose={pose} palabras={pose === "habla" ? palabrasAbs : undefined} alto={760} x={-70} entrada={false} />
      <Bocadillo t={t} palabras={ev.palabras} desde={v0} hasta={finEscena} />

      {t > tPuerta + 0.6 ? (
        <Aviso texto="Contenido informativo, no es asesoramiento financiero. Esto no es una recomendación de inversión." y={1045} caja />
      ) : null}

      {/* efectos */}
      <Sfx s="impacto" en={0.15} volumen={0.45} />
      <Sfx s="pop" en={tProm + 0.3} volumen={0.3} />
      <Sfx s="ding" en={tNino} volumen={0.3} />
      <Sfx s="swoosh" en={tBaja} volumen={0.3} />
      <Sfx s="pop" en={tVende} volumen={0.35} />
      <Sfx s="riser" en={en(inicios, "bucle1", 0)} volumen={0.3} />
      <Sfx s="impacto" en={tGiro + 0.05} volumen={0.45} />
      <Sfx s="ding" en={tGiro + 0.9} volumen={0.35} />
      <Chispas en={tGiro + 0.9} x={540} y={900} color={DOC.ambar} n={26} />
      <Sfx s="ding" en={tB2} volumen={0.3} />
      <Sfx s="riser" en={tWow - 0.6} volumen={0.25} />
      <Sfx s="impacto" en={tWow + 2.6} volumen={0.4} />
      <Chispas en={tWow + 2.6} x={540} y={460} color={DOC.ambar} n={28} />
      <Sfx s="ding" en={tCierre} volumen={0.3} />
      <Sfx s="swoosh" en={tPuerta} volumen={0.25} />
    </>
  );
};

const ESCENAS: DefEscena[] = TRAMOS.map(({ id }) => ({ id, render: () => null }));

const FondoW5107: React.FC = () => {
  const t = useSeg();
  return (
    <div style={{ position: "absolute", inset: 0, background: `radial-gradient(120% 80% at 50% 10%, ${DOC.indigo} 0%, ${DOC.noche} 60%, #050816 100%)` }}>
      {Array.from({ length: 40 }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: (i * 263) % 1080,
            top: (i * 151) % 900,
            width: 4,
            height: 4,
            borderRadius: 2,
            background: "white",
            opacity: 0.2 + 0.25 * Math.sin(t * 1.5 + i),
          }}
        />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1010, bottom: 0, background: `linear-gradient(180deg, ${DOC.turquesaOsc}55, ${DOC.noche})` }} />
    </div>
  );
};

export const W5107: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5107}
      pista="quiet-courtyard.mp3"
      nivelMusica={0.8}
      subtitulos="ninguno"
      fondoFijo={() => <FondoW5107 />}
      capa={({ inicios }) => <Escenario inicios={inicios} voz={voz} />}
    />
  ) : null;
