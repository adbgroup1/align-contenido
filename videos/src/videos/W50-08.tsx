import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { DefEscena, Montaje, PropsVoz, Sfx, useSpring } from "../kit";
import {
  Aviso,
  BarraBusqueda,
  BUSCA,
  Cara,
  clamp,
  F,
  FragmentoDestacado,
  Gesto,
  MamaMexicana,
  PantallaBuscador,
  ResultadoBuscador,
  ResultadosBorrosos,
  Sugerencias,
  useSeg,
} from "../estilos";

// W50-08 · «El tomate verde subió 39 % en una quincena (y no fue lo único)» · Reel · Lista numerada en estilo
// `buscador` (construido hoy con la ficha 8 de ESTILOS.md) · CIERRE guardar (lo dice la Mamá, sin tarjeta).
// ESCALAR «4 fugas» (lista numerada + guardar) + H17 (noticia de México con cifra).
// Datos: INEGI, INPC 1.ª quincena de noviembre de 2026, variación frente a la quincena anterior: tomate verde
// +39,31 %, jitomate +28,95 %, electricidad +20,74 % (fin del subsidio de verano). Redondeo: 39, 29 y 21 %.

export const EXTRA_W5008: Record<string, number> = { hook: 0.2, dato: 0.3, foco: 0.2, salsa: 0.3, remate: 1.6 };

const CONSULTA = "por qué el tomate verde cuesta más que";

