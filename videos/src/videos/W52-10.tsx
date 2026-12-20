import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Sfx } from "../kit";
import { Aviso, clamp, entrada, F } from "../estilos";

// W52-10 · «El barril bajó en elevador. La gasolina, por la escalera» · Reel SIN VOZ (H80 + H61).
// Dos figuras etiquetadas, blancas y luminosas sobre azul marino, en el corte de un edificio: elevador a la izquierda,
// escalera a la derecha. Los pisos son precios del Brent. Cambios del manager: fotograma 0 = conflicto de DICIEMBRE
// (el BARRIL ya bajando, la GASOLINA arriba en la escalera, «−6 % EN UN DÍA»); MARZO es un flashback de ~2 s.
// Cifras (guion): Brent US$109 el 9 mar 2026 [RTVC]; −6 % a ≈US$84,8 el 11 dic 2026. «Cohetes y plumas»: Bacon
// (1991), FTC (Chesnes, 2010). Sin marcas, sin políticos, sin promesa de que la gasolina baje.

const FPS = 30;
export const DURACION_W5210 = Math.round(21.5 * FPS);

const NAVY = "#0A1430";
const BLANCO = "#F8FAFC";
const BRILLO = "0 0 18px rgba(186,230,253,0.85)";
const AMBAR = "#FBBF24";
const ROJO = "#EF4444";
const CIAN = "#7DD3FC";

const yDe = (p: number) => 1250 - (p - 70) * 15; // precio → altura del piso
const SHAFT_X = 110;
const SHAFT_W = 300;
// escalera: de (520, y109) a (990, y70)
const escX = (p: number) => 520 + ((109 - p) / 39) * 470;

// tiempos (s)
const T = { mar: 2.2, dic: 4.7, sola: 7.3, baja: 9.3, porque: 13.4, cohete: 15.2, cierre: 18.6 };

const SfxA: React.FC<{ s: string; en: number; volumen?: number }> = ({ s, en, volumen = 0.4 }) => (
  <Sequence from={Math.max(0, Math.round(en * FPS))} layout="none" durationInFrames={75}>
    <Audio src={staticFile(s)} volume={volumen} />
  </Sequence>
);

const Etiqueta: React.FC<{ x: number; y: number; txt: string; color?: string }> = ({ x, y, txt, color = BLANCO }) => (
  <div style={{ position: "absolute", left: x - 150, top: y, width: 300, textAlign: "center" }}>
    <span style={{ fontFamily: F.anton, fontSize: 40, letterSpacing: 2, color: NAVY, background: color, padding: "0 14px", borderRadius: 8, boxShadow: BRILLO }}>{txt}</span>
  </div>
);

const Ojos: React.FC<{ cx: number; cy: number; mira?: number; cerrados?: boolean; t: number }> = ({ cx, cy, mira = 0, cerrados, t }) => {
  const parp = Math.floor(t * 30) % 95 < 4;
  return cerrados || parp ? (
    <g stroke={NAVY} strokeWidth={5} strokeLinecap="round">
      <path d={`M ${cx - 26} ${cy} q 9 7 18 0`} fill="none" />
      <path d={`M ${cx + 8} ${cy} q 9 7 18 0`} fill="none" />
    </g>
  ) : (
    <g fill={NAVY}>
      <circle cx={cx - 17 + mira} cy={cy} r={7} />
      <circle cx={cx + 17 + mira} cy={cy} r={7} />
    </g>
  );
};

