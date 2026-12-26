import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, fontFamily } from "../brand";
import { Bocadillo, Chispas, DefEscena, EscenaVoz, Escena, Fondo, Montaje, Personaje, Pildora, PropsVoz, Rotulo, Sfx, SUELO_Y } from "../kit";
import { Aviso } from "../estilos";

// W53-07 · «Tres cajas: ¿cuál abres?» · Reel · el que mira elige y se equivoca (patrón W52-05, 1.405) · H16 + H38
// Rehace la idea de W49-20 (descartado por jerga) en neutro y en dólares. Cuentas propias, sin cifras externas:
//   A = 10.000 $ hoy · B = 1.000 $ × 12 = 12.000 $ · C = 0,5 × 25.000 + 0,5 × 0 = 12.500 $ de media (y 0 $ la mitad de las veces).
// 8 piezas: hook · promesa · ab (cuerpo 1) · c · bucle · b (cuerpo 2) · bucle2 · giro (cuerpo 3) · cierre.
// Todo dibujado; las cajas tiemblan desde el fotograma 0; la moneda del cierre cae de canto y vuelve al gancho (bucle).

export const EXTRA_W5307: Record<string, number> = { hook: 0.1, b: 0.3, giro: 0.5, cierre: 1.0 };

/** Segundo (desde el inicio de la escena) en que empieza la palabra i de la voz. */
const tw = (v: EscenaVoz, i: number, def = 0) => (v.palabras[i]?.inicio ?? def) + 0.1;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = (x: number) => 1 - (1 - x) ** 3;
const CARTON = "#C08A4E";
const CARTON_OSC = "#8B5E34";
const XS = [210, 540, 870];
const CAJA_Y = 1230; // base de las cajas

const useSeg = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};

const Extra: React.FC<{ s: string; en?: number; volumen?: number; rate?: number }> = ({ s, en = 0, volumen = 0.45, rate = 1 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.round(en * fps)} layout="none">
      <Audio src={staticFile(`sfx/extra/${s}.wav`)} volume={volumen} playbackRate={rate} />
    </Sequence>
  );
};

/* ---------- Piezas ---------- */

/** Caja de cartón con letra; `abre` 0–1 levanta las solapas; `tiembla` 0–1. */
const Caja: React.FC<{ x: number; y?: number; letra: string; abre?: number; tiembla?: number; escala?: number; color?: string; apagada?: number }> = ({
  x,
  y = CAJA_Y,
  letra,
  abre = 0,
  tiembla = 0,
  escala = 1,
  color = COLORS.gold,
  apagada = 0,
}) => {
  const frame = useCurrentFrame();
  const dx = Math.sin(frame * 1.7 + x) * 6 * tiembla;
  const rot = Math.sin(frame * 1.3 + x * 0.1) * 3 * tiembla;
  return (
    <div style={{ position: "absolute", left: x - 140 * escala + dx, top: y - 260 * escala, width: 280 * escala, height: 260 * escala, rotate: `${rot}deg`, transformOrigin: "50% 100%", opacity: 1 - apagada * 0.6 }}>
      <svg width={280 * escala} height={260 * escala} viewBox="0 0 280 260" style={{ overflow: "visible", filter: "drop-shadow(0 18px 22px rgba(0,0,0,0.45))" }}>
        {/* solapas */}
        <g transform={`rotate(${-abre * 120} 20 70)`}>
          <path d="M20 70 L20 30 L140 30 L140 70 Z" fill={CARTON_OSC} stroke={COLORS.navy} strokeWidth={5} strokeLinejoin="round" />
        </g>
        <g transform={`rotate(${abre * 120} 260 70)`}>
          <path d="M140 70 L140 30 L260 30 L260 70 Z" fill={CARTON_OSC} stroke={COLORS.navy} strokeWidth={5} strokeLinejoin="round" />
        </g>
        <rect x={20} y={66} width={240} height={190} rx={10} fill={CARTON} stroke={COLORS.navy} strokeWidth={6} />
        <rect x={20} y={66} width={240} height={26} fill={CARTON_OSC} opacity={0.5} />
        <path d="M120 66 L120 120 L160 120 L160 66" fill="#E7C79A" stroke={COLORS.navy} strokeWidth={3} opacity={0.9} />
        <text x={140} y={210} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={110} fill={color} stroke={COLORS.navy} strokeWidth={6} paintOrder="stroke">
          {letra}
        </text>
      </svg>
    </div>
  );
};

