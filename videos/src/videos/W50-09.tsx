import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Montaje, PropsVoz, Sfx, useSpring } from "../kit";
import { Aviso, Cara, clamp, ComentarioFijado, F, Gesto, MarcoTelenovela, useSeg, ZoomDrama } from "../estilos";

// W50-09 · «Mismo dólar, dos hermanas» · Reel · ESTILO telenovela A/B con cifra (pantalla partida) · CIERRE comentario.
// ESCALAR Ana y Pablo (dos personajes, una cifra; ahora en pesos) + H27 (inversión con comedia: tipo de cambio como
// concepto) + H7 (comentario de una palabra: «¿Lupe o Fer?») + H22 (personajes de telenovela) + H25 (línea citable
// de la Abuelita). Cifras: ejemplo hipotético (300 USD × 18 = $5,400; × 19 = $5,700), «Ejemplo hipotético» en pantalla.
// Sin marcas: el sombrero de orejas redondas es genérico, sin logo.

export const EXTRA_W5009: Record<string, number> = { hook: 0.2, wow: 0.6, lupe: 0.3, fer: 0.3, abuelita: 1.6 };

const SfxX: React.FC<{ s: string; volumen?: number; en?: number; dur?: number }> = ({ s, volumen = 0.4, en: enS = 0, dur = 2 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(enS * fps))} layout="none" durationInFrames={Math.round(dur * fps)}>
      <Audio src={staticFile(`sfx/extra/${s}.wav`)} volume={volumen} />
    </Sequence>
  );
};

const VERDE = "#22C55E";
const ROJO = "#EF4444";

/* ---------- las hermanas ---------- */
type PropsHermana = { x: number; y: number; escala?: number; gesto?: Gesto; habla?: boolean; quien: "lupe" | "fer"; copa?: number; lagrimas?: boolean; abraza?: boolean; rot?: number };