/** El BARRIL: cilindro redondeado con aros. (x, y) = pies. */
const Barril: React.FC<{ x: number; y: number; t: number; estira?: number; mira?: number; reloj?: number; bosteza?: number; cruza?: number; choca?: number }> = ({ x, y, t, estira = 0, mira = 0, reloj = 0, bosteza = 0, cruza = 0, choca = 0 }) => {
  const sy = 1 + 0.18 * Math.sin(estira * Math.PI);
  const resp = Math.sin(t * 5) * 2;
  return (
    <div style={{ position: "absolute", left: x - 70, top: y - 170 - resp, width: 140, height: 170, scale: `${1 / sy} ${sy}`, transformOrigin: "50% 100%", filter: "drop-shadow(0 0 14px rgba(186,230,253,0.8))" }}>
      <svg width={140} height={170} viewBox="0 0 140 170" style={{ overflow: "visible" }}>
        {/* brazos */}
        <g stroke={BLANCO} strokeWidth={8} strokeLinecap="round" fill="none">
          {cruza > 0 ? (
            <path d="M 20 95 L 100 110 M 120 95 L 40 110" />
          ) : (
            <>
              <path d={`M 12 90 l ${-30} ${20 - 40 * reloj}`} />
              <path d={`M 128 90 l ${30 + 10 * choca} ${20 - 70 * choca}`} />
            </>
          )}
        </g>
        <rect x={10} y={10} width={120} height={150} rx={30} fill={BLANCO} />
        <rect x={10} y={48} width={120} height={8} fill={CIAN} />
        <rect x={10} y={118} width={120} height={8} fill={CIAN} />
        <Ojos cx={70} cy={82} mira={mira} t={t} cerrados={bosteza > 0.5} />
        {bosteza > 0 ? <ellipse cx={70} cy={104} rx={10} ry={6 + 10 * bosteza} fill={NAVY} /> : <path d="M 58 100 q 12 8 24 0" stroke={NAVY} strokeWidth={5} fill="none" strokeLinecap="round" />}
        {reloj > 0 ? <circle cx={-18} cy={110 - 40 * reloj} r={12} fill="none" stroke={AMBAR} strokeWidth={5} /> : null}
        {/* piernas */}
        <g stroke={BLANCO} strokeWidth={8} strokeLinecap="round">
          <line x1={48} y1={160} x2={48} y2={172} />
          <line x1={92} y1={160} x2={92} y2={172} />
        </g>
      </svg>
    </div>
  );
};

/** La GASOLINA: bidón con asa y boquilla. (x, y) = pies. */
const Gasolina: React.FC<{ x: number; y: number; t: number; mira?: number; duerme?: boolean; sentada?: boolean; saluda?: number; choca?: number; paso?: number }> = ({ x, y, t, mira = 0, duerme, sentada, saluda = 0, choca = 0, paso = 0 }) => {
  const resp = duerme ? Math.sin(t * 2.5) * 3 : Math.sin(t * 5 + 1) * 2;
  const bote = Math.abs(Math.sin(paso * Math.PI)) * 10;
  return (
    <div style={{ position: "absolute", left: x - 70, top: y - 180 - resp - bote + (sentada ? 22 : 0), width: 140, height: 180, filter: "drop-shadow(0 0 14px rgba(253,230,138,0.85))" }}>
      <svg width={140} height={180} viewBox="0 0 140 180" style={{ overflow: "visible" }}>
        <g stroke={BLANCO} strokeWidth={8} strokeLinecap="round" fill="none">
          <path d={`M 14 100 l -28 ${24 - 60 * choca}`} />
          <path d={`M 126 100 l ${28} ${24 - 70 * saluda - 50 * choca + (saluda > 0 ? Math.sin(t * 14) * 12 : 0)}`} />
        </g>
        {/* boquilla */}
        <path d="M 96 26 l 22 -24 l 10 8 l -18 26 z" fill={BLANCO} />
        <path d="M 14 40 q 0 -14 14 -14 h 70 l 28 26 v 108 q 0 14 -14 14 h -84 q -14 0 -14 -14 z" fill={AMBAR} />
        <rect x={30} y={36} width={44} height={20} rx={10} fill={NAVY} />
        <Ojos cx={66} cy={92} mira={mira} t={t} cerrados={duerme} />
        <path d={duerme ? "M 56 116 q 10 4 20 0" : "M 54 112 q 12 8 24 0"} stroke={NAVY} strokeWidth={5} fill="none" strokeLinecap="round" />
        {!sentada ? (
          <g stroke={BLANCO} strokeWidth={8} strokeLinecap="round">
            <line x1={46} y1={168} x2={46} y2={182} />
            <line x1={94} y1={168} x2={94} y2={182} />
          </g>
        ) : null}
      </svg>
    </div>
  );
};

