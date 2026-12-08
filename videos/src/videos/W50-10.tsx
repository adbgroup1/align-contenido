import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { DefEscena, Inicios, Montaje, Personaje, Expresion, Pose, PropsVoz, Voz } from "../kit";
import { Aviso, Cara, clamp, en, entrada, F, pesos, useSeg } from "../estilos";

// W50-10 · «La fórmula del sobre en las bodas» · Reel · ESTILO cinética (fondos planos que cambian de golpe,
// tipografía gigante) + el Primo Charly dibujado · sketch de una cuenta mental en un plano.
// H28 (sin lección) + H25 (línea citable «por trauma») + H26 (sin CTA) + H34 (situación de un plano).
// La suma en grande en el centro ES el chiste (corre como cuenta de súper). CIERRE silencio: «De: Charly y familia»
// con los 6 acompañantes detrás, grillos y corte a negro.

export const EXTRA_W5010: Record<string, number> = { hook: 0.1, solito: 0.1, vibora: 0.3, total: 3.6 };

const ORDEN = ["hook", "pista", "barra", "sopa", "centro", "solito", "torna", "vibora", "total"] as const;
type Id = (typeof ORDEN)[number];

// [fondo, tinta, color del +, color del −]
const PAL: Record<Id, [string, string, string, string]> = {
  hook: ["#111111", "#FFFFFF", "#FDE047", "#F87171"],
  pista: ["#2563EB", "#FFFFFF", "#FDE047", "#FECACA"],
  barra: ["#FDE047", "#111111", "#15803D", "#DC2626"],
  sopa: ["#F43F5E", "#FFFFFF", "#FDE047", "#111111"],
  centro: ["#F5F5F4", "#111111", "#15803D", "#DC2626"],
  solito: ["#F5F5F4", "#111111", "#15803D", "#DC2626"],
  torna: ["#7C3AED", "#FFFFFF", "#FDE047", "#FECACA"],
  vibora: ["#111111", "#FFFFFF", "#FDE047", "#F43F5E"],
  total: ["#2563EB", "#FFFFFF", "#FDE047", "#FECACA"],
};

// Lo que suma o resta cada escena y la palabra en la que cae
const DELTA: Partial<Record<Id, { v: number; palabra: string; etiqueta: string }>> = {
  hook: { v: 500, palabra: "quinientos", etiqueta: "BASE" },
  pista: { v: 200, palabra: "más", etiqueta: "JUNTO A LA PISTA" },
  barra: { v: 300, palabra: "más", etiqueta: "BARRA LIBRE" },
  sopa: { v: -100, palabra: "menos", etiqueta: "SOPA FRÍA" },
  centro: { v: -200, palabra: "menos", etiqueta: "ME LLEVO EL CENTRO DE MESA" },
  torna: { v: 300, palabra: "más", etiqueta: "TORNAFIESTA" },
  vibora: { v: -400, palabra: "menos", etiqueta: "LA VÍBORA DE LA MAR" },
};

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]/g, "");

/** Segundo (relativo al inicio de la escena) en que se dice `palabra` en la voz de esa escena. */
const cuando = (voz: Voz, id: string, palabra: string, desde = 0) => {
  const e = voz.escenas.find((x) => x.id === id)!;
  const p = e.palabras.find((w) => norm(w.t) === norm(palabra) && w.inicio >= desde);
  return p ? p.inicio : 0;
};

const SfxF: React.FC<{ src: string; en: number; volumen?: number; dur?: number }> = ({ src, en: s, volumen = 0.4, dur = 2.5 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(s * fps))} layout="none" durationInFrames={Math.round(dur * fps)}>
      <Audio src={staticFile(src)} volume={volumen} />
    </Sequence>
  );
};

/* ---------- Dibujos ---------- */

