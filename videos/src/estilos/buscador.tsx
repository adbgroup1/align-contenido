// ESTILO «buscador»: una búsqueda que se autocompleta (ficha 8 de investigacion/ESTILOS.md). Genérico: sin logo ni
// colores de ningún buscador real; la única «marca» es la lupa. El chiste son las sugerencias del autocompletado;
// el valor, el fragmento destacado con su fuente. Ejemplo: W50-08.
//   <PantallaBuscador> fondo + barra de estado + pestaña
//   <BarraBusqueda pasos={[{ en: 0, texto: "cómo ahorar" }, { en: 1.2, borrar: 3 }, { en: 1.5, texto: "rar" }]} y={400} />
//   <Sugerencias lista={[{ texto: "cómo ahorrar si gano poco", en: 1.8, tecleado: 11 }]} elegir={{ indice: 0, en: 3 }} />
//   <FragmentoDestacado titulo="…" texto="…" fuente="INEGI" en={3.2} y={1000} />
//   <ResultadoBuscador> tarjeta de resultado (título azul + texto) que baja; <ResultadosBorrosos> de relleno
import React from "react";
import { interpolate } from "remotion";
import { Sfx } from "../kit";
import { BarraEstado, clamp, entrada, F, useSeg } from "./comun";

export const BUSCA = {
  fondo: "#FFFFFF",
  barra: "#F1F3F4",
  borde: "#DADCE0",
  texto: "#202124",
  gris: "#5F6368",
  enlace: "#1A0DAB",
  acento: "#1D4ED8",
  oscuro: { fondo: "#202124", barra: "#303134", texto: "#E8EAED", gris: "#9AA0A6", enlace: "#8AB4F8" },
};

export type PasoTecleo = { en: number; texto: string; cps?: number } | { en: number; borrar: number | "todo"; cps?: number };

/** Texto de la barra en el segundo t: cada paso añade letras (a `cps` letras/s) o borra. */
export const textoTecleado = (pasos: PasoTecleo[], t: number) => {
  let s = "";
  for (const p of pasos) {
    if (t < p.en) break;
    const dt = t - p.en;
    if ("texto" in p) {
      const n = (p.cps ?? 18) >= 1000 ? p.texto.length : Math.min(p.texto.length, Math.floor(dt * (p.cps ?? 18)) + 1); // cps ≥ 1000: ya escrito
      s += p.texto.slice(0, n);
    } else {
      const total = p.borrar === "todo" ? s.length : p.borrar;
      const n = Math.min(total, Math.floor(dt * (p.cps ?? 30)) + 1);
      s = s.slice(0, Math.max(0, s.length - n));
    }
  }
  return s;
};

/** Lupa genérica (la única «marca»). */
export const Lupa: React.FC<{ tam?: number; color?: string }> = ({ tam = 46, color = BUSCA.gris }) => (
  <svg width={tam} height={tam} viewBox="0 0 48 48">
    <circle cx={20} cy={20} r={13} fill="none" stroke={color} strokeWidth={5} />
    <path d="M30 30 L42 42" stroke={color} strokeWidth={6} strokeLinecap="round" />
  </svg>
);

/** Fondo blanco, barra de estado y una pestaña genérica arriba (decorado, 0–220 queda bajo la interfaz de la red). */
export const PantallaBuscador: React.FC<{ oscuro?: boolean; pestana?: string; children?: React.ReactNode }> = ({ oscuro = false, pestana = "Buscar", children }) => {
  const fondo = oscuro ? BUSCA.oscuro.fondo : BUSCA.fondo;
  const tinta = oscuro ? BUSCA.oscuro.texto : BUSCA.texto;
  return (
    <div style={{ position: "absolute", inset: 0, background: fondo, overflow: "hidden", fontFamily: F.roboto }}>
      <BarraEstado color={tinta} top={150} />
      <div style={{ position: "absolute", top: 228, left: 60, height: 70, display: "flex", alignItems: "center", gap: 14, background: oscuro ? "#35363A" : "#E8EAED", borderRadius: "22px 22px 0 0", padding: "0 30px", color: tinta, fontSize: 32 }}>
        <Lupa tam={30} color={tinta} /> {pestana} <span style={{ marginLeft: 20, opacity: 0.6 }}>✕</span>
      </div>
      <div style={{ position: "absolute", top: 298, left: 0, right: 0, height: 3, background: oscuro ? "#35363A" : "#E8EAED" }} />
      {children}
    </div>
  );
};

