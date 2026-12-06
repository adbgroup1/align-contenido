import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DefEscena, Montaje, PropsVoz, Sfx } from "../kit";
import { Aviso, Chat, en, MsgChat } from "../estilos";

// W50-15 · «Nunca, NUNCA digas en el grupo del trabajo que ya te cayó el bono» · Reel · ESTILO chat (grupo de
// oficina) · CIERRE remate (sin CTA). DESPEGA · variación de W49-25 sin la Tía Chuy (contraste para H46), misma
// narradora. El grupo cambia de nombre en el remate. Sin empresa ni marca; $500 de la historia.

export const EXTRA_W5015: Record<string, number> = { hook: 0.3, jefe: 0.4, tono: 0.4, lupita: 3.0, remate: 2.6 };

const MIEMBROS = {
  "Lic. Ramírez": { color: "#1D4ED8", avatar: "👔" },
  Toño: { color: "#059669", avatar: "🧑🏽‍💻" },
  "Lupita (Contabilidad)": { color: "#B91C1C", avatar: "🧾" },
};

const ESCENAS: DefEscena[] = ["hook", "jefe", "tono", "lupita", "remate"].map((id) => ({
  id,
  estiloSub: id === "hook" || id === "remate" ? "caja" : "ninguno",
  render: ({ dur }) => (id === "hook" ? <Gancho dur={dur} /> : id === "remate" ? <Aviso caja y={1474} /> : null),
}));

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
        <div style={{ fontSize: 56, marginTop: 8 }}>
          digas en el <span style={{ color: "#1D4ED8" }}>grupo del trabajo 💼</span>
        </div>
        <div style={{ fontSize: 56 }}>que ya te cayó el bono</div>
      </div>
      <Sfx s="impacto" volumen={0.4} en={1.0} />
    </AbsoluteFill>
  );
};

/** El chat con el título del grupo que cambia en el remate. */
const ChatOficina: React.FC<{ m: MsgChat[]; cambio: number }> = ({ m, cambio }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ya = f / fps >= cambio;
  return (
    <Chat
      titulo={ya ? "Cooperación posada 🎄 $500 c/u" : "Equipo Ventas 💼🔥"}
      info={ya ? "Lic. Ramírez cambió el nombre del grupo" : "Lic. Ramírez, Toño, Lupita, tú y 9 más"}
      miembros={MIEMBROS}
      mensajes={m}
      base={1322}
      tope={510}
    />
  );
};

export const W5015: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5015}
      pista="tech-synthpop.mp3"
      nivelMusica={0.8}
      subY={1430}
      fondoFijo={({ inicios }) => {
        const l = en(inicios, "lupita", 0);
        const r = en(inicios, "remate", 0);
        const m: MsgChat[] = [
          { de: "yo", en: -1, escribe: 0, texto: "¡Ya cayó el bono! 🥳", hora: "15:30" },
          { de: "Lic. Ramírez", en: en(inicios, "jefe", 0), escribe: 0.5, texto: "¡Qué bien! 👏 Ya que andas con lana, ¿te quedas a cerrar el sábado?", hora: "15:31" },
          { de: "Toño", en: en(inicios, "tono", 0), escribe: 0.4, texto: "Compa, ¿me adelantas mi número de la tanda? nomás tantito 🙏", hora: "15:31" },
          { de: "Lupita (Contabilidad)", en: l, escribe: 0.4, texto: "Ese bono se depositó por error 🙂", hora: "15:32", reaccion: { emoji: "👍", en: l + 2.4 } },
          { de: "yo", en: l + 1.1, escribe: 0, tipo: "sticker", texto: "😨", hora: "15:32" },
          { de: "yo", en: l + 1.9, escribe: 0, texto: "¿¿Lupita??", hora: "15:32" },
          { de: "sistema", en: l + 3.0, escribe: 0, tipo: "sistema", texto: "⏱️ 3 min después" },
          { de: "Lupita (Contabilidad)", en: l + 3.5, escribe: 0.4, texto: "Es broma 😂", hora: "15:35" },
          { de: "sistema", en: r, escribe: 0, tipo: "sistema", texto: "Lic. Ramírez cambió el nombre a «Cooperación posada 🎄 $500 c/u»" },
          { de: "Lic. Ramírez", en: r + 1.3, escribe: 0.4, texto: "Tú pones el pozole 😊", hora: "15:36" },
        ];
        return (
          <>
            <ChatOficina m={m} cambio={r} />
            <Sfx s="impacto" volumen={0.45} en={r} />
          </>
        );
      }}
    />
  ) : null;
