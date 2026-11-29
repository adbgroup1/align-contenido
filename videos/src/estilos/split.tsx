// ESTILO «split» (ficha 7 de investigacion/ESTILOS.md; construido el 29 nov para W49-33).
// Pantalla partida en dos mitades continuas, sin cortes, con la franja divisoria en y≈960 donde caen los
// subtítulos karaoke (Montaje: subtitulos="karaoke", subY≈905). Variante A/B: arriba un personaje, abajo otro,
// mismo decorado; solo cambian el personaje y su contador. (La variante «historia arriba + bucle hipnótico abajo»
// de la ficha sigue por construir.)
import React from "react";
import { interpolate } from "remotion";
import { clamp, F, useSeg } from "./comun";

export const MITAD = { alto: 960, divisor: 960 };

/** Contenedor de una mitad: recorta su contenido a 1080×960 y lo coloca arriba o abajo. Coordenadas locales. */
export const Mitad: React.FC<{ lado: "arriba" | "abajo"; children: React.ReactNode; fondo?: string }> = ({ lado, children, fondo }) => (
  <div style={{ position: "absolute", left: 0, top: lado === "arriba" ? 0 : MITAD.divisor, width: 1080, height: MITAD.alto, overflow: "hidden", background: fondo }}>
    {children}
  </div>
);

/** Franja divisoria con una pastilla central opcional (p. ej., «EDAD 27»). */
export const Divisor: React.FC<{ etiqueta?: React.ReactNode; color?: string }> = ({ etiqueta, color = "#0F172A" }) => (
  <>
    <div style={{ position: "absolute", left: 0, right: 0, top: MITAD.divisor - 5, height: 10, background: color, boxShadow: "0 0 24px rgba(0,0,0,0.35)" }} />
    {etiqueta ? (
      <div style={{ position: "absolute", left: 0, right: 0, top: MITAD.divisor - 36, display: "flex", justifyContent: "flex-end", paddingRight: 130 }}>
        <div style={{ background: color, color: "#fff", fontFamily: F.roboto, fontWeight: 900, fontSize: 40, padding: "8px 26px", borderRadius: 999 }}>{etiqueta}</div>
      </div>
    ) : null}
  </>
);

/** Contador grande de una mitad (cifra que crece y cambia de color). `valor` ya calculado por el vídeo. */
export const ContadorMitad: React.FC<{ texto: string; x: number; y: number; color: string; golpe?: number; etiqueta?: string }> = ({ texto, x, y, color, golpe, etiqueta }) => {
  const t = useSeg();
  const k = golpe === undefined ? 1 : 1 + 0.18 * Math.sin(interpolate(t, [golpe, golpe + 0.3], [0, Math.PI], clamp));
  return (
    <div style={{ position: "absolute", left: x - 300, top: y, width: 600, textAlign: "center", scale: String(k) }}>
      {etiqueta ? <div style={{ fontFamily: F.roboto, fontWeight: 900, fontSize: 30, letterSpacing: 3, color: "#334155" }}>{etiqueta}</div> : null}
      <div style={{ fontFamily: F.anton, fontSize: 104, lineHeight: 1.05, color, textShadow: "0 4px 0 rgba(15,23,42,0.18)" }}>{texto}</div>
    </div>
  );
};
