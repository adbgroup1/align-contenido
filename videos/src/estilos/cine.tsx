/* =====================================================================
   CINE · película de animación 3D con escenas dibujadas por ChatGPT
   Cada escena tiene pose A y pose B, idénticas salvo el gesto: se alternan como fotogramas de animación.
   La cámara respira siempre, y de una misma imagen salen varios encuadres (plano general, primer plano).
   Las escenas se dibujan en la nube cada noche: .claude/skills/align-imagenes/CHATGPT.md. Ejemplo: EJ-puerta.
   ===================================================================== */
import { noise2D } from "@remotion/noise";
import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Encuadre: qué punto de la imagen queda en el centro (0–1) y cuánto se acerca. */
export type Encuadre = { x?: number; y?: number; z?: number };
/** Cambio de pose: segundo de la escena en que entra esa imagen. */
export type Pose = { en: number; img: string };

export const PlanoCine: React.FC<{
  poses: Pose[];
  desde?: Encuadre;
  hasta?: Encuadre;
  /** Segundos en que la cámara recibe un golpe (portazo, susto). */
  golpes?: number[];
  /** Curva del movimiento: «lento» de principio a fin; «latigazo» llega en 0,35 s. */
  ritmo?: "lento" | "latigazo";
  enLatigazo?: number;
  children?: React.ReactNode;
}> = ({ poses, desde = {}, hasta, golpes = [], ritmo = "lento", enLatigazo = 0, children }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const a = { x: 0.5, y: 0.5, z: 1.04, ...desde };
  const b = { ...a, z: a.z + 0.06, ...hasta };
  const p =
    ritmo === "latigazo"
      ? interpolate(t, [enLatigazo, enLatigazo + 0.35], [0, 1], { ...clamp, easing: Easing.bezier(0.3, 0, 0.1, 1) })
      : interpolate(frame, [0, durationInFrames], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const mix = (k: "x" | "y" | "z") => a[k] + (b[k] - a[k]) * p;
  let dx = noise2D("cx", frame / 70, 0) * 7;
  let dy = noise2D("cy", frame / 70, 0) * 7;
  let rot = noise2D("cr", frame / 100, 0) * 0.3;
  for (const g of golpes) {
    const k = frame - Math.round(g * fps);
    if (k >= 0 && k < 9) {
      const f = (1 - k / 9) ** 2;
      dx += (k % 2 ? 1 : -1) * 13 * f;
      dy += (k % 3 ? -1 : 1) * 15 * f;
      rot += (k % 2 ? 0.5 : -0.5) * f;
    }
  }
  // pose activa y pequeño «estirón» al cambiar, como en la animación por poses
  const idx = poses.reduce((m, q, i) => (t >= q.en ? i : m), 0);
  const k = frame - Math.round(poses[idx].en * fps);
  const tiron = idx > 0 && k < 7 ? Math.sin((k / 7) * Math.PI) * 0.012 : 0;
  const z = Math.max(1.03, mix("z"));
  const lim = (v: number) => Math.min(1 - 0.5 / z, Math.max(0.5 / z, v)); // nunca se ve el borde
  const W = 1080, H = 1920;
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#120B08" }}>
      <AbsoluteFill
        style={{
          transformOrigin: "0 0",
          transform: `translate(${W / 2 - lim(mix("x")) * W * z + dx}px, ${H / 2 - lim(mix("y")) * H * z + dy}px) scale(${z}) rotate(${rot}deg)`,
        }}
      >
        {poses.map((q, i) => (
          <Img
            key={i}
            src={staticFile(q.img)}
            style={{
              position: "absolute",
              inset: 0,
              width: W,
              height: H,
              objectFit: "cover",
              transformOrigin: "50% 100%",
              transform: `scale(${1 - tiron * 0.5}, ${1 + tiron})`,
              // la que entra tapa a la anterior en 2 fotogramas
              opacity: i < idx ? (i === idx - 1 && k < 2 ? 1 : 0) : i === idx ? (idx === 0 ? 1 : interpolate(k, [0, 2], [0.45, 1], clamp)) : 0,
            }}
          />
        ))}
        {children}
      </AbsoluteFill>
      <Ambiente />
    </AbsoluteFill>
  );
};

/** Polvo en la luz, viñeta y una lámpara que respira: lo que hace que una imagen fija parezca rodada. */
const Ambiente: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 60% 20%, rgba(255,190,110,0.16), transparent 50%)", opacity: 0.75 + noise2D("luz", frame / 9, 0) * 0.25, mixBlendMode: "screen" }} />
      {Array.from({ length: 16 }, (_, i) => {
        const y = (1500 - ((frame * (0.5 + (i % 5) * 0.16) + i * 127) % 1500)) % 1500;
        return <div key={i} style={{ position: "absolute", left: ((i * 211) % 1080) + noise2D("p", i, frame / 80) * 40, top: y + 100, width: 4 + (i % 3) * 2, height: 4 + (i % 3) * 2, borderRadius: 9, background: "#FFE3B0", filter: "blur(1.5px)", opacity: 0.18 + 0.2 * Math.abs(noise2D("o", i, frame / 30)) }} />;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 58%, rgba(10,5,3,0.55) 82%, rgba(10,5,3,0.75) 100%), radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(10,5,3,0.45) 100%)" }} />
    </AbsoluteFill>
  );
};

/** Alterna dos poses mientras se habla, a ritmo de sílaba larga. Devuelve la lista para `poses`. */
export const alternar = (a: string, b: string, desde: number, hasta: number, cada = 0.42): Pose[] => {
  const out: Pose[] = [];
  for (let s = desde, i = 0; s < hasta; s += cada * (i % 3 === 1 ? 1.5 : 1), i++) out.push({ en: s, img: i % 2 ? b : a });
  return out;
};

/** Sonido de cualquier archivo de public/sfx. */
export const Son: React.FC<{ f: string; en?: number; vol?: number; dur?: number; rate?: number }> = ({ f, en = 0, vol = 0.4, dur = 3, rate = 1 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.round(en * fps)} durationInFrames={Math.round(dur * fps)} layout="none">
      <Audio src={staticFile(`sfx/${f}`)} volume={vol} playbackRate={rate} />
    </Sequence>
  );
};