/** Barra de búsqueda con el texto tecleándose (errores y borrados incluidos) y cursor que parpadea. */
export const BarraBusqueda: React.FC<{ pasos: PasoTecleo[]; y?: number; oscuro?: boolean; sonido?: boolean; tam?: number; foco?: boolean }> = ({
  pasos,
  y = 400,
  oscuro = false,
  sonido = true,
  tam = 50,
  foco = true,
}) => {
  const t = useSeg();
  const txt = textoTecleado(pasos, t);
  const cursor = foco && Math.floor(t * 2.2) % 2 === 0;
  const tinta = oscuro ? BUSCA.oscuro.texto : BUSCA.texto;
  return (
    <>
      <div
        style={{
          position: "absolute",
          top: y,
          left: 60,
          right: 140,
          minHeight: 120,
          borderRadius: 60,
          background: oscuro ? BUSCA.oscuro.barra : BUSCA.fondo,
          border: `3px solid ${BUSCA.borde}`,
          boxShadow: "0 4px 14px rgba(32,33,36,0.22)",
          display: "flex",
          alignItems: "center",
          gap: 22,
          padding: "14px 34px",
          fontSize: tam,
          color: tinta,
        }}
      >
        <Lupa tam={50} />
        <div style={{ flex: 1, lineHeight: 1.15 }}>
          {txt}
          <span style={{ display: "inline-block", width: 4, height: tam * 1.05, background: BUSCA.acento, verticalAlign: "middle", marginLeft: 3, opacity: cursor ? 1 : 0 }} />
        </div>
        {/* micrófono genérico */}
        <svg width={34} height={50} viewBox="0 0 34 50">
          <rect x={9} y={2} width={16} height={28} rx={8} fill={BUSCA.gris} />
          <path d="M3 22 Q3 38 17 38 Q31 38 31 22 M17 38 V48" stroke={BUSCA.gris} strokeWidth={4} fill="none" />
        </svg>
      </div>
      {sonido
        ? pasos.map((p, i) => {
            const n = "texto" in p ? Math.ceil(p.texto.length / 4) : 1;
            const paso = "texto" in p ? 4 / (p.cps ?? 18) : 0;
            return Array.from({ length: n }).map((_, k) => <Sfx key={`${i}-${k}`} s="tick" volumen={0.22} en={p.en + k * paso} />);
          })
        : null}
    </>
  );
};

export type SugerenciaBusca = { texto: string; en: number; tecleado?: number; remate?: boolean };

/** Desplegable de sugerencias: la parte ya tecleada en gris, el resto en negrita; la elegida se ilumina. */
export const Sugerencias: React.FC<{ lista: SugerenciaBusca[]; y?: number; elegir?: { indice: number; en: number }; oscuro?: boolean; tam?: number; sonido?: boolean }> = ({
  lista,
  y = 540,
  elegir,
  oscuro = false,
  tam = 44,
  sonido = true,
}) => {
  const t = useSeg();
  const vis = lista.filter((s) => t >= s.en);
  if (!vis.length) return null;
  const tinta = oscuro ? BUSCA.oscuro.texto : BUSCA.texto;
  const gris = oscuro ? BUSCA.oscuro.gris : BUSCA.gris;
  return (
    <>
      <div style={{ position: "absolute", top: y, left: 60, right: 140, background: oscuro ? BUSCA.oscuro.barra : BUSCA.fondo, borderRadius: 30, boxShadow: "0 10px 26px rgba(32,33,36,0.25)", padding: "12px 0", overflow: "hidden" }}>
        {vis.map((s, i) => {
          const k = entrada(t, s.en, 0.25);
          const elegida = elegir && elegir.indice === lista.indexOf(s) && t >= elegir.en;
          const n = s.tecleado ?? 0;
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 22,
                padding: "16px 34px",
                fontSize: tam,
                lineHeight: 1.2,
                color: gris,
                opacity: k,
                translate: `0px ${(1 - k) * -14}px`,
                background: elegida ? (oscuro ? "#3C4043" : "#E8F0FE") : s.remate ? (oscuro ? "#2D2E31" : "#FFF8E1") : "transparent",
              }}
            >
              <Lupa tam={36} color={gris} />
              <span>
                {s.texto.slice(0, n)}
                <b style={{ color: tinta, fontWeight: 700 }}>{s.texto.slice(n)}</b>
              </span>
            </div>
          );
        })}
      </div>
      {sonido ? lista.map((s, i) => <Sfx key={i} s="pop" volumen={0.3} en={s.en} />) : null}
      {sonido && elegir ? <Sfx s="click" volumen={0.4} en={elegir.en} /> : null}
    </>
  );
};

