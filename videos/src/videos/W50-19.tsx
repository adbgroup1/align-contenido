import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DefEscena, Montaje, PropsVoz, Sfx } from "../kit";
import { Aviso, Cara, clamp, en, F, Noticiero, Quincena, useSeg } from "../estilos";

// W50-19 · EXPRÉS «Última hora: la inflación de noviembre (y tu quincena)» · Reel · ESTILO noticiero · CIERRE remate
// (sin CTA). Cifra única: inflación anual nov 2026 = 3,88 % (INEGI, 9 dic). Culpables: la luz y el jitomate (con
// corbata y lentes de sol). Todo DIBUJO. Plantilla: W49-29.

export const EXTRA_W5019: Record<string, number> = { hook: 0.1, culpables: 0.1, quincena: 0.3, analistas: 0.3, cierre: 1.0 };

/** El Jitomate: culpable con corbata y lentes de sol. Centro en (x, y). */
const Jitomate: React.FC<{ x: number; y: number; escala?: number; habla?: boolean; rot?: number }> = ({ x, y, escala = 1, habla = false, rot = 0 }) => (
  <svg width={360} height={420} viewBox="0 0 360 420" style={{ position: "absolute", left: x - 180 * escala, top: y - 210 * escala, width: 360 * escala, height: 420 * escala, rotate: `${rot}deg`, overflow: "visible", filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.4))" }}>
    <ellipse cx={180} cy={190} rx={160} ry={145} fill="#E11D48" stroke="#111" strokeWidth={8} />
    <ellipse cx={120} cy={130} rx={40} ry={22} fill="#FDA4AF" opacity={0.6} />
    {/* hojas */}
    <path d="M 180 55 L 130 30 L 160 62 L 110 70 L 170 72 L 180 110 L 190 72 L 250 70 L 200 62 L 230 30 Z" fill="#16A34A" stroke="#111" strokeWidth={6} strokeLinejoin="round" />
    <rect x={172} y={10} width={16} height={40} rx={6} fill="#15803D" stroke="#111" strokeWidth={5} />
    <Cara x={180} y={190} escala={0.9} gesto="malvada" habla={habla} semilla={7} />
    {/* lentes de sol */}
    <rect x={105} y={160} width={66} height={44} rx={12} fill="#111" />
    <rect x={189} y={160} width={66} height={44} rx={12} fill="#111" />
    <line x1={171} y1={174} x2={189} y2={174} stroke="#111" strokeWidth={7} />
    <line x1={118} y1={170} x2={140} y2={170} stroke="#fff" strokeWidth={4} opacity={0.5} />
    {/* corbata */}
    <path d="M 165 318 L 195 318 L 188 340 L 205 405 L 180 420 L 155 405 L 172 340 Z" fill="#1D4ED8" stroke="#111" strokeWidth={6} strokeLinejoin="round" />
  </svg>
);

/** El Foco (la luz): bombilla con cara nerviosa. Centro en (x, y). */
const Foco: React.FC<{ x: number; y: number; escala?: number; brillo?: number }> = ({ x, y, escala = 1, brillo = 1 }) => (
  <svg width={300} height={420} viewBox="0 0 300 420" style={{ position: "absolute", left: x - 150 * escala, top: y - 210 * escala, width: 300 * escala, height: 420 * escala, overflow: "visible", filter: `drop-shadow(0 0 ${30 * brillo}px rgba(253,224,71,${0.8 * brillo}))` }}>
    <circle cx={150} cy={150} r={130} fill="#FDE047" stroke="#111" strokeWidth={8} />
    <path d="M 95 260 L 205 260 L 195 320 L 105 320 Z" fill="#FDE047" stroke="#111" strokeWidth={8} />
    {[330, 352, 374].map((yy) => (
      <rect key={yy} x={100} y={yy} width={100} height={18} rx={6} fill="#94A3B8" stroke="#111" strokeWidth={5} />
    ))}
    <Cara x={150} y={150} escala={0.85} gesto="sorpresa" semilla={2} />
  </svg>
);

