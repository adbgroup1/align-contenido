// ESTILO «ticket» (ficha 4 de investigacion/ESTILOS.md; construido el 29 nov para W49-30).
// Las pruebas, los gastos o el «lo que de verdad cuesta» salen de una impresora térmica, línea a línea, y el papel
// crece hacia abajo. El TOTAL es la revelación. Se puede usar a pantalla entera o encima de otro escenario
// (en W49-30, la impresora del juzgado).
import React from "react";
import { interpolate } from "remotion";
import { loadFont as spaceMono } from "@remotion/google-fonts/SpaceMono";
import { loadFont as archivoBlack } from "@remotion/google-fonts/ArchivoBlack";
import { clamp, useSeg } from "./comun";

export const FT = {
  mono: spaceMono("normal", { weights: ["400", "700"], subsets: ["latin"] }).fontFamily,
  sello: archivoBlack("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily,
};

export const TICKET = { papel: "#F5F1E6", tinta: "#2B2B2B", sello: "#C62828", fondo: "#3A2A20" };

export type LineaTicket = {
  /** segundo (local) en que se imprime */
  en: number;
  concepto: string;
  importe?: string;
  /** «total» = doble altura; «sep» = separador - - - -; «nota» = letra pequeña */
  tipo?: "linea" | "total" | "sep" | "nota" | "grande";
};

/**
 * Impresora térmica + papel que crece al imprimir cada línea. `x`, `y` = centro de la ranura; `ancho` del papel.
 * `largoExtra(t)` alarga el papel más allá de la última línea (p. ej., «se alarga hasta el suelo»).
 * `sale` (segundo local) = el ticket se arranca y sale volando hacia `destino`.
 */
export const Ticket: React.FC<{
  x?: number;
  y?: number;
  ancho?: number;
  cabecera: string[];
  lineas: LineaTicket[];
  desde?: number;
  largoExtra?: number;
  sale?: number;
  destino?: { x: number; y: number };
  sello?: { texto: string; en: number };
  rot?: number;
}> = ({ x = 540, y = 330, ancho = 620, cabecera, lineas, desde = 0, largoExtra = 0, sale, destino = { x: 900, y: 1100 }, sello, rot = -1.5 }) => {
  const t = useSeg();
  const altoLinea = (l: LineaTicket) => (l.tipo === "total" ? 96 : l.tipo === "grande" ? 84 : l.tipo === "sep" ? 34 : l.tipo === "nota" ? 36 : 52);
  const altoCab = 40 + cabecera.length * 40 + 20;
  // largo del papel: cabecera (sale al empezar) + líneas impresas, con animación de 0,25 s por línea
  let largo = altoCab * interpolate(t, [desde, desde + 0.35], [0, 1], clamp);
  lineas.forEach((l) => {
    largo += altoLinea(l) * interpolate(t, [l.en, l.en + 0.25], [0, 1], clamp);
  });
  largo += largoExtra + 30;
  const kSale = sale === undefined ? 0 : interpolate(t, [sale, sale + 0.45], [0, 1], clamp);
  const dx = (destino.x - x) * kSale;
  const dy = (destino.y - y) * kSale;
  const dientes = Math.ceil(ancho / 24);
  const zig = `M0 0 ${Array.from({ length: dientes }, (_, i) => `L${i * 24 + 12} 14 L${(i + 1) * 24} 0`).join(" ")} Z`;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${dx}px, ${dy}px) scale(${1 - 0.8 * kSale})`, transformOrigin: `${x}px ${y}px`, opacity: 1 - kSale * 0.9 }}>
      {/* papel (detrás de la impresora): el borde de arriba está siempre en la ranura */}
      <div
        style={{
          position: "absolute",
          left: x - ancho / 2,
          top: y,
          width: ancho,
          height: largo,
          rotate: `${rot}deg`,
          transformOrigin: "50% 0",
          background: `linear-gradient(90deg, #E9E3D3, ${TICKET.papel} 8%, ${TICKET.papel} 92%, #E9E3D3)`,
          boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
          overflow: "hidden",
          fontFamily: FT.mono,
          color: TICKET.tinta,
        }}
      >
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 30 + largoExtra, padding: "0 34px" }}>
          <div style={{ textAlign: "center", paddingTop: 30, paddingBottom: 10 }}>
            {cabecera.map((c, i) => (
              <div key={i} style={{ fontSize: i === 0 ? 34 : 26, fontWeight: i === 0 ? 700 : 400, lineHeight: "40px" }}>
                {c}
              </div>
            ))}
          </div>
          {lineas
            .filter((l) => t >= l.en)
            .map((l, i) => {
              if (l.tipo === "sep") return <div key={i} style={{ height: 34, fontSize: 26, letterSpacing: 4, overflow: "hidden", whiteSpace: "nowrap" }}>- - - - - - - - - - - - - - - - - - - -</div>;
              if (l.tipo === "nota") return <div key={i} style={{ height: 36, fontSize: 22, textAlign: "center" }}>{l.concepto}</div>;
              const tot = l.tipo === "total" || l.tipo === "grande";
              return (
                <div key={i} style={{ height: altoLinea(l), display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: tot ? (l.tipo === "total" ? 52 : 44) : 34, fontWeight: tot ? 700 : 400 }}>
                  <span>{l.concepto}</span>
                  <span>{l.importe ?? ""}</span>
                </div>
              );
            })}
        </div>
      </div>
      <svg width={ancho} height={16} viewBox={`0 0 ${ancho} 16`} style={{ position: "absolute", left: x - ancho / 2, top: y + largo - 1, rotate: `${rot}deg`, transformOrigin: `50% ${-largo}px` }}>
        <path d={zig} fill={TICKET.papel} />
      </svg>
      {/* impresora */}
      <div style={{ position: "absolute", left: x - ancho / 2 - 50, top: y - 70, width: ancho + 100, height: 84, borderRadius: 22, background: "linear-gradient(180deg, #4B4B55, #23232A)", boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>
        <div style={{ position: "absolute", left: 40, right: 40, bottom: 12, height: 12, borderRadius: 6, background: "#0B0B0E" }} />
        <div style={{ position: "absolute", right: 30, top: 16, width: 16, height: 16, borderRadius: 8, background: t >= desde && t < (lineas[lineas.length - 1]?.en ?? desde) + 0.4 ? "#4ADE80" : "#555" }} />
      </div>
      {sello && t >= sello.en ? <SelloTicket texto={sello.texto} en={sello.en} x={x + 120} y={y + largo + 30} /> : null}
    </div>
  );
};

/** Sello rojo que cae (de 2,2 a 1) con un golpe. */
export const SelloTicket: React.FC<{ texto: string; en: number; x: number; y: number; rot?: number }> = ({ texto, en, x, y, rot = -12 }) => {
  const t = useSeg();
  const k = interpolate(t, [en, en + 0.18], [2.2, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x - 220, top: y, width: 440, textAlign: "center", scale: String(k), opacity: interpolate(t, [en, en + 0.1], [0, 0.88], clamp), rotate: `${rot}deg` }}>
      <span style={{ fontFamily: FT.sello, fontSize: 54, color: TICKET.sello, border: `6px solid ${TICKET.sello}`, borderRadius: 12, padding: "4px 20px" }}>{texto}</span>
    </div>
  );
};
