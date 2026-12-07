import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { COLORS } from "../brand";
import { Bocadillo, DefEscena, Inicios, Escena, Expresion, Montaje, Personaje, Pose, PropsVoz, Sfx, SUELO_Y, useSpring } from "../kit";
import { Aviso, Chat, clamp, Cochinito, en, F, FT, MsgChat, useSeg } from "../estilos";
import { Buho, Mazo, Sala } from "./W49-04";

// W50-07 · «Tribunal de los Gastos · Caso 4: el tío que siempre supo» · Reel · ESCALAR juicio (W49-04, escala.json):
// misma sala, misma Fiscal Búho, mismo juez cochinito con peluca (W50-01), misma pista (lay-back).
// Las pruebas son el chat del grupo de la familia (estilo chat) proyectado en la pared de la sala.
// H30 (juicio en serie) + H25 (línea citable «siempre el día después») + H27 (inversión con comedia) + H26 (sin CTA).
// CIERRE remate («Se le condena a decir “yo sabía”… solo antes») con grillos. Sin cifras.

export const EXTRA_W5007: Record<string, number> = { hook: 0.3, pruebaA: 0.3, antes: 0.9, actas: 0.7, invirtio: 0.5, despues: 0.5, sentencia: 2.2 };

const SfxX: React.FC<{ s: string; volumen?: number; en?: number; dur?: number }> = ({ s, volumen = 0.4, en: enS = 0, dur = 1.5 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(enS * fps))} layout="none" durationInFrames={Math.round(dur * fps)}>
      <Audio src={staticFile(`sfx/extra/${s}.wav`)} volume={volumen} />
    </Sequence>
  );
};

/* ---------- Tío Beto: bigote, chamarra de piel y lentes de sol en la frente ---------- */
const Tio: React.FC<{ x?: number; expresion?: Expresion; pose?: Pose; sudor?: boolean; salto?: number; lentes?: number; escala?: number; boca?: number }> = ({
  x = 250,
  expresion = "feliz",
  pose = "quieto",
  sudor = false,
  salto,
  lentes = 0,
  escala = 1.4,
  boca,
}) => {
  const t = useSeg();
  const e = escala;
  const caja = { left: x - 100 * e, top: SUELO_Y - 260 * e, width: 200 * e, height: 260 * e };
  const yL = 64 + 48 * lentes; // 0 = en la frente, 1 = en los ojos
  return (
    <>
      <Personaje x={x} y={SUELO_Y} escala={e} color="#F4A261" expresion={expresion} pose={pose} mirar="der" bigote salto={salto} semilla={4} />
      <svg style={{ position: "absolute", ...caja, overflow: "visible" }} viewBox="0 0 200 260">
        {/* chamarra de piel */}
        <path d="M38 158 Q100 144 162 158 L166 224 Q100 236 34 224 Z" fill="#3B2415" stroke={COLORS.navy} strokeWidth={4} strokeLinejoin="round" />
        <path d="M70 152 L100 196 L130 152" fill="#5C3A22" stroke={COLORS.navy} strokeWidth={3} strokeLinejoin="round" />
        <path d="M100 196 V230" stroke="#C9A227" strokeWidth={4} />
        <path d="M52 170 Q60 200 50 220 M148 170 Q140 200 150 220" stroke="#5C3A22" strokeWidth={4} fill="none" />
        <ellipse cx={70} cy={176} rx={14} ry={6} fill="#fff" opacity={0.12} />
        {/* boca abierta sin palabras (sentencia) */}
        {boca !== undefined ? <ellipse cx={100} cy={160} rx={14} ry={4 + 14 * boca} fill="#1E1B16" /> : null}
        {/* lentes de sol */}
        <g transform={`translate(0 ${yL})`}>
          <rect x={56} y={-14} width={40} height={28} rx={12} fill="#0F172A" stroke="#111" strokeWidth={3} />
          <rect x={104} y={-14} width={40} height={28} rx={12} fill="#0F172A" stroke="#111" strokeWidth={3} />
          <path d="M96 -4 H104" stroke="#111" strokeWidth={4} />
          <path d="M62 -8 L74 -8" stroke="#fff" strokeWidth={3} opacity={0.5} strokeLinecap="round" />
          <path d="M110 -8 L122 -8" stroke="#fff" strokeWidth={3} opacity={0.5} strokeLinecap="round" />
        </g>
        {sudor
          ? [0, 1, 2].map((k) => {
              const p = (t * 1.3 + k * 0.33) % 1;
              return <path key={k} d={`M${146 + (k % 2) * 16} ${50 + p * 70} q-7 12 0 18 q7 -6 0 -18 Z`} fill="#BFDBFE" opacity={1 - p} />;
            })
          : null}
      </svg>
    </>
  );
};