const Etiqueta: React.FC<{ x: number; y: number; arriba: string; abajo?: string; color?: string; s?: number }> = ({ x, y, arriba, abajo, color = COLORS.gold, s = 1 }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      translate: "-50% -50%",
      scale: String(s),
      background: "rgba(15,23,42,0.9)",
      border: `5px solid ${color}`,
      borderRadius: 22,
      padding: "8px 20px",
      fontFamily,
      textAlign: "center",
      whiteSpace: "nowrap",
      boxShadow: `0 0 30px ${color}66`,
    }}
  >
    <div style={{ fontSize: 60, fontWeight: 900, color, lineHeight: 1.05 }}>{arriba}</div>
    {abajo ? <div style={{ fontSize: 30, fontWeight: 800, color: COLORS.light }}>{abajo}</div> : null}
  </div>
);

const BilleteMini: React.FC<{ x: number; y: number; rot: number }> = ({ x, y, rot }) => (
  <svg width={110} height={56} viewBox="0 0 110 56" style={{ position: "absolute", left: x - 55, top: y - 28, rotate: `${rot}deg` }}>
    <rect x={3} y={3} width={104} height={50} rx={8} fill="#86EFAC" stroke={COLORS.navy} strokeWidth={4} />
    <circle cx={55} cy={28} r={13} fill="none" stroke="#166534" strokeWidth={4} />
  </svg>
);

/** Confeti de billetes que sale de (x, y) a partir del segundo `en`. */
const LluviaBilletes: React.FC<{ x: number; y: number; en: number; n?: number }> = ({ x, y, en, n = 10 }) => {
  const t = useSeg() - en;
  if (t < 0) return null;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const ang = -Math.PI / 2 + (i / (n - 1) - 0.5) * 2.2;
        const v = 900 + (i % 3) * 200;
        const bx = x + Math.cos(ang) * v * t * 0.6;
        const by = y + Math.sin(ang) * v * t + 1400 * t * t;
        return <BilleteMini key={i} x={bx} y={by} rot={i * 40 + t * 500 * (i % 2 ? 1 : -1)} />;
      })}
    </>
  );
};