/** Tarjeta de resultado (título azul + línea) que baja con muelle. `children` = dibujo a la derecha. */
export const ResultadoBuscador: React.FC<{ titulo: React.ReactNode; texto?: React.ReactNode; en: number; y: number; alto?: number; children?: React.ReactNode; oscuro?: boolean; destaca?: boolean }> = ({
  titulo,
  texto,
  en: enS,
  y,
  alto = 200,
  children,
  oscuro = false,
  destaca = false,
}) => {
  const t = useSeg();
  const k = entrada(t, enS, 0.35);
  if (t < enS) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: 60,
        right: 140,
        minHeight: alto,
        background: oscuro ? BUSCA.oscuro.barra : BUSCA.fondo,
        borderRadius: 24,
        border: `3px solid ${destaca ? BUSCA.acento : BUSCA.borde}`,
        boxShadow: destaca ? "0 12px 30px rgba(29,78,216,0.25)" : "0 4px 14px rgba(32,33,36,0.12)",
        padding: "22px 30px",
        opacity: Math.min(1, k * 1.5),
        translate: `0px ${(1 - k) * -40}px`,
        scale: String(0.9 + 0.1 * k),
        display: "flex",
        gap: 20,
        alignItems: "center",
      }}
    >
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 46, fontWeight: 700, color: oscuro ? BUSCA.oscuro.enlace : BUSCA.enlace, lineHeight: 1.12 }}>{titulo}</div>
        {texto ? <div style={{ fontSize: 34, color: oscuro ? BUSCA.oscuro.gris : BUSCA.gris, marginTop: 8, lineHeight: 1.25 }}>{texto}</div> : null}
      </div>
      {children ? <div style={{ position: "relative", width: 200, height: alto - 44, flexShrink: 0 }}>{children}</div> : null}
    </div>
  );
};

/** Fragmento destacado: la respuesta en 2 líneas con su fuente (el valor educativo). */
export const FragmentoDestacado: React.FC<{ titulo: string; texto: React.ReactNode; fuente: string; en: number; y: number; oscuro?: boolean }> = ({ titulo, texto, fuente, en: enS, y, oscuro = false }) => {
  const t = useSeg();
  const k = entrada(t, enS, 0.4);
  if (t < enS) return null;
  return (
    <div style={{ position: "absolute", top: y, left: 60, right: 140, background: oscuro ? BUSCA.oscuro.barra : "#F8FAFF", border: `3px solid ${BUSCA.acento}`, borderRadius: 26, padding: "24px 30px", opacity: Math.min(1, k * 1.5), scale: String(0.92 + 0.08 * k) }}>
      <div style={{ fontSize: 30, color: BUSCA.acento, fontWeight: 700, letterSpacing: 1 }}>{titulo}</div>
      <div style={{ fontSize: 46, fontWeight: 700, color: oscuro ? BUSCA.oscuro.texto : BUSCA.texto, lineHeight: 1.2, marginTop: 8 }}>{texto}</div>
      <div style={{ fontSize: 26, color: oscuro ? BUSCA.oscuro.gris : BUSCA.gris, marginTop: 12 }}>Fuente: {fuente}</div>
    </div>
  );
};

/** Relleno: resultados borrosos que se desplazan despacio. */
export const ResultadosBorrosos: React.FC<{ y: number; n?: number }> = ({ y, n = 3 }) => {
  const t = useSeg();
  return (
    <div style={{ position: "absolute", top: y - t * 6, left: 60, right: 140, filter: "blur(7px)", opacity: 0.55 }}>
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} style={{ marginBottom: 40 }}>
          <div style={{ height: 34, width: `${70 - i * 8}%`, background: BUSCA.enlace, borderRadius: 8, opacity: 0.6 }} />
          <div style={{ height: 24, width: "92%", background: BUSCA.gris, borderRadius: 8, marginTop: 14, opacity: 0.4 }} />
          <div style={{ height: 24, width: "80%", background: BUSCA.gris, borderRadius: 8, marginTop: 10, opacity: 0.4 }} />
        </div>
      ))}
    </div>
  );
};

/** Desvanecido para pasar de una búsqueda a otra sin transición (la barra se vacía). */
export const fundido = (t: number, desde: number, dur = 0.2) => interpolate(t, [desde, desde + dur], [1, 0], clamp);
