// Prueba: el personaje de Alain como narrador dentro de una escena del kit.
// Las 3 versiones (v1 3D, v2 caricatura, v3 pixel art) en la misma escena, una tras otra,
// y al final las tres juntas. Sin voz: solo para comparar cómo queda. No se publica.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../brand";
import { Cifra, Fondo, Pildora } from "../kit";

type Version = { src: string; nombre: string; pixel?: boolean };
const VERSIONES: Version[] = [
  { src: "personaje/alain-v1.png", nombre: "v1 · 3D" },
  { src: "personaje/alain-v2.png", nombre: "v2 · caricatura" },
  { src: "personaje/alain-v3.png", nombre: "v3 · pixel art", pixel: true },
];
const SEG = 150; // 5 s por versión
export const DURACION_EJALAIN = SEG * VERSIONES.length + 120;

const FRASE = ["Si", "en", "2015", "hubieras", "metido", "100", "dólares", "en", "el", "S&P", "500…"];

// El narrador: entra rebotando, respira y «habla» con un leve vaivén mientras salen las palabras.
const Narrador: React.FC<{ v: Version; alto?: number; x?: number; hablando?: boolean }> = ({
  v,
  alto = 900,
  x = -60,
  hablando = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entra = spring({ frame, fps, config: { damping: 11, mass: 0.7 } });
  const habla = hablando && frame > 20 && frame < 110 ? Math.abs(Math.sin(frame / 3.2)) : 0;
  const respira = Math.sin(frame / 18) * 0.012;
  return (
    <Img
      src={staticFile(v.src)}
      style={{
        position: "absolute",
        bottom: 0,
        left: x,
        height: alto,
        transformOrigin: "50% 100%",
        translate: `0px ${(1 - entra) * 700 - habla * 10}px`,
        scale: `${1 - respira + habla * 0.015} ${1 + respira + habla * 0.025}`,
        rotate: `${Math.sin(frame / 9) * (hablando ? 1.5 : 0.5)}deg`,
        imageRendering: v.pixel ? "pixelated" : "auto",
        filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.45))",
      }}
    />
  );
};

const Escena: React.FC<{ v: Version }> = ({ v }) => {
  const frame = useCurrentFrame();
  const n = Math.min(FRASE.length, Math.max(0, Math.floor((frame - 20) / 8)));
  return (
    <AbsoluteFill>
      <Fondo tono="azul" />
      <div style={{ position: "absolute", top: 150, width: "100%", display: "flex", justifyContent: "center" }}>
        <Pildora bg={COLORS.accent} color={COLORS.navy} size={44}>
          {v.nombre}
        </Pildora>
      </div>
      <div style={{ position: "absolute", top: 380, right: 70, textAlign: "right" }}>
        <div style={{ color: COLORS.light, fontSize: 42, fontWeight: 700, marginBottom: 10 }}>hoy tendrías</div>
        <Cifra a={330} de={100} inicio={1.2} fin={3} formato={(x) => `$${Math.round(x)}`} size={190} />
        <div style={{ color: COLORS.light, fontSize: 30, opacity: 0.7, marginTop: 14 }}>aprox., dato histórico</div>
      </div>
      <Narrador v={v} />
      {/* Subtítulo de la frase del narrador */}
      <div
        style={{
          position: "absolute",
          bottom: 330,
          right: 60,
          width: 560,
          padding: "26px 32px",
          borderRadius: 32,
          background: "white",
          color: COLORS.navy,
          fontSize: 50,
          fontWeight: 800,
          lineHeight: 1.15,
          opacity: n > 0 ? 1 : 0,
          boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
        }}
      >
        {FRASE.slice(0, n).join(" ")}
      </div>
    </AbsoluteFill>
  );
};

const Juntas: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Fondo tono="azul" />
      <div style={{ position: "absolute", top: 180, width: "100%", textAlign: "center", color: "white", fontSize: 70, fontWeight: 900 }}>
        ¿Cuál narra?
      </div>
      {VERSIONES.map((v, i) => (
        <div key={v.src} style={{ position: "absolute", left: i * 360, bottom: 300, width: 360, height: 760 }}>
          <Sequence from={i * 8} layout="none">
            <Narrador v={v} alto={720} x={i === 1 ? -20 : -40} hablando={false} />
          </Sequence>
          <div
            style={{
              position: "absolute",
              bottom: -110,
              width: "100%",
              textAlign: "center",
              color: COLORS.light,
              fontSize: 40,
              fontWeight: 800,
              opacity: interpolate(frame, [20, 35], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          >
            {v.nombre}
          </div>
        </div>
      ))}
    </AbsoluteFill>
  );
};

export const EJAlain: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: "Inter, sans-serif" }}>
    {VERSIONES.map((v, i) => (
      <Sequence key={v.src} from={i * SEG} durationInFrames={SEG}>
        <Escena v={v} />
      </Sequence>
    ))}
    <Sequence from={SEG * VERSIONES.length}>
      <Juntas />
    </Sequence>
  </AbsoluteFill>
);