const Copa: React.FC<{ brinda: number }> = ({ brinda }) => (
  <g transform={`translate(300 300) scale(1.4) rotate(${-10 - 25 * brinda})`}>
    <path d="M-30 -70 Q0 -20 30 -70 Z" fill="#FDE68A" stroke="#111" strokeWidth={5} strokeLinejoin="round" />
    <path d="M-24 -62 Q0 -34 24 -62" fill="#F59E0B" opacity={0.8} />
    <path d="M0 -36 V10 M-20 12 H20" stroke="#111" strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** Sombrero genérico de orejas redondas (sin logo). */
const Orejas: React.FC = () => (
  <g>
    <circle cx={50} cy={20} r={62} fill="#111827" stroke="#111" strokeWidth={6} />
    <circle cx={270} cy={20} r={62} fill="#111827" stroke="#111" strokeWidth={6} />
    <path d="M66 112 Q66 36 160 36 Q254 36 254 112 Z" fill="#111827" stroke="#111" strokeWidth={6} />
    <path d="M62 104 Q160 124 258 104 L258 120 Q160 140 62 120 Z" fill="#F43F5E" stroke="#111" strokeWidth={4} />
  </g>
);

const Hermana: React.FC<PropsHermana> = ({ x, y, escala = 1, gesto = "neutral", habla = false, quien, copa, lagrimas = false, abraza = false, rot = 0 }) => {
  const t = useSeg();
  const lupe = quien === "lupe";
  const vestido = lupe ? "#16A34A" : "#7C3AED";
  const piel = lupe ? "#D89A6A" : "#E8B48A";
  const w = 320;
  const h = 380;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", left: x - (w * escala) / 2, top: y - (h * escala) / 2, width: w * escala, height: h * escala, rotate: `${rot}deg`, overflow: "visible", filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.35))" }}>
      {/* cuerpo */}
      <path d="M60 380 Q60 250 160 240 Q260 250 260 380 Z" fill={vestido} stroke="#111" strokeWidth={7} />
      {lupe ? <path d="M120 250 L160 300 L200 250" fill="none" stroke="#FDE68A" strokeWidth={6} /> : <path d="M110 260 Q160 290 210 260" fill="none" stroke="#C4B5FD" strokeWidth={8} />}
      {/* pelo de atrás */}
      {lupe ? <path d="M58 150 Q40 260 90 270 L230 270 Q280 260 262 150 Z" fill="#2B170E" stroke="#111" strokeWidth={6} /> : <circle cx={160} cy={46} r={38} fill="#5B341C" stroke="#111" strokeWidth={6} />}
      {/* cabeza */}
      <circle cx={160} cy={150} r={98} fill={piel} stroke="#111" strokeWidth={7} />
      {lupe ? <path d="M62 140 Q80 50 160 52 Q240 50 258 140 Q220 96 160 92 Q100 96 62 140 Z" fill="#2B170E" /> : <path d="M64 130 Q90 56 160 54 Q230 56 256 130 Q210 90 160 94 Q110 90 64 130 Z" fill="#5B341C" />}
      {/* aretes de Lupe (de fiesta) */}
      {lupe ? (
        <>
          <circle cx={62} cy={186} r={14} fill="#FBBF24" stroke="#111" strokeWidth={4} />
          <circle cx={258} cy={186} r={14} fill="#FBBF24" stroke="#111" strokeWidth={4} />
        </>
      ) : null}
      <Cara x={160} y={150} escala={0.85} gesto={gesto} habla={habla} pestanas semilla={lupe ? 2 : 7} />
      {lagrimas
        ? [0, 1, 2, 3].map((k) => {
            const p = (t * 1.6 + k * 0.25) % 1;
            const lado = k % 2 ? 1 : -1;
            return <path key={k} d={`M${160 + lado * 44} ${170 + p * 140} q-9 15 0 24 q9 -9 0 -24 Z`} fill="#93C5FD" opacity={1 - p} />;
          })
        : null}
      {!lupe ? (
        <g transform={abraza ? "translate(30 250) scale(0.75)" : "translate(0 0)"}>
          <Orejas />
        </g>
      ) : null}
      {abraza ? (
        <>
          <path d="M70 330 Q110 290 150 300" stroke={piel} strokeWidth={30} strokeLinecap="round" fill="none" />
          <path d="M250 330 Q210 290 170 300" stroke={piel} strokeWidth={30} strokeLinecap="round" fill="none" />
        </>
      ) : null}
      {copa !== undefined ? <Copa brinda={copa} /> : null}
    </svg>
  );
};

/* ---------- la Abuelita en su mecedora, tejiendo ---------- */
const Abuelita: React.FC<{ x: number; y: number; escala?: number; habla?: boolean; gesto?: Gesto }> = ({ x, y, escala = 1, habla = false, gesto = "feliz" }) => {
  const t = useSeg();
  const mece = Math.sin(t * 2.2) * 4;
  const aguja = Math.sin(t * 9) * 8;
  const w = 380;
  const h = 460;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", left: x - (w * escala) / 2, top: y - (h * escala) / 2, width: w * escala, height: h * escala, rotate: `${mece}deg`, transformOrigin: "50% 100%", overflow: "visible", filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.35))" }}>
      {/* mecedora */}
      <path d="M40 440 Q190 480 340 440" stroke="#7C4A21" strokeWidth={16} fill="none" strokeLinecap="round" />
      <rect x={70} y={120} width={240} height={250} rx={30} fill="#9A5B2A" stroke="#3A2214" strokeWidth={7} />
      <path d="M80 380 V440 M300 380 V440" stroke="#7C4A21" strokeWidth={14} />
      {/* cuerpo con rebozo */}
      <path d="M90 420 Q90 270 190 260 Q290 270 290 420 Z" fill="#475569" stroke="#111" strokeWidth={7} />
      <path d="M92 300 Q190 360 288 300 L292 340 Q190 400 88 340 Z" fill="#BE185D" stroke="#111" strokeWidth={5} />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <path key={k} d={`M${110 + k * 34} 340 v26`} stroke="#FDE68A" strokeWidth={4} />
      ))}
      {/* chongo gris */}
      <circle cx={190} cy={64} r={36} fill="#CBD5E1" stroke="#111" strokeWidth={6} />
      <circle cx={190} cy={170} r={92} fill="#C68B5E" stroke="#111" strokeWidth={7} />
      <path d="M100 160 Q116 84 190 80 Q264 84 280 160 Q240 116 190 114 Q140 116 100 160 Z" fill="#CBD5E1" />
      <Cara x={190} y={172} escala={0.8} gesto={gesto} habla={habla} semilla={9} />
      {/* lentes redondos */}
      <circle cx={162} cy={160} r={24} fill="none" stroke="#111" strokeWidth={4} />
      <circle cx={218} cy={160} r={24} fill="none" stroke="#111" strokeWidth={4} />
      <path d="M186 160 H194" stroke="#111" strokeWidth={4} />
      {/* tejido y agujas */}
      <rect x={140} y={330} width={100} height={60} rx={12} fill="#F472B6" stroke="#111" strokeWidth={4} />
      <path d={`M150 330 L${120 + aguja} 280`} stroke="#E5E7EB" strokeWidth={6} strokeLinecap="round" />
      <path d={`M230 330 L${260 - aguja} 280`} stroke="#E5E7EB" strokeWidth={6} strokeLinecap="round" />
      <circle cx={300} cy={420} r={24} fill="#F472B6" stroke="#111" strokeWidth={4} />
    </svg>
  );
};

