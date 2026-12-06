import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DefEscena, Montaje, PropsVoz, Sfx } from "../kit";
import { Aviso, Chat, en, MsgChat } from "../estilos";

// W50-13 · «Nunca, NUNCA le prestes a la Tía Chuy» · Reel · ESTILO chat (1 a 1) · CIERRE remate (sin CTA)
// DESPEGA · variación de W49-25: mismo gancho de prohibición, misma Tía Chuy (💅🏽, morado) y la misma voz de narradora.
// Saltos de quincena como avisos del sistema; el estado de la playa, dibujado en código. Sin cifras reales.

export const EXTRA_W5013: Record<string, number> = { hook: 0.2, pide: 0.6, q1: 0.8, q2: 0.6, codo: 0.6, remate: 1.6 };

const MIEMBROS = {
  "Tía Chuy": { color: "#7C3AED", avatar: "💅🏽" },
  Mamá: { color: "#E11D48", avatar: "👩🏽" },
};

const ESCENAS: DefEscena[] = ["hook", "pide", "q1", "q2", "q3", "yo", "codo", "remate"].map((id) => ({
  id,
  estiloSub: id === "hook" || id === "q1" || id === "q2" || id === "remate" ? "caja" : "ninguno",
  render: ({ dur }) => (id === "hook" ? <Gancho dur={dur} /> : id === "q2" ? <EstadoPlaya dur={dur} /> : id === "remate" ? <Remate /> : null),
}));

/** Gancho visible desde el fotograma 0: «NUNCA, NUNCA» en grande sobre el chat, en la franja libre de abajo. */
const Gancho: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const golpe = spring({ frame: f - 32, fps, config: { damping: 8 } });
  const fuera = interpolate(f, [dur - 6, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity: fuera }}>
      <div style={{ position: "absolute", top: 640, left: 90, right: 120, textAlign: "center", fontFamily: "Inter, sans-serif", fontWeight: 900, lineHeight: 1.02, color: "#111B21" }}>
        <div style={{ fontSize: 92 }}>
          NUNCA,{" "}<span style={{ color: "#DC2626", display: "inline-block", marginLeft: 16, transformOrigin: "left center", scale: String(1 + 0.18 * golpe) }}>NUNCA</span>
        </div>
        <div style={{ fontSize: 62, marginTop: 8 }}>
          le prestes a la <span style={{ color: "#7C3AED" }}>Tía Chuy 💅🏽</span>
        </div>
      </div>
      <Sfx s="impacto" volumen={0.4} en={1.05} />
    </AbsoluteFill>
  );
};

const SfxExtra: React.FC<{ s: string; en: number; volumen?: number }> = ({ s, en: t0, volumen = 0.4 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.round(t0 * fps)} durationInFrames={Math.round(2.5 * fps)} layout="none">
      <Audio src={staticFile(`sfx/extra/${s}.wav`)} volume={volumen} />
    </Sequence>
  );
};

/** Comprobante de transferencia dibujado (sin marcas de banco). */
const Comprobante: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,#ECFDF5,#D1FAE5)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, fontFamily: "Inter, sans-serif" }}>
    <div style={{ width: 96, height: 96, borderRadius: 48, background: "#16A34A", color: "white", fontSize: 64, display: "flex", alignItems: "center", justifyContent: "center" }}>✓</div>
    <div style={{ fontSize: 34, color: "#166534", fontWeight: 600 }}>Transferencia enviada</div>
    <div style={{ fontSize: 84, fontWeight: 800, color: "#052E16" }}>$500</div>
    <div style={{ fontSize: 28, color: "#4D7C0F" }}>Para: Tía Chuy 💅🏽</div>
  </div>
);