/* ---------- el juez: el Cochinito con peluca (el de W50-01), detrás del estrado ---------- */
const Juez: React.FC<{ gesto?: React.ComponentProps<typeof Cochinito>["gesto"]; rojo?: number; asoma?: number }> = ({ gesto = "neutral", rojo = 0, asoma = 0 }) => {
  const e = 0.6;
  const cx = 540;
  const cy = 600 - 40 * asoma;
  return (
    <>
      <svg width={420 * e} height={360 * e} viewBox="0 0 420 360" style={{ position: "absolute", left: cx - 210 * e, top: cy - 180 * e, overflow: "visible" }}>
        {[
          [40, 150], [30, 200], [36, 250], [60, 100], [100, 60], [150, 36], [210, 28], [270, 36], [320, 60], [360, 100], [390, 150], [384, 200], [390, 250],
        ].map(([px, py], i) => (
          <circle key={i} cx={px} cy={py} r={34} fill="#F8FAFC" stroke="#111" strokeWidth={6} />
        ))}
      </svg>
      <Cochinito x={cx} y={cy} escala={e} gesto={gesto} />
      {rojo > 0 ? (
        <div style={{ position: "absolute", left: cx - 130, top: cy - 70, width: 260, height: 160, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(239,68,68,0.75), rgba(239,68,68,0) 70%)", opacity: rojo, mixBlendMode: "multiply" }} />
      ) : null}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect x={190} y={700} width={700} height={330} rx={16} fill="#6B3E24" stroke="#3A2214" strokeWidth={6} />
        <rect x={170} y={680} width={740} height={40} rx={12} fill={COLORS.chocoLight} stroke="#3A2214" strokeWidth={6} />
        {[0, 1, 2].map((k) => (
          <rect key={k} x={230 + k * 220} y={750} width={180} height={240} rx={10} fill="none" stroke="#3A2214" strokeOpacity={0.5} strokeWidth={5} />
        ))}
        <path d="M540 800 L560 820 L540 840 L520 820 Z" fill={COLORS.gold} opacity={0.7} />
      </svg>
    </>
  );
};

type PropsTio = React.ComponentProps<typeof Tio>;
const SalaCompleta: React.FC<{ tio?: PropsTio; buho?: { expresion?: Expresion; pose?: Pose }; juez?: React.ComponentProps<typeof Juez> }> = ({ tio = {}, buho = {}, juez = {} }) => (
  <>
    <Sala />
    <Juez {...juez} />
    <Tio {...tio} />
    <Buho x={840} escala={1.3} mirar="izq" expresion={buho.expresion ?? "pensativo"} pose={buho.pose ?? "quieto"} />
  </>
);

/* ---------- el chat de la familia (las pruebas) ---------- */
const MIEMBROS = {
  "Tío Beto": { color: "#C2410C", avatar: "😎" },
  Mamá: { color: "#7C3AED", avatar: "🌻" },
  "Tía Chuy": { color: "#DB2777", avatar: "💅" },
  Juez: { color: "#B91C1C", avatar: "🐷" },
};
const BASE_CHAT = 1215;

// mensajes anteriores (ya estaban en el grupo)
const PREVIOS: MsgChat[] = [
  { de: "Mamá", en: -9, texto: "Buenos días familia 🌻🙏", hora: "7:02" },
  { de: "Tía Chuy", en: -8, texto: "¿Y el aguinaldo cuándo cae? 👀", hora: "8:15" },
];
const ritmoMsgs = (o: number): MsgChat[] => [
  { de: "Mamá", en: o + 0.0, tipo: "sistema", texto: "MARTES" },
  { de: "Tío Beto", en: o + 1.0, texto: "Ya ven, yo sabía 😎", nota: "📈 la bolsa subió… el lunes", hora: "9:14", escribe: 0.6, reaccion: { emoji: "🙄", en: o + 2.2 } },
  { de: "Mamá", en: o + 2.9, tipo: "sistema", texto: "JUEVES" },
  { de: "Tío Beto", en: o + 4.15, texto: "Se los dije 😏", nota: "📈 subió… el miércoles", hora: "11:40", escribe: 0.6 },
  { de: "Mamá", en: o + 5.6, tipo: "sistema", texto: "LUNES" },
  { de: "Tío Beto", en: o + 6.95, texto: "YO SABÍA", nota: "📈 subió… el viernes", hora: "8:03", escribe: 0.6, reaccion: { emoji: "😒", en: o + 7.6 } },
];

const Etiqueta: React.FC<{ texto: string; color?: string; rot?: number }> = ({ texto, color = COLORS.red, rot = -3 }) => {
  const k = useSpring(0.05, 11, 0.5);
  return (
    <div style={{ position: "absolute", top: 390, left: 0, right: 0, textAlign: "center", zIndex: 5 }}>
      <span style={{ display: "inline-block", background: color, color: "#fff", fontFamily: F.anton, fontSize: 58, padding: "4px 28px", borderRadius: 14, rotate: `${rot}deg`, scale: String(0.6 + 0.4 * k), boxShadow: "0 10px 24px rgba(0,0,0,0.35)" }}>{texto}</span>
    </div>
  );
};

/* ---------- escenas ---------- */
const Hook: React.FC = () => {
  const k = useSpring(0, 11, 0.6);
  return (
    <Escena sinEntrada sacudidas={[0.05]}>
      <SalaCompleta tio={{ expresion: "feliz", pose: "senala", salto: 0.15 }} buho={{ expresion: "enfadado" }} juez={{ gesto: "sorpresa" }} />
      <Mazo x={330} y={690} golpe={0.05} escala={0.75} />
      <Bocadillo texto="¡YO SABÍA! ☝️" x={300} y={540} ancho={440} size={66} colaX={-90} />
      <div style={{ position: "absolute", top: 268, left: 90, right: 120, textAlign: "center", scale: String(0.75 + 0.25 * k) }}>
        <div style={{ display: "inline-block", background: COLORS.red, color: "#fff", fontFamily: F.anton, fontSize: 96, padding: "0 30px", borderRadius: 16, rotate: "-2deg", boxShadow: "0 12px 30px rgba(0,0,0,0.4)" }}>CASO 4</div>
        <div style={{ marginTop: 6, fontFamily: F.anton, fontSize: 66, color: "#fff", lineHeight: 1.05, textShadow: "0 6px 20px rgba(0,0,0,0.8)" }}>
          EL TÍO QUE <span style={{ color: COLORS.gold }}>SIEMPRE SUPO</span>
        </div>
      </div>
      <Sfx s="impacto" volumen={0.55} en={0} />
    </Escena>
  );
};

/** La Fiscal enciende el proyector: el chat aparece en la pared y la cámara entra en él. */
const PruebaA: React.FC = () => {
  const t = useSeg();
  const luz = interpolate(t, [0.1, 0.5], [0, 1], clamp);
  const z = interpolate(t, [2.1, 3.1], [1, 2.05], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  return (
    <Escena sonidoEntrada="swoosh">
      <AbsoluteFill style={{ scale: String(z), transformOrigin: "540px 640px" }}>
        <SalaCompleta tio={{ expresion: "preocupado" }} buho={{ pose: "senala", expresion: "feliz" }} juez={{ gesto: "neutral" }} />
        {/* haz del proyector */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.35 * luz }}>
          <path d="M800 1060 L290 300 L790 300 Z" fill="#FEF3C7" />
        </svg>
        {/* pantalla en la pared con el chat */}
        <div style={{ position: "absolute", left: 290, top: 250, width: 500, height: 780, background: "#000", borderRadius: 14, border: "8px solid #E5E7EB", overflow: "hidden", opacity: luz, boxShadow: "0 0 60px rgba(254,243,199,0.45)" }}>
          <div style={{ width: 1080, height: 1920, scale: String(500 / 1080), transformOrigin: "0 0", marginTop: -170 }}>
            <Chat titulo="Familia 💕" info="Tú, Mamá, Tía Chuy, Tío Beto y 12 más" miembros={MIEMBROS} mensajes={PREVIOS} base={BASE_CHAT} sonido={false} />
          </div>
        </div>
      </AbsoluteFill>
      <Etiqueta texto="PRUEBA A · «Familia 💕»" color={COLORS.choco} />
      <SfxX s="plano" volumen={0.35} en={0.1} />
    </Escena>
  );
};

const Ritmo: React.FC = () => (
  <Escena sonidoEntrada={null}>
    <Chat titulo="Familia 💕" info="Tú, Mamá, Tía Chuy, Tío Beto y 12 más" miembros={MIEMBROS} mensajes={[...PREVIOS, ...ritmoMsgs(0)]} base={BASE_CHAT} tope={380} />
    <Etiqueta texto="PRUEBA A" color={COLORS.choco} rot={-2} />
  </Escena>
);

/** Scroll hacia arriba: el mensaje de ANTES de que subiera. Lupa y zoom. */
const Antes: React.FC = () => {
  const t = useSeg();
  const lupa = useSpring(0.9, 10, 0.6);
  const z = interpolate(t, [1.5, 1.9], [1, 1.35], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const previosViejos: MsgChat[] = [
    { de: "Mamá", en: -9, tipo: "sistema", texto: "HACE 3 MESES" },
    { de: "Tía Chuy", en: -8, texto: "Feliz cumple, Beto 🎂", hora: "10:02" },
    { de: "Tío Beto", en: -7, texto: "¿alguien sabe qué es la bolsa? 🤔", hora: "22:47", reaccion: { emoji: "🤨", en: 1.0 } },
    { de: "Mamá", en: -6, texto: "La del mandado, Beto", hora: "22:51" },
  ];
  return (
    <Escena sonidoEntrada="swoosh">
      <AbsoluteFill style={{ scale: String(z), transformOrigin: "420px 960px" }}>
        <Chat titulo="Familia 💕" info="Tú, Mamá, Tía Chuy, Tío Beto y 12 más" miembros={MIEMBROS} mensajes={previosViejos} base={BASE_CHAT} tope={380} sonido={false} />
        {/* lupa sobre el mensaje del tío */}
        <div style={{ position: "absolute", left: 30, top: 790, width: 820, height: 250, borderRadius: 40, border: `10px solid ${COLORS.gold}`, boxShadow: `0 0 0 2000px rgba(15,23,42,${0.55 * lupa})`, opacity: lupa, scale: String(1.2 - 0.2 * lupa) }} />
      </AbsoluteFill>
      <Etiqueta texto="MENSAJE ANTERIOR 🔍" color={COLORS.blue} />
      <Sfx s="riser" volumen={0.3} en={0.0} />
      <Sfx s="ding" volumen={0.45} en={1.5} />
    </Escena>
  );
};

/** Chiste del manager: el juez también «sabía». */
const Actas: React.FC = () => {
  const t = useSeg();
  const corte = t >= 0.75;
  const msgs: MsgChat[] = [...PREVIOS.slice(1), ...ritmoMsgs(-20).slice(3), { de: "Juez", en: 0.05, texto: "Yo también sabía", hora: "8:04", escribe: 0 }];
  return (
    <Escena sonidoEntrada={null} sacudidas={[0.75]}>
      {!corte ? (
        <Chat titulo="Familia 💕" info="Tú, Mamá, Tía Chuy, Tío Beto y 12 más" miembros={MIEMBROS} mensajes={msgs} base={BASE_CHAT} tope={380} />
      ) : (
        <AbsoluteFill style={{ scale: "1.45", transformOrigin: "640px 700px" }}>
          <SalaCompleta tio={{ expresion: "sorpresa" }} buho={{ expresion: "enfadado", pose: "quieto" }} juez={{ gesto: "sorpresa", rojo: interpolate(t, [0.8, 1.2], [0, 1], clamp) }} />
        </AbsoluteFill>
      )}
      {corte ? (
        <div style={{ position: "absolute", left: 150, top: 330, fontFamily: F.caveat, fontWeight: 700, fontSize: 72, color: "#fff", rotate: "-4deg", textShadow: "0 4px 12px rgba(0,0,0,0.8)" }}>*cof cof*</div>
      ) : null}
      <Sfx s="pop" volumen={0.4} en={0.05} />
      <SfxX s="bip" volumen={0.3} en={0.75} dur={0.6} />
    </Escena>
  );
};

const Cuanto: React.FC = () => {
  const t = useSeg();
  return (
    <Escena>
      <AbsoluteFill style={{ scale: String(interpolate(t, [0, 1.6], [1.25, 1.1], clamp)), transformOrigin: "540px 620px" }}>
        <SalaCompleta tio={{ expresion: "preocupado", sudor: true }} buho={{ expresion: "pensativo" }} juez={{ gesto: "neutral", asoma: interpolate(t, [0, 0.4], [0, 1], clamp) }} />
      </AbsoluteFill>
      <Bocadillo texto="¿Y cuánto invirtió, señor? 🧐" x={560} y={300} ancho={560} size={52} delay={0.1} colaX={-20} />
    </Escena>
  );
};

/** Barras tipo videojuego: inversión $0, autoestima 100 %. */
const Barra: React.FC<{ etiqueta: string; valor: string; lleno: number; color: string; y: number; en: number }> = ({ etiqueta, valor, lleno, color, y, en: enS }) => {
  const t = useSeg();
  const k = interpolate(t, [enS, enS + 0.6], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const vis = interpolate(t, [enS - 0.2, enS], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 110, right: 140, top: y, opacity: vis }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: F.anton, fontSize: 54, color: "#fff", textShadow: "0 4px 10px rgba(0,0,0,0.7)" }}>
        <span>{etiqueta}</span>
        <span style={{ color }}>{valor}</span>
      </div>
      <div style={{ height: 46, borderRadius: 23, background: "rgba(15,23,42,0.85)", border: "4px solid #fff", overflow: "hidden", marginTop: 6 }}>
        <div style={{ width: `${lleno * k * 100}%`, height: "100%", background: color, boxShadow: `0 0 20px ${color}` }} />
      </div>
    </div>
  );
};