/* ---------- decorados ---------- */
const Lado: React.FC<{ lado: "izq" | "der"; tono: string; children?: React.ReactNode }> = ({ lado, tono, children }) => (
  <div style={{ position: "absolute", top: 0, bottom: 0, left: lado === "izq" ? 0 : 540, width: 540, overflow: "hidden", background: `radial-gradient(circle at 50% 45%, ${tono}, #0B0618 85%)` }}>
    <div style={{ position: "absolute", inset: 0, left: lado === "izq" ? 0 : -540, width: 1080 }}>{children}</div>
  </div>
);

const Partida: React.FC<{ izq: React.ReactNode; der: React.ReactNode; tonoIzq?: string; tonoDer?: string }> = ({ izq, der, tonoIzq = "#15803D", tonoDer = "#4C1D95" }) => (
  <AbsoluteFill>
    <Lado lado="izq" tono={tonoIzq}>{izq}</Lado>
    <Lado lado="der" tono={tonoDer}>{der}</Lado>
    <div style={{ position: "absolute", left: 534, top: 0, bottom: 0, width: 12, background: "linear-gradient(180deg,#FDE68A,#B45309)", boxShadow: "0 0 30px rgba(253,230,138,0.6)" }} />
  </AbsoluteFill>
);

const Nombre: React.FC<{ texto: string; x: number; color: string }> = ({ texto, x, color }) => (
  <div style={{ position: "absolute", top: 1190, left: x - 200, width: 400, textAlign: "center", fontFamily: F.playfair, fontWeight: 900, fontSize: 62, color, textShadow: "0 4px 14px #000", letterSpacing: 3 }}>{texto}</div>
);

const Cifra: React.FC<{ x: number; y: number; arriba: string; abajo: string; color: string; en?: number; tam?: number }> = ({ x, y, arriba, abajo, color, en: enS = 0, tam = 64 }) => {
  const k = useSpring(enS, 11, 0.6);
  return (
    <div style={{ position: "absolute", left: x - 230, top: y, width: 460, textAlign: "center", scale: String(0.4 + 0.6 * k), opacity: Math.min(1, k * 2) }}>
      <div style={{ fontFamily: F.roboto, fontWeight: 800, fontSize: 34, color: "#fff", letterSpacing: 2, textShadow: "0 2px 8px #000" }}>{arriba}</div>
      <div style={{ fontFamily: F.anton, fontSize: tam, color, lineHeight: 1.05, textShadow: "0 4px 16px #000" }}>{abajo}</div>
    </div>
  );
};

const Hipotetico: React.FC<{ y?: number }> = ({ y = 1120 }) => (
  <div style={{ position: "absolute", top: y, left: 0, right: 0, textAlign: "center" }}>
    <span style={{ fontFamily: F.roboto, fontWeight: 700, fontSize: 30, color: "#111", background: "#FDE68A", padding: "6px 18px", borderRadius: 999 }}>Ejemplo hipotético</span>
  </div>
);

