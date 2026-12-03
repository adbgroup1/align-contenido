// ESTILO ranking (tier list): una sola pantalla que se va llenando (investigacion/ESTILOS.md, 13). Las fichas aparecen
// grandes en la «zona actual», dudan entre dos filas (las filas parpadean), vuelan en arco a su hueco y rebotan.
// Una ficha puede «arrepentirse» y cambiar de fila (cambia). Todo va en tiempo ABSOLUTO del vídeo: móntalo en
// fondoFijo de Montaje y calcula los segundos con en(inicios, "escena", s). Primer uso: W50-03.
import React from "react";
import { interpolate } from "remotion";
import { loadFont as lilita } from "@remotion/google-fonts/LilitaOne";
import { loadFont as rubik } from "@remotion/google-fonts/Rubik";
import { Sfx } from "../kit";
import { clamp, entrada, useSeg } from "./comun";

export const FRK = {
  lilita: lilita("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily,
  rubik: rubik("normal", { weights: ["600", "800"], subsets: ["latin"] }).fontFamily,
};

export const TIER = { fondo: "#1A1A1A", fila: "#2A2A2A", texto: "#FFFFFF" };
export const FILAS_TIER = [
  { etiqueta: "S", color: "#FF7F7F" },
  { etiqueta: "A", color: "#FFBF7F" },
  { etiqueta: "B", color: "#FFDF7F" },
  { etiqueta: "C", color: "#BFFF7F" },
  { etiqueta: "D", color: "#7FBFFF" },
];

/** Geometría por defecto (se puede cambiar con props). */
export const GEO_TIER = { top: 385, altoFila: 155, x0: 80, anchoEtiqueta: 150, x1: 960, zonaX: 540, zonaY: 1272, tam: 220, escalaFila: 0.66 };

export type FichaTier = {
  id: string;
  nombre: string;
  /** Dibujo dentro de la ficha (caja de 220 × 150). Recibe el segundo absoluto del vídeo. */
  dibujo: (t: number) => React.ReactNode;
  aparece: number; // segundo en que sale en la zona actual (negativo = ya está en el fotograma 0)
  cae: number; // segundo en que llega a su fila (vuela durante los 0,45 s anteriores)
  fila: number | null; // null = se queda sin clasificar en la zona (el CTA)
  duda?: [number, number]; // filas que parpadean antes de volar
  cambia?: { aFila: number; en: number };
  tapadaHasta?: number; // tapada con «?» y temblando hasta ese segundo
  sinSonido?: boolean;
};

const VUELO = 0.45;

const bezier = (a: number, c: number, b: number, k: number) => (1 - k) ** 2 * a + 2 * (1 - k) * k * c + k ** 2 * b;

/** Tarjeta blanca redondeada con el dibujo arriba y el nombre abajo. */
export const TarjetaFicha: React.FC<{ nombre: string; children: React.ReactNode; tam?: number; tapada?: boolean; t?: number }> = ({ nombre, children, tam = 220, tapada = false, t = 0 }) => (
  <div
    style={{
      width: tam,
      height: tam,
      borderRadius: 26,
      background: tapada ? "#4B5563" : "#FFFFFF",
      boxShadow: "0 14px 30px rgba(0,0,0,0.45)",
      position: "relative",
      overflow: "hidden",
      rotate: tapada ? `${Math.sin(t * 40) * 4}deg` : "0deg",
    }}
  >
    {tapada ? (
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FRK.lilita, fontSize: 150, color: "#E5E7EB" }}>?</div>
    ) : (
      <>
        <div style={{ position: "absolute", left: 0, top: 0, width: tam, height: tam * 0.68 }}>{children}</div>
        <div
          style={{
            position: "absolute",
            left: 8,
            right: 8,
            bottom: 8,
            height: tam * 0.3,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            fontFamily: FRK.lilita,
            fontSize: nombre.length > 14 ? 25 : 31,
            lineHeight: 1.02,
            color: "#111827",
          }}
        >
          {nombre}
        </div>
      </>
    )}
  </div>
);

/** Hueco de cada ficha en su fila: en el orden en que llegan. */
const huecos = (fichas: FichaTier[]) => {
  const llegadas: { id: string; fila: number; en: number }[] = [];
  fichas.forEach((f) => {
    if (f.fila !== null) llegadas.push({ id: f.id, fila: f.fila, en: f.cae });
    if (f.cambia) llegadas.push({ id: f.id + "→", fila: f.cambia.aFila, en: f.cambia.en });
  });
  const out: Record<string, number> = {};
  const porFila: Record<number, number> = {};
  [...llegadas].sort((a, b) => a.en - b.en).forEach((l) => {
    out[l.id] = porFila[l.fila] ?? 0;
    porFila[l.fila] = (porFila[l.fila] ?? 0) + 1;
  });
  return out;
};