/* ---------- el reparto ---------- */
const TomateVerde: React.FC<{ x: number; y: number; escala?: number; gesto?: Gesto; habla?: boolean; lentes?: number; brillo?: boolean }> = ({ x, y, escala = 1, gesto = "malvada", habla = false, lentes = 1, brillo = false }) => {
  const t = useSeg();
  const w = 300;
  return (
    <div style={{ position: "absolute", left: x - (w * escala) / 2, top: y - (w * escala) / 2, width: w * escala, height: w * escala }}>
      <svg width={w * escala} height={w * escala} viewBox="0 0 300 300" style={{ overflow: "visible", filter: "drop-shadow(0 14px 20px rgba(0,0,0,0.3))" }}>
        {/* cáscara de papel */}
        <path d="M150 40 Q60 30 40 130 Q90 70 150 70 Q210 70 260 130 Q240 30 150 40 Z" fill="#D9E7A6" stroke="#4D5B1E" strokeWidth={5} />
        <circle cx={150} cy={170} r={112} fill="#65A30D" stroke="#1A2E05" strokeWidth={7} />
        <ellipse cx={110} cy={120} rx={34} ry={18} fill="#fff" opacity={0.3} transform="rotate(-30 110 120)" />
        <path d="M150 58 L150 30 Q156 14 170 12" stroke="#4D5B1E" strokeWidth={9} fill="none" strokeLinecap="round" />
        {brillo
          ? [0, 1, 2].map((k) => {
              const p = (t * 1.5 + k / 3) % 1;
              const a = k * 2.1;
              return <path key={k} d="M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5 Z" fill="#FDE68A" transform={`translate(${150 + Math.cos(a) * 150} ${160 + Math.sin(a) * 130}) scale(${Math.sin(p * Math.PI)})`} />;
            })
          : null}
      </svg>
      <Cara x={150 * escala} y={180 * escala} escala={0.9 * escala} gesto={gesto} habla={habla} semilla={3} />
      {/* lentes oscuros: 0 = en la frente, 1 = puestos */}
      <svg width={w * escala} height={w * escala} viewBox="0 0 300 300" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <g transform={`translate(0 ${-50 * (1 - lentes)})`}>
          <path d="M82 150 H218" stroke="#111" strokeWidth={8} />
          <rect x={78} y={142} width={64} height={42} rx={14} fill="#0F172A" />
          <rect x={158} y={142} width={64} height={42} rx={14} fill="#0F172A" />
          <path d="M90 152 L110 152" stroke="#fff" strokeWidth={4} opacity={0.5} strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

const Jitomate: React.FC<{ x: number; y: number; escala?: number; gesto?: Gesto }> = ({ x, y, escala = 1, gesto = "sorpresa" }) => (
  <div style={{ position: "absolute", left: x - 100 * escala, top: y - 100 * escala, width: 200 * escala, height: 200 * escala }}>
    <svg width={200 * escala} height={200 * escala} viewBox="0 0 200 200" style={{ overflow: "visible" }}>
      <ellipse cx={100} cy={112} rx={84} ry={74} fill="#DC2626" stroke="#450A0A" strokeWidth={6} />
      <path d="M100 44 L82 24 L96 40 L70 40 L94 50 L80 66 L100 54 L120 66 L106 50 L130 40 L104 40 L118 24 Z" fill="#16A34A" stroke="#14532D" strokeWidth={4} strokeLinejoin="round" />
      <ellipse cx={66} cy={90} rx={18} ry={10} fill="#fff" opacity={0.3} transform="rotate(-30 66 90)" />
    </svg>
    <Cara x={100 * escala} y={120 * escala} escala={0.6 * escala} gesto={gesto} semilla={5} />
  </div>
);

const Foco: React.FC<{ x: number; y: number; escala?: number; gesto?: Gesto; habla?: boolean; manos?: boolean }> = ({ x, y, escala = 1, gesto = "triste", habla = false, manos = false }) => {
  const t = useSeg();
  const parpadeo = 0.75 + 0.25 * Math.abs(Math.sin(t * 7));
  return (
    <div style={{ position: "absolute", left: x - 100 * escala, top: y - 130 * escala, width: 200 * escala, height: 260 * escala }}>
      <svg width={200 * escala} height={260 * escala} viewBox="0 0 200 260" style={{ overflow: "visible" }}>
        <circle cx={100} cy={96} r={120} fill="#FDE68A" opacity={0.18 * parpadeo} />
        <path d="M100 10 Q178 10 178 92 Q178 140 136 170 L136 196 H64 L64 170 Q22 140 22 92 Q22 10 100 10 Z" fill="#FDE047" stroke="#713F12" strokeWidth={6} opacity={parpadeo} />
        <rect x={62} y={196} width={76} height={50} rx={8} fill="#9CA3AF" stroke="#374151" strokeWidth={5} />
        <path d="M62 212 H138 M62 228 H138" stroke="#374151" strokeWidth={4} />
        {manos ? (
          <>
            <path d="M24 110 L-30 70" stroke="#713F12" strokeWidth={10} strokeLinecap="round" />
            <path d="M176 110 L230 70" stroke="#713F12" strokeWidth={10} strokeLinecap="round" />
            <circle cx={-34} cy={66} r={14} fill="#FDE047" stroke="#713F12" strokeWidth={4} />
            <circle cx={234} cy={66} r={14} fill="#FDE047" stroke="#713F12" strokeWidth={4} />
          </>
        ) : null}
      </svg>
      <Cara x={100 * escala} y={100 * escala} escala={0.62 * escala} gesto={gesto} habla={habla} semilla={8} />
    </div>
  );
};

/** La Mamá con su cuchara de palo (en alto cuando se indigna). */
const Mama: React.FC<{ x?: number; y?: number; escala?: number; gesto?: Gesto; habla?: boolean; cuchara?: number }> = ({ x = 830, y = 1240, escala = 0.78, gesto = "enojo", habla = false, cuchara = 1 }) => {
  const t = useSeg();
  const ang = -20 - 30 * cuchara + 8 * Math.sin(t * 6) * cuchara;
  return (
    <>
      <MamaMexicana x={x} y={y} escala={escala} gesto={gesto} habla={habla} />
      <svg width={300} height={300} viewBox="-150 -150 300 300" style={{ position: "absolute", left: x - 230, top: y - 260, overflow: "visible" }}>
        <g transform={`rotate(${ang} 40 80)`}>
          <rect x={30} y={-60} width={18} height={150} rx={9} fill="#B45309" stroke="#451A03" strokeWidth={4} />
          <ellipse cx={39} cy={-80} rx={30} ry={40} fill="#D97706" stroke="#451A03" strokeWidth={5} />
        </g>
      </svg>
    </>
  );
};

const Cifra: React.FC<{ texto: string; color: string; en: number; x: number; y: number; tam?: number; rot?: number }> = ({ texto, color, en: enS, x, y, tam = 120, rot = -6 }) => {
  const k = useSpring(enS, 9, 0.6);
  const t = useSeg();
  if (t < enS) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, fontFamily: F.anton, fontSize: tam, color, rotate: `${rot}deg`, scale: String(0.3 + 0.7 * k), textShadow: "0 6px 0 #111, 0 10px 24px rgba(0,0,0,0.35)", whiteSpace: "nowrap" }}>
      {texto}
    </div>
  );
};

