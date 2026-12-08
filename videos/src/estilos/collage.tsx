// ESTILO «collage»: recortes de revista y papel sobre kraft (investigacion/ESTILOS.md, ficha 10). Tono fanzine: rompe
// con la estética «app». Letras de nota de secuestro, recortes con borde blanco de tijera y sombra dura, cinta
// adhesiva, subtítulos en tiras de papel y un sello de goma. Todo anima en stop-motion (12 fps con temblor).
// Montaje con subtitulos="ninguno": las tiras de papel (`TiraPapel`) hacen de subtítulo. Ejemplo: W50-11.
import React from "react";
import { Audio, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as dmSerif } from "@remotion/google-fonts/DMSerifDisplay";
import { loadFont as bebas } from "@remotion/google-fonts/BebasNeue";
import { loadFont as archivoBlack } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as spaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { F, clamp } from "./comun";
import { interpolate } from "remotion";

export const FC = {
  dmSerif: dmSerif("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily,
  bebas: bebas("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily,
  archivo: archivoBlack("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily,
  grotesk: spaceGrotesk("normal", { weights: ["600", "700"], subsets: ["latin"] }).fontFamily,
};

export const COLLAGE = {
  kraft: "#C8A97E",
  papel: "#F7F3EA",
  tinta: "#111111",
  rojo: "#E63946",
  azul: "#1D3FBB",
  amarillo: "#FFD60A",
  cinta: "rgba(241,233,201,0.72)",
};

/** Tiempo en stop-motion (12 fps) y temblor de 1–2 px por «fotograma» para cada recorte. */
export const useStop = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const q = Math.floor(frame / 2.5);
  const t = (q * 2.5) / fps;
  const jitter = (semilla: number) => [(random(`x${semilla}-${q}`) - 0.5) * 3, (random(`y${semilla}-${q}`) - 0.5) * 3, (random(`r${semilla}-${q}`) - 0.5) * 0.8] as const;
  return { t, q, jitter };
};

/** Fondo de kraft con fibras y recortes de periódico ilegible en las esquinas. */
export const FondoCollage: React.FC<{ fondo?: "kraft" | "carton" }> = ({ fondo = "kraft" }) => {
  const base = fondo === "kraft" ? COLLAGE.kraft : "#B08A5C";
  return (
    <div style={{ position: "absolute", inset: 0, background: base, overflow: "hidden" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 160 }).map((_, i) => {
          const x = random(`fx${i}`) * 1080;
          const y = random(`fy${i}`) * 1920;
          const l = 20 + random(`fl${i}`) * 60;
          const a = random(`fa${i}`) * Math.PI;
          return <line key={i} x1={x} y1={y} x2={x + Math.cos(a) * l} y2={y + Math.sin(a) * l} stroke={i % 3 ? "#A88A5E" : "#E2C9A0"} strokeWidth={1.4} opacity={0.5} />;
        })}
      </svg>
      <Periodico x={-60} y={60} w={340} h={200} rot={-8} />
      <Periodico x={820} y={30} w={320} h={220} rot={7} />
      <Periodico x={-40} y={1600} w={360} h={260} rot={5} />
      <Periodico x={780} y={1640} w={360} h={240} rot={-6} />
    </div>
  );
};

/** Trozo de periódico con columnas de texto ilegible. */
export const Periodico: React.FC<{ x: number; y: number; w: number; h: number; rot?: number; children?: React.ReactNode }> = ({ x, y, w, h, rot = 0, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, rotate: `${rot}deg`, background: "#EDE8DC", boxShadow: "5px 6px 0 rgba(0,0,0,0.22)" }}>
    <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: Math.floor(h / 14) }).map((_, r) =>
        [0, 1, 2].map((c) => (
          <rect key={`${r}-${c}`} x={12 + c * ((w - 24) / 3)} y={14 + r * 14} width={((w - 24) / 3 - 12) * (0.6 + random(`p${r}${c}${w}`) * 0.4)} height={5} fill="#111" opacity={0.15} />
        )),
      )}
    </svg>
    {children}
  </div>
);