const Edificio: React.FC<{ t: number; puertas: number; carY: number; pantalla: string; solo: number }> = ({ t, puertas, carY, pantalla, solo }) => {
  const pisos = [70, 80, 90, 100, 109];
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {/* pisos */}
      {pisos.map((p) => (
        <g key={p}>
          <line x1={60} x2={1020} y1={yDe(p)} y2={yDe(p)} stroke={BLANCO} strokeOpacity={p === 70 ? 0.6 : 0.12} strokeWidth={p === 70 ? 6 : 3} />
          <text x={SHAFT_X + SHAFT_W + 18} y={yDe(p) - 10} fontFamily={F.inter} fontWeight={800} fontSize={26} fill={BLANCO} opacity={0.45}>
            US${p}
          </text>
        </g>
      ))}
      {/* hueco del elevador */}
      <rect x={SHAFT_X} y={yDe(112)} width={SHAFT_W} height={1250 - yDe(112)} fill="none" stroke={BLANCO} strokeWidth={5} strokeOpacity={0.7} rx={10} />
      <line x1={SHAFT_X + SHAFT_W / 2} x2={SHAFT_X + SHAFT_W / 2} y1={yDe(112)} y2={carY - 210} stroke={BLANCO} strokeOpacity={0.5} strokeWidth={3} />
      {/* escalera */}
      <path
        d={`M ${escX(109)} ${yDe(109)} ${Array.from({ length: 39 }, (_, i) => {
          const p = 109 - i - 1;
          return `H ${escX(p)} V ${yDe(p)}`;
        }).join(" ")}`}
        stroke={BLANCO}
        strokeWidth={4}
        fill="none"
        strokeOpacity={0.8}
        style={{ filter: "drop-shadow(0 0 6px rgba(186,230,253,0.8))" }}
      />
      {/* cartel SOLO BARRILES en la puerta de arriba */}
      {solo > 0 ? (
        <g transform={`translate(${SHAFT_X + SHAFT_W / 2} ${yDe(109) - 260}) scale(${solo})`}>
          <rect x={-140} y={-34} width={280} height={60} rx={10} fill={ROJO} />
          <text x={0} y={10} textAnchor="middle" fontFamily={F.anton} fontSize={38} fill={BLANCO}>
            SOLO BARRILES
          </text>
        </g>
      ) : null}
      {/* cabina */}
      <g transform={`translate(${SHAFT_X + 20} ${carY - 210})`}>
        <rect width={SHAFT_W - 40} height={210} rx={14} fill="rgba(125,211,252,0.08)" stroke={CIAN} strokeWidth={5} />
        <rect x={0} y={0} width={((SHAFT_W - 40) / 2) * puertas} height={210} fill="#13214A" stroke={CIAN} strokeWidth={3} />
        <rect x={SHAFT_W - 40 - ((SHAFT_W - 40) / 2) * puertas} y={0} width={((SHAFT_W - 40) / 2) * puertas} height={210} fill="#13214A" stroke={CIAN} strokeWidth={3} />
      </g>
      {/* pantalla de piso */}
      <g transform={`translate(${SHAFT_X + SHAFT_W / 2} ${yDe(112) - 46})`}>
        <rect x={-120} y={-34} width={240} height={64} rx={12} fill="#020617" stroke={AMBAR} strokeWidth={4} />
        <text x={0} y={14} textAnchor="middle" fontFamily="'Courier New', monospace" fontWeight={900} fontSize={40} fill={AMBAR}>
          {pantalla}
        </text>
      </g>
      {/* estrellas de fondo */}
      {Array.from({ length: 30 }, (_, i) => (
        <circle key={i} cx={(i * 263) % 1080} cy={300 + ((i * 157) % 1500)} r={2} fill={BLANCO} opacity={0.12 + 0.1 * Math.sin(t * 2 + i)} />
      ))}
    </svg>
  );
};