/* ---------- escenas ---------- */
const Hook: React.FC = () => {
  const t = useSeg();
  const k = useSpring(0, 12, 0.5);
  const brinda = interpolate(t, [3.3, 3.6], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Partida
        izq={<Hermana quien="lupe" x={270} y={860} escala={1.25} gesto={t > 3.2 ? "feliz" : "coqueta"} copa={brinda} />}
        der={<Hermana quien="fer" x={810} y={860} escala={1.25} gesto={t > 1.9 ? "llora" : "sorpresa"} lagrimas={t > 1.9} />}
      />
      <div style={{ position: "absolute", top: 230, left: 80, right: 120, textAlign: "center", scale: String(0.8 + 0.2 * k) }}>
        <div style={{ fontFamily: F.playfair, fontWeight: 900, fontSize: 104, lineHeight: 1, background: "linear-gradient(180deg,#FDE68A,#B45309)", WebkitBackgroundClip: "text", color: "transparent", filter: "drop-shadow(0 6px 14px #000)" }}>
          SUBIÓ EL DÓLAR
        </div>
        <div style={{ fontFamily: F.anton, fontSize: 130, color: VERDE, lineHeight: 1, translate: `0px ${-20 * Math.abs(Math.sin(t * 4))}px`, textShadow: "0 6px 18px #000" }}>💵 ▲</div>
      </div>
      <Nombre texto="LUPE" x={270} color="#86EFAC" />
      <Nombre texto="FER" x={810} color="#C4B5FD" />
      <Chispas en={3.4} x={270} y={700} />
      <SfxX s="acorde" volumen={0.45} en={0} />
      <Sfx s="pop" volumen={0.35} en={3.4} />
    </AbsoluteFill>
  );
};