const Invirtio: React.FC = () => {
  const t = useSeg();
  return (
    <Escena>
      <AbsoluteFill style={{ scale: String(interpolate(t, [0, 4.5], [1.55, 1.7], clamp)), transformOrigin: "260px 1000px" }}>
        <SalaCompleta tio={{ expresion: t < 1.7 ? "preocupado" : "feliz", pose: "quieto", sudor: true, lentes: interpolate(t, [0.4, 0.9], [0, 1], clamp) }} buho={{ expresion: "pensativo" }} juez={{ gesto: "neutral" }} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 80, right: 110, top: 280, height: 300, borderRadius: 26, background: "rgba(15,23,42,0.82)", opacity: interpolate(t, [0.2, 0.4], [0, 1], clamp) }} />
      <Barra etiqueta="INVERSIÓN" valor="$0" lleno={0.0} color="#EF4444" y={300} en={0.4} />
      <Barra etiqueta="AUTOESTIMA" valor="100 %" lleno={1} color={COLORS.gold} y={470} en={2.3} />
      <Sfx s="pop" volumen={0.35} en={0.4} />
      <Sfx s="ding" volumen={0.4} en={2.6} />
    </Escena>
  );
};

/** La Fiscal cierra el expediente de golpe. Línea citable. */
const Despues: React.FC = () => {
  const t = useSeg();
  const cierra = interpolate(t, [1.75, 1.95], [0, 1], clamp);
  const kL = useSpring(1.15, 10, 0.6);
  return (
    <Escena sacudidas={[1.95]}>
      <SalaCompleta tio={{ expresion: "triste" }} buho={{ expresion: "feliz", pose: "senala" }} juez={{ gesto: "neutral" }} />
      {/* expediente */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g transform="translate(700 1000)">
          <rect x={-120} y={-10} width={240} height={160} rx={10} fill="#D4A35A" stroke="#5B3A12" strokeWidth={5} />
          <rect x={-104} y={6} width={208} height={130} fill="#FFFDF5" />
          {/* tapa: de abierta (hacia arriba) a cerrada de golpe */}
          <g transform={`translate(0 -10) scale(1 ${-1 + 2 * cierra})`}>
            <rect x={-120} y={0} width={240} height={160} rx={10} fill="#E3B66C" stroke="#5B3A12" strokeWidth={5} />
          </g>
          {cierra >= 1 ? <text x={0} y={86} textAnchor="middle" fontFamily={FT.mono} fontWeight={700} fontSize={30} fill="#5B3A12">CASO 4</text> : null}
        </g>
      </svg>
      <div style={{ position: "absolute", top: 300, left: 90, right: 130, textAlign: "center", opacity: interpolate(t, [1.1, 1.3], [0, 1], clamp), scale: String(0.6 + 0.4 * kL) }}>
        <div style={{ display: "inline-block", background: COLORS.paper, borderRadius: 20, padding: "18px 30px", border: `6px solid ${COLORS.choco}`, boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}>
          <div style={{ fontFamily: F.playfairIt, fontSize: 64, color: COLORS.choco, lineHeight: 1.1 }}>«Siempre</div>
          <div style={{ fontFamily: F.anton, fontSize: 108, color: COLORS.red, lineHeight: 1 }}>EL DÍA DESPUÉS»</div>
        </div>
      </div>
      <Sfx s="impacto" volumen={0.5} en={1.95} />
    </Escena>
  );
};

const Sentencia: React.FC = () => {
  const t = useSeg();
  const kE = useSpring(1.9, 9, 0.6);
  const boca = t > 4.3 ? 0.5 + 0.5 * Math.abs(Math.sin((t - 4.3) * 3)) : 0;
  return (
    <Escena sacudidas={[0.2, 3.55]}>
      <AbsoluteFill style={{ scale: String(t > 4.3 ? interpolate(t, [4.3, 4.6], [1, 1.5], clamp) : 1), transformOrigin: "250px 900px" }}>
        <SalaCompleta tio={{ expresion: t > 4.3 ? "sorpresa" : "preocupado", boca: t > 4.3 ? boca : undefined, lentes: 1 }} buho={{ expresion: "feliz", pose: "brazos-arriba" }} juez={{ gesto: "enojo" }} />
        <Mazo x={330} y={690} golpe={3.55} escala={0.75} />
      </AbsoluteFill>
      <div style={{ position: "absolute", top: 290, left: 100, right: 140, textAlign: "center", opacity: t < 4.3 ? 1 : interpolate(t, [4.3, 4.5], [1, 0], clamp) }}>
        <div style={{ background: COLORS.paper, border: `6px solid ${COLORS.choco}`, borderRadius: 20, padding: "16px 24px", boxShadow: "0 20px 40px rgba(0,0,0,0.35)" }}>
          <div style={{ fontSize: 40, fontWeight: 800, color: COLORS.choco, letterSpacing: 4 }}>SENTENCIA</div>
          <div style={{ fontFamily: F.anton, fontSize: 84, color: COLORS.navy, lineHeight: 1.05, opacity: t > 1.9 ? 1 : 0, scale: String(0.5 + 0.5 * kE) }}>
            DECIR «YO SABÍA»…
          </div>
          <div style={{ fontFamily: F.anton, fontSize: 110, color: COLORS.red, lineHeight: 1.05, opacity: t > 3.2 ? 1 : 0 }}>SOLO ANTES</div>
        </div>
      </div>
      {t > 4.4 ? (
        <div style={{ position: "absolute", left: 470, top: 640, fontFamily: F.caveat, fontWeight: 700, fontSize: 70, color: "#fff", opacity: 0.9, rotate: "-6deg", textShadow: "0 4px 10px rgba(0,0,0,0.8)" }}>
          «Yo s…»
        </div>
      ) : null}
      <Aviso y={1490} caja texto="Invertir tiene riesgo. Contenido informativo, no es asesoramiento financiero." />
      <Sfx s="impacto" volumen={0.5} en={3.55} />
      <SfxX s="grillos" volumen={0.45} en={4.3} dur={2.2} />
    </Escena>
  );
};

const ESCENAS: DefEscena[] = [
  { id: "hook", render: () => <Hook /> },
  { id: "pruebaA", render: () => <PruebaA /> },
  { id: "ritmo", render: () => <Ritmo /> },
  { id: "antes", render: () => <Antes /> },
  { id: "actas", render: () => <Actas /> },
  { id: "cuanto", render: () => <Cuanto /> },
  { id: "invirtio", render: () => <Invirtio /> },
  { id: "despues", render: () => <Despues /> },
  { id: "sentencia", render: () => <Sentencia /> },
];

/** Cabecera fija de la serie (se esconde mientras el chat ocupa la pantalla, para no tapar su título). */
const Capa: React.FC<{ inicios: Inicios }> = ({ inicios }) => {
  const t = useSeg();
  const chat = t >= en(inicios, "ritmo", -0.1) && t < en(inicios, "actas", 0.75);
  if (chat) return null;
  return (
  <div style={{ position: "absolute", top: 224, left: 0, right: 0, textAlign: "center" }}>
    <span style={{ fontFamily: FT.mono, fontWeight: 700, fontSize: 30, color: COLORS.gold, background: "rgba(20,12,8,0.8)", padding: "6px 20px", borderRadius: 999, letterSpacing: 2 }}>TRIBUNAL DE LOS GASTOS · CASO 4</span>
  </div>
  );
};

export const W5007: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? <Montaje videoId={videoId} voz={voz} escenas={ESCENAS} extra={EXTRA_W5007} pista="lay-back.mp3" subtitulos="limpio" subY={470} capa={({ inicios }) => <Capa inicios={inicios} />} /> : null;
