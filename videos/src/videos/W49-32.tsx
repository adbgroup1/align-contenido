import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useVideoConfig } from "remotion";
import { DefEscena, Inicios, Montaje, PropsVoz, Sfx } from "../kit";
import { Aviso, CamaraViaje, clamp, DOC, en, FD, FormaPlana, NotaDoc, PersonaPlana, pesos, RotuloCapitulo, SubtituloDoc, useSeg } from "../estilos";

// W49-32 · «En este pueblo, el colchón se queda con tu dinero» · Reel · ESTILO documental (construido hoy) ·
// FORMATO regla del pueblo / cuento · CIERRE silencio (la polilla eructa, corte a negro sin música) · CTA no.
// H29 + H27 + H26. Inflación 3.75 % [INEGI, 9 nov 2026]; 10,000/1.0375 = 9,639 y /1.0375⁵ = 8,319 (ejemplo hipotético).

export const EXTRA_W4932: Record<string, number> = { hook: 0.3, wow: 0.5, vecino: 3.4 };

const PISTA = "piano-strings-light.mp3"; // la más tranquila; volumen a mano para cortarla en seco en el eructo

/* ---------------- objetos del cuento ---------------- */

/** Fajo de billetes genérico (sin billetes reales). `mordida` 0–1 = cuánto le falta en la esquina de arriba a la derecha. */
const Fajo: React.FC<{ x: number; y: number; escala?: number; mordida?: number; rot?: number; id: string }> = ({ x, y, escala = 1, mordida = 0, rot = 0, id }) => {
  const r = 70 * mordida;
  return (
    <svg width={170 * escala} height={100 * escala} viewBox="0 0 170 100" style={{ position: "absolute", left: x - 85 * escala, top: y - 50 * escala, rotate: `${rot}deg`, overflow: "visible" }}>
      <defs>
        <mask id={`m${id}`}>
          <rect x="-10" y="-10" width="200" height="130" fill="#fff" />
          {mordida > 0 ? (
            <>
              <circle cx={165} cy={5} r={r} fill="#000" />
              <circle cx={165 - r * 0.9} cy={5 + r * 0.25} r={r * 0.42} fill="#000" />
              <circle cx={165 - r * 0.25} cy={5 + r * 0.9} r={r * 0.42} fill="#000" />
            </>
          ) : null}
        </mask>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5ED6A0" />
          <stop offset="1" stopColor={DOC.turquesaOsc} />
        </linearGradient>
      </defs>
      <g mask={`url(#m${id})`}>
        <rect x="6" y="18" width="158" height="78" rx="10" fill={DOC.turquesaOsc} />
        <rect x="2" y="10" width="158" height="78" rx="10" fill={`url(#g${id})`} />
        <rect x="2" y="10" width="158" height="3" rx="1.5" fill={DOC.rim} />
        <circle cx="81" cy="49" r="22" fill="rgba(255,255,255,0.25)" />
        <text x="81" y="60" textAnchor="middle" fontFamily={FD.fraunces} fontWeight={800} fontSize="32" fill={DOC.crema}>$</text>
        <rect x="62" y="10" width="38" height="78" fill={DOC.crema} opacity={0.9} />
      </g>
    </svg>
  );
};

type BocaPolilla = "sonrisa" | "nam" | "suspiro" | "burp";