const Gancho: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  // 3.88 visible desde el fotograma 0; golpe de escala y flecha que sube
  const golpe = spring({ frame: f, fps, config: { damping: 9 }, from: 1.25, to: 1 });
  const flecha = interpolate(t, [0.2, 1.2], [0, 1], clamp);
  const latido = 1 + 0.03 * Math.sin(t * 6);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 400, left: 90, right: 120, textAlign: "center", fontFamily: F.anton, fontSize: 64, color: "#FBBF24", letterSpacing: 3 }}>INFLACIÓN · NOVIEMBRE</div>
      <div style={{ position: "absolute", top: 490, left: 60, right: 100, textAlign: "center", fontFamily: F.anton, fontSize: 330, lineHeight: 1, color: "#fff", scale: String(golpe * latido), textShadow: "0 0 40px rgba(220,38,38,0.8), 0 12px 0 #7F1D1D" }}>
        3.88<span style={{ fontSize: 180 }}>%</span>
      </div>
      <svg width={160} height={220} style={{ position: "absolute", left: 870, top: 880 - 120 * flecha, opacity: flecha }}>
        <path d="M 80 10 L 150 100 L 105 100 L 105 210 L 55 210 L 55 100 L 10 100 Z" fill="#DC2626" stroke="#fff" strokeWidth={6} />
      </svg>
      <div style={{ position: "absolute", top: 900, left: 90, right: 260, fontFamily: F.roboto, fontWeight: 900, fontSize: 44, color: "#E2E8F0" }}>anual · dato del INEGI</div>
      <Sfx s="impacto" volumen={0.45} />
      <Sfx s="riser" volumen={0.2} en={0.2} />
    </AbsoluteFill>
  );
};

const Culpables: React.FC = () => {
  const t = useSeg();
  const kFoco = interpolate(t, [0.1, 0.5], [0, 1], clamp);
  const kJito = interpolate(t, [1.6, 2.0], [0, 1], clamp);
  // flashes de cámara cuando entra el jitomate
  const flash = [1.9, 2.3, 2.6, 3.1, 3.5].some((x) => t >= x && t < x + 0.08) ? 0.75 : 0;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 380, left: 90, right: 120, textAlign: "center", fontFamily: F.anton, fontSize: 76, color: "#FCA5A5", letterSpacing: 2 }}>LOS CULPABLES</div>
      <div style={{ opacity: kFoco, translate: `0px ${(1 - kFoco) * 80}px` }}>
        <Foco x={300} y={790} escala={0.95} brillo={0.6 + 0.4 * Math.abs(Math.sin(t * 9))} />
        <div style={{ position: "absolute", top: 1030, left: 160, width: 280, textAlign: "center", background: "#0F172A", color: "#fff", fontFamily: F.roboto, fontWeight: 900, fontSize: 40, padding: "6px 0" }}>LA LUZ</div>
      </div>
      <div style={{ opacity: kJito, scale: String(0.5 + 0.5 * kJito) }}>
        <Jitomate x={730} y={790} escala={1} habla={false} rot={-4 + 4 * Math.sin(t * 3)} />
        <div style={{ position: "absolute", top: 1030, left: 590, width: 300, textAlign: "center", background: "#0F172A", color: "#fff", fontFamily: F.roboto, fontWeight: 900, fontSize: 40, padding: "6px 0" }}>EL JITOMATE</div>
      </div>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
      <Sfx s="pop" volumen={0.3} en={0.15} />
      <Sfx s="click" volumen={0.5} en={1.9} />
      <Sfx s="click" volumen={0.5} en={2.3} />
      <Sfx s="click" volumen={0.5} en={2.6} />
      <Sfx s="click" volumen={0.5} en={3.1} />
    </AbsoluteFill>
  );
};

const EnTuQuincena: React.FC<{ dur: number }> = ({ dur }) => {
  const t = useSeg();
  const encoge = interpolate(t, [0.4, dur], [1.1, 0.45], clamp);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 390, left: 90, right: 120, textAlign: "center", fontFamily: F.anton, fontSize: 76, color: "#FBBF24" }}>EN TU QUINCENA…</div>
      <Quincena x={540} y={820} escala={encoge} gesto={encoge < 0.75 ? "llora" : "sorpresa"} />
      <Sfx s="swoosh" volumen={0.3} en={0.4} />
    </AbsoluteFill>
  );
};

