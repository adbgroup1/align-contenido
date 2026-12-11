// Alain, el narrador animado (personaje v2, caricatura 3D; elegido por Andrés el 11 dic 2026).
// Imágenes en public/personaje/alain/: 19 poses (ver PoseAlain) y bocas de la pose
// «habla» (boca-cerrada, boca-entre, boca-a, boca-o). Todas en lienzos del mismo tamaño con los pies abajo, así que
// cambiar de pose o de boca no hace saltar al personaje.
//
// Uso: <Alain pose="habla" palabras={escena.palabras} alto={900} x={-40} />
// Con «palabras» (los tiempos de la voz de ElevenLabs) mueve la boca al ritmo de la voz; sin ellas, solo respira.
import React from "react";
import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { Palabra } from "../kit";

export type PoseAlain =
  // de la hoja de 6 (más pequeñas: no pasar de alto ≈ 1100)
  | "habla" | "senala" | "sorpresa" | "piensa" | "celebra" | "encoge"
  // sueltas a tamaño completo (11 dic): sirven para planos grandes
  | "sentado" | "caminando" | "billetes" | "pulgar" | "movil" | "idea" | "enfadado" | "triste"
  | "carcajada" | "salta" | "brazos-cruzados" | "presenta" | "panico";
type Boca = "boca-cerrada" | "boca-entre" | "boca-a" | "boca-o";

const ruta = (n: string) => staticFile(`personaje/alain/${n}.png`);

// Elige la boca de este fotograma: cerrada entre palabras; dentro de una palabra, según sus vocales y el tiempo.
const bocaEn = (t: number, palabras: Palabra[]): Boca => {
  const p = palabras.find((w) => t >= w.inicio && t < w.fin);
  if (!p) return "boca-cerrada";
  const vocales = p.t.toLowerCase().replace(/[^aeiouáéíóú]/g, "") || "a";
  const k = Math.floor(((t - p.inicio) / Math.max(0.08, p.fin - p.inicio)) * vocales.length * 2);
  if (k % 2 === 1) return "boca-entre";
  const v = vocales[Math.floor(k / 2) % vocales.length];
  return "oóuú".includes(v) ? "boca-o" : "aáeé".includes(v) ? "boca-a" : "boca-entre";
};

export const Alain: React.FC<{
  pose?: PoseAlain;
  palabras?: Palabra[]; // tiempos de la voz, en segundos desde el inicio de la escena
  alto?: number;
  x?: number;
  bottom?: number;
  entrada?: boolean; // entra rebotando desde abajo
  espejo?: boolean; // mira hacia el otro lado
}> = ({ pose = "habla", palabras, alto = 900, x = 0, bottom = 0, entrada = true, espejo = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const entra = entrada ? spring({ frame, fps, config: { damping: 11, mass: 0.7 } }) : 1;
  const hablando = !!palabras?.some((w) => t >= w.inicio && t < w.fin);
  const respira = Math.sin(frame / 18) * 0.012;
  const vaiven = hablando ? Math.sin(frame / 3.5) : 0;
  // «habla» siempre sale de la hoja de bocas (cerrada si no hay voz), para que no cambie de dibujo al empezar a hablar
  const src = pose === "habla" ? ruta(palabras ? bocaEn(t, palabras) : "boca-cerrada") : ruta(pose);
  return (
    <Img
      src={src}
      style={{
        position: "absolute",
        bottom,
        left: x,
        height: alto,
        transformOrigin: "50% 100%",
        translate: `0px ${(1 - entra) * alto * 0.8}px`,
        scale: `${(espejo ? -1 : 1) * (1 - respira)} ${1 + respira + Math.abs(vaiven) * 0.012}`,
        rotate: `${vaiven * 1.2}deg`,
        filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.45))",
      }}
    />
  );
};