/** La Inflación: polilla gorda con corona y capa. `x`, `y` = centro. */
const Polilla: React.FC<{
  x: number;
  y: number;
  escala?: number;
  boca?: BocaPolilla;
  ojos?: "abiertos" | "contenta";
  tortilla?: boolean;
  saluda?: boolean;
  rot?: number;
  aleteo?: number;
  opacidad?: number;
}> = ({ x, y, escala = 1, boca = "sonrisa", ojos = "abiertos", tortilla = false, saluda = false, rot = 0, aleteo = 1, opacidad = 1 }) => {
  const t = useSeg();
  const ala = 0.55 + 0.45 * Math.abs(Math.sin(t * 9 * aleteo));
  const saludo = saluda ? Math.sin(t * 12) * 25 : 0;
  const W = 300;
  const H = 280;
  return (
    <div style={{ position: "absolute", left: x - (W * escala) / 2, top: y - (H * escala) / 2, width: W * escala, height: H * escala, rotate: `${rot}deg`, opacity: opacidad }}>
      <svg width={W * escala} height={H * escala} viewBox={`0 0 ${W} ${H}`} style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id="alaPol" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#B9A6FF" />
            <stop offset="1" stopColor="#7C6BE0" />
          </linearGradient>
          <linearGradient id="cuerpoPol" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#A08D7A" />
            <stop offset="1" stopColor="#6E5D4E" />
          </linearGradient>
        </defs>
        {/* alas */}
        <g transform={`translate(150 140) scale(${ala} 1) translate(-150 -140)`}>
          <g transform={`rotate(${-saludo} 120 130)`}>
            <ellipse cx={70} cy={110} rx={70} ry={58} fill="url(#alaPol)" />
            <ellipse cx={85} cy={185} rx={48} ry={38} fill="url(#alaPol)" />
            <circle cx={62} cy={102} r={16} fill={DOC.ambar} opacity={0.8} />
          </g>
          <ellipse cx={230} cy={110} rx={70} ry={58} fill="url(#alaPol)" />
          <ellipse cx={215} cy={185} rx={48} ry={38} fill="url(#alaPol)" />
          <circle cx={238} cy={102} r={16} fill={DOC.ambar} opacity={0.8} />
        </g>
        {/* capa */}
        <path d="M110 120 Q150 110 190 120 L210 240 Q150 260 90 240 Z" fill={DOC.coral} />
        <path d="M110 120 Q150 110 190 120" stroke={DOC.rim} strokeWidth={3} fill="none" />
        {/* cuerpo */}
        <ellipse cx={150} cy={175} rx={44} ry={66} fill="url(#cuerpoPol)" />
        <path d="M118 165 Q150 172 182 165 M116 195 Q150 202 184 195" stroke="rgba(0,0,0,0.18)" strokeWidth={5} fill="none" />
        {/* cabeza */}
        <circle cx={150} cy={100} r={42} fill="#8C7A68" />
        <path d="M134 62 Q120 30 100 26 M166 62 Q180 30 200 26" stroke="#5A4A3C" strokeWidth={5} fill="none" strokeLinecap="round" />
        <circle cx={100} cy={26} r={7} fill="#5A4A3C" />
        <circle cx={200} cy={26} r={7} fill="#5A4A3C" />
        {/* corona */}
        <path d="M122 66 L128 40 L140 56 L150 34 L160 56 L172 40 L178 66 Z" fill={DOC.ambar} />
        <path d="M122 66 L178 66" stroke={DOC.ambarOsc} strokeWidth={5} />
        <circle cx={150} cy={50} r={4} fill={DOC.coral} />
        {/* ojos */}
        {ojos === "contenta" ? (
          <g stroke="#1a1a1a" strokeWidth={5} fill="none" strokeLinecap="round">
            <path d="M126 98 Q134 90 142 98" />
            <path d="M158 98 Q166 90 174 98" />
          </g>
        ) : (
          <g>
            <circle cx={134} cy={96} r={12} fill="#fff" />
            <circle cx={166} cy={96} r={12} fill="#fff" />
            <circle cx={136} cy={98} r={6} fill="#1a1a1a" />
            <circle cx={168} cy={98} r={6} fill="#1a1a1a" />
          </g>
        )}
        {/* boca */}
        {boca === "nam" ? <ellipse cx={150} cy={122} rx={14} ry={10} fill="#3B1010" /> : null}
        {boca === "burp" ? <ellipse cx={150} cy={124} rx={16} ry={14} fill="#3B1010" /> : null}
        {boca === "sonrisa" ? <path d="M136 118 Q150 130 164 118" stroke="#3B1010" strokeWidth={5} fill="none" strokeLinecap="round" /> : null}
        {boca === "suspiro" ? <path d="M138 126 Q150 118 162 126" stroke="#3B1010" strokeWidth={5} fill="none" strokeLinecap="round" /> : null}
        {/* tortilla en las patas */}
        {tortilla ? (
          <g>
            <ellipse cx={150} cy={238} rx={62} ry={20} fill="#F2D49B" />
            <circle cx={128} cy={234} r={5} fill="#C99A4E" />
            <circle cx={164} cy={242} r={4} fill="#C99A4E" />
            <circle cx={176} cy={232} r={3} fill="#C99A4E" />
          </g>
        ) : null}
      </svg>
    </div>
  );
};

