// W51-10 · «“Esta vez es diferente”: la misma frase en 1637, 2000 y 2026» · narrado por Alain (H71 + H62 + H65)
// Encargo E-6. Estilo documental (formas planas). El Eufórico es siempre el mismo dibujo (bigote, sonrisa enorme) con
// distinta ropa; el decorado se desliza por debajo de él de una época a otra (1637 → 2000 → 2026) en un solo plano.
// Cifras: Semper Augustus, 5.200 florines en la subasta de Alkmaar (1637) y caída de precios en febrero de 1637
// (Wikipedia, «Tulip mania», con Goldgar 2007); S&P 500 −49,1 % de mar 2000 a oct 2002 (Motley Fool); tecnología
// ≈39 % del S&P 500 a inicios de 2026 frente al máximo del 33 % de las puntocom (Yahoo Finance). 2000 − 1637 = 363.
// Legal: no dice «es burbuja», «va a caer» ni «vende»; la IA sin empresas ni personas.
import React from "react";
import { interpolate, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz, type Palabra } from "../kit";
import { Aviso, clamp, en, entrada, F, useSeg } from "../estilos";
import { DOC, FD, PersonaPlana } from "../estilos/documental";
import { Alain, type PoseAlain } from "../estilos/alain";

export const EXTRA_W5110: Record<string, number> = { cierre: 0.6 };

const TULIPAN = "#E63946";
const MARRON = "#8D6E4F";

const usaPalabra = (voz: Voz, inicios: Inicios) => (id: string, pre: string, def = 0) => {
  const p = voz.escenas
    .find((e) => e.id === id)
    ?.palabras.find((x) => x.t.replace(/[¡¿«»…!?:.,]/g, "").toLowerCase().startsWith(pre.toLowerCase()));
  return en(inicios, id, p?.inicio ?? def);
};
const ventana = (t: number, a: number, b: number, f = 0.3) => Math.min(entrada(t, a, f), interpolate(t, [b - 0.2, b], [1, 0], clamp));
const suave = (x: number) => x * x * (3 - 2 * x);

/* ======================= decorados (mundo de 3 × 1080) ======================= */
const SUELO = 1160;

const Epoca1637: React.FC<{ t: number; vendida: boolean }> = ({ t, vendida }) => {
  const casas = [
    { x: 30, w: 170, h: 330, c: "#B5523B" },
    { x: 205, w: 150, h: 380, c: "#7A4E3A" },
    { x: 360, w: 180, h: 300, c: "#C2703D" },
    { x: 545, w: 140, h: 360, c: "#8E3B2E" },
    { x: 690, w: 175, h: 320, c: "#A65F3C" },
  ];
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, background: "linear-gradient(180deg, #FFE7C2 0%, #FFD39A 45%, #F2B880 100%)" }}>
      <div style={{ position: "absolute", left: 720, top: 470, width: 150, height: 150, borderRadius: 75, background: "#FFF3E0", opacity: 0.8 }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {casas.map((c, i) => {
          const base = SUELO - 40;
          const top = base - c.h;
          const p = c.w / 6;
          return (
            <g key={i}>
              <path
                d={`M${c.x} ${base} V${top + 60} H${c.x + p} V${top + 30} H${c.x + 2 * p} V${top} H${c.x + 4 * p} V${top + 30} H${c.x + 5 * p} V${top + 60} H${c.x + c.w} V${base} Z`}
                fill={c.c}
              />
              {[0, 1, 2].map((r) =>
                [0, 1].map((k) => (
                  <rect key={`${r}${k}`} x={c.x + c.w * (0.2 + k * 0.38)} y={top + 90 + r * 80} width={c.w * 0.22} height={50} rx={6} fill="#FFE8A3" opacity={0.85} />
                )),
              )}
            </g>
          );
        })}
        {/* la casa del Eufórico, con su cartel */}
        <g>
          <path d={`M870 ${SUELO - 40} V${SUELO - 380} L955 ${SUELO - 460} L1040 ${SUELO - 380} V${SUELO - 40} Z`} fill="#5B6C8F" />
          <rect x={925} y={SUELO - 170} width={60} height={130} rx={6} fill="#2E3A59" />
          <rect x={890} y={SUELO - 330} width={50} height={50} rx={6} fill="#FFE8A3" />
          <rect x={970} y={SUELO - 330} width={50} height={50} rx={6} fill="#FFE8A3" />
        </g>
        <g transform={`translate(880 ${SUELO - 255}) rotate(${vendida ? -8 : 4})`}>
          <rect x={0} y={0} width={150} height={64} rx={8} fill={vendida ? DOC.coral : "white"} stroke="#3B2416" strokeWidth={4} />
          <text x={75} y={44} textAnchor="middle" fontFamily={F.anton} fontSize={34} fill={vendida ? "white" : "#3B2416"}>
            {vendida ? "VENDIDA" : "SE VENDE"}
          </text>
        </g>
        {/* calle y canal */}
        <rect x={0} y={SUELO - 40} width={1080} height={70} fill="#C9A27A" />
        <rect x={0} y={SUELO + 30} width={1080} height={800} fill="#3E7CB1" />
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={`M${((i * 140 + t * 40) % 1200) - 100} ${SUELO + 90 + (i % 3) * 60} q30 -12 60 0 t60 0`}
            stroke="rgba(255,255,255,0.45)"
            strokeWidth={5}
            fill="none"
          />
        ))}
      </svg>
    </div>
  );
};