const Sobre: React.FC<{ en: number }> = ({ en: enS }) => {
  const t = useSeg();
  const p = interpolate(t, [enS, enS + 0.9], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const x = interpolate(p, [0, 1], [-160, 230]);
  const y = 520 + 220 * p - 160 * Math.sin(p * Math.PI);
  return (
    <div style={{ position: "absolute", left: x, top: y, rotate: `${-30 + 30 * p}deg`, fontSize: 110 }}>
      <svg width={180} height={120} viewBox="0 0 180 120">
        <rect x={4} y={14} width={172} height={102} rx={10} fill="#FEF3C7" stroke="#111" strokeWidth={5} />
        <path d="M4 18 L90 72 L176 18" fill="none" stroke="#111" strokeWidth={5} />
        <rect x={40} y={-4} width={100} height={46} rx={6} fill="#86EFAC" stroke="#14532D" strokeWidth={4} />
        <text x={90} y={30} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={28} fill="#14532D">USD</text>
      </svg>
    </div>
  );
};

const EstadoCuenta: React.FC<{ en: number }> = ({ en: enS }) => {
  const t = useSeg();
  const p = interpolate(t, [enS, enS + 0.45], [0, 1], { ...clamp, easing: (x) => x * x });
  return (
    <div style={{ position: "absolute", left: 650, top: -300 + 900 * p, width: 280, rotate: `${8 - 14 * p}deg`, background: "#fff", borderTop: `10px solid ${ROJO}`, padding: "14px 18px", fontFamily: "monospace", fontWeight: 700, fontSize: 24, color: "#111", boxShadow: "0 14px 30px rgba(0,0,0,0.5)" }}>
      ESTADO DE CUENTA
      <div style={{ fontSize: 22, marginTop: 8 }}>Viaje ✈️ .......</div>
      <div style={{ fontSize: 40, color: ROJO, marginTop: 4 }}>USD 300</div>
    </div>
  );
};

const Planteo: React.FC = () => {
  const t = useSeg();
  return (
    <AbsoluteFill>
      <Partida
        izq={<Hermana quien="lupe" x={270} y={900} escala={1.15} gesto={t > 1.3 ? "feliz" : "neutral"} />}
        der={<Hermana quien="fer" x={810} y={900} escala={1.15} gesto={t > 3.6 ? "sorpresa" : "neutral"} />}
      />
      <Sobre en={0.3} />
      <EstadoCuenta en={3.1} />
      <Cifra x={270} y={280} arriba="LUPE RECIBE" abajo="USD 300" color="#86EFAC" en={0.9} tam={96} />
      <Cifra x={810} y={280} arriba="FER DEBE" abajo="USD 300" color="#FCA5A5" en={3.6} tam={96} />
      <Nombre texto="LUPE" x={270} color="#86EFAC" />
      <Nombre texto="FER" x={810} color="#C4B5FD" />
      <Sfx s="swoosh" volumen={0.3} en={0.3} />
      <Sfx s="pop" volumen={0.35} en={1.2} />
      <Sfx s="impacto" volumen={0.4} en={3.55} />
    </AbsoluteFill>
  );
};

/** La báscula entre las dos: equilibrada con 18, se inclina con 19. Zoom triple con acorde. */
const Bascula: React.FC<{ incl: number }> = ({ incl }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    <path d="M540 1180 L470 1260 H610 Z" fill="#B45309" stroke="#111" strokeWidth={6} />
    <rect x={530} y={760} width={20} height={430} fill="#D97706" stroke="#111" strokeWidth={4} />
    <g transform={`rotate(${-14 * incl} 540 760)`}>
      <rect x={200} y={748} width={680} height={24} rx={12} fill="#FBBF24" stroke="#111" strokeWidth={5} />
      <path d="M240 772 L200 900 M240 772 L280 900 M840 772 L800 900 M840 772 L880 900" stroke="#111" strokeWidth={4} />
      <path d="M170 900 Q240 960 310 900 Z" fill="#FDE68A" stroke="#111" strokeWidth={5} />
      <path d="M770 900 Q840 960 910 900 Z" fill="#FDE68A" stroke="#111" strokeWidth={5} />
      <text x={240} y={890} textAnchor="middle" fontSize={70}>💵</text>
      <text x={840} y={890} textAnchor="middle" fontSize={70}>🧾</text>
    </g>
    <circle cx={540} cy={760} r={22} fill="#FDE68A" stroke="#111" strokeWidth={5} />
  </svg>
);

const Wow: React.FC = () => {
  const t = useSeg();
  const incl = interpolate(t, [2.5, 3.0], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const cambia = t >= 2.4;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #7E22CE, #1E0B3A 75%)" }}>
      <ZoomDrama en={2.45} x={540} y={520} sonido={false}>
        <Bascula incl={incl} />
        <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center" }}>
          <div style={{ fontFamily: F.roboto, fontWeight: 800, fontSize: 40, color: "#E9D5FF", letterSpacing: 3 }}>1 DÓLAR =</div>
          <div style={{ fontFamily: F.anton, fontSize: 210, lineHeight: 1, color: cambia ? "#FDE68A" : "#fff", textShadow: "0 8px 24px #000" }}>
            {cambia ? "$19" : "$18"}
          </div>
        </div>
      </ZoomDrama>
      <Hipotetico y={1150} />
      <Sfx s="riser" volumen={0.3} en={0.9} />
      <SfxX s="acorde" volumen={0.5} en={2.45} />
      <Sfx s="impacto" volumen={0.4} en={2.45} />
    </AbsoluteFill>
  );
};

const Confeti: React.FC = () => {
  const t = useSeg();
  return (
    <>
      {Array.from({ length: 36 }).map((_, i) => {
        const x = (i * 97) % 540;
        const y = ((t * (260 + (i % 5) * 60) + i * 53) % 1300) + 150;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 18, height: 28, background: ["#FDE68A", "#F472B6", "#86EFAC", "#93C5FD"][i % 4], rotate: `${t * 300 + i * 40}deg`, borderRadius: 4 }} />;
      })}
    </>
  );
};