const Rotulo: React.FC<{ t: number; desde: number; hasta: number; txt: React.ReactNode; color?: string; size?: number; top?: number }> = ({ t, desde, hasta, txt, color = BLANCO, size = 78, top = 240 }) => {
  if (t < desde || t >= hasta) return null;
  const k = desde <= 0 ? 1 : entrada(t, desde, 0.3);
  return (
    <div style={{ position: "absolute", left: 90, right: 120, top, textAlign: "center", scale: String(0.7 + 0.3 * k), opacity: Math.min(1, k * 1.5) }}>
      <div style={{ display: "inline-block", fontFamily: F.anton, fontSize: size, lineHeight: 1.08, color, textShadow: "0 0 24px rgba(0,0,0,0.9)" }}>{txt}</div>
    </div>
  );
};

export const W5210: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const marzo = t >= T.mar && t < T.dic;

  // ---- precio del elevador (cabina)
  let pCar: number;
  if (t < T.mar) pCar = interpolate(t, [0, 1.6], [95, 84.8], { ...clamp, easing: (x) => x * x }); // diciembre: ya bajando
  else if (marzo) pCar = interpolate(t, [T.mar + 0.2, T.mar + 1.4], [70, 109], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  else if (t < T.dic + 0.6) pCar = 109;
  else pCar = interpolate(t, [T.dic + 0.6, T.dic + 1.4], [109, 84.8], { ...clamp, easing: (x) => x * x * x });
  // en el cierre la cabina vuelve a bajar con las puertas cerrándose (bucle al fotograma 0)
  if (t >= T.cierre) pCar = interpolate(t, [T.cierre + 1.4, DURACION_W5210 / FPS], [84.8, 95], clamp);
  const carY = yDe(pCar);
  const llegaDic = T.dic + 1.4;
  const puertas = t < T.mar ? 1 : marzo ? (t < T.mar + 1.5 ? 1 : interpolate(t, [T.mar + 1.5, T.mar + 1.8], [1, 0], clamp)) : t < T.dic + 0.5 ? interpolate(t, [T.dic, T.dic + 0.4], [0, 1], clamp) : t < llegaDic ? 1 : t < T.cierre + 1 ? interpolate(t, [llegaDic, llegaDic + 0.3], [1, 0], clamp) : interpolate(t, [T.cierre + 1, T.cierre + 1.4], [0, 1], clamp);
  const pantalla = `US$${pCar.toFixed(pCar < 100 && Math.abs(pCar - 84.8) < 0.05 ? 1 : 0).replace(".", ",")}`;

  // ---- barril
  let bx = SHAFT_X + SHAFT_W / 2;
  let by = carY;
  const barrilVisible = t < T.mar || marzo || (t >= T.dic && t < T.cierre + 1.2) || t >= T.cierre;
  const estira = t >= llegaDic && t < llegaDic + 0.6 ? (t - llegaDic) / 0.6 : 0;
  if (t >= llegaDic + 0.3) {
    bx = interpolate(t, [llegaDic + 0.3, llegaDic + 1.0], [SHAFT_X + SHAFT_W / 2, 470], clamp);
    by = yDe(84.8);
  }
  const reloj = t >= T.baja + 2.3 && t < T.porque ? entrada(t, T.baja + 2.3, 0.3) : 0;
  const bosteza = t >= T.baja + 3.0 && t < T.porque ? Math.sin(interpolate(t, [T.baja + 3.0, T.baja + 4.0], [0, Math.PI], clamp)) : 0;
  const choca = marzo ? interpolate(t, [T.mar + 1.4, T.mar + 1.6, T.mar + 1.9, T.mar + 2.1], [0, 1, 1, 0], clamp) : 0;

  // ---- gasolina
  let gp = 109;
  let gx = escX(109) + 30;
  let gy = yDe(109);
  let gVis = true;
  let paso = 0;
  let sentada = false;
  if (marzo) {
    gVis = false; // va en la cabina, la dibujamos al lado del barril
  } else if (t >= T.dic && t < T.sola) {
    gx = escX(109) + 30;
  } else if (t >= T.sola && t < T.baja) {
    // llega a la puerta del elevador de arriba (lado derecho del hueco)
    gx = interpolate(t, [T.sola, T.sola + 0.8], [escX(109) + 30, SHAFT_X + SHAFT_W + 60], clamp);
    if (t > T.sola + 1.3) gx = interpolate(t, [T.sola + 1.3, T.baja], [SHAFT_X + SHAFT_W + 60, escX(109) + 30], clamp);
  } else if (t >= T.baja) {
    const s = interpolate(t, [T.baja + 0.2, T.baja + 2.6], [0, 3], clamp);
    paso = s % 1;
    gp = 109 - Math.min(3, Math.floor(s + 0.5));
    gx = escX(gp) + 30;
    gy = yDe(gp);
    sentada = t >= T.baja + 2.8;
  }
  const miraG = t >= T.sola + 0.9 && t < T.sola + 1.6 ? 6 : 0;
  const duerme = t >= T.porque - 0.3 && t < T.cierre;
  const saluda = t >= T.cierre + 0.3 ? 1 : 0;

  // ---- tanque (aparece en marzo y se pone rojo)
  const kTanque = t >= T.mar + 0.6 ? entrada(t, T.mar + 0.6, 0.3) : 0;
  const rojoTanque = interpolate(t, [T.mar + 0.8, T.mar + 1.6], [0, 1], clamp);

  // ---- cámara: en ¿POR QUÉ? sube hacia la gasolina dormida; vuelve en el cohete
  const kCam = interpolate(t, [T.porque, T.porque + 1.2, T.cohete + 0.4, T.cohete + 1.2], [0, 1, 1, 0.25], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  const camS = 1 + 0.7 * kCam;
  const focoX = escX(106) + 30;
  const focoY = yDe(106) - 80;

  // ---- cohete y pluma
  const cohY = interpolate(t, [T.cohete + 0.1, T.cohete + 0.9], [1300, 150], { ...clamp, easing: (x) => x * x });
  const plumaK = interpolate(t, [T.cohete + 0.6, T.cierre - 0.2], [0, 1], clamp);
  const plumaX = interpolate(plumaK, [0, 1], [escX(109) + 140, focoX]) + Math.sin(plumaK * 12) * 40 * (1 - plumaK);
  const plumaY = interpolate(plumaK, [0, 1], [380, yDe(106) - 168]);

  // ---- sacudida al llegar abajo
  const sac = [0.02, llegaDic].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);

  const fade = interpolate(t, [T.mar - 0.08, T.mar, T.dic - 0.08, T.dic], [0, 1, 1, 0], clamp);
  const destello = Math.max(0, 1 - Math.abs(t - T.mar) * 12) + Math.max(0, 1 - Math.abs(t - T.dic) * 12);
  const fin = DURACION_W5210 / FPS;

  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #13214A 0%, ${NAVY} 70%)`, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, translate: `${Math.sin(t * 80) * 12 * sac}px ${Math.cos(t * 70) * 9 * sac}px`, scale: String(camS), transformOrigin: `${focoX}px ${focoY}px` }}>
        <Edificio t={t} puertas={puertas} carY={carY} pantalla={pantalla} solo={t >= T.sola + 0.6 && t < T.baja + 0.5 ? entrada(t, T.sola + 0.6, 0.3) : 0} />
        {barrilVisible ? <Barril x={marzo ? bx - 50 : bx} y={by} t={t} estira={estira} mira={t >= T.baja ? 6 : 0} reloj={reloj} bosteza={bosteza} cruza={t >= T.cierre + 0.3 ? 1 : 0} choca={choca} /> : null}
        {marzo ? <Gasolina x={bx + 60} y={carY} t={t} choca={choca} /> : null}
        {gVis && !marzo ? <Gasolina x={gx} y={gy} t={t} mira={miraG} duerme={duerme} sentada={sentada} saluda={saluda} paso={paso} /> : null}
        {/* etiquetas encima */}
        {barrilVisible ? <Etiqueta x={marzo ? bx - 120 : bx} y={by - (marzo ? 290 : 236)} txt="BARRIL" color={CIAN} /> : null}
        {!marzo ? <Etiqueta x={gx} y={gy - (sentada ? 222 : 246)} txt="GASOLINA" color={AMBAR} /> : <Etiqueta x={bx + 60} y={carY - 246} txt="GASOLINA" color={AMBAR} />}
        {/* termo y almohadita */}
        {sentada ? (
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            <rect x={gx + 66} y={gy - 64} width={26} height={58} rx={8} fill={ROJO} opacity={entrada(t, T.baja + 2.9, 0.3)} />
            <ellipse cx={gx - 6} cy={gy - 2} rx={70} ry={14} fill="#C4B5FD" opacity={entrada(t, T.baja + 2.8, 0.3)} />
          </svg>
        ) : null}
        {duerme ? (
          <div style={{ position: "absolute", left: gx + 50, top: gy - 270 - ((t * 40) % 40), fontFamily: F.anton, fontSize: 48, color: BLANCO, opacity: 0.8 }}>z z Z</div>
        ) : null}
        {/* tanque del coche bajo la gasolina */}
        {kTanque > 0 && marzo ? (
          <div style={{ position: "absolute", left: 600, top: 880, width: 380, textAlign: "center", scale: String(kTanque) }}>
            <svg width={240} height={150} viewBox="0 0 240 150">
              <rect x={10} y={20} width={200} height={120} rx={24} fill="none" stroke={BLANCO} strokeWidth={8} />
              <rect x={22} y={32 + 96 * (1 - rojoTanque)} width={176} height={96 * rojoTanque} rx={14} fill={ROJO} />
              <rect x={210} y={50} width={24} height={40} rx={6} fill={BLANCO} />
            </svg>
            <div style={{ fontFamily: F.anton, fontSize: 56, color: ROJO }}>TU TANQUE ↑</div>
          </div>
        ) : null}
        {/* cohete por el hueco */}
        {t >= T.cohete && t < T.cohete + 1.2 ? (
          <svg width={120} height={220} viewBox="-60 -110 120 220" style={{ position: "absolute", left: SHAFT_X + SHAFT_W / 2 - 60, top: cohY - 110 }}>
            <path d="M 0 -100 q 40 40 30 120 h -60 q -10 -80 30 -120 z" fill={BLANCO} />
            <circle cy={-30} r={14} fill={CIAN} />
            <path d={`M -24 20 q 24 ${60 + 20 * Math.sin(t * 50)} 48 0 z`} fill={AMBAR} />
          </svg>
        ) : null}
        {/* pluma */}
        {t >= T.cohete + 0.6 ? (
          <svg width={140} height={60} viewBox="-70 -30 140 60" style={{ position: "absolute", left: plumaX - 70, top: plumaY - 30, rotate: `${-20 + Math.sin(plumaK * 12) * 25}deg`, filter: "drop-shadow(0 0 10px rgba(255,255,255,0.8))" }}>
            <path d="M -66 4 Q -10 -30 64 -4 Q 0 26 -66 4 z" fill={BLANCO} />
            <line x1={-70} y1={6} x2={64} y2={-4} stroke={NAVY} strokeWidth={3} />
          </svg>
        ) : null}
      </div>

      {/* tinte sepia del flashback */}
      <AbsoluteFill style={{ background: "rgba(120,80,20,0.28)", opacity: fade, mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ background: BLANCO, opacity: destello * 0.6 }} />

      {/* rótulos */}
      <Rotulo t={t} desde={-1} hasta={T.mar} top={240} txt={<>DICIEMBRE · <span style={{ color: ROJO }}>−6 % EN UN DÍA</span></>} />
      <Rotulo t={t} desde={T.mar} hasta={T.dic} top={240} txt={<>MARZO: SUBEN JUNTOS<br /><span style={{ color: AMBAR }}>PISO US$109</span></>} />
      <Rotulo t={t} desde={T.dic} hasta={T.sola} top={240} txt={<>DICIEMBRE · <span style={{ color: ROJO }}>−6 % EN UN DÍA</span></>} />
      <Rotulo t={t} desde={T.dic + 1.5} hasta={T.sola} top={1290} size={56} txt={<span style={{ color: CIAN }}>BRENT ≈ US$84,8</span>} />
      <Rotulo t={t} desde={T.sola} hasta={T.baja} top={240} size={96} txt={<span style={{ color: AMBAR }}>¿Y LA GASOLINA?</span>} />
      <Rotulo t={t} desde={T.baja} hasta={T.porque} top={240} size={88} txt={<span style={{ fontFamily: "'Courier New', monospace", fontWeight: 900, color: AMBAR }}>PISO {gp}…</span>} />
      <Rotulo t={t} desde={T.baja + 2.6} hasta={T.porque} top={1290} size={54} txt={<>MIENTRAS, TU TANQUE<br /><span style={{ color: ROJO }}>PAGA LA DIFERENCIA</span></>} />
      <Rotulo t={t} desde={T.porque} hasta={T.cohete} top={240} size={120} txt="¿POR QUÉ?" />
      <Rotulo t={t} desde={T.cohete} hasta={T.cierre} top={230} size={58} txt={<>LOS ECONOMISTAS LO LLAMAN<br /><span style={{ color: AMBAR, fontSize: 92 }}>«COHETES Y PLUMAS»</span></>} />
      <Rotulo t={t} desde={T.cohete + 1.0} hasta={T.cierre} top={1290} size={54} txt={<>SUBE COMO <span style={{ color: CIAN }}>COHETE</span>,<br />BAJA COMO <span style={{ color: AMBAR }}>PLUMA</span></>} />
      <Rotulo t={t} desde={T.cierre} hasta={99} top={1275} size={92} txt={<span style={{ color: AMBAR }}>¿EN TU PAÍS YA BAJÓ?</span>} />
      {t >= T.cierre + 0.4 ? <Aviso y={1450} texto="Contenido informativo, no es asesoramiento financiero." /> : null}
      {t >= T.cierre + 0.4 ? (
        <div style={{ position: "absolute", left: 90, right: 120, top: 1395, textAlign: "center", fontFamily: F.inter, fontWeight: 700, fontSize: 24, color: "#CBD5E1" }}>Brent: 9 mar 2026 y 11 dic 2026 · «Rockets and feathers»: Bacon (1991), FTC (2010)</div>
      ) : null}

      {/* sonido: música + efectos (sin voz) */}
      <Audio src={staticFile("musica/minimal-ambient-tech.mp3")} volume={(fr) => 0.5 * interpolate(fr, [0, 8, DURACION_W5210 - 15, DURACION_W5210], [0.6, 1, 1, 0.5], clamp)} />
      <SfxA s="sfx/zumbido.wav" en={0.0} volumen={0.5} />
      <Sfx s="impacto" volumen={0.4} en={0.02} />
      <SfxA s="sfx/extra/rebobina.wav" en={T.mar - 0.25} volumen={0.4} />
      <Sfx s="ding" volumen={0.5} en={T.mar + 1.45} />
      <Sfx s="pop" volumen={0.4} en={T.mar + 0.6} />
      <SfxA s="sfx/zumbido.wav" en={T.dic + 0.6} volumen={0.55} />
      <Sfx s="impacto" volumen={0.45} en={llegaDic} />
      <Sfx s="swoosh" volumen={0.3} en={T.sola} />
      <SfxA s="sfx/resta.mp3" en={T.sola + 0.65} volumen={0.3} />
      {[0, 1, 2].map((i) => (
        <SfxA key={i} s="sfx/paso.wav" en={T.baja + 0.2 + i * 0.8 + 0.4} volumen={0.6} />
      ))}
      <SfxA s="sfx/extra/grillos.wav" en={T.baja + 2.9} volumen={0.25} />
      <SfxA s="sfx/extra/bombo.wav" en={T.porque + 0.1} volumen={0.35} />
      <SfxA s="sfx/extra/bombo.wav" en={T.porque + 0.5} volumen={0.35} />
      <Sfx s="riser" volumen={0.3} en={T.cohete - 0.5} />
      <Sfx s="whoosh" volumen={0.5} en={T.cohete + 0.1} />
      <Sfx s="ding" volumen={0.35} en={T.cierre - 0.2} />
      <Sfx s="pop" volumen={0.35} en={T.cierre} />
      <SfxA s="sfx/zumbido.wav" en={T.cierre + 1.4} volumen={0.4} />
      {t >= fin - 0.1 ? <AbsoluteFill style={{ background: NAVY, opacity: 0 }} /> : null}
    </AbsoluteFill>
  );
};