/** Canasta del súper (bolillos, tortillas, huevos). `quitados` = cuántos productos ya no alcanzan; `mordido` = el siguiente, a medias. */
const Canasta: React.FC<{ x: number; y: number; quitados: number; mordido: number; escala: number }> = ({ x, y, quitados, mordido, escala }) => {
  // 10 productos; desaparecen de derecha a izquierda
  const prods: Array<{ tipo: "pan" | "tor" | "hue"; cx: number; cy: number }> = [
    { tipo: "pan", cx: 60, cy: 70 },
    { tipo: "pan", cx: 110, cy: 60 },
    { tipo: "tor", cx: 160, cy: 70 },
    { tipo: "hue", cx: 205, cy: 72 },
    { tipo: "pan", cx: 85, cy: 40 },
    { tipo: "tor", cx: 140, cy: 38 },
    { tipo: "hue", cx: 185, cy: 45 },
    { tipo: "hue", cx: 220, cy: 48 },
    { tipo: "tor", cx: 120, cy: 14 },
    { tipo: "pan", cx: 175, cy: 16 },
  ];
  const visibles = prods.length - quitados;
  return (
    <svg width={270 * escala} height={200 * escala} viewBox="0 -20 270 220" style={{ position: "absolute", left: x - 135 * escala, top: y - 200 * escala, overflow: "visible" }}>
      {prods.map((p, i) => {
        if (i >= visibles) return null;
        const medio = i === visibles - 1 ? 1 - mordido * 0.5 : 1;
        const k = { transform: `translate(${p.cx}px, ${p.cy}px) scale(${medio})` };
        return (
          <g key={i} style={k}>
            {p.tipo === "pan" ? <ellipse rx={30} ry={18} fill="#E8A65A" /> : null}
            {p.tipo === "pan" ? <path d="M-14 -4 Q0 4 14 -4" stroke="#B9783A" strokeWidth={4} fill="none" /> : null}
            {p.tipo === "tor" ? <ellipse rx={32} ry={12} fill="#F2D49B" /> : null}
            {p.tipo === "tor" ? <ellipse rx={32} ry={12} cy={-6} fill="#F7E2B5" /> : null}
            {p.tipo === "hue" ? <ellipse rx={17} ry={22} fill={DOC.crema} /> : null}
          </g>
        );
      })}
      <path d="M10 80 L260 80 L235 180 L35 180 Z" fill="#C98A4B" />
      <path d="M10 80 L260 80" stroke={DOC.rim} strokeWidth={3} />
      <path d="M40 110 L230 110 M48 145 L222 145" stroke="#A56F38" strokeWidth={6} />
      <path d="M60 80 Q135 -30 210 80" stroke="#A56F38" strokeWidth={9} fill="none" />
    </svg>
  );
};

const Candado: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => (
  <svg width={200} height={240} viewBox="0 0 200 240" style={{ position: "absolute", left: x - 100, top: y - 120, scale: String(k), overflow: "visible" }}>
    <path d="M45 110 L45 70 A55 55 0 0 1 155 70 L155 110" stroke="#C9CED8" strokeWidth={24} fill="none" />
    <rect x="15" y="100" width="170" height="135" rx="22" fill={DOC.ambar} />
    <rect x="15" y="100" width="170" height="135" rx="22" fill="url(#none)" />
    <rect x="15" y="100" width="170" height="4" fill={DOC.rim} />
    <circle cx="100" cy="155" r="17" fill="#3B2416" />
    <rect x="93" y="160" width="14" height="40" rx="7" fill="#3B2416" />
  </svg>
);

/* ---------------- el pueblo (fuera) ---------------- */

const CASAS = [
  { x: 20, w: 200, h: 300, c1: DOC.turquesa, c2: DOC.turquesaOsc, techo: DOC.indigoClaro },
  { x: 230, w: 150, h: 380, c1: DOC.ambar, c2: DOC.ambarOsc, techo: DOC.coralOsc },
  { x: 390, w: 300, h: 400, c1: DOC.coral, c2: DOC.coralOsc, techo: DOC.ambarOsc }, // la de Don Fermín
  { x: 700, w: 170, h: 330, c1: "#9AD1F5", c2: "#5FA8D8", techo: DOC.coralOsc },
  { x: 880, w: 190, h: 280, c1: DOC.crema, c2: "#E9D6B8", techo: DOC.turquesaOsc },
];

