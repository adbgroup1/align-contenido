import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, Personaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, Cara, clamp, en, entrada, F, MamaMexicana, useSeg } from "../estilos";
import type { Gesto } from "../estilos/objetos";

// W51-04 · «Partí mi aguinaldo con la familia (espera al final)» · Reel · ESTILO objetos (literal visual: el
// aguinaldo ES un pastel de tres pisos) · CIERRE remate con callback (las uñas moradas de la Tía Chuy).
// H50 («ESPERA AL FINAL» en el fotograma 0) + H19 + H28 (sin lección). Misma familia que W49-25, sin chat.
// Todo dibujado en código. Cocina mexicana propia (azulejos, hule de mesa, ventana a la derecha).

export const EXTRA_W5104: Record<string, number> = { hook: 0.15, mama: 0.1, primo: 0.1, abuelita: 0.15, tia: 0.05, giro: 0.35, remate: 1.6 };

const SfxX: React.FC<{ s: string; en?: number; volumen?: number }> = ({ s, en: e = 0, volumen = 0.4 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(e * fps))} layout="none" durationInFrames={Math.round(2.5 * fps)}>
      <Audio src={staticFile(s)} volume={volumen} />
    </Sequence>
  );
};

const MORADO = "#7C3AED";
const MESA_Y = 1180; // borde de la mesa (base del pastel)
const CAKE_W = 560;

/* ---------- El pastel ---------- */
// Coordenadas locales: base en y=0, centro en x=0; ancho total 560 (de −280 a 280).
const PISOS = [
  { x0: -280, x1: 280, y0: -170, y1: 0, color: "#F9A8D4" },
  { x0: -210, x1: 210, y0: -320, y1: -170, color: "#FBCFE8" },
  { x0: -140, x1: 140, y0: -440, y1: -320, color: "#F9A8D4" },
];
const lx = (f: number) => -CAKE_W / 2 + f * CAKE_W; // fracción → x local

/** Trozo del pastel entre las fracciones `lo` y `hi` (0–1). Lo que queda fuera se recorta y el corte enseña el bizcocho. */
const Pastel: React.FC<{ lo: number; hi: number; velas?: boolean; id: string; cara?: Gesto | null }> = ({ lo, hi, velas = false, id, cara = null }) => {
  const t = useSeg();
  const a = lx(lo);
  const b = lx(hi);
  const corte = (x: number, key: string) =>
    PISOS.filter((p) => x > p.x0 + 1 && x < p.x1 - 1).map((p, i) => (
      <g key={`${key}${i}`}>
        <rect x={x - 7} y={p.y0 + 8} width={14} height={p.y1 - p.y0 - 8} fill="#F5D08A" />
        {[0.33, 0.66].map((k) => (
          <rect key={k} x={x - 7} y={p.y0 + 8 + (p.y1 - p.y0 - 8) * k - 5} width={14} height={10} fill="#FFF7ED" />
        ))}
      </g>
    ));
  return (
    <g>
      <defs>
        <clipPath id={`clip-${id}`}>
          <rect x={a} y={-620} width={Math.max(0, b - a)} height={640} />
        </clipPath>
      </defs>
      <g clipPath={`url(#clip-${id})`}>
        {PISOS.map((p, i) => (
          <g key={i}>
            <rect x={p.x0} y={p.y0} width={p.x1 - p.x0} height={p.y1 - p.y0} rx={14} fill={p.color} />
            {/* betún que chorrea */}
            <path
              d={`M${p.x0} ${p.y0 + 14} ${Array.from({ length: Math.round((p.x1 - p.x0) / 40) }, (_, k) => {
                const x = p.x0 + k * 40;
                return `Q${x + 10} ${p.y0 + 40 + (k % 3) * 10} ${x + 20} ${p.y0 + 18} T${x + 40} ${p.y0 + 14}`;
              }).join(" ")} L${p.x1} ${p.y0} L${p.x0} ${p.y0} Z`}
              fill="#FFFFFF"
            />
            <rect x={p.x0} y={p.y0} width={p.x1 - p.x0} height={16} rx={8} fill="#FFFFFF" />
            {Array.from({ length: Math.round((p.x1 - p.x0) / 56) }, (_, k) => (
              <circle key={k} cx={p.x0 + 28 + k * 56} cy={p.y1 - 22} r={9} fill={["#EF4444", "#22C55E", "#FBBF24"][k % 3]} />
            ))}
          </g>
        ))}
        {/* rótulo */}
        <rect x={-190} y={-130} width={380} height={72} rx={16} fill="#0F172A" />
        <text x={0} y={-80} textAnchor="middle" fontFamily={F.anton} fontSize={56} fill="#FBBF24" letterSpacing={3}>
          AGUINALDO
        </text>
        {velas
          ? [-90, -30, 30, 90].map((x, i) => {
              const fl = 1 + 0.15 * Math.sin(t * 18 + i * 2);
              return (
                <g key={x}>
                  <rect x={x - 9} y={-515} width={18} height={75} rx={4} fill={["#60A5FA", "#F472B6", "#34D399", "#FBBF24"][i]} />
                  <ellipse cx={x} cy={-532} rx={10 * fl} ry={18 * fl} fill="#FB923C" />
                  <ellipse cx={x} cy={-528} rx={5} ry={9} fill="#FEF08A" />
                </g>
              );
            })
          : null}
      </g>
      {lo > 0.001 && hi - lo > 0.005 ? corte(a, "a") : null}
      {hi < 0.999 && hi - lo > 0.005 ? corte(b, "b") : null}
      {cara ? <Cara x={(a + b) / 2} y={-40} escala={Math.min(0.42, (b - a) / 150)} gesto={cara} /> : null}
    </g>
  );
};

