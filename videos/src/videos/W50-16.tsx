import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DefEscena, Montaje, PropsVoz, Sfx } from "../kit";
import { Aviso, Chat, en, MsgChat } from "../estilos";

// W50-16 · «Tía Chuy volvió al grupo (parte 2)» · Reel · ESTILO chat (grupo) · CIERRE remate en bucle (sin CTA)
// Secuela directa de W49-25: mismo grupo, miembros, colores y narradora. Sello «PARTE 2» todo el vídeo.
// Única cifra externa: el aguinaldo se paga antes del 20 de diciembre (LFT, art. 87). $500/$2,000 son de la historia.

export const EXTRA_W5016: Record<string, number> = { hook: 0.6, abuelita: 0.5, giro: 0.6, tia2: 0.3, remate: 1.8 };

const MIEMBROS = {
  Mamá: { color: "#E11D48", avatar: "👩🏽" },
  "Tía Chuy": { color: "#7C3AED", avatar: "💅🏽" },
  "Primo Charly": { color: "#0891B2", avatar: "🧢" },
  Abuelita: { color: "#B45309", avatar: "👵🏽" },
};

const ESCENAS: DefEscena[] = ["hook", "tia", "primo", "mama", "abuelita", "giro", "tia2", "remate"].map((id) => ({
  id,
  estiloSub: id === "hook" || id === "giro" || id === "remate" ? "caja" : "ninguno",
  render: ({ dur }) => (id === "hook" ? <Gancho dur={dur} /> : id === "remate" ? <Aviso caja y={1474} /> : null),
}));

/** Gancho en grande desde el fotograma 0, en el hueco libre sobre el chat. */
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
        <div style={{ fontSize: 60, marginTop: 8 }}>
          dejes el <span style={{ color: "#16A34A" }}>enlace del grupo 🔗</span> activo
        </div>
      </div>
      <Sfx s="impacto" volumen={0.4} en={1.0} />
    </AbsoluteFill>
  );
};

/** Sello «PARTE 2» fijo en la cabecera (a la derecha del título, dentro de la zona segura). */
const SelloParte2: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = spring({ frame: f + 12, fps, config: { damping: 10 } });
  return (
    <div style={{ position: "absolute", top: 236, right: 140, rotate: "-8deg", scale: String(k), background: "#DC2626", color: "white", fontFamily: "Inter, sans-serif", fontWeight: 900, fontSize: 40, padding: "10px 22px", borderRadius: 14, border: "4px solid white", boxShadow: "0 6px 16px rgba(0,0,0,0.25)" }}>
      PARTE 2
    </div>
  );
};

/** Colchón nuevo con candado y moño, dibujado en código. */
const ColchonCandado: React.FC = () => (
  <svg viewBox="0 0 560 330" width={560} height={330} style={{ position: "absolute", inset: 0 }}>
    <rect width="560" height="330" fill="#FDF2F8" />
    <rect x="40" y="170" width="480" height="40" rx="10" fill="#A16207" />
    <rect x="60" y="210" width="20" height="60" fill="#854D0E" />
    <rect x="480" y="210" width="20" height="60" fill="#854D0E" />
    <rect x="40" y="100" width="480" height="80" rx="30" fill="#E0E7FF" stroke="#6366F1" strokeWidth="5" />
    {[100, 180, 260, 340, 420].map((x) => (
      <circle key={x} cx={x} cy={140} r={7} fill="#6366F1" />
    ))}
    {/* cadena */}
    <path d="M40 140 Q 280 60 520 140" stroke="#64748B" strokeWidth="8" fill="none" strokeDasharray="16 8" />
    {/* candado */}
    <path d="M255 150 v-30 a25 25 0 0 1 50 0 v30" stroke="#475569" strokeWidth="10" fill="none" />
    <rect x="240" y="148" width="80" height="66" rx="10" fill="#F59E0B" stroke="#92400E" strokeWidth="4" />
    <circle cx="280" cy="175" r="8" fill="#78350F" />
    <rect x="276" y="178" width="8" height="20" fill="#78350F" />
    {/* moño */}
    <path d="M420 60 l-40 -25 v50 z M420 60 l40 -25 v50 z" fill="#EF4444" />
    <circle cx="420" cy="60" r="12" fill="#B91C1C" />
    <text x="40" y="310" fontSize="30" fill="#9D174D" fontFamily="Roboto, sans-serif">nuevo · con candado 🔒</text>
  </svg>
);

export const W5016: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5016}
      pista="lay-back.mp3"
      nivelMusica={0.8}
      subY={1430}
      fondoFijo={({ inicios }) => {
        const m: MsgChat[] = [
          { de: "sistema", en: -1, escribe: 0, tipo: "sistema", texto: "📅 20 de diciembre" },
          { de: "sistema", en: 1.3, escribe: 0, tipo: "sistema", texto: "🔗 Tía Chuy se unió usando el enlace de invitación" },
          { de: "Tía Chuy", en: en(inicios, "tia", 0), escribe: 0.5, texto: "Hola familia 🥰 ¿ya les cayó a todos? nomás por saber 👀", hora: "09:00" },
          { de: "Primo Charly", en: en(inicios, "primo", 0), escribe: 0.4, texto: "Primo, lo de los $2,000… ¿sigue en pie? 🙏", hora: "09:01", reaccion: { emoji: "😂", en: en(inicios, "mama", 0.5) } },
          { de: "Mamá", en: en(inicios, "mama", 0), escribe: 0.4, texto: "Mijo, ¿y los $500 de la luz? Ya son $700 😩", hora: "09:01" },
          { de: "Abuelita", en: en(inicios, "abuelita", 0), escribe: 0.4, tipo: "foto", dibujo: <ColchonCandado />, altoDibujo: 330, hora: "09:02" },
          { de: "yo", en: en(inicios, "giro", 0.4), escribe: 0, texto: "Mi aguinaldo ya está apartado 😇", nota: "📌 Mensaje fijado", hora: "09:03" },
          { de: "Tía Chuy", en: en(inicios, "tia2", 0), escribe: 0.5, texto: "¿Apartado dónde, mijo? nomás por saber 👀", hora: "09:03" },
          { de: "sistema", en: en(inicios, "remate", 0.2), escribe: 0, tipo: "sistema", texto: "Tú eliminaste a Tía Chuy" },
          { de: "sistema", en: en(inicios, "remate", 1.4), escribe: 0, tipo: "sistema", texto: "🔗 Tía Chuy se unió usando el enlace de invitación" },
        ];
        return (
          <>
            <Chat titulo="Familia 🇲🇽🎄" info="Tú, Mamá, Tía Chuy, Primo Charly, Abuelita" miembros={MIEMBROS} mensajes={m} base={1322} tope={510} />
            <SelloParte2 />
            <Sfx s="ding" volumen={0.4} en={1.3} />
            <Sfx s="click" volumen={0.5} en={en(inicios, "giro", 0.4)} />
            <Sfx s="impacto" volumen={0.45} en={en(inicios, "remate", 0.2)} />
            <Sfx s="impacto" volumen={0.5} en={en(inicios, "remate", 1.4)} />
          </>
        );
      }}
    />
  ) : null;