/* ---------- escenas ---------- */
const Hook: React.FC = () => {
  const t = useSeg();
  return (
    <PantallaBuscador pestana="por qué el tomate…">
      <BarraBusqueda pasos={[{ en: 0, texto: "por qué el ", cps: 400 }, { en: 0.45, texto: "tomate verde cuesta más que", cps: 13 }]} y={330} />
      <Sugerencias
        lista={[
          { texto: `${CONSULTA}… la carne`, en: 2.35, tecleado: CONSULTA.length },
          { texto: `${CONSULTA}… mi dignidad`, en: 2.75, tecleado: CONSULTA.length, remate: true },
        ]}
        y={490}
        elegir={{ indice: 1, en: 3.25 }}
        tam={40}
      />
      <ResultadosBorrosos y={900} />
      <Mama gesto="enojo" habla={t < 3.2} cuchara={interpolate(t, [0, 0.3], [0.5, 1], clamp)} />
    </PantallaBuscador>
  );
};

const RESULTADOS_Y = [500, 730, 960];

const Resultado1: React.FC<{ en: number; foco?: boolean }> = ({ en: enS }) => (
  <ResultadoBuscador
    titulo={<>1. Tomate verde: <span style={{ color: "#DC2626" }}>+39 %</span></>}
    texto="en una quincena · INEGI, 1.ª quincena nov 2026"
    en={enS}
    y={RESULTADOS_Y[0]}
    destaca
  >
    <TomateVerde x={100} y={70} escala={0.55} gesto="malvada" />
  </ResultadoBuscador>
);

const Dato: React.FC = () => {
  const t = useSeg();
  return (
    <PantallaBuscador pestana="tomate verde precio">
      <BarraBusqueda pasos={[{ en: -1, texto: "tomate verde precio", cps: 400 }]} y={330} sonido={false} foco={false} />
      <Resultado1 en={0.15} />
      <Cifra texto="+39 %" color="#DC2626" en={1.0} x={140} y={760} tam={210} />
      <div style={{ position: "absolute", left: 150, top: 1010, fontFamily: F.anton, fontSize: 70, color: BUSCA.texto, opacity: interpolate(t, [2.0, 2.2], [0, 1], clamp) }}>EN UNA QUINCENA</div>
      <Mama gesto="enojo" habla={t < 3.4} cuchara={1} />
      <Sfx s="impacto" volumen={0.45} en={1.0} />
    </PantallaBuscador>
  );
};

const Tomate: React.FC = () => {
  const t = useSeg();
  const z = useSpring(0, 12, 0.6);
  const lentes = interpolate(t, [0.4, 0.9], [0, 1], clamp);
  const tacha = interpolate(t, [3.2, 3.5], [0, 1], clamp);
  return (
    <PantallaBuscador pestana="tomate verde precio">
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, #FEF9C3, #FFFFFF 60%)` }} />
      <TomateVerde x={540} y={780} escala={1.5 + 0.1 * z} gesto={t > 2.3 ? "enojo" : "coqueta"} habla={t < 3.8} lentes={lentes} brillo />
      <div style={{ position: "absolute", top: 340, left: 0, right: 0, textAlign: "center", fontFamily: F.anton, fontSize: 110, color: "#4D7C0F", letterSpacing: 6, opacity: interpolate(t, [0.8, 1.0], [0, 1], clamp) }}>✨ PREMIUM ✨</div>
      {/* «tomatillo», tachado */}
      <div style={{ position: "absolute", top: 1080, left: 0, right: 0, textAlign: "center", opacity: interpolate(t, [2.4, 2.6], [0, 1], clamp) }}>
        <span style={{ position: "relative", display: "inline-block", fontFamily: F.marker, fontSize: 96, color: BUSCA.texto }}>
          tomatillo
          <span style={{ position: "absolute", left: -10, right: -10, top: "52%", height: 14, background: "#DC2626", borderRadius: 7, transformOrigin: "left", scale: `${tacha} 1`, rotate: "-4deg" }} />
        </span>
      </div>
      <Sfx s="ding" volumen={0.35} en={0.9} />
      <Sfx s="swoosh" volumen={0.3} en={3.2} />
    </PantallaBuscador>
  );
};

