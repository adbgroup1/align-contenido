// Ejemplo: Alain (personaje v2) como narrador, con boca al ritmo de la voz y cambios de pose.
// Sin voz real todavía: los tiempos de las palabras son de mentira (como los que da ElevenLabs).
// Sirve de plantilla para Producción. No se publica.
import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { COLORS } from "../brand";
import { Cifra, Fondo, Pildora, type Palabra } from "../kit";
import { Alain, type PoseAlain } from "../estilos/alain";

// Reparte las palabras de una frase en el tiempo, como si fueran los tiempos de ElevenLabs.
const tiempos = (frase: string, desde = 0.4, ritmo = 0.32): Palabra[] =>
  frase.split(" ").map((t, i) => ({ t, inicio: desde + i * ritmo, fin: desde + i * ritmo + ritmo * 0.85 }));

type Plano = { pose: PoseAlain; frase: string; dur: number; cifra?: boolean };
const PLANOS: Plano[] = [
  { pose: "habla", frase: "Si en 2015 hubieras metido cien dólares en el S&P 500…", dur: 110 },
  { pose: "senala", frase: "hoy tendrías unos trescientos veinte.", dur: 75, cifra: true },
  { pose: "sorpresa", frase: "¡Más del triple!", dur: 45, cifra: true },
  { pose: "habla", frase: "Pero eso no es lo más loco…", dur: 70 },
  { pose: "movil", frase: "", dur: 40 },
  { pose: "panico", frase: "", dur: 40 },
  { pose: "billetes", frase: "", dur: 50 },
];
export const DURACION_EJALAIN = PLANOS.reduce((s, p) => s + p.dur, 0);

const Bocadillo: React.FC<{ texto: string }> = ({ texto }) =>
  texto ? (
    <div
      style={{
        position: "absolute",
        top: 1050,
        right: 50,
        width: 560,
        padding: "26px 32px",
        borderRadius: 32,
        background: "white",
        color: COLORS.navy,
        fontSize: 50,
        fontWeight: 800,
        lineHeight: 1.15,
        boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
      }}
    >
      {texto}
    </div>
  ) : null;

export const EJAlain: React.FC = () => {
  let desde = 0;
  return (
    <AbsoluteFill style={{ fontFamily: "Inter, sans-serif" }}>
      <Fondo tono="azul" />
      <div style={{ position: "absolute", top: 150, width: "100%", display: "flex", justifyContent: "center" }}>
        <Pildora bg={COLORS.accent} color={COLORS.navy} size={44}>
          Alain · prueba de narrador
        </Pildora>
      </div>
      {PLANOS.map((p, i) => {
        const from = desde;
        desde += p.dur;
        return (
          <Sequence key={i} from={from} durationInFrames={p.dur}>
            {p.cifra && (
              <div style={{ position: "absolute", top: 420, right: 70, textAlign: "right" }}>
                <div style={{ color: COLORS.light, fontSize: 42, fontWeight: 700 }}>hoy tendrías</div>
                <Cifra a={320} de={100} fin={p.pose === "senala" ? 1.4 : 0.01} formato={(x) => `$${Math.round(x)}`} size={190} />
                <div style={{ color: COLORS.light, fontSize: 28, opacity: 0.7 }}>aprox. · no garantiza nada</div>
              </div>
            )}
            <Alain pose={p.pose} palabras={p.frase ? tiempos(p.frase) : undefined} alto={1000} x={-90} entrada={i === 0} />
            <Bocadillo texto={p.frase} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