/** Sobre blanco. `abierto` 1 = solapa arriba, 0 = cerrado. `tiembla` en px. `letrero` = lo que va escrito. */
const Sobre: React.FC<{ x: number; y: number; w?: number; rot?: number; abierto?: number; tiembla?: number; letrero?: React.ReactNode }> = ({
  x,
  y,
  w = 230,
  rot = -6,
  abierto = 1,
  tiembla = 0,
  letrero,
}) => {
  const t = useSeg();
  const h = w * 0.62;
  const dx = Math.sin(t * 47) * tiembla;
  const dy = Math.cos(t * 39) * tiembla * 0.6;
  // solapa: de arriba (abierta, apuntando hacia arriba) a cerrada (apuntando hacia abajo)
  const sol = interpolate(abierto, [0, 1], [h * 0.55, -h * 0.45]);
  return (
    <div style={{ position: "absolute", left: x - w / 2 + dx, top: y - h / 2 + dy, width: w, height: h, rotate: `${rot}deg` }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible", filter: "drop-shadow(6px 8px 0 rgba(0,0,0,0.25))" }}>
        <rect x={0} y={0} width={w} height={h} rx={10} fill="#FFFFFF" stroke="#111" strokeWidth={4} />
        <path d={`M0 ${h} L${w / 2} ${h * 0.5} L${w} ${h}`} fill="none" stroke="#CBD5E1" strokeWidth={3} />
        <path d={`M0 0 L${w / 2} ${sol} L${w} 0 Z`} fill="#F1F5F9" stroke="#111" strokeWidth={4} strokeLinejoin="round" />
        {/* sello de corazón */}
        <circle cx={w / 2} cy={Math.max(h * 0.1, sol * 0.9)} r={w * 0.055} fill="#E11D48" />
      </svg>
      {letrero ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.56, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, color: "#1E3A8A" }}>{letrero}</div>
      ) : null}
    </div>
  );
};

const Copa: React.FC<{ x: number; y: number; rot: number; color?: string }> = ({ x, y, rot, color = "#FBBF24" }) => (
  <svg width={120} height={200} viewBox="0 0 120 200" style={{ position: "absolute", left: x - 60, top: y - 100, rotate: `${rot}deg`, overflow: "visible" }}>
    <path d="M20 10 L100 10 L86 90 Q60 110 34 90 Z" fill={color} stroke="#111" strokeWidth={5} strokeLinejoin="round" />
    <path d="M24 30 L96 30" stroke="#FFF" strokeWidth={6} opacity={0.6} />
    <rect x={55} y={100} width={10} height={70} fill="#111" />
    <ellipse cx={60} cy={176} rx={34} ry={9} fill="#111" />
  </svg>
);

const CentroMesa: React.FC<{ x: number; y: number; escala?: number; rot?: number }> = ({ x, y, escala = 1, rot = 0 }) => {
  const t = useSeg();
  return (
    <svg width={220 * escala} height={260 * escala} viewBox="0 0 220 260" style={{ position: "absolute", left: x - 110 * escala, top: y - 130 * escala, rotate: `${rot}deg`, overflow: "visible" }}>
      {[
        [60, 70, "#F43F5E"],
        [110, 40, "#FBBF24"],
        [160, 70, "#EC4899"],
        [85, 30, "#FFFFFF"],
        [140, 25, "#F43F5E"],
      ].map(([cx, cy, c], i) => (
        <g key={i} transform={`rotate(${Math.sin(t * 3 + i) * 6} ${cx} ${cy})`}>
          <line x1={110} y1={150} x2={cx as number} y2={(cy as number) + 10} stroke="#15803D" strokeWidth={6} />
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={(cx as number) + Math.cos((a * Math.PI) / 180) * 16} cy={(cy as number) + Math.sin((a * Math.PI) / 180) * 16} r={13} fill={c as string} stroke="#111" strokeWidth={3} />
          ))}
          <circle cx={cx as number} cy={cy as number} r={9} fill="#FDE047" stroke="#111" strokeWidth={3} />
        </g>
      ))}
      <path d="M60 140 L160 140 L146 250 L74 250 Z" fill="#60A5FA" stroke="#111" strokeWidth={5} strokeLinejoin="round" />
      <path d="M72 160 L90 160" stroke="#FFF" strokeWidth={6} opacity={0.7} />
    </svg>
  );
};