const Lupe: React.FC = () => {
  const t = useSeg();
  return (
    <AbsoluteFill>
      <Partida
        izq={
          <>
            <Confeti />
            <Hermana quien="lupe" x={270} y={880} escala={1.35} gesto="feliz" habla={t < 4.3} copa={Math.abs(Math.sin(t * 3))} />
          </>
        }
        der={<Hermana quien="fer" x={810} y={940} escala={0.9} gesto="triste" />}
        tonoDer="#1E1B4B"
      />
      <Cifra x={270} y={270} arriba="LUPE" abajo="$5,400 → $5,700" color="#86EFAC" en={0.9} tam={62} />
      <Cifra x={270} y={420} arriba="" abajo="+$300 🥂" color={VERDE} en={1.9} tam={92} />
      <Hipotetico y={1110} />
      <Nombre texto="LUPE" x={270} color="#86EFAC" />
      <Sfx s="ding" volumen={0.4} en={1.9} />
    </AbsoluteFill>
  );
};

const Fer: React.FC = () => {
  const t = useSeg();
  return (
    <AbsoluteFill>
      <Partida
        izq={<Hermana quien="lupe" x={270} y={940} escala={0.9} gesto="sorpresa" copa={0} />}
        der={
          <div style={{ position: "absolute", inset: 0, transformOrigin: "810px 900px", scale: String(1 + 0.12 * interpolate(t, [2.8, 2.9], [0, 1], clamp) + 0.1 * interpolate(t, [3.2, 3.3], [0, 1], clamp)) }}>
            <Hermana quien="fer" x={810} y={880} escala={1.3} gesto="llora" habla={t < 5.4} lagrimas abraza={t > 2.7} />
          </div>
        }
        tonoIzq="#14532D"
      />
      <Cifra x={810} y={270} arriba="FER" abajo="$5,400 → $5,700" color="#FCA5A5" en={0.8} tam={62} />
      <Cifra x={810} y={420} arriba="" abajo="−$300 😭" color={ROJO} en={1.5} tam={92} />
      <Hipotetico y={1110} />
      <Nombre texto="FER" x={810} color="#C4B5FD" />
      <SfxX s="acorde" volumen={0.4} en={2.8} />
      <Sfx s="pop" volumen={0.3} en={1.5} />
    </AbsoluteFill>
  );
};

const Leccion: React.FC = () => {
  const t = useSeg();
  const k = useSpring(0.2, 12, 0.6);
  const fl = interpolate(t, [1.2, 1.7], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Partida
        izq={<Hermana quien="lupe" x={270} y={900} escala={1.05} gesto="feliz" />}
        der={<Hermana quien="fer" x={810} y={900} escala={1.05} gesto="triste" lagrimas />}
        tonoIzq="#14532D"
        tonoDer="#3B0764"
      />
      <div style={{ position: "absolute", top: 260, left: 90, right: 120, textAlign: "center", scale: String(0.6 + 0.4 * k) }}>
        <div style={{ display: "inline-block", background: "rgba(0,0,0,0.78)", border: "4px solid #FDE68A", borderRadius: 22, padding: "16px 26px" }}>
          <div style={{ fontFamily: F.anton, fontSize: 66, color: "#fff", lineHeight: 1.1 }}>
            GANAS EN <span style={{ color: "#86EFAC" }}>PESOS</span>
          </div>
          <div style={{ fontFamily: F.anton, fontSize: 66, color: "#fff", lineHeight: 1.1, opacity: interpolate(t, [1.2, 1.4], [0, 1], clamp) }}>
            GASTAS EN <span style={{ color: "#FCA5A5" }}>DÓLARES</span>
          </div>
          <div style={{ fontFamily: F.anton, fontSize: 96, color: "#FDE68A", lineHeight: 1.1, opacity: interpolate(t, [2.45, 2.6], [0, 1], clamp) }}>= 😭</div>
        </div>
      </div>
      {/* flechas en espejo */}
      <div style={{ position: "absolute", left: 200, top: 1080, fontFamily: F.anton, fontSize: 90, color: VERDE, opacity: fl, translate: `0px ${-30 * fl}px` }}>▲</div>
      <div style={{ position: "absolute", left: 790, top: 1080, fontFamily: F.anton, fontSize: 90, color: ROJO, opacity: fl, translate: `0px ${30 * fl}px` }}>▼</div>
      <Sfx s="swoosh" volumen={0.3} en={1.2} />
      <Sfx s="impacto" volumen={0.35} en={2.5} />
    </AbsoluteFill>
  );
};

