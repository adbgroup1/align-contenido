import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DefEscena, Montaje, PropsVoz, Sfx } from "../kit";
import { Aviso, Chat, en, MsgChat } from "../estilos";

// W50-18 · «Nunca, NUNCA le digas a tu suegra que ya cayó la quincena» · Reel · ESTILO chat (1 a 1, mensaje al chat
// equivocado) · CIERRE remate (sin CTA). DESPEGA · variación de W49-25: gancho de prohibición, misma narradora,
// suegra con voz de villano. El mensaje se borra en vivo y el ✓✓ azul brilla (borraEn). Sin cifras.

export const EXTRA_W5018: Record<string, number> = { hook: 0.1, error: 0.7, bendice: 0.2, gas: 0.2, audio: 0.3, cena: 0.4, remate: 2.2 };

const MIEMBROS = {
  "Doña Pilar": { color: "#BE185D", avatar: "👵🏽" },
};

const ESCENAS: DefEscena[] = ["hook", "error", "bendice", "gas", "audio", "cena", "remate"].map((id) => ({
  id,
  estiloSub: id === "hook" || id === "error" || id === "audio" || id === "remate" ? "caja" : "ninguno",
  render: ({ dur }) => (id === "hook" ? <Gancho dur={dur} /> : id === "error" ? <Error dur={dur} /> : id === "remate" ? <Remate /> : null),
}));

/** Gancho visible desde el fotograma 0, en la franja libre sobre el primer mensaje. */
const Gancho: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const golpe = spring({ frame: f - 30, fps, config: { damping: 8 } });
  const fuera = interpolate(f, [dur - 6, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity: fuera }}>
      <div style={{ position: "absolute", top: 600, left: 90, right: 120, textAlign: "center", fontFamily: "Inter, sans-serif", fontWeight: 900, lineHeight: 1.04, color: "#111B21" }}>
        <div style={{ fontSize: 92 }}>
          NUNCA,{" "}
          <span style={{ color: "#DC2626", display: "inline-block", marginLeft: 16, transformOrigin: "left center", scale: String(1 + 0.18 * golpe) }}>NUNCA</span>
        </div>
        <div style={{ fontSize: 58, marginTop: 8 }}>
          le digas a tu <span style={{ color: "#BE185D" }}>suegra 🙏🌹</span>
        </div>
        <div style={{ fontSize: 58 }}>que ya cayó la quincena</div>
      </div>
      <Sfx s="impacto" volumen={0.4} en={1.0} />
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

/** «Chat equivocado»: sello rojo que cae sobre el chat mientras el mensaje se borra. */
const Error: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = spring({ frame: f - 4, fps, config: { damping: 9 } });
  const fuera = interpolate(f, [dur - 8, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity: fuera }}>
      <div style={{ position: "absolute", top: 700, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ border: "10px solid #DC2626", color: "#DC2626", borderRadius: 24, padding: "14px 34px", fontFamily: "Inter, sans-serif", fontWeight: 900, fontSize: 72, rotate: "-8deg", scale: String(interpolate(k, [0, 1], [2.2, 1])), opacity: Math.min(1, k * 2), background: "rgba(255,255,255,0.85)" }}>
          CHAT EQUIVOCADO
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Notificación del grupo nuevo que baja desde arriba + aviso legal. */
const Remate: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t0 = Math.round(0.9 * fps);
  const k = spring({ frame: f - t0, fps, config: { damping: 13 } });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: interpolate(k, [0, 1], [380, 530]), left: 90, right: 120, opacity: Math.min(1, k * 2), background: "rgba(255,255,255,0.97)", borderRadius: 34, padding: "26px 30px", boxShadow: "0 12px 30px rgba(0,0,0,0.28)", display: "flex", gap: 22, alignItems: "center", fontFamily: "Roboto, sans-serif" }}>
        <div style={{ width: 92, height: 92, borderRadius: 46, background: "#16A34A", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52, flexShrink: 0 }}>🎄</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 30, color: "#667781" }}>WhatsApp · ahora</div>
          <div style={{ fontSize: 38, fontWeight: 700, color: "#111B21", lineHeight: 1.1 }}>Familia Hernández 🎄 (cooperación cena)</div>
          <div style={{ fontSize: 36, color: "#111B21" }}>Tía Lucha: ¿y el yerno pone el pavo? 🦃</div>
        </div>
        <div style={{ background: "#25D366", color: "white", fontWeight: 800, fontSize: 36, borderRadius: 30, padding: "6px 16px", scale: String(spring({ frame: f - t0 - 10, fps, config: { damping: 7 } })) }}>38</div>
      </div>
      {f >= t0 ? <Sfx s="ding" volumen={0.45} en={t0 / fps} /> : null}
      <Aviso caja y={1474} />
    </AbsoluteFill>
  );
};

export const W5018: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5018}
      pista="quiet-courtyard.mp3"
      nivelMusica={0.8}
      subY={1430}
      fondoFijo={({ inicios }) => {
        const m: MsgChat[] = [
          { de: "yo", en: -1, escribe: 0, texto: "¡Ya cayó la quincena, amor! 🥳", hora: "14:02", borraEn: en(inicios, "error", 0.4) },
          { de: "Doña Pilar", en: en(inicios, "bendice", 0), escribe: 0.5, texto: "Bendiciones, yerno 🙏🌹🌹🌹", hora: "14:02" },
          { de: "Doña Pilar", en: en(inicios, "gas", 0), escribe: 0.4, texto: "Oye, ¿no te sobra para el gas? se acabó 🔥", hora: "14:03" },
          { de: "Doña Pilar", en: en(inicios, "audio", 0), escribe: 0, tipo: "audio", segundosAudio: 227, hora: "14:03" },
          { de: "Doña Pilar", en: en(inicios, "cena", 0), escribe: 0.4, texto: "Y la cena del 24 es en tu casa, ya les dije a todos 😘", hora: "14:07" },
          { de: "sistema", en: en(inicios, "remate", 0), escribe: 0, tipo: "sistema", texto: "Doña Pilar te añadió a «Familia Hernández 🎄»" },
        ];
        return (
          <>
            <Chat titulo="Suegra 🙏🌹" info="en línea" miembros={MIEMBROS} mensajes={m} base={1322} tope={510} />
            <SfxExtra s="rayon" en={en(inicios, "error", 0.1)} volumen={0.45} />
            <Sfx s="impacto" volumen={0.45} en={en(inicios, "remate", 0)} />
          </>
        );
      }}
    />
  ) : null;