const Epoca2000: React.FC<{ t: number; kGraf: number; kCae: number }> = ({ kGraf, kCae }) => {
  // gráfica en la pantalla de la pared: sube y cae a la mitad
  const pts: [number, number][] = [];
  const n = 40;
  for (let i = 0; i <= n; i++) {
    const x = i / n;
    const sube = 1 - Math.pow(1 - Math.min(1, x / 0.6), 2);
    const cae = x > 0.6 ? (x - 0.6) / 0.4 : 0;
    const v = x <= 0.6 ? sube : 1 - 0.51 * Math.min(1, cae);
    pts.push([x, v]);
  }
  const hasta = Math.floor(n * 0.6 * kGraf + n * 0.4 * kCae);
  const d = pts
    .slice(0, Math.max(2, hasta + 1))
    .map(([x, v], i) => `${i ? "L" : "M"}${80 + x * 560} ${400 - v * 300}`)
    .join(" ");
  return (
    <div style={{ position: "absolute", left: 1080, top: 0, width: 1080, height: 1920, background: "linear-gradient(180deg, #D8E2EE 0%, #B8C7DA 100%)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {/* pantalla de la pared */}
        <g transform="translate(180 330)">
          <rect x={0} y={0} width={720} height={460} rx={18} fill="#1F2937" />
          <rect x={20} y={20} width={680} height={420} rx={10} fill="#0B3D2E" />
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={80} x2={640} y1={100 + i * 100} y2={100 + i * 100} stroke="rgba(255,255,255,0.12)" strokeWidth={2} />
          ))}
          <path d={d} stroke={kCae > 0 ? DOC.coral : "#34D399"} strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          <text x={60} y={70} fontFamily={F.anton} fontSize={40} fill="#A7F3D0">
            .COM
          </text>
        </g>
        {/* mesas con monitores de tubo */}
        {[60, 700].map((x, i) => (
          <g key={x} transform={`translate(${x} ${SUELO - 280})`}>
            <rect x={0} y={150} width={320} height={26} rx={6} fill="#8B6B4A" />
            <rect x={20} y={176} width={20} height={104} fill="#6B4F35" />
            <rect x={280} y={176} width={20} height={104} fill="#6B4F35" />
            <rect x={70} y={10} width={180} height={140} rx={16} fill="#E8E2D0" />
            <rect x={88} y={26} width={144} height={100} rx={10} fill={i ? "#1E40AF" : "#2563EB"} />
            <rect x={130} y={150} width={60} height={10} fill="#CFC8B4" />
          </g>
        ))}
        <rect x={0} y={SUELO} width={1080} height={800} fill="#6B7A90" />
        <rect x={0} y={SUELO} width={1080} height={14} fill="#55627A" />
      </svg>
    </div>
  );
};

const Epoca2026: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", left: 2160, top: 0, width: 1080, height: 1920, background: `linear-gradient(180deg, ${DOC.noche} 0%, ${DOC.indigo} 100%)` }}>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 14 }, (_, i) => (
        <rect key={i} x={40 + i * 75} y={SUELO - 520 - ((i * 97) % 260)} width={50} height={520 + ((i * 97) % 260)} rx={6} fill="#1A2463" />
      ))}
      {Array.from({ length: 40 }, (_, i) => (
        <rect
          key={`v${i}`}
          x={52 + (i % 14) * 75 + ((i * 7) % 3) * 12}
          y={SUELO - 480 + Math.floor(i / 14) * 120}
          width={8}
          height={14}
          fill={DOC.turquesa}
          opacity={0.3 + 0.5 * Math.abs(Math.sin(t * 1.3 + i))}
        />
      ))}
      <rect x={0} y={SUELO} width={1080} height={800} fill="#141B4D" />
      <rect x={0} y={SUELO} width={1080} height={8} fill={DOC.turquesa} opacity={0.6} />
    </svg>
  </div>
);