const Pueblo: React.FC = () => {
  const t = useSeg();
  return (
    <div style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${DOC.noche}, ${DOC.indigo})` }} />
      {Array.from({ length: 40 }).map((_, i) => {
        const sx = (i * 197) % 1080;
        const sy = 80 + ((i * 131) % 820);
        const br = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i));
        return <div key={i} style={{ position: "absolute", left: sx, top: sy, width: 5, height: 5, borderRadius: 3, background: "#fff", opacity: br }} />;
      })}
      <div style={{ position: "absolute", left: 760, top: 640, width: 130, height: 130, borderRadius: 65, background: `linear-gradient(180deg, ${DOC.crema}, #FFE2B3)`, boxShadow: "0 0 80px rgba(255,243,224,0.45)" }} />
      {/* cerros */}
      <div style={{ position: "absolute", left: -200, top: 1020, width: 900, height: 500, borderRadius: "50%", background: `linear-gradient(180deg, ${DOC.indigoClaro}, ${DOC.indigo})` }} />
      <div style={{ position: "absolute", left: 500, top: 980, width: 900, height: 560, borderRadius: "50%", background: `linear-gradient(180deg, #2B3A9A, ${DOC.indigo})` }} />
      {CASAS.map((c, i) => {
        const base = 1360;
        const top = base - c.h;
        const fermin = i === 2;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: c.x - 14, top: top - 90, width: 0, height: 0, borderLeft: `${c.w / 2 + 14}px solid transparent`, borderRight: `${c.w / 2 + 14}px solid transparent`, borderBottom: `100px solid ${c.techo}` }} />
            <FormaPlana x={c.x} y={top} w={c.w} h={c.h} de={c.c1} a={c.c2} r={6} />
            <FormaPlana x={c.x + c.w / 2 - 28} y={base - 110} w={56} h={110} de="#5A3A22" a="#3B2416" r={8} rim={false} />
            {fermin ? (
              <div style={{ position: "absolute", left: 480, top: 1060, width: 120, height: 110, borderRadius: 10, background: `linear-gradient(180deg, #FFD36E, ${DOC.ambar})`, boxShadow: "0 0 50px rgba(255,183,3,0.7)" }}>
                <div style={{ position: "absolute", left: 57, top: 0, width: 6, height: 110, background: "#7A4A1E" }} />
                <div style={{ position: "absolute", left: 0, top: 52, width: 120, height: 6, background: "#7A4A1E" }} />
              </div>
            ) : (
              <div style={{ position: "absolute", left: c.x + 24, top: top + 50, width: 50, height: 50, borderRadius: 8, background: i % 2 ? "#FFE08A" : "#2A3570", opacity: 0.9 }} />
            )}
          </React.Fragment>
        );
      })}
      {/* nopal */}
      <div style={{ position: "absolute", left: 150, top: 1300, width: 60, height: 90, borderRadius: 30, background: `linear-gradient(180deg, #4FBF8A, ${DOC.turquesaOsc})` }} />
      <div style={{ position: "absolute", left: 195, top: 1270, width: 46, height: 64, borderRadius: 23, background: `linear-gradient(180deg, #4FBF8A, ${DOC.turquesaOsc})` }} />
      <div style={{ position: "absolute", left: 0, top: 1360, width: 1080, height: 560, background: `linear-gradient(180deg, #151C4A, ${DOC.noche})` }} />
    </div>
  );
};

/* ---------------- dentro: dos cuartos (Don Fermín | vecino) ---------------- */

const Cuarto: React.FC<{ x0: number; pared1: string; pared2: string }> = ({ x0, pared1, pared2 }) => (
  <>
    <div style={{ position: "absolute", left: x0, top: 0, width: 1080, height: 1300, background: `linear-gradient(180deg, ${pared1}, ${pared2})` }} />
    <div style={{ position: "absolute", left: x0, top: 1300, width: 1080, height: 620, background: `linear-gradient(180deg, #1A2258, ${DOC.noche})` }} />
    <div style={{ position: "absolute", left: x0, top: 1296, width: 1080, height: 4, background: DOC.rim }} />
    {/* ventana con la noche del pueblo */}
    <div style={{ position: "absolute", left: x0 + 90, top: 450, width: 260, height: 290, borderRadius: 14, background: `linear-gradient(180deg, ${DOC.noche}, ${DOC.indigo})`, border: `14px solid ${DOC.crema}` }}>
      <div style={{ position: "absolute", left: 150, top: 40, width: 60, height: 60, borderRadius: 30, background: DOC.crema }} />
      <div style={{ position: "absolute", left: 116, top: 0, width: 4, height: 262, background: DOC.crema }} />
    </div>
  </>
);

/* ---------------- montaje ---------------- */