/* ---------- Personajes propios ---------- */

const Abuelita: React.FC<{ x: number; y: number; escala?: number; gesto?: Gesto; habla?: boolean; bolso?: number }> = ({ x, y, escala = 1, gesto = "feliz", habla, bolso = 0 }) => (
  <svg width={340} height={380} viewBox="0 0 340 380" style={{ position: "absolute", left: x - 170 * escala, top: y - 190 * escala, width: 340 * escala, height: 380 * escala, overflow: "visible", filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.35))" }}>
    {/* rebozo */}
    <path d="M50 380 Q50 240 170 228 Q290 240 290 380 Z" fill="#0F766E" stroke="#111" strokeWidth={7} />
    {Array.from({ length: 8 }, (_, i) => (
      <line key={i} x1={70 + i * 28} y1={372} x2={66 + i * 28} y2={392} stroke="#0F766E" strokeWidth={5} />
    ))}
    <path d="M90 300 L250 300" stroke="#FBBF24" strokeWidth={6} strokeDasharray="10 10" />
    {/* chongo gris */}
    <circle cx={170} cy={44} r={40} fill="#D1D5DB" stroke="#111" strokeWidth={6} />
    <circle cx={170} cy={145} r={98} fill="#D9A27A" stroke="#111" strokeWidth={7} />
    <path d="M74 126 Q96 50 170 48 Q244 50 266 126 Q220 86 170 90 Q120 86 74 126 Z" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth={3} />
    <Cara x={170} y={148} escala={0.82} gesto={gesto} habla={habla} semilla={9} />
    {/* lentes */}
    <circle cx={138} cy={148} r={30} fill="none" stroke="#7C2D12" strokeWidth={6} />
    <circle cx={202} cy={148} r={30} fill="none" stroke="#7C2D12" strokeWidth={6} />
    <line x1={168} y1={148} x2={172} y2={148} stroke="#7C2D12" strokeWidth={6} />
    {/* bolso */}
    {bolso > 0 ? (
      <g transform={`translate(250 ${300 - bolso * 10})`} opacity={Math.min(1, bolso * 2)}>
        <path d="M10 10 Q45 -40 80 10" stroke="#111" strokeWidth={8} fill="none" />
        <rect x={0} y={8} width={92} height={80} rx={14} fill="#7C2D12" stroke="#111" strokeWidth={6} />
        <rect x={38} y={30} width={16} height={12} rx={3} fill="#FBBF24" />
      </g>
    ) : null}
  </svg>
);