/** Escena dibujada de playa (cielo, mar, arena, palmera, coco) para el estado de la tía. */
const Playa: React.FC<{ t: number }> = ({ t }) => (
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#38BDF8" />
        <stop offset="1" stopColor="#FDE68A" />
      </linearGradient>
    </defs>
    <rect width="1080" height="1920" fill="url(#cielo)" />
    <circle cx={800} cy={520} r={120} fill="#FDBA74" />
    <rect y={980} width="1080" height="420" fill="#0EA5E9" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M0 ${1040 + i * 110} q 135 ${-30 + 10 * Math.sin(t * 3 + i)} 270 0 t 270 0 t 270 0 t 270 0`} stroke="#E0F2FE" strokeWidth={10} fill="none" opacity={0.7} />
    ))}
    <rect y={1380} width="1080" height="540" fill="#FCD34D" />
    {/* palmera */}
    <path d="M150 1420 C 190 1200, 200 1000, 260 820" stroke="#92400E" strokeWidth={36} fill="none" strokeLinecap="round" />
    {[-60, -20, 25, 70, 120].map((a, i) => (
      <ellipse key={i} cx={260} cy={820} rx={190} ry={38} fill="#16A34A" transform={`rotate(${a + 4 * Math.sin(t * 2 + i)} 260 820) translate(150 0)`} />
    ))}
    {/* camastro y tía */}
    <rect x={430} y={1470} width={460} height={34} rx={10} fill="#F472B6" transform="rotate(-8 660 1487)" />
    <text x={560} y={1450} fontSize={200}>👒</text>
    <text x={790} y={1450} fontSize={150}>🍹</text>
  </svg>
);

/** Estado de WhatsApp a pantalla completa: barra de progreso arriba, la playa y el pie «Bendecida 🌴🥥». */
const EstadoPlaya: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const k = spring({ frame: f - 8, fps, config: { damping: 14 } });
  const fuera = interpolate(f, [dur - 8, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity: Math.min(1, k * 1.4) * fuera, scale: String(0.92 + 0.08 * k) }}>
      <Playa t={t} />
      {/* cabecera de estado bajo la caja del narrador */}
      <div style={{ position: "absolute", top: 520, left: 90, right: 120, height: 10, borderRadius: 5, background: "rgba(255,255,255,0.45)" }}>
        <div style={{ width: `${Math.min(100, (f / dur) * 100)}%`, height: "100%", borderRadius: 5, background: "white" }} />
      </div>
      <div style={{ position: "absolute", top: 552, left: 90, display: "flex", alignItems: "center", gap: 20, color: "white", fontFamily: "Roboto, sans-serif", textShadow: "0 2px 6px rgba(0,0,0,0.4)" }}>
        <div style={{ width: 84, height: 84, borderRadius: 42, background: "#7C3AED", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48, border: "4px solid white" }}>💅🏽</div>
        <div>
          <div style={{ fontSize: 42, fontWeight: 700 }}>Tía Chuy</div>
          <div style={{ fontSize: 30 }}>hace 2 min</div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 1180, left: 0, right: 0, textAlign: "center", fontFamily: "Roboto, sans-serif", fontSize: 96, fontWeight: 800, color: "white", textShadow: "0 4px 14px rgba(0,0,0,0.5)", scale: String(spring({ frame: f - 30, fps, config: { damping: 9 } })) }}>
        Bendecida 🌴🥥
      </div>
      <Sfx s="whoosh" volumen={0.35} en={0.25} />
    </AbsoluteFill>
  );
};

/** Notificación de Mamá que baja desde arriba (por debajo de la caja del narrador) + aviso legal. */
const Remate: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t0 = Math.round(1.6 * fps);
  const k = spring({ frame: f - t0, fps, config: { damping: 13 } });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: interpolate(k, [0, 1], [380, 530]), left: 90, right: 120, opacity: Math.min(1, k * 2), background: "rgba(255,255,255,0.97)", borderRadius: 34, padding: "26px 30px", boxShadow: "0 12px 30px rgba(0,0,0,0.28)", display: "flex", gap: 22, alignItems: "center", fontFamily: "Roboto, sans-serif" }}>
        <div style={{ width: 92, height: 92, borderRadius: 46, background: "#E11D48", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52, flexShrink: 0 }}>👩🏽</div>
        <div>
          <div style={{ fontSize: 32, color: "#667781" }}>WhatsApp · ahora</div>
          <div style={{ fontSize: 40, fontWeight: 700, color: "#111B21" }}>Mamá</div>
          <div style={{ fontSize: 40, color: "#111B21", lineHeight: 1.15 }}>Mijo, ¿por qué hiciste llorar a tu tía? 😤</div>
        </div>
      </div>
      {f >= t0 ? <Sfx s="ding" volumen={0.45} en={t0 / fps} /> : null}
      <Aviso caja y={1474} />
    </AbsoluteFill>
  );
};

export const W5013: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5013}
      pista="lay-back.mp3"
      nivelMusica={0.8}
      subY={1430}
      fondoFijo={({ inicios }) => {
        const m: MsgChat[] = [
          { de: "Tía Chuy", en: -1, escribe: 0, texto: "Mijo, ¿me prestas $500? Te los pago en la quincena, sin falta 🙏", hora: "10:12" },
          { de: "yo", en: en(inicios, "pide", 3.2), escribe: 0, tipo: "foto", dibujo: <Comprobante />, altoDibujo: 300, hora: "10:13" },
          { de: "Tía Chuy", en: en(inicios, "pide", 4.6), escribe: 0.5, texto: "Dios te lo pague, mijo 🙏", nota: "(Dios, porque ella no)", hora: "10:13" },
          { de: "sistema", en: en(inicios, "q1", -0.3), escribe: 0, tipo: "sistema", texto: "📅 QUINCENA 1" },
          { de: "yo", en: en(inicios, "q1", 0.2), escribe: 0, texto: "Tía, ¿lo de los $500?", hora: "15:01" },
          { de: "sistema", en: en(inicios, "q2", -0.3), escribe: 0, tipo: "sistema", texto: "📅 QUINCENA 2" },
          { de: "sistema", en: en(inicios, "q3", -0.5), escribe: 0, tipo: "sistema", texto: "📅 QUINCENA 3" },
          { de: "Tía Chuy", en: en(inicios, "q3", 0), escribe: 0.4, texto: "¡Mijo! ¿Me prestas otros $500? Es para el bloqueador 🧴", hora: "09:40" },
          { de: "yo", en: en(inicios, "yo", 0.3), escribe: 0, texto: "Tía, todavía me debe los otros 😐", hora: "09:41" },
          { de: "Tía Chuy", en: en(inicios, "codo", 0), escribe: 0.6, texto: "¡Ay, mijo, qué codo! Entre familia no se cobra 😤", hora: "09:41" },
          { de: "Tía Chuy", en: en(inicios, "codo", 2.6), escribe: 0, tipo: "sticker", texto: "🙅🏽‍♀️", hora: "09:41" },
          { de: "sistema", en: en(inicios, "remate", 0), escribe: 0, tipo: "sistema", texto: "🚫 Tía Chuy te bloqueó" },
        ];
        return (
          <>
            <Chat titulo="Tía Chuy 💅🏽" info="en línea" miembros={MIEMBROS} mensajes={m} base={1322} tope={510} />
            <SfxExtra s="grillos" en={en(inicios, "q1", 0.9)} volumen={0.5} />
            <Sfx s="impacto" volumen={0.45} en={en(inicios, "remate", 0)} />
          </>
        );
      }}
    />
  ) : null;