const Mundo: React.FC<{ inicios: Inicios }> = ({ inicios }) => {
  const t = useSeg();
  const S = (id: string, s = 0) => en(inicios, id, s);
  const { fps } = useVideoConfig();
  const fr = Math.round(t * fps);
  const muelle = (desde: number, damping = 11) => spring({ frame: fr - Math.round(desde * fps), fps, config: { damping, stiffness: 160 } });
  const lin = (a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);

  const F0 = S("fermin");
  const G0 = S("giro");
  const A0 = S("anio");
  const C0 = S("candado");
  const W0 = S("wow");
  const V0 = S("vecino");

  // --- fuera: el pueblo, la cámara entra por la ventana de Don Fermín
  const dentro = lin(3.25, 3.7);

  // --- Don Fermín: de pie metiendo el fajo, luego acostado
  const acost = lin(F0, F0 + 0.6);
  const fx = interpolate(acost, [0, 1], [300, 905]);
  const fy = interpolate(acost, [0, 1], [1300, 925]);
  const frot = -90 * acost;
  const empuja = interpolate(t, [3.7, 4.2, 4.5, 4.9], [15, 70, 70, 20], clamp);
  const conFajo = t < 4.5;
  const fajoEnColchon = t >= 4.5;
  const ojosF =
    t >= V0 + 7.4 ? "abajo" : t >= W0 ? "sorpresa" : t >= C0 && t < C0 + 1.6 ? "sorpresa" : t >= F0 + 1.25 && t < F0 + 1.9 ? "guino" : t >= G0 && t < A0 ? "cerrados" : "abiertos";
  const bocaF = t >= W0 ? "preocupado" : t >= C0 ? "o" : t >= F0 + 1.2 && t < G0 ? "picara" : "sonrisa";

  // --- contador sobre la cabeza ($10,000 siempre: lo que cambia es lo que compra)
  const kCont = muelle(4.6);
  const cx = interpolate(acost, [0, 1], [300, 540]);
  const cy = interpolate(acost, [0, 1], [770, 760]);

  // --- la polilla (la Inflación)
  const sale = muelle(G0 + 0.5, 12);
  let px = 700;
  let py = interpolate(sale, [0, 1], [1000, 830]);
  let pe = 0.75 * sale;
  let pboca: BocaPolilla = "sonrisa";
  let pojos: "abiertos" | "contenta" = "abiertos";
  let ptortilla = false;
  let psaluda = false;
  let pop = t >= G0 + 0.5 ? 1 : 0;
  let prot = 0;
  // va al fajo y lo muerde
  const aFajo = lin(G0 + 1.45, G0 + 1.85);
  px += (840 - 700) * aFajo;
  py += (960 - 830) * aFajo;
  if (t >= G0 + 1.85 && t < A0) pboca = Math.floor(t * 6) % 2 ? "nam" : "sonrisa";
  if (t >= A0 && t < C0) {
    pboca = Math.floor(t * 5) % 2 ? "nam" : "sonrisa";
    py += Math.sin(t * 4) * 8;
  }
  // candado: se mete por el agujero de la llave y saluda desde ahí
  if (t >= C0) {
    const aLlave = lin(C0 + 0.7, C0 + 1.2);
    px = 840 + (640 - 840) * aLlave;
    py = 960 + (1040 - 960) * aLlave;
    pe = 0.75 - 0.6 * aLlave;
    pop = t < C0 + 1.25 || t >= C0 + 1.55 ? 1 : 0;
    if (t >= C0 + 1.55) {
      px = 640;
      py = 1000;
      pe = 0.3 * muelle(C0 + 1.55);
      psaluda = true;
    }
  }
  // wow: ya del tamaño de un perro, acostada junto a Don Fermín
  if (t >= W0) {
    const crece = muelle(W0 + 0.1, 13);
    px = 640 + (880 - 640) * crece;
    py = 1000 + (850 - 1000) * crece;
    pe = 0.3 + (1.45 - 0.3) * crece;
    psaluda = false;
    pojos = "contenta";
    pop = 1;
    prot = -8 * crece;
  }
  // vecino: vuela al otro cuarto, muerde una esquinita, suspira y regresa con una tortilla
  const NX = 1080;
  if (t >= V0) {
    const ida = lin(V0 + 0.2, V0 + 1.4);
    px = 880 + (NX + 700 - 880) * ida + (NX + 860 - (NX + 700)) * lin(V0 + 2.1, V0 + 2.6);
    py = 850 + (870 - 850) * ida - Math.sin(ida * Math.PI) * 120;
    pe = 1.45 - 0.45 * ida;
    pojos = "abiertos";
    prot = 0;
    pboca = t >= V0 + 1.5 && t < V0 + 2.1 ? (Math.floor(t * 6) % 2 ? "nam" : "sonrisa") : t >= V0 + 4.3 ? "suspiro" : "sonrisa";
    const aTortilla = lin(V0 + 5.0, V0 + 5.4);
    px += (NX + 890 - px) * aTortilla;
    py += (1050 - py) * aTortilla;
    ptortilla = t >= V0 + 5.4;
    const vuelta = lin(V0 + 5.6, V0 + 7.0);
    if (t >= V0 + 5.6) {
      px = NX + 890 + (880 - (NX + 890)) * vuelta;
      py = 1050 + (850 - 1050) * vuelta - Math.sin(vuelta * Math.PI) * 140;
      pe = 1.0 + 0.45 * vuelta;
      pboca = "sonrisa";
    }
    if (t >= V0 + 7.0) {
      pojos = "contenta";
      prot = -8;
    }
    if (t >= V0 + 8.1) {
      pboca = "burp";
      pe = 1.45 * (1 + 0.12 * Math.sin(lin(V0 + 8.1, V0 + 8.5) * Math.PI));
    }
  }

  // --- fajo de Don Fermín: cada vez más mordido
  const mordidaF = t < G0 + 1.9 ? 0 : t < W0 ? 0.3 : 0.3 + 0.25 * lin(W0 + 0.3, W0 + 1.2);
  const mordidaV = t < V0 + 1.6 ? 0 : 0.1;

  // --- canasta y calendario
  const kCanasta = muelle(A0 + 0.15);
  const quitados = t >= W0 + 1.3 ? 2 : 0;
  const mordido = t >= A0 + 1.8 && t < W0 + 1.3 ? 0.6 : 0;
  const anio = t < A0 + 0.5 ? 2026 : t < W0 + 0.2 ? 2027 : Math.min(2031, 2027 + Math.floor(lin(W0 + 0.2, W0 + 1.2) * 4.999));
  const golpeCal = Math.abs(Math.sin(t * 20)) * (t > W0 + 0.2 && t < W0 + 1.2 ? 1 : 0);

  // --- candado
  const kCandado = t >= C0 + 0.25 ? muelle(C0 + 0.25, 8) : 0;

  // --- vecino: monedas que suben de su caja con intereses
  const monedas = t >= V0 + 1.8;

  // --- cámara del cuarto
  const claves = [
    { t: 3.3, x: 545, y: 1060, z: 1.6 },
    { t: 4.3, x: 540, y: 960, z: 1 },
    { t: W0, x: 540, y: 960, z: 1 },
    { t: W0 + 0.8, x: 640, y: 960, z: 1.1 },
    { t: V0, x: 640, y: 960, z: 1.1 },
    { t: V0 + 1.3, x: NX + 540, y: 960, z: 1 },
    { t: V0 + 5.6, x: NX + 540, y: 960, z: 1 },
    { t: V0 + 6.9, x: 600, y: 960, z: 1.05 },
    { t: V0 + 7.4, x: 600, y: 960, z: 1.05 },
    { t: V0 + 8.0, x: 700, y: 980, z: 1.22 },
  ];
  const clavesFuera = [
    { t: 0, x: 540, y: 960, z: 1 },
    { t: 1.8, x: 540, y: 1000, z: 1.1 },
    { t: 3.6, x: 540, y: 1115, z: 6 },
  ];

  return (
    <AbsoluteFill>
      {/* DENTRO */}
      <div style={{ position: "absolute", inset: 0, opacity: dentro }}>
        <CamaraViaje ancho={2160} alto={1920} claves={claves}>
          <Cuarto x0={0} pared1={DOC.indigo} pared2="#141B52" />
          <Cuarto x0={NX} pared1="#1E5A78" pared2="#143A52" />
          <div style={{ position: "absolute", left: NX - 20, top: 0, width: 40, height: 1300, background: `linear-gradient(90deg, #0E1440, #232E80)` }} />
          {/* calendario */}
          <div style={{ position: "absolute", left: 790, top: 430, width: 180, height: 200, borderRadius: 12, background: DOC.crema, rotate: `${golpeCal * 3}deg`, boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
            <div style={{ height: 50, borderRadius: "12px 12px 0 0", background: DOC.coral }} />
            <div style={{ textAlign: "center", fontFamily: FD.fraunces, fontWeight: 800, fontSize: 58, color: DOC.indigo, marginTop: 30 }}>{anio}</div>
          </div>
          {/* buró y canasta */}
          <FormaPlana x={40} y={1110} w={210} h={190} de="#9A6A3E" a="#6E4A2A" r={12} />
          {t >= A0 + 0.15 ? <Canasta x={145} y={1112} quitados={quitados} mordido={mordido} escala={0.75 * kCanasta} /> : null}
          {/* cama */}
          <FormaPlana x={390} y={860} w={36} h={440} de="#9A6A3E" a="#6E4A2A" r={14} />
          <FormaPlana x={410} y={1100} w={600} h={70} de={DOC.indigoClaro} a={DOC.indigo} r={14} />
          <FormaPlana x={430} y={1170} w={30} h={130} de="#6E4A2A" a="#4E321C" r={8} rim={false} />
          <FormaPlana x={960} y={1170} w={30} h={130} de="#6E4A2A" a="#4E321C" r={8} rim={false} />
          <div style={{ position: "absolute", left: 420, top: 990, width: 590, height: 115, borderRadius: 30, background: `repeating-linear-gradient(90deg, ${DOC.crema} 0 46px, #FFD9CF 46px 60px)`, boxShadow: `inset 0 3px 0 ${DOC.rim}` }} />
          {fajoEnColchon ? <Fajo id="f" x={840} y={1045} escala={0.95} rot={-8} mordida={mordidaF} /> : null}
          {/* el vecino */}
          <FormaPlana x={NX + 560} y={1060} w={300} h={240} de={DOC.turquesa} a={DOC.turquesaOsc} r={20} />
          <div style={{ position: "absolute", left: NX + 560, top: 1150, width: 300, textAlign: "center", fontFamily: FD.nunito, fontWeight: 800, fontSize: 40, color: DOC.noche }}>+ intereses</div>
          <Fajo id="v" x={NX + 710} y={1010} escala={1} mordida={mordidaV} />
          {monedas
            ? [0, 1, 2, 3].map((i) => {
                const k = ((t - (V0 + 1.8) + i * 0.45) % 1.8) / 1.8;
                return <div key={i} style={{ position: "absolute", left: NX + 600 + i * 70, top: 1020 - k * 220, width: 34, height: 34, borderRadius: 17, background: DOC.ambar, opacity: 1 - k, boxShadow: `inset 0 2px 0 ${DOC.rim}` }} />;
              })
            : null}
          <PersonaPlana x={NX + 360} y={1300} escala={1} cuerpo="#9AD1F5" cuerpo2="#5FA8D8" piel="#B9805A" lentes ojos={t >= V0 + 4.3 ? "cerrados" : "abiertos"} boca="sonrisa" brazoDer={35} semilla={2} />
          {/* mesa con tortillero */}
          <FormaPlana x={NX + 880} y={1150} w={180} h={150} de="#9A6A3E" a="#6E4A2A" r={10} />
          <div style={{ position: "absolute", left: NX + 900, top: 1100, width: 140, height: 56, borderRadius: "50% 50% 12px 12px", background: `linear-gradient(180deg, ${DOC.coral}, ${DOC.coralOsc})` }} />
          {/* Don Fermín */}
          <PersonaPlana
            x={fx}
            y={fy}
            escala={1}
            cuerpo={DOC.coral}
            cuerpo2={DOC.coralOsc}
            cuadros
            bigote
            sombrero
            ojos={ojosF}
            boca={bocaF}
            rot={frot}
            brazoDer={acost > 0 ? 10 : empuja}
            brazoIzq={acost > 0 ? 160 : 10}
          >
            {conFajo ? <g transform="translate(-40 -10) scale(0.5)"><rect width="160" height="80" rx="10" fill="#5ED6A0" /><rect x="60" width="38" height="80" fill={DOC.crema} /></g> : null}
          </PersonaPlana>
          {t >= C0 ? <Candado x={640} y={1050} k={kCandado} /> : null}
          <Polilla x={px} y={py} escala={pe} boca={pboca} ojos={pojos} tortilla={ptortilla} saluda={psaluda} rot={prot} opacidad={pop} />
          {/* contador sobre la cabeza */}
          {t >= 4.6 && t < V0 ? (
            <div style={{ position: "absolute", left: cx - 150, top: cy - 60, width: 300, textAlign: "center", scale: String(kCont) }}>
              <span style={{ fontFamily: FD.fraunces, fontWeight: 800, fontSize: 62, color: DOC.noche, background: DOC.ambar, padding: "4px 22px", borderRadius: 16, boxShadow: `inset 0 2px 0 ${DOC.rim}, 0 8px 24px rgba(0,0,0,0.35)` }}>{pesos(10000)}</span>
            </div>
          ) : null}
          {/* ñam y burp */}
          {t >= G0 + 1.9 && t < G0 + 2.6 ? <Onomatopeya x={930} y={860} texto="ñam" desde={G0 + 1.9} /> : null}
          {t >= V0 + 1.6 && t < V0 + 2.3 ? <Onomatopeya x={NX + 850} y={860} texto="ñam" desde={V0 + 1.6} /> : null}
          {t >= V0 + 8.1 ? <Onomatopeya x={760} y={680} texto="¡burp!" desde={V0 + 8.1} grande /> : null}
        </CamaraViaje>
      </div>
      {/* FUERA */}
      {dentro < 1 ? (
        <div style={{ position: "absolute", inset: 0, opacity: 1 - dentro }}>
          <CamaraViaje ancho={1080} alto={1920} claves={clavesFuera}>
            <Pueblo />
          </CamaraViaje>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Onomatopeya: React.FC<{ x: number; y: number; texto: string; desde: number; grande?: boolean }> = ({ x, y, texto, desde, grande }) => {
  const t = useSeg();
  const k = interpolate(t, [desde, desde + 0.18], [0.4, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x - 200, top: y, width: 400, textAlign: "center", scale: String(k), rotate: "-8deg" }}>
      <span style={{ fontFamily: FD.fraunces, fontWeight: 800, fontSize: grande ? 96 : 64, color: DOC.ambar, textShadow: "0 4px 0 #0B1026, 0 8px 24px rgba(0,0,0,0.6)" }}>{texto}</span>
    </div>
  );
};

/** Sonido: whoosh grave en los viajes, pops suaves; la música se corta en seco con el eructo. */
const Sonido: React.FC<{ inicios: Inicios }> = ({ inicios }) => {
  const { fps } = useVideoConfig();
  const S = (id: string, s = 0) => en(inicios, id, s);
  const corteMusica = Math.round((S("vecino") + 8.05) * fps);
  return (
    <>
      <Audio src={staticFile(`musica/${PISTA}`)} loop volume={(f) => interpolate(f, [0, 15], [0, 0.16], clamp) * (f < corteMusica ? 1 : 0)} />
      <Sfx s="whoosh" en={2.3} volumen={0.22} />
      <Sfx s="pop" en={4.5} volumen={0.25} />
      <Sfx s="pop" en={4.6} volumen={0.3} />
      <Sfx s="swoosh" en={S("giro", 0.5)} volumen={0.2} />
      <Sfx s="pop" en={S("giro", 1.9)} volumen={0.3} />
      <Sfx s="pop" en={S("anio", 0.15)} volumen={0.25} />
      <Sfx s="impacto" en={S("candado", 0.25)} volumen={0.45} />
      <Sfx s="pop" en={S("candado", 1.55)} volumen={0.25} />
      <Sfx s="riser" en={S("candado", 1.4)} volumen={0.25} />
      <Sfx s="ding" en={S("wow", 1.6)} volumen={0.4} />
      <Sfx s="whoosh" en={S("vecino", 0.1)} volumen={0.22} />
      <Sfx s="pop" en={S("vecino", 1.6)} volumen={0.25} />
      <Sfx s="whoosh" en={S("vecino", 5.6)} volumen={0.22} />
      <Sequence from={Math.round(S("vecino", 8.1) * fps)} layout="none" durationInFrames={45}>
        <Audio src={staticFile("sfx/extra/bombo.wav")} volume={0.55} />
      </Sequence>
      <Sfx s="pop" en={S("vecino", 8.1)} volumen={0.35} />
    </>
  );
};

/** Corte a negro (encima de todo), sin música: solo el aviso legal. */
const Corte: React.FC<{ inicios: Inicios }> = ({ inicios }) => {
  const t = useSeg();
  return t >= en(inicios, "vecino", 9.0) ? (
    <AbsoluteFill style={{ background: "#000" }}>
      <Aviso y={920} hipotetico />
    </AbsoluteFill>
  ) : null;
};

/* ---------------- escenas: rótulos y subtítulos discretos ---------------- */

const ContadorRotulo: React.FC<{ de: number; a: number; desde: number }> = ({ de, a, desde }) => {
  const t = useSeg();
  const v = Math.round(interpolate(t, [desde, desde + 1.2], [de, a], clamp));
  return <span style={{ color: DOC.ambar }}>{pesos(v)}</span>;
};

const RotuloFuera: React.FC<{ hasta: number; children: React.ReactNode }> = ({ hasta, children }) => {
  const t = useSeg();
  return <div style={{ opacity: interpolate(t, [hasta, hasta + 0.4], [1, 0], clamp) }}>{children}</div>;
};

const ROTULOS: Record<string, (desde: number) => React.ReactNode> = {
  hook: () => <RotuloCapitulo texto="En este pueblo, el colchón se queda con un pedacito de tu dinero" tam={66} />,
  fermin: (d) => <RotuloCapitulo texto="«Aquí ni el banco me lo encuentra»" desde={d} tam={64} />,
  giro: (d) => (
    <>
      <RotuloCapitulo texto="LA INFLACIÓN" sub="3.75 % al año" desde={d + 0.5} tam={96} />
      <NotaDoc texto="Inflación anual de octubre 2026 · INEGI" y={490} desde={d + 0.8} />
    </>
  ),
  anio: (d) => (
    <>
      <RotuloCapitulo texto={<>$10,000 → compran como <ContadorRotulo de={10000} a={9639} desde={d + 1.2} /></>} sub="al año" desde={d} tam={62} />
      <NotaDoc texto="Ejemplo hipotético · si la inflación se queda en 3.75 %" y={500} desde={d + 0.3} />
    </>
  ),
  candado: (d) => <RotuloCapitulo texto="«¡Le pongo candado!»" desde={d} tam={72} />,
  wow: (d) => (
    <>
      <RotuloCapitulo texto={<>5 años → compran como <ContadorRotulo de={9639} a={8319} desde={d + 0.4} /></>} desde={d} tam={66} />
      <NotaDoc texto="Ejemplo hipotético" y={480} desde={d + 0.3} />
    </>
  ),
  vecino: (d) => <RotuloFuera hasta={7.3}><RotuloCapitulo texto="Si tus intereses le ganan a la inflación, solo muerde una esquinita" desde={d + 1.6} tam={60} /></RotuloFuera>,
};

const ESCENAS: DefEscena[] = ["hook", "fermin", "giro", "anio", "candado", "wow", "vecino"].map((id, i) => ({
  id,
  subtitulos: false,
  render: ({ voz }) => (
    <AbsoluteFill>
      {ROTULOS[id](i === 0 ? 0 : 0.1)}
      <SubtituloDoc palabras={voz.palabras} desde={i === 0 ? 0 : 3} y={1360} />
    </AbsoluteFill>
  ),
}));

export const W4932: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W4932}
      pista={null}
      subtitulos="ninguno"
      fondoFijo={({ inicios }) => <Mundo inicios={inicios} />}
      capa={({ inicios }) => (
        <>
          <Sonido inicios={inicios} />
          <Corte inicios={inicios} />
        </>
      )}
    />
  ) : null;