/** La Tía Chuy: morada de pies a cabeza, permanente esponjado, aretes de aro y las uñas. Asoma por la ventana. */
export const TiaChuy: React.FC<{ x: number; y: number; escala?: number; gesto?: Gesto }> = ({ x, y, escala = 1, gesto = "malvada" }) => (
  <svg width={300} height={300} viewBox="0 0 300 300" style={{ position: "absolute", left: x - 150 * escala, top: y - 150 * escala, width: 300 * escala, height: 300 * escala, overflow: "visible" }}>
    {[...Array(9)].map((_, i) => (
      <circle key={i} cx={150 + Math.cos((i / 9) * Math.PI * 2) * 95} cy={120 + Math.sin((i / 9) * Math.PI * 2) * 80} r={58} fill="#4C1D95" stroke="#111" strokeWidth={5} />
    ))}
    <circle cx={150} cy={150} r={92} fill="#E0A878" stroke="#111" strokeWidth={7} />
    <path d="M62 120 Q90 50 150 50 Q210 50 238 120 Q200 90 150 92 Q100 90 62 120 Z" fill="#4C1D95" />
    <circle cx={60} cy={185} r={20} fill="none" stroke="#FBBF24" strokeWidth={7} />
    <circle cx={240} cy={185} r={20} fill="none" stroke="#FBBF24" strokeWidth={7} />
    <Cara x={150} y={150} escala={0.8} gesto={gesto} pestanas semilla={4} />
    <path d="M125 205 Q150 220 175 205" stroke="#BE185D" strokeWidth={10} fill="none" strokeLinecap="round" />
  </svg>
);

/** Brazo morado con uñas largas que sale de `desde` y llega a `hasta` (k 0→1). */
export const Unas: React.FC<{ desde: [number, number]; hasta: [number, number]; k: number; children?: React.ReactNode }> = ({ desde, hasta, k, children }) => {
  if (k <= 0) return null;
  const x = interpolate(k, [0, 1], [desde[0], hasta[0]]);
  const y = interpolate(k, [0, 1], [desde[1], hasta[1]]);
  const ang = (Math.atan2(y - desde[1], x - desde[0]) * 180) / Math.PI;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <line x1={desde[0]} y1={desde[1]} x2={x} y2={y} stroke="#111" strokeWidth={64} strokeLinecap="round" />
      <line x1={desde[0]} y1={desde[1]} x2={x} y2={y} stroke={MORADO} strokeWidth={52} strokeLinecap="round" />
      <g transform={`translate(${x} ${y}) rotate(${ang})`}>
        {children}
        <circle cx={10} cy={0} r={44} fill="#E0A878" stroke="#111" strokeWidth={6} />
        {[-36, -18, 0, 18, 36].map((d, i) => (
          <g key={i} transform={`rotate(${d * 0.9})`}>
            <rect x={36} y={-9} width={46} height={18} rx={9} fill="#E0A878" stroke="#111" strokeWidth={4} />
            <path d="M78 -9 L130 0 L78 9 Z" fill={MORADO} stroke="#111" strokeWidth={4} />
            <circle cx={98} cy={-2} r={3} fill="#fff" />
          </g>
        ))}
      </g>
    </svg>
  );
};

const Etiqueta: React.FC<{ t: number; desde: number; hasta: number; children: React.ReactNode; fondo?: string; color?: string; tam?: number; top?: number }> = ({ t, desde, hasta, children, fondo = "#0F172A", color = "#FBBF24", tam = 54, top = 250 }) => {
  if (t < desde - 0.01 || t > hasta) return null;
  const k = desde <= 0 ? 1 : entrada(t, desde, 0.3);
  return (
    <div style={{ position: "absolute", top, left: 90, right: 120, display: "flex", justifyContent: "center" }}>
      <div style={{ scale: String(k), background: fondo, color, fontFamily: F.inter, fontWeight: 900, fontSize: tam, padding: "12px 30px", borderRadius: 22, boxShadow: "0 10px 24px rgba(0,0,0,0.35)" }}>{children}</div>
    </div>
  );
};