/* ======================= el Eufórico (mismo dibujo, otra ropa) ======================= */
type Traje = "1637" | "2000" | "2026";
const ROPA: Record<Traje, { c: string; c2: string }> = {
  "1637": { c: "#3B2A4A", c2: "#2A1E36" },
  "2000": { c: "#2F6FDE", c2: "#2558B5" },
  "2026": { c: "#1F2937", c2: "#111827" },
};
const Euforico: React.FC<{
  x: number;
  y: number;
  escala?: number;
  traje: Traje;
  habla?: boolean;
  t: number;
  objeto?: "tulipan" | "seco" | "movil" | "robot" | null;
  brazo?: number;
  saluda?: boolean;
  semilla?: number;
}> = ({ x, y, escala = 1, traje, habla = false, t, objeto = null, brazo = 60, saluda = false, semilla = 0 }) => {
  const ropa = ROPA[traje];
  const boca = habla && Math.sin(t * 22) > 0 ? "o" : "sonrisa";
  const izq = saluda ? 150 + Math.sin(t * 8 + semilla) * 20 : 10;
  const obj =
    objeto === "tulipan" || objeto === "seco" ? (
      <g transform={objeto === "seco" ? "rotate(35)" : undefined}>
        <rect x={-4} y={-120} width={8} height={120} fill={objeto === "seco" ? MARRON : "#2F9E44"} />
        <path d="M-30 -150 Q-30 -110 0 -105 Q30 -110 30 -150 L15 -135 L0 -158 L-15 -135 Z" fill={objeto === "seco" ? MARRON : TULIPAN} />
        {objeto === "tulipan" ? <path d="M-12 -150 L-6 -112 M12 -150 L6 -112" stroke="white" strokeWidth={6} /> : null}
      </g>
    ) : objeto === "movil" ? (
      <g>
        <rect x={-18} y={-60} width={36} height={70} rx={6} fill="#374151" />
        <rect x={-10} y={-50} width={20} height={22} rx={3} fill="#A3E635" />
        <rect x={6} y={-90} width={6} height={34} rx={3} fill="#111827" />
      </g>
    ) : objeto === "robot" ? (
      <g>
        <rect x={-30} y={-70} width={60} height={50} rx={10} fill="#CBD5E1" />
        <circle cx={-12} cy={-46} r={7} fill={DOC.turquesa} />
        <circle cx={12} cy={-46} r={7} fill={DOC.turquesa} />
        <rect x={-3} y={-88} width={6} height={18} fill="#94A3B8" />
        <circle cx={0} cy={-92} r={7} fill={DOC.coral} />
        <rect x={-22} y={-20} width={44} height={30} rx={6} fill="#94A3B8" />
      </g>
    ) : null;
  const W = 200 * escala;
  const H = 440 * escala;
  return (
    <>
      <PersonaPlana x={x} y={y} escala={escala} cuerpo={ropa.c} cuerpo2={ropa.c2} piel="#E8B98A" bigote boca={boca} brazoIzq={izq} brazoDer={brazo} semilla={semilla}>
        {obj}
      </PersonaPlana>
      {/* encima de la cabeza: sombrero de 1637, pelo de 2000 o audífonos de 2026 */}
      <svg width={W} height={H} viewBox="0 0 200 440" style={{ position: "absolute", left: x - W / 2, top: y - H, overflow: "visible" }}>
        {traje === "1637" ? (
          <g>
            <ellipse cx={100} cy={52} rx={118} ry={20} fill="#1F1A24" />
            <path d="M58 52 L66 -8 Q100 -20 134 -8 L142 52 Z" fill="#2B2433" />
            <rect x={62} y={30} width={76} height={12} fill={DOC.ambar} />
            {/* gorguera */}
            <ellipse cx={100} cy={178} rx={74} ry={16} fill="white" stroke="#E5E7EB" strokeWidth={4} />
          </g>
        ) : traje === "2000" ? (
          <g>
            <path d="M34 92 Q40 30 100 32 Q160 30 166 92 Q150 58 100 60 Q50 58 34 92 Z" fill="#3B2416" />
            <path d="M56 176 L100 230 L144 176" stroke="#1E3A8A" strokeWidth={10} fill="none" />
          </g>
        ) : (
          <g>
            <path d="M30 100 Q30 26 100 26 Q170 26 170 100" stroke="#111827" strokeWidth={14} fill="none" />
            <rect x={14} y={86} width={30} height={52} rx={12} fill={DOC.turquesa} />
            <rect x={156} y={86} width={30} height={52} rx={12} fill={DOC.turquesa} />
          </g>
        )}
      </svg>
    </>
  );
};

/* ======================= textos ======================= */
const Titular: React.FC<{ t: number; desde: number; hasta: number; y: number; tam?: number; color?: string; fondo?: string; children: React.ReactNode; ya?: boolean; fuente?: string }> = ({
  t,
  desde,
  hasta,
  y,
  tam = 84,
  color = "white",
  fondo = "rgba(11,16,38,0.85)",
  children,
  ya = false,
  fuente = F.anton,
}) => {
  const k = ya ? interpolate(t, [hasta - 0.2, hasta], [1, 0], clamp) : ventana(t, desde, hasta, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", top: y, left: 90, right: 120, textAlign: "center", opacity: Math.min(1, k), scale: String(0.8 + 0.2 * Math.min(1.05, k)) }}>
      <span style={{ display: "inline-block", fontFamily: fuente, fontWeight: 800, fontSize: tam, color, background: fondo, padding: "8px 28px", borderRadius: 24, lineHeight: 1.12, boxShadow: "0 12px 30px rgba(0,0,0,0.35)" }}>
        {children}
      </span>
    </div>
  );
};