const Analistas: React.FC = () => {
  const t = useSeg();
  // calendario que pasa del 1 al 3 y la quincena vacía
  const dia = t < 0.6 ? 1 : t < 1.2 ? 2 : 3;
  const vacio = t >= 1.2;
  const sello = spring({ frame: Math.round((t - 1.25) * 30), fps: 30, config: { damping: 10 } });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 420, left: 150, width: 380, height: 440, background: "#fff", borderRadius: 18, border: "8px solid #111", overflow: "hidden", boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}>
        <div style={{ background: "#DC2626", color: "#fff", fontFamily: F.anton, fontSize: 58, textAlign: "center", padding: "10px 0" }}>DICIEMBRE</div>
        <div style={{ textAlign: "center", fontFamily: F.anton, fontSize: 260, lineHeight: 1.2, color: dia === 3 ? "#DC2626" : "#111" }}>{dia}</div>
      </div>
      <div style={{ position: "absolute", top: 470, left: 580, width: 360, height: 340 }}>
        <Quincena x={180} y={170} escala={0.7} gesto={vacio ? "llora" : "feliz"} lentes={!vacio} />
      </div>
      {vacio ? (
        <div style={{ position: "absolute", top: 790, left: 560, width: 400, textAlign: "center", fontFamily: F.anton, fontSize: 96, color: "#F87171", rotate: "-8deg", scale: String(Math.max(0, sello)), border: "8px solid #F87171", padding: "0 10px" }}>$0.00</div>
      ) : null}
      <div style={{ position: "absolute", top: 1070, left: 90, right: 120, textAlign: "center", fontFamily: F.roboto, fontWeight: 900, fontSize: 50, color: "#E2E8F0" }}>
        Analistas: <span style={{ color: "#FBBF24" }}>«no nos lo explicamos»</span>
      </div>
      <Sfx s="tick" volumen={0.25} en={0.6} />
      <Sfx s="tick" volumen={0.25} en={1.2} />
      <Sfx s="impacto" volumen={0.35} en={1.25} />
    </AbsoluteFill>
  );
};

const Cierre: React.FC = () => {
  const t = useSeg();
  // corte en seco: la tele se apaga a una línea y queda el jitomate guiñando en la oscuridad
  const apaga = interpolate(t, [0, 0.25], [1, 0], clamp);
  const k = interpolate(t, [0.5, 1.0], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ zIndex: 5 }}>
      <AbsoluteFill style={{ background: "#000" }} />
      <div style={{ position: "absolute", top: 958 - 400 * apaga, left: 0, right: 0, height: 4 + 800 * apaga, background: "#E2E8F0", opacity: apaga > 0 ? 1 : 0 }} />
      <div style={{ opacity: k }}>
        <Jitomate x={540} y={760} escala={0.8} habla={false} />
        <div style={{ position: "absolute", top: 1020, left: 90, right: 120, textAlign: "center", fontFamily: F.roboto, fontWeight: 900, fontSize: 52, lineHeight: 1.2, color: "#fff" }}>
          Si el jitomate sube,<br />
          <span style={{ color: "#FBBF24" }}>tú lo notas.</span>
        </div>
      </div>
      <Aviso y={1450} />
      <Sfx s="click" volumen={0.5} />
    </AbsoluteFill>
  );
};

const ESCENAS: DefEscena[] = ["hook", "culpables", "quincena", "analistas", "cierre"].map((id) => ({
  id,
  subtitulos: false,
  estiloSub: "limpio",
  render: ({ dur }) => (
    <AbsoluteFill>
      {id === "hook" ? <Gancho /> : id === "culpables" ? <Culpables /> : id === "quincena" ? <EnTuQuincena dur={dur} /> : id === "analistas" ? <Analistas /> : <Cierre />}
    </AbsoluteFill>
  ),
}));

export const W5019: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5019}
      pista="tech-synthpop.mp3"
      subY={220}
      fondoFijo={({ inicios }) => (
        <Noticiero
          titulares={[
            { en: 0, texto: "Inflación de noviembre: 3.88 % anual", etiqueta: "ÚLTIMA HORA" },
            { en: en(inicios, "culpables", 0), texto: "Culpables: la luz y el jitomate", etiqueta: "EN DESARROLLO" },
            { en: en(inicios, "quincena", 0), texto: "Mientras tanto, en tu quincena…", etiqueta: "EN VIVO" },
            { en: en(inicios, "analistas", 0), texto: "Se acaba la quincena el día 3: los analistas no se lo explican", etiqueta: "EXCLUSIVA" },
          ]}
          cintillo="Jitomate se niega a declarar • Foco del cuarto sigue prendido sin que nadie lo use • Quincena reportada en estado delicado • Fuente de la cifra: INEGI, 9 dic"
        />
      )}
    />
  ) : null;
