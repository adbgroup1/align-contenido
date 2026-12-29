/* PILOTO (29 dic 2026) · «Anoche llamaron a la puerta. Era yo.» Película de animación 3D: sin paneles, contadores ni cifras. */
import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { alternar, PlanoCine, Son } from "../estilos/cine";
import { Aviso } from "../estilos";
import { DefEscena, EscenaVoz, Montaje, PropsVoz } from "../kit";

const I = (n: string) => `img/EJ-puerta/${n}.jpg`;
export const EXTRA_EJPUERTA: Record<string, number> = { hook: 0.15, prestas: 0.1, otro: 0.1, cama: 0.3, cierre: 0.4, hoy: 1.0 };

/** Segundo en que se dice la palabra n (la voz entra 0,1 s después de empezar la escena). */
const en = (v: EscenaVoz, n: number) => (v.palabras[Math.min(n, v.palabras.length - 1)]?.inicio ?? 0) + 0.1;

const Fundido: React.FC<{ seg: number }> = ({ seg }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames: d } = useVideoConfig();
  return <AbsoluteFill style={{ background: "#0A0503", opacity: interpolate(f, [d - seg * fps, d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }} />;
};

const ESCENAS: DefEscena[] = [
  {
    id: "hook",
    render: ({ voz: v }) => (
      <>
        <PlanoCine poses={[{ en: 0, img: I("e1") }, { en: en(v, 5) - 0.15, img: I("e1b") }]} desde={{ x: 0.5, y: 0.48, z: 1.06 }} hasta={{ x: 0.42, y: 0.33, z: 1.75 }} ritmo="latigazo" enLatigazo={en(v, 5) - 0.15} golpes={[0.02, 0.22, 0.43]} />
        <Son f="toc-toc.wav" vol={0.75} />
        <Son f="extra/bombo.wav" en={en(v, 5) - 0.15} vol={0.35} />
      </>
    ),
  },
  { id: "setenta", render: () => (<><PlanoCine poses={[{ en: 0, img: I("e2") }]} desde={{ x: 0.52, y: 0.5, z: 1.05 }} hasta={{ x: 0.56, y: 0.42, z: 1.35 }} /><Son f="lluvia.wav" vol={0.4} dur={6} /></>) },
  { id: "prestas", render: () => (<><PlanoCine poses={[{ en: 0, img: I("e2b") }]} desde={{ x: 0.56, y: 0.32, z: 1.85 }} hasta={{ z: 1.95 }} /><Son f="lluvia.wav" vol={0.32} dur={5} /></>) },
  { id: "ahorros", render: () => <PlanoCine poses={[{ en: 0, img: I("e3b") }]} desde={{ x: 0.22, y: 0.31, z: 1.9 }} hasta={{ z: 2.0 }} /> },
  {
    id: "risa",
    render: ({ voz: v, dur }) => (
      <PlanoCine
        poses={[{ en: 0, img: I("e3") }, ...alternar(I("e3b"), I("e3"), en(v, 3), dur / 30 - 1.1, 0.7), { en: dur / 30 - 1.1, img: I("e3b") }]}
        desde={{ x: 0.5, y: 0.42, z: 1.12 }}
        hasta={{ x: 0.6, y: 0.36, z: 1.5 }}
      />
    ),
  },
  {
    id: "otro",
    render: ({ voz: v }) => (
      <>
        <PlanoCine poses={[{ en: 0, img: I("e3b") }]} desde={{ x: 0.5, y: 0.42, z: 1.15 }} hasta={{ x: 0.82, y: 0.2, z: 2.1 }} ritmo="latigazo" enLatigazo={0.35} golpes={[0.35, 0.56, 0.77]} />
        {/* «¡Otro yo!» se ve en el mismo instante en que se dice */}
        <Sequence from={Math.round((en(v, 4) - 0.1) * 30)}>
          <PlanoCine poses={[{ en: 0, img: I("e4") }]} desde={{ x: 0.5, y: 0.5, z: 1.03 }} hasta={{ x: 0.5, y: 0.46, z: 1.12 }} golpes={[0.02]} />
        </Sequence>
        <Son f="toc-toc.wav" en={0.35} vol={0.8} />
        <Son f="whoosh.wav" en={Math.max(0, en(v, 4) - 0.1)} vol={0.25} />
      </>
    ),
  },
  {
    id: "flores",
    render: ({ voz: v, dur }) => (
      <>
        <PlanoCine poses={[{ en: 0, img: I("e4") }, ...alternar(I("e4b"), I("e4"), en(v, 2), dur / 30 - 0.3, 0.75)]} desde={{ x: 0.48, y: 0.4, z: 1.3 }} hasta={{ x: 0.46, y: 0.32, z: 1.6 }} />
        <Son f="extra/trompetas.wav" vol={0.22} />
      </>
    ),
  },
  {
    id: "cama",
    render: ({ voz: v }) => (
      <>
        <PlanoCine poses={[{ en: 0, img: I("e5") }, { en: en(v, 5), img: I("e5b") }]} desde={{ x: 0.5, y: 0.45, z: 1.04 }} hasta={{ x: 0.5, y: 0.37, z: 1.9 }} ritmo="latigazo" enLatigazo={en(v, 5)} />
        <Son f="extra/rayon.wav" en={en(v, 5)} vol={0.22} />
      </>
    ),
  },
  { id: "cierre", render: () => (<><PlanoCine poses={[{ en: 0, img: I("e7") }]} desde={{ z: 1.35, x: 0.5, y: 0.42 }} hasta={{ z: 1.06, x: 0.5, y: 0.5 }} /><Son f="ronquido.wav" vol={0.35} dur={5} /></>) },
  {
    id: "hoy",
    render: () => (
      <>
        <PlanoCine poses={[{ en: 0, img: I("e7b") }]} desde={{ z: 1.5, x: 0.5, y: 0.42 }} hasta={{ z: 1.62 }} golpes={[0.02]} />
        <Son f="sello.mp3" vol={0.55} />
        <Son f="ronquido.wav" en={0.9} vol={0.3} dur={5} />
        <Aviso y={1520} texto="Historia inventada. No es asesoramiento financiero." />
        <Fundido seg={0.35} />
      </>
    ),
  },
];

export const EJPuerta: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? <Montaje videoId={videoId} voz={voz} escenas={ESCENAS} extra={EXTRA_EJPUERTA} pista="quiet-courtyard.mp3" nivelMusica={1.6} subtitulos="limpio" subY={450} nivelVoz={0.95} /> : null;