/** Sobre con «1.000 $». */
const Sobre: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot}deg` }}>
    <svg width={120} height={78} viewBox="0 0 120 78">
      <rect x={3} y={3} width={114} height={72} rx={8} fill={COLORS.paper} stroke={COLORS.navy} strokeWidth={4} />
      <path d="M3 6 L60 44 L117 6" fill="none" stroke={COLORS.navy} strokeWidth={4} />
      <text x={60} y={68} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={20} fill="#166534">
        1.000 $
      </text>
    </svg>
  </div>
);

/** Moneda genérica: `giro` en vueltas; `canto` 0–1 la pone de perfil. */
const Moneda: React.FC<{ x: number; y: number; r?: number; giro?: number; canto?: number }> = ({ x, y, r = 120, giro = 0, canto = 0 }) => {
  const c = Math.cos(giro * Math.PI * 2);
  const ancho = canto > 0 ? interpolate(canto, [0, 1], [Math.abs(c), 0.14]) : Math.max(0.08, Math.abs(c));
  const cara = c >= 0 ? "CARA" : "CRUZ";
  return (
    <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, scale: `${ancho} 1` }}>
      <svg width={2 * r} height={2 * r} viewBox="0 0 240 240" style={{ overflow: "visible", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}>
        <circle cx={120} cy={120} r={114} fill={COLORS.gold} stroke={COLORS.navy} strokeWidth={8} />
        <circle cx={120} cy={120} r={88} fill="none" stroke="#B45309" strokeWidth={6} strokeDasharray="10 8" />
        {ancho > 0.35 ? (
          <text x={120} y={136} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={44} fill="#92400E">
            {cara}
          </text>
        ) : null}
      </svg>
    </div>
  );
};


/* ---------- Escenas ---------- */

const Cajas: React.FC<{ tiembla?: number }> = ({ tiembla = 1 }) => (
  <>
    {XS.map((x, i) => (
      <Caja key={i} x={x} letra={"ABC"[i]} tiembla={tiembla} escala={1.12} />
    ))}
  </>
);

const Ejemplo = () => (
  <div style={{ position: "absolute", left: 90, top: 1462 }}>
    <Pildora size={28}>Ejemplo · cuentas propias</Pildora>
  </div>
);

const Gancho: React.FC<{ congelar?: boolean }> = ({ congelar }) => {
  const t = useSeg();
  const n = congelar ? 3 : t < 0.8 ? 3 : t < 1.6 ? 2 : 1;
  const k = congelar ? 0.5 : (t % 0.8) / 0.8;
  return (
    <>
      <Rotulo texto="Solo puedes abrir **UNA**" delay={-2} size={70} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 430, textAlign: "center", fontFamily, fontWeight: 900, fontSize: 260, color: COLORS.gold, opacity: 1 - k * 0.6, scale: String(1.3 - k * 0.3), textShadow: "0 0 60px rgba(251,191,36,0.6)" }}>
        {n}
      </div>
      <Cajas />
    </>
  );
};

const Hook = () => (
  <Escena sinEntrada luz="#B45309">
    <Gancho />
    <Sfx s="tick" volumen={0.5} en={0.02} />
    <Sfx s="tick" volumen={0.5} en={0.8} />
    <Sfx s="tick" volumen={0.5} en={1.6} />
    <Extra s="bombo" en={0.02} volumen={0.3} />
  </Escena>
);

/** Promesa: una mano señala las cajas una a una; arriba, la promesa. */
const Promesa = () => {
  const t = useSeg();
  const frame = useCurrentFrame();
  const cual = Math.floor(t / 0.55) % 3;
  const px = interpolate(t % 0.55, [0, 0.2], [XS[(cual + 2) % 3], XS[cual]], { ...clamp, easing: easeOut });
  return (
    <Escena luz="#7C2D12" sonidoEntrada="swoosh">
      <Rotulo texto="Elige **YA**" size={76} />
      <div style={{ position: "absolute", left: 90, right: 120, top: 440, textAlign: "center", fontFamily, fontWeight: 900, fontSize: 50, color: COLORS.white, textShadow: "0 4px 18px rgba(0,0,0,0.6)" }}>
        Al final: <span style={{ color: COLORS.red }}>quién pierde dinero</span>
      </div>
      {XS.map((x, i) => (
        <Caja key={i} x={x} letra={"ABC"[i]} tiembla={i === cual ? 1.4 : 0.3} escala={i === cual ? 1.2 : 1.05} />
      ))}
      {/* «?» que flota sobre cada caja */}
      {XS.map((x, i) => (
        <div key={i} style={{ position: "absolute", left: x - 40, top: 760 + Math.sin(frame / 7 + i) * 14, width: 80, textAlign: "center", fontFamily, fontWeight: 900, fontSize: 110, color: i === cual ? COLORS.gold : "rgba(255,255,255,0.35)" }}>
          ?
        </div>
      ))}
      <div style={{ position: "absolute", left: px - 36, top: 1260, fontSize: 90, rotate: "180deg" }}>👆</div>
    </Escena>
  );
};

const AB: React.FC<{ v: EscenaVoz }> = ({ v }) => {
  const t = useSeg();
  const A = tw(v, 1, 0.3);
  const B = tw(v, 7, 3);
  const abreA = interpolate(t, [A, A + 0.25], [0, 1], { ...clamp, easing: easeOut });
  const abreB = interpolate(t, [B, B + 0.25], [0, 1], { ...clamp, easing: easeOut });
  const sA = interpolate(t, [A + 0.3, A + 0.6], [0, 1], { ...clamp, easing: easeOut });
  const sB = interpolate(t, [B + 0.9, B + 1.2], [0, 1], { ...clamp, easing: easeOut });
  return (
    <Escena luz="#15803D" sonidoEntrada={null}>
      <Ejemplo />
      <Caja x={XS[0]} letra="A" abre={abreA} color="#4ADE80" />
      <Caja x={XS[1]} letra="B" abre={abreB} color={COLORS.accent} />
      <Caja x={XS[2]} letra="C" tiembla={1} />
      <LluviaBilletes x={XS[0]} y={CAJA_Y - 200} en={A + 0.1} n={12} />
      {sA > 0 ? <Etiqueta x={250} y={420} arriba="10.000 $" abajo="hoy" color="#4ADE80" s={sA} /> : null}
      {Array.from({ length: 12 }, (_, i) => {
        const en = B + 0.15 + i * 0.09;
        const k = interpolate(t, [en, en + 0.35], [0, 1], { ...clamp, easing: easeOut });
        if (k <= 0) return null;
        const col = i % 4;
        const fila = Math.floor(i / 4);
        return <Sobre key={i} x={XS[1] - 160 + col * 120 + 50 * (fila % 2)} y={interpolate(k, [0, 1], [CAJA_Y - 200, 700 + fila * 85])} rot={(i % 3) * 6 - 6} />;
      })}
      {sB > 0 ? <Etiqueta x={760} y={560} arriba="1.000 $ al mes" abajo="durante 12 meses" color={COLORS.accent} s={sB * 0.85} /> : null}
      <Sfx s="pop" volumen={0.5} en={A} />
      <Sfx s="pop" volumen={0.45} en={B} />
    </Escena>
  );
};

const C: React.FC<{ v: EscenaVoz }> = ({ v }) => {
  const t = useSeg();
  const CARA = tw(v, 4, 1.8);
  const CRUZ = tw(v, 7, 3.9);
  const abre = interpolate(t, [0.05, 0.3], [0, 1], { ...clamp, easing: easeOut });
  const sube = interpolate(t, [0.2, 0.8], [0, 1], { ...clamp, easing: easeOut });
  const sCara = interpolate(t, [CARA, CARA + 0.3], [0, 1], { ...clamp, easing: easeOut });
  const sCruz = interpolate(t, [CRUZ, CRUZ + 0.3], [0, 1], { ...clamp, easing: easeOut });
  return (
    <Escena luz="#7C2D12" sonidoEntrada={null}>
      <Ejemplo />
      <Rotulo texto="La C: **cara o cruz**" size={64} />
      <Caja x={XS[0]} letra="A" apagada={1} escala={0.8} />
      <Caja x={XS[1]} letra="C" abre={abre} color={COLORS.gold} />
      <Caja x={XS[2]} letra="B" apagada={1} escala={0.8} />
      <Moneda x={540} y={interpolate(sube, [0, 1], [1100, 680])} r={interpolate(sube, [0, 1], [60, 140])} giro={t * 1.6} />
      <div style={{ opacity: sCara, translate: `${(1 - sCara) * -80}px 0px` }}>
        <Etiqueta x={260} y={960} arriba="25.000 $" abajo="si sale cara" color="#4ADE80" />
      </div>
      <div style={{ opacity: sCruz, translate: `${(1 - sCruz) * 80}px 0px` }}>
        <Etiqueta x={820} y={960} arriba="0 $" abajo="si sale cruz" color={COLORS.red} />
      </div>
      <Sfx s="pop" volumen={0.5} en={0.05} />
      <Sfx s="ding" volumen={0.35} en={CARA} />
      <Sfx s="impacto" volumen={0.4} en={CRUZ} />
    </Escena>
  );
};

/** Bucle abierto: la A queda iluminada y un «¿ERROR?» enorme cuelga encima. */
const Bucle = () => {
  const t = useSeg();
  const frame = useCurrentFrame();
  const s = interpolate(t, [0.7, 1.0], [0, 1], { ...clamp, easing: easeOut });
  return (
    <Escena luz="#7F1D1D" sonidoEntrada="whoosh">
      <Rotulo texto="¿Abriste la **A**?" size={70} />
      <Caja x={XS[0]} letra="A" escala={1.25} color="#4ADE80" tiembla={0.4} />
      <Caja x={XS[1]} letra="B" apagada={1} escala={0.9} />
      <Caja x={XS[2]} letra="C" apagada={1} escala={0.9} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontFamily, fontWeight: 900, fontSize: 170, color: COLORS.red, scale: String(0.6 + s * 0.4 + Math.sin(frame / 5) * 0.02), opacity: s, rotate: "-4deg", textShadow: "0 10px 40px rgba(0,0,0,0.6)" }}>
        ¿ERROR?
      </div>
      <Sfx s="impacto" volumen={0.45} en={0.75} />
    </Escena>
  );
};

/** Cuerpo 2: los 12 sobres se suman en un contador y sale el «+2.000 $». */
const B: React.FC<{ v: EscenaVoz }> = ({ v }) => {
  const t = useSeg();
  const DOS = tw(v, 5, 1.6);
  const n = Math.min(12, Math.floor(interpolate(t, [0.1, 1.5], [0, 12], clamp)));
  const mas = interpolate(t, [DOS, DOS + 0.3], [0, 1], { ...clamp, easing: easeOut });
  return (
    <Escena luz="#1E3A8A" sonidoEntrada="swoosh">
      <Ejemplo />
      <Rotulo texto="La **B** suma más" size={64} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 430, textAlign: "center", fontFamily, fontWeight: 900, fontSize: 170, color: COLORS.accent, textShadow: "0 0 50px rgba(59,130,246,0.5)" }}>
        {n === 0 ? "0" : `${n}.000`} $
      </div>
      {Array.from({ length: n }, (_, i) => (
        <Sobre key={i} x={200 + (i % 6) * 135} y={760 + Math.floor(i / 6) * 95} rot={(i % 3) * 6 - 6} />
      ))}
      <div style={{ opacity: mas, scale: String(0.7 + mas * 0.3) }}>
        <Etiqueta x={540} y={1090} arriba="+2.000 $" abajo="que la A, solo por esperar" color="#4ADE80" />
      </div>
      <Caja x={XS[0]} y={1290} letra="A" apagada={1} escala={0.55} />
      {Array.from({ length: 12 }, (_, i) => (i % 3 === 0 ? <Sfx key={i} s="tick" volumen={0.3} en={0.1 + i * 0.12} /> : null))}
      <Sfx s="ding" volumen={0.4} en={DOS} />
      <Chispas en={DOS} x={540} y={1090} color="#4ADE80" n={10} />
    </Escena>
  );
};

const Balanza: React.FC<{ incl: number; cRojo: number }> = ({ incl, cRojo }) => {
  const ang = incl * 9;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={525} y={700} width={30} height={420} rx={10} fill={COLORS.light} stroke={COLORS.navy} strokeWidth={5} />
        <path d="M440 1130 L640 1130 L600 1100 L480 1100 Z" fill={COLORS.light} stroke={COLORS.navy} strokeWidth={5} />
        <g transform={`rotate(${ang} 540 700)`}>
          <rect x={150} y={688} width={780} height={24} rx={12} fill={COLORS.gold} stroke={COLORS.navy} strokeWidth={5} />
          <circle cx={540} cy={700} r={22} fill={COLORS.gold} stroke={COLORS.navy} strokeWidth={5} />
        </g>
      </svg>
      {[
        { x: 250, cont: <><Etiqueta x={0} y={-170} arriba="A 10.000 $" color="#4ADE80" s={0.75} /><Etiqueta x={0} y={-60} arriba="B 12.000 $" color={COLORS.accent} s={0.75} /></> },
        { x: 830, cont: <Etiqueta x={0} y={-90} arriba={cRojo > 0.5 ? "C 0 $" : "C 12.500 $"} abajo={cRojo > 0.5 ? "1 de cada 2 veces" : "en promedio"} color={cRojo > 0.5 ? COLORS.red : COLORS.gold} s={0.9 + cRojo * 0.15} /> },
      ].map(({ x, cont }) => {
        const dy = Math.sin((ang * Math.PI) / 180) * (x - 540);
        return (
          <div key={x} style={{ position: "absolute", left: x, top: 700 + dy + 120 }}>
            <svg width={240} height={140} viewBox="0 0 240 140" style={{ position: "absolute", left: -120, top: -120, overflow: "visible" }}>
              <line x1={20} y1={100} x2={120} y2={-10} stroke={COLORS.light} strokeWidth={4} />
              <line x1={220} y1={100} x2={120} y2={-10} stroke={COLORS.light} strokeWidth={4} />
              <path d="M10 100 Q120 150 230 100 Z" fill={COLORS.light} stroke={COLORS.navy} strokeWidth={5} />
            </svg>
            {cont}
          </div>
        );
      })}
    </div>
  );
};

/** Bucle 2: la balanza se inclina hacia la C y queda la pregunta. */
const Bucle2: React.FC<{ v: EscenaVoz }> = ({ v }) => {
  const t = useSeg();
  const PROM = tw(v, 3, 1.0);
  const incl = interpolate(t, [PROM, PROM + 0.8], [0, 0.45], { ...clamp, easing: easeOut });
  return (
    <Escena luz="#78350F" sonidoEntrada="whoosh">
      <Ejemplo />
      <Rotulo texto={t < PROM ? "¿Y la **C**?" : "¿La **C** es la mejor?"} size={64} />
      <Balanza incl={incl} cRojo={0} />
      <Sfx s="riser" volumen={0.3} en={PROM} />
      <Sfx s="ding" volumen={0.35} en={PROM + 0.8} />
    </Escena>
  );
};

/** Cuerpo 3 (giro): la C cae a 0 $ y aparece quien no puede perderla. */
const Giro: React.FC<{ v: EscenaVoz }> = ({ v }) => {
  const t = useSeg();
  const frame = useCurrentFrame();
  const CERO = tw(v, 9, 2.1);
  const LEC = tw(v, 10, 2.7);
  const incl = interpolate(t, [CERO - 0.3, CERO + 0.1], [0.45, -1], { ...clamp, easing: easeOut });
  const cRojo = interpolate(t, [CERO, CERO + 0.05], [0, 1], clamp);
  const sale = interpolate(t, [LEC, LEC + 0.4], [0, 1], { ...clamp, easing: easeOut });
  return (
    <Escena luz="#1E1B4B" sonidoEntrada={null} sacudidas={[CERO]}>
      <Ejemplo />
      {t < LEC ? (
        <>
          <Rotulo texto="Pero la mitad de las veces: **0 $**" size={58} />
          <Balanza incl={incl} cRojo={cRojo} />
          <Sfx s="impacto" volumen={0.55} en={CERO} />
        </>
      ) : (
        <>
          <Rotulo texto="La mejor caja: **la que puedes permitirte perder**" size={54} />
          <div style={{ opacity: sale }}>
            <Personaje x={320} y={SUELO_Y} escala={1.8} color={COLORS.accent} expresion="preocupado" pose="senala" mirar="der" semilla={4} />
            <div style={{ position: "absolute", left: 120, top: 860, rotate: "-10deg", background: COLORS.paper, border: `5px solid ${COLORS.navy}`, borderRadius: 10, padding: "8px 16px", fontFamily, fontWeight: 900, fontSize: 36, color: COLORS.navy }}>
              ALQUILER: 900 $
            </div>
            {[0, 1, 2].map((i) => {
              const k = ((frame + i * 12) % 36) / 36;
              return <div key={i} style={{ position: "absolute", left: 410 + i * 30, top: 740 + k * 120, width: 18, height: 26, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "#7DD3FC", opacity: 1 - k }} />;
            })}
            <Caja x={800} y={1200} letra="C" tiembla={1.2} color={COLORS.gold} />
            <Bocadillo texto="¿Y si sale cruz?" x={760} y={600} ancho={380} size={44} delay={LEC + 0.4} colaX={-110} />
          </div>
          <Sfx s="pop" volumen={0.4} en={LEC + 0.4} />
        </>
      )}
    </Escena>
  );
};

/** Cierre: la pregunta, la moneda que cae de canto (el chiste) y vuelta al gancho. */
const Cierre: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const CAE = 1.1;
  const y = interpolate(t, [0, CAE], [480, 1000], { ...clamp, easing: (x) => x * x });
  const bote = t > CAE ? Math.abs(Math.sin((t - CAE) * 14)) * 30 * Math.max(0, 1 - (t - CAE) * 3) : 0;
  const canto = interpolate(t, [CAE, CAE + 0.25], [0, 1], clamp);
  const vuelta = interpolate(frame, [dur - 8, dur - 1], [0, 1], clamp);
  return (
    <>
      <Escena luz="#B45309" sonidoEntrada="swoosh">
        <Rotulo texto="¿Cuál abriste tú? **A, B o C** 👇" size={58} />
        <Moneda x={540} y={y - bote} r={140} giro={t * 3} canto={canto} />
        <div style={{ position: "absolute", left: 140, right: 140, top: 1135, height: 14, borderRadius: 8, background: COLORS.light, opacity: 0.5 }} />
        {t > CAE + 0.3 ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 1180, textAlign: "center", fontFamily, fontWeight: 900, fontSize: 46, color: COLORS.gold }}>
            …y si cae de canto, nadie gana 🙃
          </div>
        ) : null}
        <Sfx s="ding" volumen={0.5} en={CAE} />
        <Chispas en={CAE} x={540} y={1000} color={COLORS.gold} n={10} />
        <Aviso y={1458} caja texto="Ejemplo con cuentas propias. Contenido informativo, no es asesoramiento financiero." />
      </Escena>
      {vuelta > 0 ? (
        <AbsoluteFill style={{ opacity: vuelta, fontFamily }}>
          <Fondo luz="#B45309" />
          <Gancho congelar />
        </AbsoluteFill>
      ) : null}
    </>
  );
};

const ESCENAS: DefEscena[] = [
  { id: "hook", render: () => <Hook /> },
  { id: "promesa", render: () => <Promesa /> },
  { id: "ab", render: ({ voz }) => <AB v={voz} /> },
  { id: "c", render: ({ voz }) => <C v={voz} /> },
  { id: "bucle", render: () => <Bucle /> },
  { id: "b", render: ({ voz }) => <B v={voz} /> },
  { id: "bucle2", render: ({ voz }) => <Bucle2 v={voz} /> },
  { id: "giro", render: ({ voz }) => <Giro v={voz} /> },
  { id: "cierre", render: ({ dur }) => <Cierre dur={dur} /> },
];

export const W5307: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? <Montaje videoId={videoId} voz={voz} escenas={ESCENAS} extra={EXTRA_W5307} pista="tech-synthpop.mp3" /> : null;