const Lista: React.FC = () => {
  const t = useSeg();
  return (
    <PantallaBuscador pestana="qué subió de precio">
      <BarraBusqueda pasos={[{ en: -1, texto: "qué más subió de precio", cps: 400 }]} y={330} sonido={false} foco={false} />
      <Resultado1 en={-1} />
      <ResultadoBuscador titulo={<>2. Jitomate: <span style={{ color: "#DC2626" }}>+29 %</span></>} texto="en una quincena · INEGI" en={0.05} y={RESULTADOS_Y[1]} destaca={t < 3.7}>
        <Jitomate x={100} y={70} escala={0.75} gesto={t < 3.7 ? "sorpresa" : "triste"} />
      </ResultadoBuscador>
      <ResultadoBuscador titulo={<>3. Luz: <span style={{ color: "#DC2626" }}>+21 %</span></>} texto="se acabó el subsidio de verano · INEGI" en={3.7} y={RESULTADOS_Y[2]} destaca>
        <Foco x={100} y={70} escala={0.55} gesto="triste" />
      </ResultadoBuscador>
      <Cifra texto="+29 %" color="#DC2626" en={1.6} x={560} y={690} tam={90} rot={6} />
      <Cifra texto="+21 %" color="#DC2626" en={5.3} x={560} y={920} tam={90} rot={6} />
      <Mama gesto="triste" habla={t < 6.0} cuchara={0.3} />
      <Sfx s="pop" volumen={0.35} en={1.6} />
      <Sfx s="pop" volumen={0.35} en={5.3} />
    </PantallaBuscador>
  );
};

const FocoHabla: React.FC = () => {
  const t = useSeg();
  const sol = interpolate(t, [1.2, 2.4], [0, 1], clamp);
  return (
    <PantallaBuscador pestana="qué subió de precio">
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #FEF9C3, #FFFFFF 65%)" }} />
      {/* el sol del verano se va */}
      <div style={{ position: "absolute", left: 140 + 640 * sol, top: 360 - 120 * sol, fontSize: 150, opacity: 1 - sol * 0.8, rotate: `${sol * 90}deg` }}>☀️</div>
      <div style={{ position: "absolute", left: 120, top: 560, fontFamily: F.marker, fontSize: 56, color: "#B45309", rotate: "-5deg", opacity: interpolate(t, [1.3, 1.5], [0, 1], clamp) }}>adiós, verano 👋</div>
      <Foco x={540} y={950} escala={1.9} gesto={t < 1.2 ? "enojo" : "triste"} habla={t < 2.5} manos />
      <div style={{ position: "absolute", top: 1210, left: 0, right: 0, textAlign: "center", fontFamily: F.anton, fontSize: 80, color: BUSCA.texto }}>¡A MÍ NO ME VEAN! 💡</div>
      <Sfx s="swoosh" volumen={0.3} en={1.2} />
    </PantallaBuscador>
  );
};