const Plato: React.FC<{ x: number; y: number; tipo: "sopa" | "chilaquiles" }> = ({ x, y, tipo }) => {
  const t = useSeg();
  return (
    <div style={{ position: "absolute", left: x - 150, top: y - 90, width: 300, height: 180 }}>
      <svg width={300} height={180} viewBox="0 0 300 180" style={{ overflow: "visible" }}>
        <ellipse cx={150} cy={150} rx={150} ry={26} fill="#E2E8F0" stroke="#111" strokeWidth={4} />
        {tipo === "sopa" ? (
          <>
            <path d="M30 70 Q150 210 270 70 Z" fill="#FFFFFF" stroke="#111" strokeWidth={5} />
            <ellipse cx={150} cy={72} rx={120} ry={18} fill="#F97316" stroke="#111" strokeWidth={4} />
            {/* cubitos de hielo flotando */}
            {[0, 1, 2].map((i) => (
              <rect key={i} x={95 + i * 40} y={56 + Math.sin(t * 3 + i) * 4} width={26} height={22} rx={5} fill="#BAE6FD" stroke="#0369A1" strokeWidth={3} transform={`rotate(${i * 15 - 10} ${108 + i * 40} 67)`} />
            ))}
          </>
        ) : (
          <>
            {Array.from({ length: 11 }).map((_, i) => (
              <path key={i} d={`M${40 + i * 21} ${110 - (i % 3) * 14} l28 -6 l-10 28 Z`} fill="#FACC15" stroke="#111" strokeWidth={3} />
            ))}
            <ellipse cx={150} cy={118} rx={110} ry={30} fill="#16A34A" opacity={0.85} stroke="#111" strokeWidth={3} />
            <ellipse cx={150} cy={96} rx={38} ry={22} fill="#FFFFFF" stroke="#111" strokeWidth={3} />
            <circle cx={150} cy={96} r={13} fill="#F59E0B" />
          </>
        )}
      </svg>
      {tipo === "sopa" ? (
        <svg width={300} height={180} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <Cara x={150} y={112} escala={0.42} gesto="triste" semilla={2} />
        </svg>
      ) : null}
    </div>
  );
};

/** Pista de baile de cuadros que se encienden. */
const PistaBaile: React.FC = () => {
  const t = useSeg();
  const c = ["#FDE047", "#F43F5E", "#22D3EE", "#A3E635"];
  return (
    <svg width={1080} height={260} style={{ position: "absolute", left: 0, top: 1270 }}>
      {Array.from({ length: 2 }).map((_, r) =>
        Array.from({ length: 8 }).map((__, i) => {
          const on = (Math.floor(t * 6) + i + r * 3) % 4;
          return <rect key={`${r}-${i}`} x={i * 135} y={r * 90 + 40} width={133} height={88} fill={c[on]} opacity={0.75} />;
        }),
      )}
    </svg>
  );
};

/** La víbora de la mar: una fila de muñequitos que serpentea por detrás. */
const Vibora: React.FC<{ desde: number }> = ({ desde }) => {
  const t = useSeg();
  const colores = ["#F43F5E", "#FBBF24", "#22D3EE", "#A78BFA", "#F97316", "#34D399"];
  const k = interpolate(t, [desde, desde + 0.6], [0, 1], clamp);
  return (
    <>
      {colores.map((c, i) => {
        const x = ((t * 420 + i * 150) % 1500) - 210;
        const y = 1235 + Math.sin(t * 5 + i * 0.9) * 35;
        return (
          <div key={i} style={{ opacity: k }}>
            <Personaje x={x} y={y} escala={0.75} color={c} expresion="feliz" pose="brazos-arriba" mirar="der" anda semilla={i + 7} />
          </div>
        );
      })}
    </>
  );
};