/* ---------- La cocina ---------- */

const Cocina: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = (id: string, pre: string, def = 0) => {
    const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => x.t.replace(/[¡¿«…]/g, "").toLowerCase().startsWith(pre.toLowerCase()));
    return en(inicios, id, p?.inicio ?? def);
  };
  const dur = (id: string) => voz.escenas.find((e) => e.id === id)!.segundos;
  const tMama = en(inicios, "mama", 0);
  const tCena = w("mama", "cena", 0.7);
  const tPrimo = en(inicios, "primo", 0);
  const tCachito = w("primo", "cachito", 0.9);
  const tAbue = en(inicios, "abuelita", 0);
  const tGuardo = w("abuelita", "guardo", 0.6);
  const tTia = en(inicios, "tia", 0);
  const tJi = w("tia", "jijiji", 0.7);
  const tGiro = en(inicios, "giro", 0);
  const tEsto = w("giro", "esto", 1.2);
  const tRem = en(inicios, "remate", 0);
  const tNi = w("remate", "ni", 0.6);

  // fracciones que se lleva cada uno (del pastel de 0 a 1)
  const CORTES = [0.45, 0.8, 0.88, 0.94]; // Mamá [0,.45] · Primo [.45,.8] · Abuelita [.8,.88] · Tía [.88,.94] · miga [.94,1]
  const corte = (tc: number) => interpolate(t, [tc, tc + 0.25], [0, 1], clamp);
  const kM = corte(tCena - 0.05);
  const kP = corte(tCachito - 0.05);
  const kA = corte(tGuardo - 0.1);
  const kT = corte(tJi - 0.05);
  const lo = kT > 0 ? interpolate(kT, [0, 1], [CORTES[2], CORTES[3]]) : kA > 0 ? interpolate(kA, [0, 1], [CORTES[1], CORTES[2]]) : kP > 0 ? interpolate(kP, [0, 1], [CORTES[0], CORTES[1]]) : interpolate(kM, [0, 1], [0, CORTES[0]]);
  // las uñas finales se llevan la miga
  const tRobo = tNi - 0.15;
  const kRobo = interpolate(t, [tRobo, tRobo + 0.22, tRobo + 0.42, tRobo + 0.75], [0, 1, 1, 0], clamp);
  const migaRobada = t >= tRobo + 0.22;
  // el resto del pastel se recentra (centro del trozo en x=540)
  const centroLocal = (lx(lo) + lx(1)) / 2;
  const desp = -centroLocal * interpolate(t, [tPrimo + 0.6, tPrimo + 1.1], [0, 1], clamp);
  const cakeX = 540 + desp;
  // cámara: zoom a la miga en el giro
  const zoom = interpolate(t, [tGiro - 0.2, tGiro + 0.5, tNi + 0.35, tNi + 0.75], [1, 1.9, 1.9, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const foco = { x: 540, y: MESA_Y - 60 };
  // sacudidas
  const golpes = [0.02, tCena, tCachito, tJi, tRobo + 0.2];
  const sac = golpes.reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 11) : 0), 0);
  const dx = Math.sin(t * 90) * 18 * sac;
  const dy = Math.cos(t * 77) * 12 * sac;

  // gesto del pastel (cara en el último piso)
  const caraPastel: Gesto = t < tCena ? "feliz" : t < tCachito ? "sorpresa" : t < tGiro ? "llora" : t < tRobo ? "feliz" : "sorpresa";

  // Mamá: entra por la izquierda, corta, se va con media pastel
  const mamaX = interpolate(t, [tMama - 0.1, tMama + 0.25, tCena + 0.5, tCena + 1.4], [-260, 220, 220, -420], clamp);
  const mamaHabla = t >= tMama && t < tMama + dur("mama") - 0.3;
  // Primo: entra por la derecha, se pone la mitad en la cabeza, se va
  const primoX = interpolate(t, [tPrimo - 0.1, tPrimo + 0.3, tCachito + 1.2, tAbue + 0.2], [1350, 860, 860, 1400], clamp);
  const primoAnda = (t > tPrimo - 0.1 && t < tPrimo + 0.3) || (t > tCachito + 1.2 && t < tAbue + 0.2);
  // Abuelita
  const abueX = interpolate(t, [tAbue - 0.1, tAbue + 0.25, tGuardo + 0.9, tTia + 0.1], [-260, 230, 230, -420], clamp);
  const abueHabla = t >= tAbue && t < tAbue + dur("abuelita") - 0.2;
  const servilleta = interpolate(t, [tGuardo + 0.2, tGuardo + 0.45], [0, 1], clamp);
  const alBolso = interpolate(t, [tGuardo + 0.5, tGuardo + 0.8], [0, 1], clamp);
  // Tía en la ventana
  const tiaAsoma = interpolate(t, [tTia - 0.15, tTia + 0.15, tJi + 0.5, tJi + 0.8], [0, 1, 1, 0], clamp);
  const kZarpazo = interpolate(t, [tJi - 0.2, tJi, tJi + 0.12, tJi + 0.35], [0, 1, 1, 0], clamp);
  const tiaRemate = interpolate(t, [tRobo - 0.25, tRobo], [0, 1], clamp);

  // vela de ENERO
  const vela = interpolate(t, [tEsto - 0.25, tEsto + 0.05], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  const soplo = interpolate(t, [tRem + 0.1, tRem + 0.4], [0, 1], clamp) * (migaRobada ? 0 : 1);

  const migaCenter = (lx(CORTES[3]) + lx(1)) / 2;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#FDF2E9" }}>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px`, transformOrigin: `${foco.x}px ${foco.y}px`, scale: String(zoom) }}>
      <div style={{ position: "absolute", inset: 0, transformOrigin: `540px ${MESA_Y}px`, scale: "1.22" }}>
        {/* pared de azulejos */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <rect width={1080} height={1920} fill="#FFF7ED" />
          {Array.from({ length: 10 }, (_, r) =>
            Array.from({ length: 8 }, (_, c) => (
              <g key={`${r}-${c}`} transform={`translate(${c * 140} ${720 + r * 140})`}>
                <rect width={140} height={140} fill="#FFFFFF" stroke="#E5E7EB" strokeWidth={3} />
                <circle cx={70} cy={70} r={34} fill="none" stroke="#1D4ED8" strokeWidth={8} />
                <path d="M70 18 L80 52 L70 60 L60 52 Z M70 122 L80 88 L70 80 L60 88 Z M18 70 L52 60 L60 70 L52 80 Z M122 70 L88 60 L80 70 L88 80 Z" fill="#F59E0B" />
              </g>
            )),
          )}
          <rect y={0} width={1080} height={720} fill="#FDE68A" />
          <rect y={700} width={1080} height={22} fill="#B45309" />
          {/* papel picado */}
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i} transform={`translate(${i * 125 - 10} ${170 + Math.sin(t * 2 + i) * 4})`}>
              <path d={`M0 0 H110 V80 L55 100 L0 80 Z`} fill={["#EC4899", "#22C55E", "#F97316", "#3B82F6", "#A855F7"][i % 5]} opacity={0.85} />
              <circle cx={55} cy={40} r={14} fill="#FDE68A" />
            </g>
          ))}
          <line x1={0} y1={170} x2={1080} y2={170} stroke="#92400E" strokeWidth={4} />
          {/* ventana (derecha) */}
          <rect x={700} y={330} width={250} height={320} rx={14} fill="#93C5FD" stroke="#FFFFFF" strokeWidth={18} />
          <line x1={825} y1={330} x2={825} y2={650} stroke="#FFFFFF" strokeWidth={10} />
        </svg>
        {/* Tía Chuy asomada (detrás del marco: se recorta con la ventana) */}
        <div style={{ position: "absolute", left: 710, top: 340, width: 230, height: 300, overflow: "hidden" }}>
          <TiaChuy x={115} y={interpolate(Math.max(tiaAsoma, tiaRemate), [0, 1], [460, 150])} escala={0.85} gesto={t < tJi ? "coqueta" : t > tRobo + 0.6 ? "feliz" : "malvada"} />
          {t > tRobo + 0.6 ? (
            <svg width={230} height={300} style={{ position: "absolute", inset: 0 }}>
              <g transform={`translate(178 ${226 + Math.sin(t * 9) * 4}) rotate(-12)`}>
                <rect x={-16} y={-34} width={32} height={60} rx={6} fill="#F9A8D4" stroke="#111" strokeWidth={3} />
                <rect x={-16} y={-34} width={32} height={10} rx={4} fill="#fff" />
                <rect x={-4} y={-80} width={8} height={46} fill="#fff" stroke="#111" strokeWidth={2} />
                <ellipse cx={0} cy={-90} rx={6} ry={10} fill="#FB923C" />
              </g>
            </svg>
          ) : null}
        </div>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <rect x={700} y={330} width={250} height={320} rx={14} fill="none" stroke="#FFFFFF" strokeWidth={18} />
          <rect x={680} y={640} width={290} height={26} rx={8} fill="#D97706" />
        </svg>

        {/* personajes detrás de la mesa */}
        <MamaMexicana x={mamaX} y={1010} escala={1} gesto={t < tCena ? "feliz" : "coqueta"} habla={mamaHabla} />
        {t > tPrimo - 0.2 && t < tAbue + 0.3 ? (
          <div style={{ position: "absolute", inset: 0 }}>
            <Personaje x={primoX} y={1250} escala={1.6} color="#FACC15" expresion={t < tCachito ? "feliz" : "feliz"} pose={t > tCachito - 0.2 && t < tCachito + 1.2 ? "brazos-arriba" : "quieto"} mirar={primoAnda && t > tCachito ? "der" : "izq"} anda={primoAnda} accesorio="gorra" colorAccesorio="#DC2626" bigote semilla={3} />
          </div>
        ) : null}
        <Abuelita x={abueX} y={1010} escala={1} gesto={t < tGuardo ? "feliz" : "coqueta"} habla={abueHabla} bolso={interpolate(t, [tGuardo, tGuardo + 0.3], [0, 1], clamp)} />

        {/* la mesa con hule */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <rect x={-200} y={MESA_Y} width={1480} height={900} fill="#DC2626" />
          {Array.from({ length: 15 }, (_, i) => (
            <rect key={i} x={i * 100 - 120} y={MESA_Y} width={50} height={900} fill="#FFFFFF" opacity={0.85} />
          ))}
          {Array.from({ length: 9 }, (_, i) => (
            <rect key={i} x={-200} y={MESA_Y + 20 + i * 90} width={1480} height={40} fill="#FFFFFF" opacity={0.35} />
          ))}
          <rect x={-20} y={MESA_Y} width={1120} height={14} fill="#7F1D1D" opacity={0.3} />
          {/* base del pastel */}
          <ellipse cx={540} cy={MESA_Y + 10} rx={340} ry={34} fill="#E5E7EB" stroke="#9CA3AF" strokeWidth={4} />
          {/* el pastel */}
          <g transform={`translate(${cakeX} ${MESA_Y})`}>
            <Pastel id="principal" lo={lo} hi={migaRobada ? CORTES[3] : 1} velas={t < tGiro} cara={!migaRobada ? caraPastel : null} />
            {/* vela de ENERO sobre la miga */}
            {vela > 0 && !migaRobada ? (
              <g transform={`translate(${migaCenter} ${-170 - 600 * (1 - vela)})`}>
                <rect x={-7} y={-80} width={14} height={80} rx={3} fill="#FFFFFF" stroke="#111" strokeWidth={3} />
                <ellipse cx={0} cy={-96 + Math.sin(t * 20) * 2} rx={9 * (1 - soplo * 0.5)} ry={16 * (1 - soplo * 0.5)} fill="#FB923C" />
                <rect x={8} y={-78} width={70} height={30} rx={4} fill="#0F172A" />
                <text x={43} y={-56} textAnchor="middle" fontFamily={F.anton} fontSize={22} fill="#FBBF24">ENERO</text>
              </g>
            ) : null}
          </g>
        </svg>

        {/* trozo de la Mamá (medio pastel) en sus brazos */}
        {kM > 0 && t < tCena + 1.4 ? (
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <g transform={`translate(${interpolate(kM, [0, 1], [540, mamaX + 150])} ${interpolate(kM, [0, 1], [MESA_Y, 1170])}) rotate(${-8 * kM}) scale(${1 - 0.15 * kM})`}>
              <Pastel id="mama" lo={0} hi={CORTES[0]} velas />
            </g>
          </svg>
        ) : null}
        {/* trozo del Primo, en la cabeza */}
        {kP > 0 && t < tAbue + 0.3 ? (
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <g transform={`translate(${interpolate(kP, [0, 1], [cakeX + 70, primoX - 80])} ${interpolate(kP, [0, 1], [MESA_Y, 960]) - Math.sin(kP * Math.PI) * 200}) rotate(${6 * Math.sin(t * 5)}) scale(${1 - 0.25 * kP})`}>
              <Pastel id="primo" lo={CORTES[0]} hi={CORTES[1]} velas />
            </g>
          </svg>
        ) : null}
        {/* trozo de la Abuelita: servilleta y al bolso */}
        {kA > 0 && t < tTia + 0.1 ? (
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <g
              transform={`translate(${interpolate(kA, [0, 1], [cakeX + 40, abueX + 120]) + alBolso * 110} ${interpolate(kA, [0, 1], [MESA_Y, 1120]) + alBolso * 30}) scale(${(1 - 0.2 * kA) * (1 - alBolso * 0.7)})`}
              opacity={alBolso < 0.95 ? 1 : 0}
            >
              <g transform={`translate(${-(lx(CORTES[1]) + lx(CORTES[2])) / 2} 0)`}>
                <Pastel id="abue" lo={CORTES[1]} hi={CORTES[2]} />
              </g>
              {servilleta > 0 ? <path d={`M-70 ${-170 * servilleta - 10} L70 ${-170 * servilleta - 10} L60 10 L-60 10 Z`} fill="#FFFFFF" stroke="#9CA3AF" strokeWidth={4} opacity={servilleta} /> : null}
            </g>
          </svg>
        ) : null}
        {/* zarpazo de la Tía (trozo) */}
        <Unas desde={[820, 600]} hasta={[cakeX + lx(0.91), MESA_Y - 90]} k={kZarpazo}>
          {t > tJi ? (
            <g transform={`translate(${60} 40) scale(0.9)`}>
              <g transform={`translate(${-lx(0.91)} 0)`}>
                <Pastel id="tia" lo={CORTES[2]} hi={CORTES[3]} />
              </g>
            </g>
          ) : null}
        </Unas>
        {/* remate: las uñas se llevan la miga con todo y vela */}
        <Unas desde={[820, 600]} hasta={[540, MESA_Y - 80]} k={kRobo}>
          {migaRobada ? (
            <g transform="translate(70 30)">
              <g transform={`translate(${-migaCenter} 0)`}>
                <Pastel id="miga" lo={CORTES[3]} hi={1} cara="sorpresa" />
              </g>
              <rect x={-7} y={-250} width={14} height={80} rx={3} fill="#FFFFFF" stroke="#111" strokeWidth={3} />
              <rect x={8} y={-248} width={70} height={30} rx={4} fill="#0F172A" />
              <text x={43} y={-226} textAnchor="middle" fontFamily={F.anton} fontSize={22} fill="#FBBF24">ENERO</text>
            </g>
          ) : null}
        </Unas>
        {/* soplido */}
        {soplo > 0 ? (
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${300 - i * 10} ${MESA_Y - 230 + i * 26} q 60 -14 120 0`} stroke="#94A3B8" strokeWidth={6} fill="none" strokeLinecap="round" opacity={soplo * (0.5 + 0.5 * Math.sin(t * 20 + i))} />
            ))}
          </svg>
        ) : null}
        {t >= tCena && t < tCena + 0.8 ? <Chispas en={tCena} x={540} y={MESA_Y - 200} color="#F9A8D4" n={22} /> : null}
        {t >= tCachito && t < tCachito + 0.8 ? <Chispas en={tCachito} x={700} y={MESA_Y - 220} color="#FBCFE8" n={22} /> : null}
        {t >= tJi && t < tJi + 0.8 ? <Chispas en={tJi} x={600} y={MESA_Y - 120} color={MORADO} n={20} /> : null}
      </div>
      </div>

      {/* rótulos de arriba (fuera del zoom) */}
      <Etiqueta t={t} desde={0} hasta={tMama - 0.05} fondo="#FACC15" color="#111827" tam={88}>
        <div style={{ textAlign: "center", lineHeight: 1.05, rotate: "-2deg" }}>
          ⏳ ESPERA AL FINAL
          <div style={{ fontSize: 40, fontWeight: 800, marginTop: 6 }}>AGUINALDO · 20 DIC</div>
        </div>
      </Etiqueta>
      <Etiqueta t={t} desde={tMama} hasta={tPrimo - 0.05}>🎄 Cena</Etiqueta>
      <Etiqueta t={t} desde={tPrimo} hasta={tAbue - 0.05}>🎮 Charly</Etiqueta>
      <Etiqueta t={t} desde={tAbue} hasta={tTia - 0.05}>👵 «Para luego»</Etiqueta>
      <Etiqueta t={t} desde={tTia} hasta={tGiro - 0.05} fondo={MORADO} color="#FFFFFF" tam={70}>💅🏽</Etiqueta>
      <Etiqueta t={t} desde={tEsto} hasta={tRobo + 0.2} fondo="#0F172A" color="#FBBF24" tam={72}>ENERO</Etiqueta>
      <Etiqueta t={t} desde={tNi + 0.35} hasta={99} fondo="#FFFFFF" color="#111827" tam={84} top={860}>…ni la miga 💅🏽</Etiqueta>
      {t > tNi + 0.3 ? <Aviso y={1490} caja texto="Contenido informativo, no es asesoramiento financiero." /> : null}

      {/* sonido */}
      <Sfx s="impacto" volumen={0.45} en={0.02} />
      <Sfx s="swoosh" volumen={0.3} en={tMama - 0.1} />
      <SfxX s="sfx/extra/rayon.wav" volumen={0.3} en={tCena - 0.05} />
      <Sfx s="pop" volumen={0.35} en={tCena + 0.1} />
      <Sfx s="swoosh" volumen={0.3} en={tPrimo - 0.1} />
      <Sfx s="impacto" volumen={0.35} en={tCachito} />
      <Sfx s="pop" volumen={0.35} en={tGuardo + 0.2} />
      <Sfx s="whoosh" volumen={0.45} en={tJi - 0.2} />
      <Sfx s="impacto" volumen={0.4} en={tJi} />
      <Sfx s="ding" volumen={0.35} en={tEsto + 0.05} />
      <Sfx s="whoosh" volumen={0.5} en={tRobo} />
      <SfxX s="sfx/extra/rayon.wav" volumen={0.4} en={tRobo + 0.2} />
      <SfxX s="sfx/extra/grillos.wav" volumen={0.35} en={tNi + 0.6} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "mama", "primo", "abuelita", "tia", "giro", "remate"].map((id) => ({
  id,
  estiloSub: id === "tia" ? "ninguno" : undefined,
  render: () => null,
}));

export const W5104: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5104}
      pista="lay-back.mp3"
      nivelMusica={0.8}
      subtitulos="caja"
      subY={440}
      fondoFijo={({ inicios }) => <Cocina inicios={inicios} voz={voz} />}
    />
  ) : null;