const Epocas: React.FC<{ t: number; desde: number; tiempos: [number, number, number] }> = ({ t, desde, tiempos }) => {
  const k = entrada(t, desde, 0.4);
  if (k <= 0) return null;
  const n = tiempos.filter((x) => t >= x).length;
  return (
    <div style={{ position: "absolute", top: 222, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: Math.min(1, k) }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 22px", borderRadius: 60, background: "rgba(11,16,38,0.88)" }}>
        {["1637", "2000", "2026"].map((a, i) => {
          const on = t >= tiempos[i];
          const actual = n - 1 === i;
          const pulso = on ? 1 + 0.2 * Math.max(0, 1 - (t - tiempos[i]) * 3) : 1;
          return (
            <React.Fragment key={a}>
              {i > 0 ? <div style={{ width: 40, height: 6, borderRadius: 3, background: on ? DOC.ambar : "rgba(255,255,255,0.25)" }} /> : null}
              <div
                style={{
                  padding: "4px 18px",
                  borderRadius: 40,
                  background: actual ? DOC.ambar : on ? "rgba(255,183,3,0.25)" : "rgba(255,255,255,0.08)",
                  border: `4px solid ${on ? DOC.ambar : "rgba(255,255,255,0.35)"}`,
                  color: actual ? DOC.noche : "rgba(255,255,255,0.8)",
                  fontFamily: F.anton,
                  fontSize: 44,
                  scale: String(pulso),
                }}
              >
                {on || i === 0 ? a : "?"}
              </div>
            </React.Fragment>
          );
        })}
        <span style={{ fontFamily: F.anton, fontSize: 40, color: DOC.ambar, marginLeft: 6 }}>{Math.max(1, n)} de 3</span>
      </div>
    </div>
  );
};

/** Globo de cómic del Eufórico: sus palabras aparecen según las dice. */
const Globo: React.FC<{ t: number; palabras: Palabra[]; desde: number; hasta: number; x: number; y: number; ya?: boolean }> = ({ t, palabras, desde, hasta, x, y, ya = false }) => {
  const k = (ya ? 1 : entrada(t, desde - 0.1, 0.2)) * interpolate(t, [hasta - 0.15, hasta], [1, 0], clamp);
  if (k <= 0) return null;
  const tl = t - desde;
  return (
    <div style={{ position: "absolute", left: x - 330, top: y, width: 660, textAlign: "center", opacity: Math.min(1, k), scale: String(0.7 + 0.3 * Math.min(1, k)), transformOrigin: "50% 100%" }}>
      <div style={{ position: "relative", display: "inline-block", background: "white", border: `6px solid ${DOC.noche}`, borderRadius: 40, padding: "16px 30px", fontFamily: F.bangers, fontSize: 70, color: DOC.noche, lineHeight: 1.05, boxShadow: "0 14px 30px rgba(0,0,0,0.35)" }}>
        {palabras.map((p, i) => (
          <span key={i} style={{ opacity: ya || tl >= p.inicio - 0.05 ? 1 : 0.1 }}>
            {p.t.toUpperCase()}{" "}
          </span>
        ))}
        <div style={{ position: "absolute", left: "50%", bottom: -34, translate: "-50% 0px", width: 0, height: 0, borderLeft: "22px solid transparent", borderRight: "22px solid transparent", borderTop: `34px solid ${DOC.noche}` }} />
      </div>
    </div>
  );
};

const Bocadillo: React.FC<{ t: number; palabras: Palabra[]; desde: number; hasta: number }> = ({ t, palabras, desde, hasta }) => {
  const k = entrada(t, desde, 0.25) * interpolate(t, [hasta - 0.12, hasta], [1, 0], clamp);
  if (k <= 0) return null;
  const tl = t - desde;
  const sig = palabras.findIndex((p) => p.inicio > tl);
  const pag = sig === -1 ? palabras.length - 1 : Math.max(0, sig - 1);
  const ini = Math.floor(pag / 8) * 8;
  const trozo = palabras.slice(ini, ini + 8);
  return (
    <div
      style={{
        position: "absolute",
        top: 1210,
        left: 450,
        width: 520,
        padding: "22px 28px",
        borderRadius: 34,
        background: "white",
        color: DOC.noche,
        fontFamily: F.inter,
        fontSize: 46,
        fontWeight: 800,
        lineHeight: 1.18,
        boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
        opacity: Math.min(1, k),
        scale: String(0.85 + 0.15 * Math.min(1, k)),
        transformOrigin: "0% 50%",
      }}
    >
      <div style={{ position: "absolute", left: -26, top: 56, width: 0, height: 0, borderTop: "20px solid transparent", borderBottom: "20px solid transparent", borderRight: "30px solid white" }} />
      {trozo.map((p, i) => {
        const visible = tl >= p.inicio - 0.05;
        const suena = tl >= p.inicio && tl < p.fin + 0.05;
        return (
          <span key={i} style={{ opacity: visible ? 1 : 0.12, color: suena ? DOC.ambarOsc : undefined }}>
            {p.t}{" "}
          </span>
        );
      })}
    </div>
  );
};

/* ======================= balanza (1637) ======================= */
const Balanza: React.FC<{ t: number; desde: number; tCae: number; hasta: number }> = ({ t, desde, tCae, hasta }) => {
  const k = ventana(t, desde, hasta, 0.4);
  if (k <= 0) return null;
  const monedas = Math.floor(interpolate(t, [desde + 0.6, tCae - 0.6], [0, 16], clamp));
  // inclinación: empieza del lado del tulipán (vale más) y se equilibra con las monedas; al caer, el tulipán sale disparado arriba
  const ang = t < tCae ? interpolate(monedas, [0, 16], [-14, 0], clamp) : interpolate(t, [tCae, tCae + 0.5], [0, 22], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const seco = interpolate(t, [tCae + 0.3, tCae + 1.2], [0, 1], clamp);
  const r = (ang * Math.PI) / 180;
  const brazo = 170;
  const yI = -Math.sin(r) * brazo; // plato izquierdo (tulipán)
  const yD = Math.sin(r) * brazo; // plato derecho (monedas)
  const colorT = seco > 0.5 ? MARRON : TULIPAN;
  return (
    <div style={{ position: "absolute", left: 80, top: 560, width: 480, height: 520, opacity: Math.min(1, k) }}>
      <svg width={480} height={520} viewBox="-240 -60 480 520" style={{ overflow: "visible" }}>
        <rect x={-10} y={40} width={20} height={360} fill={DOC.ambarOsc} />
        <rect x={-90} y={390} width={180} height={24} rx={10} fill={DOC.ambarOsc} />
        <g transform={`rotate(${ang} 0 40)`}>
          <rect x={-brazo} y={34} width={brazo * 2} height={14} rx={7} fill={DOC.ambar} />
        </g>
        <circle cx={0} cy={40} r={16} fill={DOC.ambar} />
        {/* plato izquierdo */}
        <g transform={`translate(${-Math.cos(r) * brazo} ${40 + yI})`}>
          <path d="M0 0 L-60 110 M0 0 L60 110" stroke="#9CA3AF" strokeWidth={3} />
          <path d="M-80 110 Q0 150 80 110 Z" fill={DOC.ambar} />
          <g transform={`translate(0 104) rotate(${seco * 50})`}>
            <rect x={-4} y={-90} width={8} height={90} fill={seco > 0.5 ? MARRON : "#2F9E44"} />
            <path d="M-28 -118 Q-28 -80 0 -76 Q28 -80 28 -118 L14 -104 L0 -126 L-14 -104 Z" fill={colorT} />
          </g>
        </g>
        {/* plato derecho */}
        <g transform={`translate(${Math.cos(r) * brazo} ${40 + yD})`}>
          <path d="M0 0 L-60 110 M0 0 L60 110" stroke="#9CA3AF" strokeWidth={3} />
          <path d="M-80 110 Q0 150 80 110 Z" fill={DOC.ambar} />
          {Array.from({ length: monedas }, (_, i) => (
            <ellipse key={i} cx={-40 + (i % 5) * 20} cy={104 - Math.floor(i / 5) * 12} rx={14} ry={6} fill={i % 2 ? "#FCD34D" : "#F59E0B"} stroke="#B45309" strokeWidth={2} />
          ))}
        </g>
      </svg>
    </div>
  );
};

/* ======================= barras (2026) ======================= */
const Barras: React.FC<{ t: number; desde: number; t2000: number; hasta: number }> = ({ t, desde, t2000, hasta }) => {
  const k = ventana(t, desde, hasta, 0.4);
  if (k <= 0) return null;
  const hoy = interpolate(t, [desde + 0.3, desde + 1.6], [0, 39], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const dosmil = interpolate(t, [t2000, t2000 + 1.0], [0, 33], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const barra = (v: number, color: string, etiqueta: string, x: number, on: boolean) => (
    <div style={{ position: "absolute", left: x, bottom: 0, width: 170, textAlign: "center", opacity: on ? 1 : 0 }}>
      <div style={{ fontFamily: F.anton, fontSize: 64, color: "white" }}>{Math.round(v)} %</div>
      <div style={{ height: v * 8, background: color, borderRadius: "16px 16px 0 0", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }} />
      <div style={{ fontFamily: F.anton, fontSize: 38, color: "white", marginTop: 10 }}>{etiqueta}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 70, top: 530, width: 470, height: 620, opacity: Math.min(1, k) }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: -40, textAlign: "center", fontFamily: FD.fraunces, fontWeight: 800, fontSize: 36, color: DOC.crema }}>
        Tecnología en la bolsa de EE. UU.
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 60, bottom: 60 }}>
        {barra(dosmil, "rgba(255,255,255,0.45)", "2000 (MÁX.)", 30, t >= t2000)}
        {barra(hoy, DOC.coral, "HOY", 260, true)}
      </div>
    </div>
  );
};