const Abuela: React.FC = () => {
  const t = useSeg();
  const entra = useSpring(0, 12, 0.7);
  return (
    <AbsoluteFill>
      <Partida
        izq={<Hermana quien="lupe" x={170} y={1010} escala={0.8} gesto={t > 4.9 ? "sorpresa" : "feliz"} copa={0} />}
        der={<Hermana quien="fer" x={910} y={1010} escala={0.8} gesto={t > 4.9 ? "sorpresa" : "llora"} />}
        tonoIzq="#14532D"
        tonoDer="#3B0764"
      />
      <div style={{ position: "absolute", left: 340, top: 520, width: 400, height: 760, borderRadius: 200, background: "radial-gradient(circle, rgba(253,230,138,0.35), rgba(253,230,138,0) 70%)" }} />
      <div style={{ position: "absolute", inset: 0, translate: `0px ${(1 - entra) * 500}px` }}>
        <Abuelita x={540} y={860} escala={1.2} habla={t < 4.4 || (t > 4.9 && t < 6.2)} gesto={t > 4.9 ? "coqueta" : "feliz"} />
      </div>
      {/* las tres monedas: pesos, pesos, pesos */}
      {["COBRO", "GASTO", "SUFRO"].map((w, i) => {
        const s = [0.24, 1.52, 2.98][i];
        const k = interpolate(t, [s, s + 0.25], [0, 1], clamp);
        return (
          <div key={w} style={{ position: "absolute", top: 280, left: 100 + i * 290, width: 260, textAlign: "center", opacity: t > 4.8 ? 0 : k, scale: String(0.5 + 0.5 * k) }}>
            <div style={{ fontFamily: F.roboto, fontWeight: 800, fontSize: 34, color: "#fff", letterSpacing: 2, textShadow: "0 2px 8px #000" }}>{w}</div>
            <div style={{ fontFamily: F.anton, fontSize: 76, color: i === 2 ? "#FCA5A5" : "#FDE68A", lineHeight: 1, textShadow: "0 4px 12px #000" }}>EN PESOS</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", top: 290, left: 80, right: 120, textAlign: "center", opacity: interpolate(t, [4.85, 5.05], [0, 1], clamp) }}>
        <div style={{ fontFamily: F.playfair, fontWeight: 900, fontSize: 96, lineHeight: 1.05, color: "#FDE68A", textShadow: "0 6px 18px #000" }}>
          ¿ERES <span style={{ color: "#86EFAC" }}>LUPE</span> O <span style={{ color: "#C4B5FD" }}>FER</span>? 👇
        </div>
      </div>
      <ComentarioFijado texto="¿Eres Lupe o Fer? 👇 Una palabra." en={6.3} y={1170} />
      <Aviso y={1490} caja texto="Ejemplo hipotético · Contenido informativo, no es asesoramiento financiero." />
      {[0.24, 1.52, 2.98].map((s) => (
        <Sfx key={s} s="pop" volumen={0.3} en={s} />
      ))}
      <Sfx s="ding" volumen={0.35} en={4.9} />
    </AbsoluteFill>
  );
};

const ESCENAS: DefEscena[] = [
  { id: "hook", render: () => <Hook /> },
  { id: "planteo", render: () => <Planteo /> },
  { id: "wow", render: () => <Wow /> },
  { id: "lupe", render: () => <Lupe /> },
  { id: "fer", render: () => <Fer /> },
  { id: "leccion", render: () => <Leccion /> },
  { id: "abuelita", render: () => <Abuela /> },
];

export const W5009: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje videoId={videoId} voz={voz} escenas={ESCENAS} extra={EXTRA_W5009} pista="piano-strings-light.mp3" subtitulos="limpio" subY={470} capa={() => <MarcoTelenovela tono="#3B0764" />} />
  ) : null;