const Reloj: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const t = useSeg();
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        fontFamily: F.anton,
        fontSize: 64,
        color: "#FDE047",
        background: "#111",
        padding: "4px 22px",
        borderRadius: 14,
        rotate: "6deg",
        opacity: Math.floor(t * 2) % 2 === 0 ? 1 : 0.55,
      }}
    >
      3:00 A.M.
    </div>
  );
};

/* ---------- Capa fija: fondo, la suma y el Primo ---------- */

const escenaEn = (inicios: Inicios, t: number): Id => {
  let act: Id = "hook";
  for (const id of ORDEN) if (t * 30 >= inicios[id].escena) act = id;
  return act;
};

const Suma: React.FC<{ voz: Voz; inicios: Inicios }> = ({ voz, inicios }) => {
  const t = useSeg();
  const eventos = ORDEN.filter((id) => DELTA[id]).map((id) => ({ id, ...DELTA[id]!, t: en(inicios, id, cuando(voz, id, DELTA[id]!.palabra)) }));
  let antes = 0;
  let valor = 0;
  let ultimo: (typeof eventos)[number] | null = null;
  for (const e of eventos) {
    if (t >= e.t) {
      antes = valor;
      valor += e.v;
      ultimo = e;
    }
  }
  const id = escenaEn(inicios, t);
  const [bg, tinta, mas, menos] = PAL[id];
  const k = ultimo ? interpolate(t, [ultimo.t, ultimo.t + 0.4], [0, 1], clamp) : 1;
  const mostrado = Math.round(antes + (valor - antes) * k);
  const golpe = ultimo ? Math.max(0, 1 - (t - ultimo.t) / 0.35) : 0;
  const color = ultimo && golpe > 0 ? (ultimo.v > 0 ? mas : menos) : tinta;
  const fin = t >= inicios.total.escena / 30;
  const cierre = en(inicios, "total", 1.5);
  if (!ultimo) {
    // antes de «quinientos»: la incógnita tiembla donde irá la suma
    return (
      <div style={{ position: "absolute", left: 90, right: 120, top: 560, textAlign: "center" }}>
        <div style={{ fontFamily: F.anton, fontSize: 54, color: tinta, opacity: 0.75, letterSpacing: 4 }}>EN EL SOBRE</div>
        <div style={{ fontFamily: F.anton, fontSize: 260, lineHeight: 1, color: "#FDE047", translate: `${Math.sin(t * 50) * 5}px 0px`, textShadow: "8px 8px 0 rgba(0,0,0,0.28)" }}>$ ¿?</div>
      </div>
    );
  }
  const fuera = interpolate(t, [cierre, cierre + 0.3], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 90, right: 120, top: 560, textAlign: "center", opacity: fuera, background: bg === "x" ? undefined : undefined }}>
      <div style={{ fontFamily: F.anton, fontSize: 54, color: tinta, opacity: 0.75, letterSpacing: 4 }}>{fin ? "TOTAL" : "EN EL SOBRE"}</div>
      <div
        style={{
          fontFamily: F.anton,
          fontSize: fin ? 300 : 260,
          lineHeight: 1,
          color: fin ? "#FDE047" : color,
          scale: String(1 + golpe * 0.18),
          textShadow: "8px 8px 0 rgba(0,0,0,0.28)",
        }}
      >
        {pesos(mostrado)}
      </div>
    </div>
  );
};

const PRIMO: Record<Id, { expresion: Expresion; pose: Pose; mirar?: "izq" | "der" | "frente" }> = {
  hook: { expresion: "pensativo", pose: "senala", mirar: "der" },
  pista: { expresion: "feliz", pose: "senala" },
  barra: { expresion: "feliz", pose: "brazos-arriba" },
  sopa: { expresion: "enfadado", pose: "senala", mirar: "izq" },
  centro: { expresion: "sorpresa", pose: "abraza" },
  solito: { expresion: "pensativo", pose: "abraza", mirar: "izq" },
  torna: { expresion: "feliz", pose: "brazos-arriba" },
  vibora: { expresion: "preocupado", pose: "encoge" },
  total: { expresion: "neutral", pose: "senala" },
};

