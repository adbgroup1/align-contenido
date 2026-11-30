import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DefEscena, Inicios, Montaje, Personaje, PropsVoz, Sfx } from "../kit";
import { Aviso, clamp, en, entrada, F, Notas, pesos, PersonaPlana, Renglon, useSeg } from "../estilos";

// W49-34 · «Yo solo pongo el lugar» (la posada) · Reel · ESTILO notas · CIERRE remate · sin lección · sin CTA
// H28 (comedia pura) + H26 (sin CTA) + H25 (línea citable). La nota del celular se llena sola con lo que le van
// pidiendo a Memo; el TOTAL sube de $0 a $4,850 y se pone rojo. Cifras de la historia (ejemplo propio).

export const EXTRA_W4934: Record<string, number> = { tamales: 0.7, dignidad: 0.8, remate: 1.5 };

type Item = { escena: string; s: number; texto: string; monto: number };
const ITEMS: Item[] = [
  { escena: "pinata", s: 0.55, texto: "piñata", monto: 350 },
  { escena: "ponche", s: 1.3, texto: "ponche", monto: 600 },
  { escena: "tamales", s: 0.45, texto: "tamales (de rajas)", monto: 1200 },
  { escena: "tamales", s: 1.15, texto: "sillas", monto: 480 },
  { escena: "tamales", s: 1.6, texto: "hielo", monto: 120 },
  { escena: "tamales", s: 2.05, texto: "desechables", monto: 300 },
  { escena: "tamales", s: 2.5, texto: "karaoke", monto: 1800 },
];

const SfxX: React.FC<{ s: string; en: number; volumen?: number; rate?: number }> = ({ s, en: t0, volumen = 0.4, rate = 1 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.round(t0 * fps)} layout="none" durationInFrames={Math.round(2 * fps)}>
      <Audio src={staticFile(`sfx/extra/${s}.wav`)} volume={volumen} playbackRate={rate} />
    </Sequence>
  );
};

/** Notificación del celular que baja desde arriba (la voz de la familia, escrita). */
const Notificacion: React.FC<{ desde: number; hasta: number; avatar: string; nombre: string; texto: string }> = ({ desde, hasta, avatar, nombre, texto }) => {
  const t = useSeg();
  if (t < desde || t > hasta + 0.4) return null;
  const k = entrada(t, desde, 0.35) * (1 - interpolate(t, [hasta, hasta + 0.3], [0, 1], clamp));
  return (
    <div
      style={{
        position: "absolute",
        top: 232,
        left: 60,
        right: 130,
        transform: `translateY(${(k - 1) * 260}px)`,
        opacity: Math.min(1, k * 1.4),
        background: "rgba(242,242,247,0.97)",
        borderRadius: 38,
        padding: "26px 30px",
        display: "flex",
        gap: 24,
        alignItems: "center",
        boxShadow: "0 18px 50px rgba(0,0,0,0.28)",
        fontFamily: F.roboto,
        zIndex: 5,
      }}
    >
      <div style={{ width: 92, height: 92, borderRadius: 24, background: "#34C759", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56, flex: "none" }}>{avatar}</div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32, color: "#1C1C1E", fontWeight: 700 }}>
          <span>{nombre}</span>
          <span style={{ fontWeight: 400, color: "#8E8E93", fontSize: 28 }}>ahora</span>
        </div>
        <div style={{ fontSize: 40, color: "#1C1C1E", marginTop: 4, lineHeight: 1.2 }}>{texto}</div>
      </div>
    </div>
  );
};

