import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DefEscena, Montaje, PropsVoz, Sfx } from "../kit";
import { Aviso, Chat, en, MsgChat } from "../estilos";

// W50-14 · «Nunca, NUNCA seas el que organiza la tanda» · Reel · ESTILO chat (grupo) · CIERRE remate en bucle (sin CTA)
// DESPEGA · variación de W49-25: gancho de prohibición, chat de grupo, cameo de la Tía Chuy (💅🏽, morado),
// misma narradora. Saltos de semana como avisos del sistema. Sin cifras reales ($1,000 × 10 = $10,000, de la historia).

export const EXTRA_W5014: Record<string, number> = { hook: 0.4, memo1: 0.6, tia: 0.3, semana1: 0.8, abogado: 0.6, remate: 3.4 };

const MIEMBROS = {
  "Compadre Memo": { color: "#059669", avatar: "🧔🏽" },
  "Tía Chuy": { color: "#7C3AED", avatar: "💅🏽" },
  Lupita: { color: "#DB2777", avatar: "💁🏻‍♀️" },
  Toño: { color: "#2563EB", avatar: "👷🏽" },
  "Vecina Rosa": { color: "#CA8A04", avatar: "👩🏻‍🦱" },
  Güero: { color: "#EA580C", avatar: "🤠" },
  Paty: { color: "#9333EA", avatar: "💇🏽‍♀️" },
  Beto: { color: "#0D9488", avatar: "⚽" },
  Chela: { color: "#BE123C", avatar: "👩🏾" },
};

const ESCENAS: DefEscena[] = ["hook", "memo1", "tia", "semana1", "lunes", "abogado", "remate"].map((id) => ({
  id,
  estiloSub: id === "hook" || id === "semana1" || id === "remate" ? "caja" : "ninguno",
  render: ({ dur }) => (id === "hook" ? <Gancho dur={dur} /> : id === "remate" ? <Aviso caja y={1474} /> : null),
}));

const Gancho: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const golpe = spring({ frame: f - 30, fps, config: { damping: 8 } });
  const fuera = interpolate(f, [dur - 6, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity: fuera }}>
      <div style={{ position: "absolute", top: 580, left: 90, right: 120, textAlign: "center", fontFamily: "Inter, sans-serif", fontWeight: 900, lineHeight: 1.04, color: "#111B21" }}>
        <div style={{ fontSize: 92 }}>
          NUNCA,{" "}
          <span style={{ color: "#DC2626", display: "inline-block", marginLeft: 16, transformOrigin: "left center", scale: String(1 + 0.18 * golpe) }}>NUNCA</span>
        </div>
        <div style={{ fontSize: 60, marginTop: 8 }}>
          seas el que organiza <span style={{ color: "#059669" }}>la tanda</span>
        </div>
      </div>
      <Sfx s="impacto" volumen={0.4} en={1.0} />
    </AbsoluteFill>
  );
};

/** Foto de Memo: pantalla gigante nueva con moño, dibujada en código. */
const PantallaNueva: React.FC = () => (
  <svg viewBox="0 0 560 360" width={560} height={360} style={{ position: "absolute", inset: 0 }}>
    <rect width="560" height="360" fill="#FEF3C7" />
    <rect x="0" y="270" width="560" height="90" fill="#D6A36B" />
    <rect x="40" y="30" width="480" height="270" rx="14" fill="#0F172A" />
    <rect x="56" y="46" width="448" height="238" rx="6" fill="#1D4ED8" />
    <text x="280" y="190" fontSize="96" textAnchor="middle">⚽</text>
    <rect x="250" y="300" width="60" height="22" fill="#334155" />
    {/* moño */}
    <path d="M280 40 l-60 -30 v60 z M280 40 l60 -30 v60 z" fill="#EF4444" />
    <circle cx="280" cy="40" r="16" fill="#B91C1C" />
    <rect x="272" y="40" width="16" height="250" fill="#EF4444" opacity="0.85" />
    <text x="40" y="345" fontSize="32" fill="#7C2D12" fontFamily="Roboto, sans-serif" fontWeight="700">Gracias tanda 🙏</text>
  </svg>
);

const YOES = ["Lupita", "Toño", "Vecina Rosa", "Güero", "Tía Chuy", "Paty", "Beto", "Chela", "Toño"];

export const W5014: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5014}
      pista="lofi-polaroids.mp3"
      nivelMusica={0.8}
      subY={1430}
      fondoFijo={({ inicios }) => {
        const r = en(inicios, "remate", 0);
        const m: MsgChat[] = [
          { de: "yo", en: -1, escribe: 0, texto: "Ya está la tanda 🙌 ¿quién quiere qué número?", hora: "20:00" },
          { de: "Compadre Memo", en: en(inicios, "memo1", 0), escribe: 0.5, texto: "YO EL 1 🙋🏽‍♂️", hora: "20:00" },
          { de: "Lupita", en: en(inicios, "memo1", 0.5), escribe: 0, texto: "yo el 1", hora: "20:00" },
          { de: "Güero", en: en(inicios, "memo1", 0.9), escribe: 0, texto: "YO EL 1!!", hora: "20:00" },
          { de: "Tía Chuy", en: en(inicios, "tia", 0), escribe: 0.4, texto: "yo el 1 mijo, es por mi salud 🙏", hora: "20:01" },
          { de: "sistema", en: en(inicios, "semana1", -0.2), escribe: 0, tipo: "sistema", texto: "📅 SEMANA 1 · Memo cobró $10,000" },
          { de: "Compadre Memo", en: en(inicios, "semana1", 2.2), escribe: 0.4, tipo: "foto", dibujo: <PantallaNueva />, altoDibujo: 360, hora: "18:12" },
          { de: "sistema", en: en(inicios, "lunes", -0.3), escribe: 0, tipo: "sistema", texto: "📅 SEMANA 2" },
          { de: "Compadre Memo", en: en(inicios, "lunes", 0), escribe: 0.4, texto: "Compadre, el lunes sin falta, neta 🙏", hora: "23:48" },
          { de: "sistema", en: en(inicios, "abogado", -0.3), escribe: 0, tipo: "sistema", texto: "📅 SEMANA 5" },
          { de: "Compadre Memo", en: en(inicios, "abogado", 0), escribe: 0.4, texto: "¿Alguien sabe de un buen abogado? Es para un amigo", hora: "03:17" },
          { de: "sistema", en: r - 0.1, escribe: 0, tipo: "sistema", texto: "Compadre Memo salió del grupo" },
          { de: "yo", en: r + 1.0, escribe: 0, texto: "¿Quién quiere el número 1 de la próxima?", hora: "09:00" },
          ...YOES.map((de, i): MsgChat => ({ de, en: r + 1.7 + i * 0.22, escribe: 0, texto: i === 4 ? "YO mijo 🙏" : "¡YO!", hora: "09:00" })),
          { de: "sistema", en: r + 4.0, escribe: 0, tipo: "sistema", texto: "🔗 Compadre Memo se unió usando el enlace de invitación" },
          { de: "Compadre Memo", en: r + 4.7, escribe: 0, texto: "yo el 1 🙏", hora: "09:01" },
        ];
        return (
          <>
            <Chat titulo="Tanda 🙏 $1,000 por semana" info="Tú, Memo, Tía Chuy, Lupita, Toño y 5 más" miembros={MIEMBROS} mensajes={m} base={1322} tope={510} />
            <Sfx s="impacto" volumen={0.45} en={r - 0.1} />
            <Sfx s="impacto" volumen={0.5} en={r + 4.0} />
          </>
        );
      }}
    />
  ) : null;