/* ======================= poses de Alain ======================= */
type Ancla = number | `${"ini" | "fin"}:${string}`;
type Tramo = { id: string; poses: [Ancla, PoseAlain][] };
const TRAMOS: Tramo[] = [
  { id: "hook", poses: [[0, "sorpresa"]] },
  { id: "promesa", poses: [[0, "presenta"], ["ini:al", "habla"]] },
  { id: "tulipan", poses: [[0, "habla"], ["fin:florines", "sorpresa"], ["ini:meses", "habla"]] },
  { id: "frase1", poses: [[0, "encoge"]] },
  { id: "salto", poses: [[0, "habla"], ["ini:volvió", "senala"]] },
  { id: "puntocom", poses: [[0, "piensa"], ["ini:esta", "carcajada"]] },
  { id: "hoy", poses: [[0, "habla"], ["ini:en", "piensa"], ["ini:el", "habla"]] },
  { id: "frase3", poses: [[0, "brazos-cruzados"]] },
  { id: "cierre", poses: [[0, "habla"], ["ini:en", "pulgar"]] },
];
const segAncla = (a: Ancla, palabras: Palabra[]) => {
  if (typeof a === "number") return a;
  const [lado, pre] = a.split(":");
  const p = palabras.find((x) => x.t.replace(/[¡¿«»…!?:.,]/g, "").toLowerCase().startsWith(pre));
  return p ? (lado === "ini" ? p.inicio : p.fin) : 0;
};
const EUFORICO = new Set(["hook", "frase1", "puntocom", "frase3"]);