/** La nota entera: renglones, scroll solo y el TOTAL fijo abajo que va subiendo. */
const NotaPosada: React.FC<{ inicios: Inicios }> = ({ inicios }) => {
  const t = useSeg();
  const momentos = ITEMS.map((it) => en(inicios, it.escena, it.s));
  const renglones: Renglon[] = [
    { en: -3, texto: "yo solo pongo el lugar", check: true, grande: true, marcar: en(inicios, "hook", 3.0) },
    ...ITEMS.map((it, i) => ({ en: momentos[i], texto: `+ ${it.texto}  ${pesos(it.monto)}`, cps: it.escena === "tamales" ? 46 : 26, grande: true })),
    { en: en(inicios, "dignidad", 4.75), texto: "+ mi dignidad", cps: 30, grande: true, color: "#DC2626", tachar: en(inicios, "dignidad", 5.9) },
  ];
  // la nota hace scroll sola cuando ya no cabe (los tamales y lo que viene detrás)
  const scroll = interpolate(t, [en(inicios, "tamales", 1.4), en(inicios, "tamales", 2.9)], [0, 330], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  // total: cada concepto suma en 0,35 s
  const total = ITEMS.reduce((a, it, i) => a + it.monto * interpolate(t, [momentos[i] + 0.25, momentos[i] + 0.6], [0, 1], clamp), 0);
  const rojo = total > 2000;
  const golpe = Math.max(0, ...momentos.map((m) => 1 - Math.abs(t - (m + 0.45)) / 0.25));
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${-scroll}px)` }}>
        <Notas titulo="POSADA EN MI CASA 🎉" fecha="12 de diciembre, 22:14" renglones={renglones} sonido={false} />
      </div>
      {/* TOTAL fijo abajo */}
      <div
        style={{
          position: "absolute",
          left: 70,
          right: 140,
          top: 1280,
          height: 150,
          borderRadius: 30,
          background: rojo ? "#DC2626" : "#F2F2F7",
          color: rojo ? "#fff" : "#1C1C1E",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 44px",
          fontFamily: F.roboto,
          fontWeight: 900,
          transform: `scale(${1 + golpe * 0.06})`,
          boxShadow: rojo ? "0 12px 40px rgba(220,38,38,0.45)" : "0 6px 20px rgba(0,0,0,0.08)",
        }}
      >
        <span style={{ fontSize: 52 }}>TOTAL</span>
        <span style={{ fontSize: 92, fontVariantNumeric: "tabular-nums" }}>{pesos(Math.round(total / 10) * 10)}</span>
      </div>
      {/* sonido: tecleo y caja registradora en cada concepto */}
      {momentos.map((m, i) => (
        <React.Fragment key={i}>
          <Sfx s="tick" volumen={0.15} en={m} />
          {i < 3 || i === ITEMS.length - 1 ? <Sfx s="ding" volumen={0.32} en={m + 0.4} /> : null}
        </React.Fragment>
      ))}
      <Sfx s="pop" volumen={0.35} en={en(inicios, "hook", 3.0)} />
      <SfxX s="rayon" en={en(inicios, "dignidad", 5.9)} volumen={0.45} />
    </AbsoluteFill>
  );
};

/** Escena 5: Memo, pequeñito sobre la nota, y la frase citable arriba. */
const Dignidad: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const k = entrada(t, 0.1, 0.45);
  const cita = entrada(t, 5.45, 0.4);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `rgba(15,23,42,${0.35 * k})` }} />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 90,
          right: 140,
          transform: `scale(${0.6 + cita * 0.4}) rotate(-2deg)`,
          opacity: Math.min(1, cita * 1.5),
          background: "#FDE68A",
          borderRadius: 18,
          padding: "34px 40px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
          fontFamily: F.caveat,
          fontWeight: 700,
          fontSize: 72,
          lineHeight: 1.05,
          color: "#1C1917",
          textAlign: "center",
        }}
      >
        «Yo solo puse el lugar… y la dignidad»
      </div>
      <Personaje x={800} y={1230} escala={1.15} color="#B91C1C" expresion="triste" pose="encoge" accesorio="santa" colorAccesorio="#16A34A" entra="abajo" delay={0.1} mirar="izq" />
      {/* ojeras */}
      <Ojeras t={t} />
      <Sfx s="swoosh" volumen={0.3} en={5.45} />
    </AbsoluteFill>
  );
};

const Ojeras: React.FC<{ t: number }> = ({ t }) => {
  const o = interpolate(t, [0.5, 0.9], [0, 0.55], clamp);
  return (
    <svg style={{ position: "absolute", left: 0, top: 0 }} width={1080} height={1920}>
      <ellipse cx={772} cy={1003} rx={20} ry={6} fill="#4C1D95" opacity={o} />
      <ellipse cx={828} cy={1003} rx={20} ry={6} fill="#4C1D95" opacity={o} />
    </svg>
  );
};

/** Escena 6: suena el timbre, se abre la puerta y la familia llega con… una bolsa de hielo. */
const Remate: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const cae = entrada(t, 0, 0.3); // la puerta tapa la nota
  const abre = interpolate(t, [0.7, 1.3], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const bolsa = entrada(t, 1.45, 0.35);
  const rotulo = entrada(t, 1.6, 0.35);
  return (
    <AbsoluteFill style={{ transform: `translateY(${(1 - cae) * 1920}px)` }}>
      {/* pared */}
      <AbsoluteFill style={{ background: "linear-gradient(#7C2D12, #451A03)" }} />
      {/* hueco de la puerta: la calle de noche con papel picado */}
      <div style={{ position: "absolute", left: 160, top: 360, width: 760, height: 1000, background: "linear-gradient(#0B1026, #1E2A78)", borderRadius: "12px 12px 0 0", overflow: "hidden" }}>
        <svg width={760} height={200} style={{ position: "absolute", top: 30 }}>
          <path d="M0 40 Q380 110 760 40" stroke="#fff" strokeWidth={3} fill="none" opacity={0.6} />
          {Array.from({ length: 9 }).map((_, i) => {
            const x = 40 + i * 85;
            const y = 40 + Math.sin((x / 760) * Math.PI) * 35;
            const c = ["#F43F5E", "#FACC15", "#22C55E", "#38BDF8", "#A855F7"][i % 5];
            return <rect key={i} x={x - 26} y={y} width={52} height={64} fill={c} rx={4} transform={`rotate(${Math.sin(t * 3 + i) * 6} ${x} ${y})`} />;
          })}
        </svg>
        <PersonaPlana x={330} y={980} escala={1.15} cuerpo="#7C3AED" cuerpo2="#5B21B6" lentes boca="sonrisa" brazoDer={55 * bolsa} semilla={1.3} />
        {/* la única aportación: una bolsa de hielo */}
        <div
          style={{
            position: "absolute",
            left: 250,
            top: 690,
            zIndex: 3,
            width: 190,
            height: 230,
            transform: `scale(${bolsa}) rotate(${Math.sin(t * 5) * 5}deg)`,
            transformOrigin: "50% 0%",
            borderRadius: 34,
            background: "linear-gradient(#F0F9FF, #BAE6FD)",
            border: "7px solid #38BDF8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: F.roboto,
            fontWeight: 900,
            fontSize: 44,
            color: "#0369A1",
            boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
          }}
        >
          HIELO
        </div>
        <PersonaPlana x={520} y={990} escala={0.95} cuerpo="#E11D48" cuerpo2="#9F1239" boca="sonrisa" brazoIzq={-30} semilla={2.1} />
        <PersonaPlana x={670} y={990} escala={0.9} cuerpo="#0891B2" cuerpo2="#155E75" bigote sombrero boca="picara" semilla={3.4} />
      </div>
      {/* puerta que se abre hacia dentro */}
      <div
        style={{
          position: "absolute",
          left: 160,
          top: 360,
          width: 760,
          height: 1000,
          transformOrigin: "left center",
          transform: `perspective(1600px) rotateY(${-abre * 86}deg)`,
          background: "linear-gradient(90deg, #92400E, #B45309)",
          borderRadius: "12px 12px 0 0",
          boxShadow: "inset 0 0 0 18px #78350F",
        }}
      >
        <div style={{ position: "absolute", right: 60, top: 500, width: 44, height: 44, borderRadius: 22, background: "#FACC15" }} />
        <div style={{ position: "absolute", left: 180, top: 120, width: 400, height: 300, borderRadius: 200, border: "18px solid #15803D" }} />
      </div>
      {/* rótulo del remate */}
      <div
        style={{
          position: "absolute",
          top: 236,
          left: 90,
          right: 130,
          textAlign: "center",
          transform: `scale(${0.7 + rotulo * 0.3})`,
          opacity: rotulo,
          fontFamily: F.roboto,
          fontWeight: 900,
          fontSize: 50,
          color: "#fff",
          background: "rgba(0,0,0,0.55)",
          borderRadius: 20,
          padding: "14px 20px",
        }}
      >
        🔔 Llegaron · traen: <span style={{ color: "#7DD3FC" }}>1 bolsa de hielo</span>
      </div>
      <Aviso caja y={1474} />
      <Sfx s="ding" volumen={0.45} en={0.05} />
      <Sfx s="ding" volumen={0.45} en={0.35} />
      <Sfx s="whoosh" volumen={0.3} en={0.7} />
      <Sfx s="pop" volumen={0.4} en={1.45} />
    </AbsoluteFill>
  );
};

const ESCENAS: DefEscena[] = [
  { id: "hook", render: () => null },
  { id: "pinata", render: () => null },
  { id: "ponche", render: () => null },
  { id: "tamales", render: () => null },
  { id: "dignidad", render: ({ dur }) => <Dignidad dur={dur} /> },
  { id: "remate", render: ({ dur }) => <Remate dur={dur} /> },
];

export const W4934: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W4934}
      pista="long-day.mp3"
      subtitulos="ninguno"
      fondoFijo={({ inicios }) => <NotaPosada inicios={inicios} />}
      capa={({ inicios }) => (
        <>
          <Notificacion desde={en(inicios, "pinata", -0.25)} hasta={en(inicios, "ponche", -0.2)} avatar="💅🏽" nombre="Tía Chuy" texto="¿y la piñata, mijo? 🪅" />
          <Notificacion desde={en(inicios, "ponche", -0.1)} hasta={en(inicios, "tamales", -0.2)} avatar="👩🏽" nombre="Mamá ❤️❤️❤️" texto="Mijo, el ponche lo haces tú, ¿verdad?" />
          <Notificacion desde={en(inicios, "tamales", -0.1)} hasta={en(inicios, "dignidad", -0.2)} avatar="💅🏽" nombre="Tía Chuy" texto="¿Y los tamales? Los de rajas, eh 🫔" />
          <Sfx s="pop" volumen={0.4} en={en(inicios, "pinata", -0.2)} />
          <Sfx s="pop" volumen={0.4} en={en(inicios, "ponche", -0.05)} />
          <Sfx s="pop" volumen={0.4} en={en(inicios, "tamales", -0.05)} />
        </>
      )}
    />
  ) : null;