/** Cinta adhesiva semitransparente. */
export const Cinta: React.FC<{ x: number; y: number; rot?: number; ancho?: number }> = ({ x, y, rot = -12, ancho = 130 }) => (
  <div
    style={{
      position: "absolute",
      left: x - ancho / 2,
      top: y - 20,
      width: ancho,
      height: 40,
      background: COLLAGE.cinta,
      rotate: `${rot}deg`,
      boxShadow: "0 1px 2px rgba(0,0,0,0.15)",
      clipPath: "polygon(0 8%, 4% 0, 8% 10%, 12% 0, 100% 0, 96% 50%, 100% 100%, 6% 100%, 0 90%)",
    }}
  />
);

const FUENTES_LETRAS = () => [F.anton, FC.dmSerif, FC.bebas, FC.archivo, F.playfairIt];
const FONDOS_LETRAS = [COLLAGE.papel, COLLAGE.tinta, COLLAGE.rojo, COLLAGE.amarillo, "#FFFFFF", COLLAGE.azul];

/** Titular de nota de secuestro: cada letra con su fuente, su fondo y su rotación (semilla fija). */
export const LetrasRecortadas: React.FC<{ texto: string; en?: number; semilla?: number; tam?: number; ancho?: number; x?: number; y?: number; ritmo?: number; centro?: boolean }> = ({
  texto,
  en = 0,
  semilla = 1,
  tam = 96,
  ancho = 870,
  x = 90,
  y = 250,
  ritmo = 0.035,
  centro = true,
}) => {
  const { t, jitter } = useStop();
  const fuentes = FUENTES_LETRAS();
  let k = 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: ancho, display: "flex", flexWrap: "wrap", justifyContent: centro ? "center" : "flex-start", rowGap: tam * 0.16 }}>
      {texto.split(" ").map((pal, iw) => (
        <div key={iw} style={{ display: "flex", marginRight: tam * 0.32 }}>
          {pal.split("").map((ch) => {
            const i = k++;
            const r = (n: string) => random(`${semilla}-${n}-${i}`);
            const vis = t >= en + i * ritmo;
            const bg = FONDOS_LETRAS[Math.floor(r("b") * FONDOS_LETRAS.length)];
            const oscuro = bg === COLLAGE.tinta || bg === COLLAGE.azul || bg === COLLAGE.rojo;
            const [jx, jy] = jitter(semilla * 100 + i);
            const s = tam * (0.85 + r("s") * 0.3);
            return (
              <div
                key={i}
                style={{
                  fontFamily: fuentes[Math.floor(r("f") * fuentes.length)],
                  fontSize: s,
                  lineHeight: 1,
                  padding: `${s * 0.06}px ${s * 0.1}px`,
                  marginRight: 3,
                  background: bg,
                  color: oscuro ? "#FFFFFF" : COLLAGE.tinta,
                  rotate: `${(r("r") - 0.5) * 16}deg`,
                  translate: `${jx}px ${jy + (r("y") - 0.5) * 10}px`,
                  boxShadow: "4px 5px 0 rgba(0,0,0,0.3)",
                  opacity: vis ? 1 : 0,
                  textTransform: "uppercase",
                }}
              >
                {ch}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Borde blanco de tijera + sombra dura, para cualquier dibujo (SVG o div). */
export const BORDE_RECORTE =
  "drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(9px 11px 0 rgba(0,0,0,0.35))";

/** Recorte que entra («caer» desde arriba, «deslizar» desde un lado, «pegar» con zoom) y tiembla en stop-motion. */
export const Recorte: React.FC<{
  x: number;
  y: number;
  ancho: number;
  alto: number;
  rot?: number;
  en?: number;
  entrada?: "caer" | "deslizar" | "pegar" | "ya";
  semilla?: number;
  cinta?: Array<"tl" | "tr" | "bl" | "br">;
  papel?: boolean; // fondo de papel blanco (foto recortada) en lugar de silueta
  children: React.ReactNode;
}> = ({ x, y, ancho, alto, rot = 0, en = 0, entrada = "pegar", semilla = 1, cinta = [], papel = false, children }) => {
  const { t, jitter } = useStop();
  if (t < en && entrada !== "ya") return null;
  const k = entrada === "ya" ? 1 : interpolate(t, [en, en + 0.25], [0, 1], clamp);
  const [jx, jy, jr] = jitter(semilla);
  const dy = entrada === "caer" ? (1 - k) * -900 : 0;
  const dx = entrada === "deslizar" ? (1 - k) * (semilla % 2 ? 1100 : -1100) : 0;
  const sc = entrada === "pegar" ? 1.25 - 0.25 * k : 1;
  return (
    <div style={{ position: "absolute", left: x - ancho / 2, top: y - alto / 2, width: ancho, height: alto, rotate: `${rot + jr}deg`, translate: `${dx + jx}px ${dy + jy}px`, scale: String(sc) }}>
      <div style={{ position: "absolute", inset: 0, filter: BORDE_RECORTE, background: papel ? COLLAGE.papel : undefined }}>{children}</div>
      {cinta.map((c) => (
        <Cinta key={c} x={c.includes("l") ? 10 : ancho - 10} y={c.includes("t") ? 4 : alto - 4} rot={c === "tl" || c === "br" ? -35 : 35} ancho={110} />
      ))}
    </div>
  );
};

/** Subtítulo en tira de papel blanca que entra deslizándose y se pega con cinta. Una sola en pantalla. */
export const TiraPapel: React.FC<{ texto: string; en?: number; y?: number; semilla?: number; tam?: number; color?: string }> = ({ texto, en = 0, y = 1340, semilla = 3, tam = 48, color = COLLAGE.tinta }) => {
  const { t, jitter } = useStop();
  if (t < en) return null;
  const k = interpolate(t, [en, en + 0.2], [0, 1], clamp);
  const [jx, jy] = jitter(semilla + 500);
  const rot = (random(`tira${semilla}`) - 0.5) * 5;
  return (
    <div style={{ position: "absolute", left: 90, right: 120, top: y, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          position: "relative",
          background: "#FFFFFF",
          padding: "14px 30px",
          fontFamily: FC.grotesk,
          fontWeight: 700,
          fontSize: tam,
          lineHeight: 1.15,
          color,
          textAlign: "center",
          rotate: `${rot}deg`,
          translate: `${(1 - k) * -1100 + jx}px ${jy}px`,
          boxShadow: "6px 7px 0 rgba(0,0,0,0.3)",
          clipPath: "polygon(0 4%, 3% 0, 97% 3%, 100% 0, 99% 50%, 100% 97%, 96% 100%, 2% 96%, 0 100%, 1% 50%)",
          maxWidth: 860,
        }}
      >
        {texto}
      </div>
      <Cinta x={540 - 90 - (texto.length > 22 ? 400 : 260)} y={y < 0 ? 0 : 6} rot={-30} ancho={90} />
    </div>
  );
};

/** Sello de goma que golpea en diagonal. Suena `sfx/sello.mp3`. */
export const SelloCollage: React.FC<{ texto: string; en: number; x?: number; y?: number; rot?: number; color?: string; tam?: number }> = ({ texto, en, x = 540, y = 900, rot = -12, color = COLLAGE.rojo, tam = 92 }) => {
  const { t } = useStop();
  const { fps } = useVideoConfig();
  if (t < en) return null;
  const k = interpolate(t, [en, en + 0.12], [0, 1], clamp);
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          translate: "-50% -50%",
          rotate: `${rot}deg`,
          scale: String(2.2 - 1.2 * k),
          opacity: k,
          border: `10px solid ${color}`,
          borderRadius: 14,
          padding: "6px 26px",
          fontFamily: FC.archivo,
          fontSize: tam,
          color,
          whiteSpace: "nowrap",
          mixBlendMode: "multiply",
          letterSpacing: 2,
        }}
      >
        {texto}
      </div>
      <Sequence from={Math.round(en * fps)} layout="none" durationInFrames={Math.round(fps)}>
        <Audio src={staticFile("sfx/sello.mp3")} volume={0.6} />
      </Sequence>
    </>
  );
};

/** Aviso legal en recorte de periódico pegado abajo («Info, no asesoramiento financiero»). */
export const AvisoRecorte: React.FC<{ texto?: string; y?: number }> = ({ texto = "Contenido informativo, no es asesoramiento financiero.", y = 1440 }) => (
  <div style={{ position: "absolute", left: 90, right: 120, top: y, display: "flex", justifyContent: "center" }}>
    <div style={{ background: "#EDE8DC", padding: "8px 18px", fontFamily: FC.grotesk, fontWeight: 600, fontSize: 28, color: "#111", rotate: "-1.5deg", boxShadow: "4px 5px 0 rgba(0,0,0,0.25)" }}>{texto}</div>
  </div>
);