/* ======================= todo el vídeo ======================= */
const Historia: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const { durationInFrames, fps } = useVideoConfig();
  const fin = durationInFrames / fps;
  const w = usaPalabra(voz, inicios);
  const ini = (id: string) => inicios[id].escena / fps;
  const v = (id: string) => en(inicios, id, 0);
  const tProm = ini("promesa");
  const tTul = ini("tulipan");
  const tFlor = w("tulipan", "cinco", 3.7);
  const tMeses = w("tulipan", "meses", 6);
  const tF1 = ini("frase1");
  const tVolvio = w("salto", "volvió", 3.4);
  const tPC = ini("puntocom");
  const tEsta2 = w("puntocom", "esta", 2.2);
  const tHoy = ini("hoy");
  const t2000 = w("hoy", "en", 5.2);
  const tF3 = ini("frase3");
  const tCierre = ini("cierre");
  const tTio = w("cierre", "en", 2.9);

  // cámara: 1637 → 2000 → 2026
  const camX =
    interpolate(t, [v("salto") + 1.0, v("salto") + 3.0], [0, 1080], { ...clamp, easing: suave }) +
    interpolate(t, [tHoy - 0.2, tHoy + 1.0], [0, 1080], { ...clamp, easing: suave });
  const traje: Traje = camX < 540 ? "1637" : camX < 1620 ? "2000" : "2026";
  const giro = Math.max(0, 1 - Math.abs(camX - 540) / 120) + Math.max(0, 1 - Math.abs(camX - 1620) / 120);
  // año que corre en el salto
  const anio = Math.round(
    t < tHoy - 0.2 ? interpolate(t, [v("salto") + 1.0, v("salto") + 3.0], [1637, 2000], { ...clamp, easing: suave }) : interpolate(t, [tHoy - 0.2, tHoy + 1.0], [2000, 2026], { ...clamp, easing: suave }),
  );
  const corriendo = (t > v("salto") + 0.9 && t < v("salto") + 3.3) || (t > tHoy - 0.3 && t < tHoy + 1.2);

  // escena actual
  const ids = voz.escenas.map((e) => e.id);
  const actual = [...ids].reverse().find((id) => t >= inicios[id].escena / fps) ?? ids[0];
  const ev = voz.escenas.find((e) => e.id === actual)!;
  const v0 = en(inicios, actual, 0);
  const siguiente = ids[ids.indexOf(actual) + 1];
  const finEscena = siguiente ? inicios[siguiente].escena / fps : fin;
  const hablaEuf = EUFORICO.has(actual) && ev.palabras.some((p) => t - v0 >= p.inicio && t - v0 < p.fin);

  // pose de Alain (en las frases del Eufórico, reacciona)
  const tramo = TRAMOS.find((x) => x.id === actual)!;
  const previo = TRAMOS[TRAMOS.indexOf(tramo) - 1];
  const pose =
    t < v0 && previo ? previo.poses[previo.poses.length - 1][1] : [...tramo.poses].reverse().find(([a]) => t - v0 >= segAncla(a, ev.palabras))?.[1] ?? "habla";
  const palabrasAbs = ev.palabras.map((p) => ({ ...p, inicio: p.inicio + v0, fin: p.fin + v0 }));
  const alainX = interpolate(t, [tProm - 0.1, tProm + 0.5], [-560, -80], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });

  // objeto en la mano del Eufórico
  const objeto: "tulipan" | "seco" | "movil" | "robot" | null =
    traje === "1637" ? (t >= tMeses + 0.6 ? "seco" : "tulipan") : traje === "2000" ? (t >= tEsta2 + 0.25 ? null : "movil") : "robot";
  const caeMovil = interpolate(t, [tEsta2 + 0.25, tEsta2 + 0.8], [0, 1], clamp);
  const kGraf = interpolate(t, [tPC + 0.1, w("puntocom", "com", 1.4)], [0, 1], clamp);
  const kCae = interpolate(t, [w("puntocom", "com", 1.4) + 0.3, tEsta2 + 0.3], [0, 1], clamp);
  const eufX = t < tCierre + 0.3 ? 700 : 640;
  const kTres = entrada(t, tCierre + 0.2, 0.5);

  return (
    <>
      {/* mundo */}
      <div style={{ position: "absolute", left: -camX, top: 0, width: 3240, height: 1920 }}>
        <Epoca1637 t={t} vendida={t >= tFlor} />
        <Epoca2000 t={t} kGraf={kGraf} kCae={kCae} />
        <Epoca2026 t={t} />
      </div>
      {/* destello del viaje en el tiempo */}
      {giro > 0 ? <div style={{ position: "absolute", inset: 0, background: "white", opacity: giro * 0.55 }} /> : null}
      {/* el Eufórico */}
      {kTres < 1 ? (
        <div style={{ position: "absolute", inset: 0, opacity: 1 - kTres, rotate: `${giro * 8}deg`, transformOrigin: `${eufX}px ${SUELO}px` }}>
          <Euforico x={eufX} y={SUELO + 10} escala={1.05} traje={traje} habla={hablaEuf} t={t} objeto={objeto} brazo={hablaEuf ? 110 + Math.sin(t * 6) * 15 : 70} />
        </div>
      ) : null}
      {/* el móvil que se le cae */}
      {caeMovil > 0 && caeMovil < 1 && traje === "2000" ? (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <g transform={`translate(${eufX - 80 + caeMovil * 40} ${880 + caeMovil * caeMovil * 280}) rotate(${caeMovil * 220})`}>
            <rect x={-18} y={-35} width={36} height={70} rx={6} fill="#374151" />
            <rect x={6} y={-65} width={6} height={34} rx={3} fill="#111827" />
          </g>
        </svg>
      ) : null}
      {/* los tres Eufóricos, al final */}
      {kTres > 0 ? (
        <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kTres) }}>
          <Euforico x={400} y={SUELO + 10} escala={0.78} traje="1637" t={t} objeto="seco" saluda semilla={0} />
          <Euforico x={640} y={SUELO + 10} escala={0.78} traje="2000" t={t} objeto="movil" saluda semilla={1.3} />
          <Euforico x={880} y={SUELO + 10} escala={0.78} traje="2026" t={t} objeto="robot" saluda semilla={2.1} />
        </div>
      ) : null}
      {/* progreso y bucle abierto */}
      <Epocas t={t} desde={tProm + 0.2} tiempos={[tProm + 0.2, v("salto") + 2.0, tHoy + 0.4]} />
      {t > tProm + 1 && t < tCierre ? (
        <div style={{ position: "absolute", top: 330, right: 130, opacity: entrada(t, w("promesa", "al", 3.6), 0.3) }}>
          <span style={{ fontFamily: F.anton, fontSize: 38, color: DOC.noche, background: DOC.ambar, padding: "6px 16px", borderRadius: 14, boxShadow: "0 8px 18px rgba(0,0,0,0.3)" }}>
            ¿BURBUJA? → AL FINAL
          </span>
        </div>
      ) : null}
      {/* textos */}
      <Titular t={t} desde={0} hasta={tProm + 0.3} y={300} tam={56} ya fondo={DOC.noche} color={DOC.ambar}>
        1637
      </Titular>
      <Titular t={t} desde={tProm + 0.4} hasta={tTul} y={430} tam={60} fuente={FD.fraunces}>
        3 épocas · el mismo tipo
        <div style={{ color: DOC.ambar }}>la misma frase</div>
      </Titular>
      <Titular t={t} desde={tFlor - 0.1} hasta={tF1} y={410} tam={66}>
        1 BULBO = <span style={{ color: DOC.ambar, textDecoration: t > tMeses + 0.5 ? `line-through 8px ${DOC.coral}` : undefined }}>5.200 FLORINES</span>
        {t > tMeses + 0.6 ? <div style={{ color: DOC.coral, fontSize: 58 }}>MESES DESPUÉS: CASI NADA</div> : null}
      </Titular>
      <Balanza t={t} desde={tTul + 0.2} tCae={tMeses + 0.2} hasta={tF1 + 0.1} />
      {corriendo ? (
        <div style={{ position: "absolute", top: 560, left: 0, right: 0, textAlign: "center" }}>
          <span style={{ fontFamily: F.anton, fontSize: 200, color: "white", background: "rgba(11,16,38,0.85)", padding: "0 40px", borderRadius: 40 }}>{anio}</span>
          {t < tHoy ? <div style={{ fontFamily: F.anton, fontSize: 60, color: DOC.ambar, marginTop: 12 }}><span style={{ background: "rgba(11,16,38,0.85)", padding: "4px 20px", borderRadius: 16 }}>+363 AÑOS</span></div> : null}
        </div>
      ) : null}
      {kCae > 0.6 && t < tHoy ? (
        <div style={{ position: "absolute", top: 860, left: 40, width: 470, textAlign: "center", opacity: ventana(t, w("puntocom", "com", 1.4) + 0.6, tHoy) }}>
          <span style={{ fontFamily: F.anton, fontSize: 92, color: DOC.coral, background: "white", padding: "6px 22px", borderRadius: 22, boxShadow: "0 12px 30px rgba(0,0,0,0.35)" }}>2000 · −49 %</span>
        </div>
      ) : null}
      <Barras t={t} desde={tHoy + 1.1} t2000={t2000} hasta={tF3 + 0.2} />
      <Titular t={t} desde={tCierre + 0.3} hasta={fin + 1} y={380} tam={78}>
        ¿ES BURBUJA?
        <div style={{ color: DOC.ambar, fontSize: 70, opacity: entrada(t, w("cierre", "te", 1.2), 0.3) }}>→ TE LO DIGO EN 2030</div>
      </Titular>
      {t > tTio ? (
        <div style={{ position: "absolute", top: 640, left: 90, right: 120, textAlign: "center", opacity: entrada(t, tTio, 0.3) }}>
          <span style={{ fontFamily: F.anton, fontSize: 52, color: DOC.noche, background: "white", padding: "8px 22px", borderRadius: 18 }}>¿EN QUÉ ÉPOCA VIVE TU TÍO? ↓</span>
        </div>
      ) : null}
      {/* globo del Eufórico */}
      {EUFORICO.has(actual) ? <Globo t={t} palabras={ev.palabras} desde={v0} hasta={finEscena} x={eufX} y={actual === "hook" ? 470 : actual === "puntocom" ? 440 : 520} ya={actual === "hook"} /> : null}
      {/* Alain */}
      {t >= tProm - 0.1 ? <Alain pose={pose} palabras={pose === "habla" ? palabrasAbs : undefined} alto={660} x={alainX} entrada={false} /> : null}
      {!EUFORICO.has(actual) && t >= tProm ? <Bocadillo t={t} palabras={ev.palabras} desde={v0} hasta={finEscena} /> : null}
      {t > tCierre + 0.5 ? <Aviso texto="Contenido informativo, no es asesoramiento financiero." y={1440} caja /> : null}
      {/* sonido */}
      <Sfx s="impacto" en={0.05} volumen={0.4} />
      <Sfx s="pop" en={tProm + 0.3} volumen={0.3} />
      <Sfx s="pop" en={tFlor} volumen={0.35} />
      <Sfx s="swoosh" en={tMeses + 0.2} volumen={0.4} />
      <Sfx s="ding" en={tF1} volumen={0.3} />
      <Sfx s="riser" en={v("salto") + 0.8} volumen={0.3} />
      <Sfx s="whoosh" en={v("salto") + 1.9} volumen={0.45} />
      <Sfx s="pop" en={tVolvio} volumen={0.3} />
      <Sfx s="impacto" en={tEsta2 + 0.3} volumen={0.4} />
      <Sfx s="whoosh" en={tHoy + 0.3} volumen={0.45} />
      <Sfx s="pop" en={t2000} volumen={0.3} />
      <Sfx s="ding" en={tF3} volumen={0.35} />
      <Chispas en={tF3 + 0.2} x={700} y={620} color={DOC.ambar} n={22} />
      <Sfx s="impacto" en={tCierre + 0.3} volumen={0.35} />
      <Sfx s="click" en={tTio} volumen={0.3} />
    </>
  );
};

const ESCENAS: DefEscena[] = TRAMOS.map(({ id }) => ({ id, render: () => null }));

export const W5110: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5110}
      pista="piano-strings-light.mp3"
      nivelMusica={0.85}
      subtitulos="ninguno"
      fondoFijo={() => <div style={{ position: "absolute", inset: 0, background: DOC.noche }} />}
      capa={({ inicios }) => <Historia inicios={inicios} voz={voz} />}
    />
  ) : null;