const Fijo: React.FC<{ voz: Voz; inicios: Inicios }> = ({ voz, inicios }) => {
  const t = useSeg();
  const id = escenaEn(inicios, t);
  const [bg] = PAL[id];
  const cierre = en(inicios, "total", 1.5);
  const enCierre = t >= cierre;
  const st = PRIMO[id];
  // el Primo se escabulle con el centro de mesa en «solito»
  const tSol = t - en(inicios, "solito");
  const dxSol = id === "solito" ? interpolate(tSol, [0.6, 2.4], [0, -150], clamp) : 0;
  const temblor = id === "vibora" ? Math.sin(t * 70) * 6 : 0;
  // el sobre se cierra en «total»
  const tTot = t - en(inicios, "total");
  const abierto = id === "total" ? interpolate(tTot, [0.1, 0.8], [1, 0], clamp) : 1;
  const llevaCentro = id === "centro" || id === "solito";
  return (
    <AbsoluteFill style={{ background: bg }}>
      {!enCierre ? (
        <>
          <Suma voz={voz} inicios={inicios} />
          <div style={{ position: "absolute", inset: 0, translate: `${dxSol + temblor}px 0px` }}>
            <Personaje x={540} y={1440} escala={1.55} color="#22C55E" expresion={st.expresion} pose={st.pose} mirar={st.mirar ?? "frente"} accesorio="corbata" colorAccesorio="#E11D48" semilla={3} />
            {!llevaCentro ? (
              <Sobre x={655} y={1150} w={200} rot={-14} abierto={abierto} tiembla={id === "hook" ? 3.5 : id === "vibora" ? 6 : 1} />
            ) : null}
          </div>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

/* ---------- Escenas ---------- */

/** Rótulo de arriba: «+$200» gigante y su motivo. */
const Linea: React.FC<{ id: Id; voz: Voz; titulo?: string; motivo?: string; motivoEn?: number; tiembla?: boolean }> = ({ id, voz, titulo, motivo, motivoEn = 0, tiembla = false }) => {
  const t = useSeg();
  const d = DELTA[id];
  const [, tinta, mas, menos] = PAL[id];
  const tD = d ? cuando(voz, id, d.palabra) + 0.1 : 0; // la escena empieza a hablar 0,1 s después (ENTRADA_VOZ)
  const kM = entrada(t, motivoEn, 0.3);
  const kD = entrada(t, tD, 0.25);
  const tr = tiembla ? Math.sin(t * 55) * 7 : 0;
  return (
    <div style={{ position: "absolute", left: 90, right: 120, top: 250, textAlign: "center" }}>
      {titulo ? (
        <div style={{ fontFamily: F.anton, fontSize: 78, color: tinta, lineHeight: 1.05, opacity: kM, scale: String(0.7 + 0.3 * kM) }}>{titulo}</div>
      ) : null}
      {d && id !== "hook" ? (
        <div style={{ fontFamily: F.anton, fontSize: 150, lineHeight: 1, color: d.v > 0 ? mas : menos, opacity: kD, scale: String(1.6 - 0.6 * kD), rotate: `${d.v > 0 ? -4 : 4}deg`, textShadow: "6px 6px 0 rgba(0,0,0,0.25)" }}>
          {d.v > 0 ? "+" : "−"}
          {pesos(Math.abs(d.v))}
        </div>
      ) : null}
      {motivo ? (
        <div style={{ fontFamily: F.anton, fontSize: motivo.length > 18 ? 62 : 80, color: tinta, lineHeight: 1.05, opacity: kM, translate: `${tr}px 0px`, marginTop: 6 }}>{motivo}</div>
      ) : null}
    </div>
  );
};

const crearEscenas = (voz: Voz): DefEscena[] => [
  {
    id: "hook",
    render: () => <Linea id="hook" voz={voz} titulo="LA FÓRMULA DEL SOBRE" motivo="EN LAS BODAS" motivoEn={-1} />,
  },
  {
    id: "pista",
    render: () => (
      <>
        <PistaBaile />
        <Linea id="pista" voz={voz} motivo="JUNTO A LA PISTA" />
        <SfxF src="sfx/caja-registradora.mp3" en={cuando(voz, "pista", "más") + 0.1} volumen={0.45} />
      </>
    ),
  },
  {
    id: "barra",
    render: () => {
      const tM = cuando(voz, "barra", "más") + 0.1;
      return (
        <>
          <Linea id="barra" voz={voz} motivo="BARRA LIBRE" />
          <Choque tM={tM} />
          <SfxF src="sfx/caja-registradora.mp3" en={tM} volumen={0.45} />
        </>
      );
    },
  },
  {
    id: "sopa",
    render: () => (
      <>
        <Linea id="sopa" voz={voz} motivo="SOPA FRÍA" />
        <Plato x={260} y={1180} tipo="sopa" />
        <SfxF src="sfx/resta.mp3" en={cuando(voz, "sopa", "menos") + 0.1} volumen={0.35} />
      </>
    ),
  },
  {
    id: "centro",
    render: () => {
      const t0 = 0.3;
      return (
        <>
          <Linea id="centro" voz={voz} motivo="ME TOCÓ EL CENTRO DE MESA" />
          <CentroCae desde={t0} />
          <SfxF src="sfx/resta.mp3" en={cuando(voz, "centro", "menos") + 0.1} volumen={0.35} />
        </>
      );
    },
  },
  {
    id: "solito",
    render: () => <Solito />,
  },
  {
    id: "torna",
    render: () => {
      const tM = cuando(voz, "torna", "más") + 0.1;
      return (
        <>
          <Linea id="torna" voz={voz} motivo="¡TORNAFIESTA!" />
          <Plato x={270} y={1200} tipo="chilaquiles" />
          <Reloj x={700} y={980} />
          <SfxF src="sfx/extra/cumbia.wav" en={0.1} volumen={0.22} />
          <SfxF src="sfx/caja-registradora.mp3" en={tM} volumen={0.45} />
        </>
      );
    },
  },
  {
    id: "vibora",
    render: () => {
      const tP = cuando(voz, "vibora", "por") + 0.1;
      return (
        <>
          <Vibora desde={0.2} />
          <Linea id="vibora" voz={voz} motivo="LA VÍBORA DE LA MAR" tiembla />
          <PorTrauma en={tP} />
          <SfxF src="sfx/resta.mp3" en={cuando(voz, "vibora", "menos") + 0.1} volumen={0.35} />
        </>
      );
    },
  },
  {
    id: "total",
    render: ({ voz: ev }) => <Cierre hablaHasta={ev.segundos + 0.1} />,
  },
];

const Choque: React.FC<{ tM: number }> = ({ tM }) => {
  const t = useSeg();
  const k = interpolate(t, [tM - 0.35, tM], [0, 1], clamp);
  const reb = t > tM ? Math.sin((t - tM) * 14) * Math.exp(-(t - tM) * 4) * 12 : 0;
  return (
    <>
      <Copa x={220 + k * 120 - reb} y={1110} rot={20 - k * 30} />
      <Copa x={860 - k * 120 + reb} y={1110} rot={-20 + k * 30} color="#FDE68A" />
      {t > tM && t < tM + 0.5 ? (
        <div style={{ position: "absolute", left: 470, top: 960, fontFamily: F.anton, fontSize: 90, color: "#111", rotate: "-8deg", scale: String(1 + (t - tM)) }}>¡CLINK!</div>
      ) : null}
    </>
  );
};

const CentroCae: React.FC<{ desde: number }> = ({ desde }) => {
  const t = useSeg();
  const k = interpolate(t, [desde, desde + 0.5], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  return <CentroMesa x={540} y={-200 + k * 1360} escala={1.05} rot={(1 - k) * 25} />;
};

const Solito: React.FC = () => {
  const t = useSeg();
  const dx = interpolate(t, [0.6, 2.4], [0, -150], clamp);
  const k = entrada(t, 0.1, 0.3);
  return (
    <>
      <CentroMesa x={540 + dx} y={1160} escala={1.05} rot={-6} />
      <div style={{ position: "absolute", left: 90, right: 120, top: 280, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: 96, color: "#111", opacity: k, rotate: "-3deg" }}>
        …bueno,
        <br />
        me lo tocó
        <br />
        <span style={{ background: "#FDE047", padding: "0 18px" }}>a mí solito</span>
      </div>
    </>
  );
};

const PorTrauma: React.FC<{ en: number }> = ({ en: s }) => {
  const t = useSeg();
  if (t < s) return null;
  const k = entrada(t, s, 0.2);
  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        right: 120,
        top: 860,
        textAlign: "center",
        fontFamily: F.anton,
        fontSize: 150,
        color: "#F43F5E",
        background: "#FFFFFF",
        padding: "6px 0",
        rotate: `${-6 + Math.sin(t * 60) * 1.5}deg`,
        scale: String(1.5 - 0.5 * k),
        boxShadow: "10px 10px 0 rgba(0,0,0,0.35)",
      }}
    >
      POR TRAUMA
    </div>
  );
};

/** Cierre en silencio: el Primo escribe «De: Charly y familia» y detrás saludan sus 6 acompañantes. Corte a negro. */
const Cierre: React.FC<{ hablaHasta: number }> = ({ hablaHasta }) => {
  const t = useSeg();
  const c0 = 1.5; // segundo (de la escena) en que empieza el cierre; coincide con `cierre` de la capa fija
  if (t < c0) return null;
  const tt = t - c0;
  const texto = "De: Charly y familia";
  const n = Math.floor(interpolate(tt, [0.35, 1.5], [0, texto.length], clamp));
  const negro = tt > 3.05;
  const fam = ["#F43F5E", "#FBBF24", "#22D3EE", "#A78BFA", "#F97316", "#38BDF8"];
  const kS = entrada(t, c0, 0.3);
  void hablaHasta;
  return (
    <AbsoluteFill style={{ background: negro ? "#000" : "#F7F3EA" }}>
      {!negro ? (
        <>
          {fam.map((c, i) => {
            const x = 150 + i * 156;
            const aparece = 1.6 + i * 0.12;
            return (
              <div key={i} style={{ opacity: tt > aparece ? 1 : 0 }}>
                <Personaje x={x} y={1000 + (i % 2) * 30} escala={0.95} color={c} expresion="feliz" pose="saluda" semilla={i + 11} entra="abajo" delay={c0 + aparece} />
              </div>
            );
          })}
          <AbsoluteFill style={{ scale: String(0.6 + 0.4 * kS) }}>
            <Sobre x={540} y={1180} w={620} rot={-4} abierto={0} letrero={<span style={{ fontSize: 76 }}>{texto.slice(0, n)}</span>} />
          </AbsoluteFill>
          <SfxF src="sfx/extra/grillos.wav" en={c0 + 1.7} volumen={0.45} />
        </>
      ) : (
        <Aviso y={900} />
      )}
    </AbsoluteFill>
  );
};

export const W5010: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={crearEscenas(voz)}
      extra={EXTRA_W5010}
      subtitulos="ninguno"
      pista="sunlight.mp3"
      fondoFijo={({ inicios }) => <Fijo voz={voz} inicios={inicios} />}
    />
  ) : null;