export const EstiloRanking: React.FC<{
  titulo: React.ReactNode;
  fichas: FichaTier[];
  filas?: { etiqueta: string; color: string }[];
  /** Zoom breve a una fila (ficha polémica). */
  zoom?: { fila: number; desde: number; hasta: number; z?: number };
  /** Lo que va encima de la tabla y debajo de las fichas que vuelan (personajes, efectos). */
  children?: React.ReactNode;
  /** Encima de todo (bocadillos, cifras). */
  encima?: React.ReactNode;
  geo?: Partial<typeof GEO_TIER>;
  banco?: boolean; // fichas pendientes en gris, abajo (decorado)
}> = ({ titulo, fichas, filas = FILAS_TIER, zoom, children, encima, geo: g = {}, banco = true }) => {
  const t = useSeg();
  const G = { ...GEO_TIER, ...g };
  const hueco = huecos(fichas);
  const filaY = (i: number) => G.top + i * G.altoFila + G.altoFila / 2;
  const tamFila = G.tam * G.escalaFila;
  const slotX = (n: number) => G.x0 + G.anchoEtiqueta + 14 + n * (tamFila + 12) + tamFila / 2;
  const enZoom = zoom ? interpolate(t, [zoom.desde, zoom.desde + 0.35, zoom.hasta, zoom.hasta + 0.35], [0, 1, 1, 0], clamp) : 0;
  const z = 1 + ((zoom?.z ?? 1.12) - 1) * enZoom;
  const zy = zoom ? filaY(zoom.fila) : 960;

  // filas que parpadean (duda)
  const parpadeo: Record<number, number> = {};
  fichas.forEach((f) => {
    if (!f.duda) return;
    const a = f.cae - VUELO - 1.0;
    const b = f.cae - VUELO;
    if (t >= a && t < b) {
      const cual = Math.floor((t - a) * 6) % 2 === 0 ? f.duda[0] : f.duda[1];
      parpadeo[cual] = 1;
    }
  });

  const posFicha = (f: FichaTier) => {
    const zona = { x: G.zonaX, y: G.zonaY, s: 1 };
    if (t < f.aparece) return null;
    const ent = f.aparece < 0 ? 1 : Math.min(1, entrada(t, f.aparece, 0.3));
    if (f.fila === null || t < f.cae - VUELO) return { ...zona, s: ent, vuela: false };
    const n = hueco[f.id];
    const destino = { x: slotX(n), y: filaY(f.fila), s: G.escalaFila };
    let p = destino;
    if (t < f.cae) {
      const k = interpolate(t, [f.cae - VUELO, f.cae], [0, 1], clamp);
      const e = k * k * (3 - 2 * k);
      p = { x: bezier(zona.x, (zona.x + destino.x) / 2, destino.x, e), y: bezier(zona.y, Math.min(zona.y, destino.y) - 220, destino.y, e), s: interpolate(e, [0, 1], [1, G.escalaFila]) };
    } else if (f.cambia && t >= f.cambia.en - VUELO) {
      const n2 = hueco[f.id + "→"];
      const d2 = { x: slotX(n2), y: filaY(f.cambia.aFila), s: G.escalaFila };
      const k = interpolate(t, [f.cambia.en - VUELO, f.cambia.en], [0, 1], clamp);
      const e = k * k * (3 - 2 * k);
      p = { x: bezier(destino.x, destino.x + 260, d2.x, e), y: bezier(destino.y, (destino.y + d2.y) / 2, d2.y, e), s: G.escalaFila * (1 + Math.sin(k * Math.PI) * 0.35) };
    }
    // rebote al caer
    const caida = f.cambia && t >= f.cambia.en ? f.cambia.en : f.cae;
    const r = t >= caida ? Math.exp(-(t - caida) * 9) * Math.sin((t - caida) * 30) * 0.12 : 0;
    return { ...p, s: p.s * (1 + r), vuela: t < f.cae };
  };

  return (
    <div style={{ position: "absolute", inset: 0, background: TIER.fondo, overflow: "hidden" }}>
      {/* rejilla tenue de fondo para que no sea plano */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 2px, transparent 2px)", backgroundSize: "36px 36px", translate: `0px ${(t * 12) % 36}px` }} />
      <div style={{ position: "absolute", inset: 0, scale: String(z), transformOrigin: `540px ${zy}px` }}>
        {filas.map((fl, i) => {
          const brillo = parpadeo[i] ? 1 : 0;
          return (
            <div key={fl.etiqueta} style={{ position: "absolute", left: G.x0, top: G.top + i * G.altoFila, width: G.x1 - G.x0, height: G.altoFila - 8, display: "flex" }}>
              <div
                style={{
                  width: G.anchoEtiqueta,
                  height: "100%",
                  background: fl.color,
                  borderRadius: "18px 0 0 18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FRK.lilita,
                  fontSize: 100,
                  color: "#1A1A1A",
                }}
              >
                {fl.etiqueta}
              </div>
              <div style={{ flex: 1, background: brillo ? "#3F3F46" : TIER.fila, borderRadius: "0 18px 18px 0", boxShadow: brillo ? `inset 0 0 0 5px ${fl.color}` : "none" }} />
            </div>
          );
        })}
        {children}
        {fichas.map((f) => {
          const p = posFicha(f);
          if (!p) return null;
          const tapada = f.tapadaHasta !== undefined && t < f.tapadaHasta;
          return (
            <div key={f.id} style={{ position: "absolute", left: p.x - G.tam / 2, top: p.y - G.tam / 2, scale: String(p.s), zIndex: p.vuela ? 5 : 1 }}>
              <TarjetaFicha nombre={f.nombre} tam={G.tam} tapada={tapada} t={t}>
                {f.dibujo(t)}
              </TarjetaFicha>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 220, height: 150, background: TIER.fondo }}>{titulo}</div>
      {banco ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1600, display: "flex", justifyContent: "center", gap: 18 }}>
          {fichas
            .filter((f) => t < f.aparece)
            .map((f) => (
              <div key={f.id} style={{ width: 80, height: 80, borderRadius: 14, background: "#3A3A3A" }} />
            ))}
        </div>
      ) : null}
      {encima}
      {fichas.map((f) =>
        f.sinSonido ? null : (
          <React.Fragment key={f.id + "-sfx"}>
            {f.fila !== null && f.cae - VUELO > 0 ? <Sfx s="swoosh" volumen={0.3} en={f.cae - VUELO} /> : null}
            {f.fila !== null ? <Sfx s="pop" volumen={0.45} en={f.cae} /> : null}
          </React.Fragment>
        ),
      )}
    </div>
  );
};