/** El molcajete de salsa verde se vuelve una gráfica que sube. */
const Salsa: React.FC = () => {
  const t = useSeg();
  const g = interpolate(t, [1.9, 3.4], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  const pts = [
    [190, 1060], [320, 1000], [430, 1030], [560, 880], [680, 900], [820, 640],
  ];
  const largo = 1200;
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  return (
    <PantallaBuscador pestana="salsa verde receta">
      <BarraBusqueda pasos={[{ en: 0, texto: "salsa verde receta", cps: 20 }]} y={330} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {/* molcajete */}
        <g opacity={1 - g * 0.6}>
          <path d="M300 1060 Q540 1260 780 1060 Z" fill="#57534E" stroke="#1C1917" strokeWidth={8} />
          <ellipse cx={540} cy={1060} rx={240} ry={46} fill="#65A30D" stroke="#1C1917" strokeWidth={8} />
          <path d="M380 1170 L360 1230 M700 1170 L720 1230 M540 1200 V1250" stroke="#1C1917" strokeWidth={16} strokeLinecap="round" />
        </g>
        {/* la gráfica que sube */}
        <path d={d} fill="none" stroke="#16A34A" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={largo} strokeDashoffset={largo * (1 - g)} />
        {g > 0.98 ? <path d="M820 640 l-60 10 l40 44 Z" fill="#16A34A" /> : null}
      </svg>
      <div style={{ position: "absolute", top: 520, left: 60, right: 140, textAlign: "center", fontFamily: F.anton, fontSize: 92, color: BUSCA.texto, lineHeight: 1.05, opacity: interpolate(t, [2.6, 2.8], [0, 1], clamp) }}>
        SALSA DE <span style={{ color: "#16A34A" }}>INVERSIÓN</span> 📈
      </div>
      <Sfx s="riser" volumen={0.3} en={1.6} />
      <Sfx s="ding" volumen={0.4} en={3.3} />
    </PantallaBuscador>
  );
};

/** La lista del mercado: tacha «salsa verde» y escribe «salsa de chile seco». */
const Leccion: React.FC = () => {
  const t = useSeg();
  const tacha = interpolate(t, [0.6, 1.0], [0, 1], clamp);
  const letras = Math.floor(interpolate(t, [1.2, 2.4], [0, 19], clamp));
  return (
    <PantallaBuscador pestana="lista del mercado">
      <div style={{ position: "absolute", left: 120, right: 180, top: 360, height: 760, background: "#FFFDF5", border: `3px solid ${BUSCA.borde}`, borderRadius: 20, boxShadow: "0 10px 30px rgba(0,0,0,0.12)", padding: "30px 40px", rotate: "-2deg", backgroundImage: "repeating-linear-gradient(180deg, transparent 0 78px, #BFDBFE 78px 81px)" }}>
        <div style={{ fontFamily: F.marker, fontSize: 60, color: "#1D4ED8" }}>Mercado 🛒</div>
        {["tortillas", "frijol", "salsa verde"].map((w, i) => (
          <div key={w} style={{ position: "relative", fontFamily: F.caveat, fontWeight: 700, fontSize: 70, color: BUSCA.texto, marginTop: 6, display: "inline-block", minWidth: 300 }}>
            · {w}
            {i === 2 ? <span style={{ position: "absolute", left: 30, right: -10, top: "52%", height: 10, background: "#DC2626", borderRadius: 5, transformOrigin: "left", scale: `${tacha} 1` }} /> : null}
          </div>
        ))}
        <div style={{ fontFamily: F.caveat, fontWeight: 700, fontSize: 70, color: "#16A34A", marginTop: 6 }}>· {"salsa de chile seco".slice(0, letras)}</div>
      </div>
      <div style={{ position: "absolute", top: 1160, left: 60, right: 140, textAlign: "center", fontFamily: F.anton, fontSize: 66, color: BUSCA.texto, opacity: interpolate(t, [0.1, 0.3], [0, 1], clamp) }}>
        ANTES DE IR AL MERCADO: <span style={{ color: "#1D4ED8" }}>COMPARA</span>
      </div>
      <Sfx s="swoosh" volumen={0.3} en={0.6} />
    </PantallaBuscador>
  );
};

const Remate: React.FC = () => {
  const t = useSeg();
  const k = useSpring(2.9, 10, 0.6);
  return (
    <PantallaBuscador pestana="salsa sin tomate">
      <BarraBusqueda pasos={[{ en: 0, texto: "salsa sin tomate", cps: 14 }]} y={330} />
      <FragmentoDestacado titulo="RESPUESTA DESTACADA" texto={<>Eso se llama <span style={{ color: "#1D4ED8" }}>agua</span>. 💧</>} fuente="la experiencia de tu mamá" en={1.5} y={500} />
      <ResultadosBorrosos y={830} n={2} />
      <Mama x={300} y={1170} gesto="coqueta" habla={t < 3.7} cuchara={0.2} />
      {/* guardar, dicho por la Mamá */}
      <div style={{ position: "absolute", left: 520, top: 1010, scale: String(0.4 + 0.6 * k), opacity: Math.min(1, k * 2), rotate: "4deg" }}>
        <div style={{ background: BUSCA.acento, color: "#fff", fontFamily: F.anton, fontSize: 64, padding: "10px 30px", borderRadius: 22, boxShadow: "0 12px 30px rgba(29,78,216,0.35)" }}>🔖 GUÁRDALO</div>
        <div style={{ fontFamily: F.caveat, fontWeight: 700, fontSize: 44, color: BUSCA.texto, marginTop: 8, textAlign: "center" }}>para tu próxima ida al mercado</div>
      </div>
      <Aviso y={1490} caja texto="Datos: INEGI, 1.ª quincena nov 2026 (vs. quincena anterior) · Contenido informativo, no es asesoramiento financiero." />
      <Sfx s="ding" volumen={0.35} en={1.5} />
      <Sfx s="click" volumen={0.4} en={2.9} />
    </PantallaBuscador>
  );
};

const ESCENAS: DefEscena[] = [
  { id: "hook", render: () => <Hook /> },
  { id: "dato", render: () => <Dato /> },
  { id: "tomate", render: () => <Tomate /> },
  { id: "lista", render: () => <Lista /> },
  { id: "foco", render: () => <FocoHabla /> },
  { id: "salsa", render: () => <Salsa /> },
  { id: "leccion", render: () => <Leccion /> },
  { id: "remate", render: () => <Remate /> },
];

export const W5008: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? <Montaje videoId={videoId} voz={voz} escenas={ESCENAS} extra={EXTRA_W5008} pista="quiet-courtyard.mp3" nivelMusica={0.6} subtitulos="limpio" subY={470} /> : null;
