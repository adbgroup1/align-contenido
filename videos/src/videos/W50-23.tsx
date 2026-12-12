import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, Cara, clamp, en, entrada, F, GRAF, RejillaMilimetrada, useSeg } from "../estilos";
import type { Gesto } from "../estilos/objetos";

// W50-23 · «La bolsa está a un pasito de una palabra que asusta» · EXPRÉS (caduca 15 dic) · ENCARGO E-13 · Reel ·
// ESTILO grafica (regla vertical sobre papel milimetrado oscuro, línea roja «−10 %») + objetos (Leo, alcancía
// verde menta, personaje nuevo) + HUD arriba como W50-20 (RADAR #6/#7). CIERRE remate, corte en seco. Sin CTA.
// Cifras: AP (10 dic 2026): S&P 500 −2,9 % en el día, 9,9 % bajo su máximo. Capital Group (1954–2024): caídas de
// 10 % o más, en promedio ~1 cada 18 meses. Corrección = −10 %, mercado bajista = −20 % (definición estándar).
// La fila 6 del guion («¿Una vez en la vida?») se quitó: la voz pasaba de 30 s (lo pide el propio guion).

export const EXTRA_W5023: Record<string, number> = { hook: -0.1, jueves: 0, quiebra: -0.15, correccion: 0, cuanto: -0.1, promedio: 0.1, normal: -0.15, remate: 0.7 };

const SfxX: React.FC<{ s: string; en?: number; volumen?: number; dur?: number }> = ({ s, en: e = 0, volumen = 0.4, dur = 2.5 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(e * fps))} layout="none" durationInFrames={Math.round(dur * fps)}>
      <Audio src={staticFile(s)} volume={volumen} />
    </Sequence>
  );
};

const ROJO = "#EF4444";
const AMARILLO = "#FACC15";
const MENTA = "#A7F3D0";
const RX = 300; // eje de la regla
const yPct = (p: number) => 660 + p * 36; // 0 % → 660, −10 % → 1020, −20 % → 1380
const coma = (v: number) => v.toFixed(1).replace(".", ",");

/* ---------- Leo, la alcancía ---------- */
const Leo: React.FC<{ x: number; y: number; escala?: number; gesto?: Gesto; habla?: boolean; suda?: boolean; boca?: number; t: number }> = ({ x, y, escala = 1, gesto = "sorpresa", habla, suda, boca = 0, t }) => {
  // boca: 0 = celular en la mano con la gráfica roja · 1 = celular boca abajo sobre el suelo
  const tiembla = suda ? Math.sin(t * 60) * 3 : 0;
  return (
    <svg width={360} height={330} viewBox="0 0 360 330" style={{ position: "absolute", left: x - 180 * escala + tiembla, top: y - 330 * escala, width: 360 * escala, height: 330 * escala, overflow: "visible", filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.45))" }}>
      {/* patas */}
      {[95, 140, 220, 265].map((px) => (
        <rect key={px} x={px - 18} y={255} width={36} height={62} rx={12} fill="#6EE7B7" stroke="#111" strokeWidth={6} />
      ))}
      {/* cola */}
      <path d="M318 170 q 30 -10 22 -32 q -8 -18 -22 -4" stroke="#111" strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* orejas */}
      <path d="M95 70 L80 8 L140 48 Z" fill="#6EE7B7" stroke="#111" strokeWidth={6} strokeLinejoin="round" />
      <path d="M265 70 L280 8 L220 48 Z" fill="#6EE7B7" stroke="#111" strokeWidth={6} strokeLinejoin="round" />
      {/* cuerpo */}
      <ellipse cx={180} cy={165} rx={150} ry={118} fill={MENTA} stroke="#111" strokeWidth={8} />
      <ellipse cx={130} cy={95} rx={50} ry={22} fill="#fff" opacity={0.35} />
      {/* ranura */}
      <rect x={140} y={50} width={80} height={14} rx={7} fill="#111" />
      <Cara x={180} y={128} escala={0.72} gesto={gesto} habla={habla} semilla={4} />
      {/* hocico */}
      <ellipse cx={180} cy={156} rx={30} ry={17} fill="#6EE7B7" stroke="#111" strokeWidth={5} />
      <ellipse cx={170} cy={156} rx={5} ry={7} fill="#111" />
      <ellipse cx={190} cy={156} rx={5} ry={7} fill="#111" />
      {/* gotas de sudor */}
      {suda
        ? [0, 1].map((i) => {
            const k = ((t * 1.6 + i * 0.5) % 1);
            return <path key={i} d={`M${290 - i * 230} ${60 + k * 70} q -10 18 0 26 q 10 -8 0 -26 Z`} fill="#60A5FA" stroke="#1E3A8A" strokeWidth={3} opacity={1 - k * 0.6} />;
          })
        : null}
      {/* celular */}
      {boca < 0.5 ? (
        <g transform={`translate(${-10 + 40 * boca} ${150 + 120 * boca}) rotate(${-12 + 190 * boca})`}>
          <rect x={-46} y={-80} width={92} height={160} rx={14} fill="#111" />
          <rect x={-38} y={-68} width={76} height={132} rx={6} fill="#1F2937" />
          <path d="M-30 -50 L-12 -40 L-2 -10 L12 -20 L30 50" stroke={ROJO} strokeWidth={7} fill="none" strokeLinejoin="round" />
          <path d="M22 34 L30 50 L14 46" stroke={ROJO} strokeWidth={7} fill="none" />
        </g>
      ) : (
        <g transform="translate(60 312)">
          <rect x={-80} y={-16} width={160} height={24} rx={10} fill="#111" />
          <rect x={-70} y={-12} width={50} height={6} rx={3} fill="#374151" />
        </g>
      )}
      {/* pezuña que sujeta */}
      {boca < 0.5 ? <ellipse cx={14 + 40 * boca} cy={188 + 100 * boca} rx={26} ry={20} fill="#6EE7B7" stroke="#111" strokeWidth={5} /> : null}
    </svg>
  );
};

/* ---------- El oso dormido de la línea −20 % ---------- */
const Oso: React.FC<{ x: number; y: number; k: number; t: number }> = ({ x, y, k, t }) =>
  k <= 0.01 ? null : (
    <svg width={260} height={150} viewBox="0 0 260 150" style={{ position: "absolute", left: x - 130, top: y - 150, width: 260, height: 150, overflow: "visible", scale: String(k), transformOrigin: "50% 100%" }}>
      <ellipse cx={140} cy={110} rx={110} ry={42} fill="#7C4A23" stroke="#111" strokeWidth={6} />
      <circle cx={52} cy={88} r={44} fill="#8B5A2B" stroke="#111" strokeWidth={6} />
      <circle cx={22} cy={50} r={14} fill="#8B5A2B" stroke="#111" strokeWidth={5} />
      <circle cx={80} cy={50} r={14} fill="#8B5A2B" stroke="#111" strokeWidth={5} />
      <ellipse cx={42} cy={104} rx={16} ry={11} fill="#D6A77A" stroke="#111" strokeWidth={4} />
      <path d="M30 82 q 8 6 16 0 M58 82 q 8 6 16 0" stroke="#111" strokeWidth={5} fill="none" strokeLinecap="round" />
      <text x={110 + 6 * Math.sin(t * 3)} y={30 - ((t * 25) % 25)} fontFamily={F.anton} fontSize={40} fill="#94A3B8">z</text>
      <text x={140} y={-4 - ((t * 25) % 25)} fontFamily={F.anton} fontSize={52} fill="#94A3B8" opacity={0.7}>Z</text>
    </svg>
  );

/* ---------- La escena ---------- */
const Regla: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = (id: string, pre: string, def = 0) => {
    const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => x.t.replace(/[¡¿«…!?:.,]/g, "").toLowerCase().startsWith(pre.toLowerCase()));
    return en(inicios, id, p?.inicio ?? def);
  };
  const ini = (id: string) => en(inicios, id, 0);
  const dur = (id: string) => voz.escenas.find((e) => e.id === id)!.segundos;
  const habla = (id: string) => t >= ini(id) && t < ini(id) + dur(id) - 0.15;

  const tAsusta = w("hook", "asusta", 3.4);
  const tJue = ini("jueves");
  const tCayo = w("jueves", "cayó", 0.6);
  const tCada = w("jueves", "cada", 4.0);
  const tQui = ini("quiebra");
  const tApoc = w("quiebra", "apocalipsis", 1.2);
  const tCor = ini("correccion");
  const tDiez = w("correccion", "diez", 1.0);
  const tVeinte = w("correccion", "veinte", 3.4);
  const tBajista = w("correccion", "bajista", 4.6);
  const tCua = ini("cuanto");
  const tCuanto = w("cuanto", "cuánto", 2.8);
  const tProm = ini("promedio");
  const tAnio = w("promedio", "año", 1.6);
  const tNor = ini("normal");
  const tNormal = w("normal", "normal", 2.2);
  const tRem = ini("remate");
  const fin = (inicios.remate.escena + inicios.remate.dur) / 30;
  const tNegro = fin - 0.35;

  // ---- la bolita: −9,9 % en el fotograma 0; en «jueves» se rebobina a −7 % y cae de golpe
  const subir = interpolate(t, [tJue, tJue + 0.3], [0, 1], clamp);
  const caer = interpolate(t, [tCayo, tCayo + 0.35], [0, 1], { ...clamp, easing: (x) => x * x });
  const rebote = t > tCayo + 0.35 ? Math.exp(-(t - tCayo - 0.35) * 6) * Math.sin((t - tCayo - 0.35) * 22) * 0.35 : 0;
  const pct = 9.9 - 2.9 * subir + 2.9 * caer + rebote;
  const temblor = t < tJue || t > tRem ? 1 : t > tCayo + 0.5 ? 0.45 : 0;
  const bx = RX + Math.sin(t * 70) * 6 * temblor;
  const by = yPct(pct) - 70 + Math.cos(t * 53) * 3 * temblor; // la bolita se apoya ENCIMA de la línea
  const hudVal = Math.min(9.9, Math.max(7, pct));

  // ---- líneas y etiquetas
  const parpadeo = 0.55 + 0.45 * Math.abs(Math.sin(t * 5));
  const destapa = interpolate(t, [tDiez - 0.15, tDiez + 0.25], [0, 1], clamp);
  const k20 = interpolate(t, [tVeinte - 0.1, tVeinte + 0.3], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const kOso = interpolate(t, [tBajista - 0.1, tBajista + 0.3], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });

  // ---- Leo
  const kLeo = interpolate(t, [tQui - 0.2, tQui + 0.25], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const gLeo: Gesto = t < tCor ? "sorpresa" : t < tCua ? "neutral" : t < tNor ? "sorpresa" : t < tRem ? "triste" : "triste";
  const boca = interpolate(t, [tNormal - 0.6, tNormal - 0.2], [0, 1], clamp);

  // ---- calendario (cuanto + promedio)
  const kCal = interpolate(t, [tCua + 0.9, tCua + 1.3, tNor - 0.3, tNor], [0, 1, 1, 0], clamp);
  const MESES = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];
  const hojas = t < tProm ? Math.max(0, (t - tCua - 1) * 4) : 0;
  const anio = Math.round(interpolate(t, [tProm + 0.1, tProm + dur("promedio") - 0.1], [1954, 2024], clamp));
  const progAnio = (anio - 1954) / 70;
  const nBanderas = t < tProm ? 0 : Math.floor(progAnio * 47);
  const k18 = interpolate(t, [tAnio - 0.1, tAnio + 0.25], [0, 1], clamp);

  // ---- pregunta abierta visible: de «cada cuánto» (jueves) a la respuesta (año y medio)
  const kPreg = interpolate(t, [tCada, tCada + 0.25, tAnio - 0.2, tAnio], [0, 1, 1, 0], clamp);

  // ---- sacudida
  const sac = [0.02, tCayo + 0.35, tDiez + 0.25, tVeinte].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 14 * sac;
  const dy = Math.cos(t * 77) * 10 * sac;

  // ---- HUD
  type Est = { arriba: string; abajo: string; color: string };
  const hud: Est =
    t < tJue
      ? { arriba: "S&P 500 · DESDE SU MÁXIMO", abajo: "A UN PASITO DE −10 %", color: ROJO }
      : t < tCor
        ? { arriba: "S&P 500 · DESDE SU MÁXIMO", abajo: t > tCayo ? "JUEVES 10 DIC: −2,9 % EN UN DÍA" : "ANTES DEL JUEVES", color: t > tCayo ? ROJO : AMARILLO }
        : t < tCua
          ? { arriba: "LA PALABRA", abajo: t > tVeinte ? "−10 % CORRECCIÓN · −20 % BAJISTA" : "−10 % = CORRECCIÓN", color: ROJO }
          : t < tNor
            ? { arriba: "¿CADA CUÁNTO PASA?", abajo: t > tAnio ? "≈ 1 CADA 18 MESES" : "…", color: AMARILLO }
            : { arriba: "S&P 500 · DESDE SU MÁXIMO", abajo: t > tRem ? "NORMAL ≠ AGRADABLE" : "¿NORMAL?", color: ROJO };
  const cambios = [tCayo, tCor, tVeinte, tCua, tAnio, tNor, tRem];
  const ultimo = cambios.filter((c) => t >= c).pop() ?? -9;
  const golpe = Math.exp(-(t - ultimo) * 9) * (t >= ultimo ? 1 : 0);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: GRAF.fondo }}>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        <RejillaMilimetrada desplaza={t * 6} />
        {/* la regla */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <rect x={RX - 46} y={600} width={92} height={870} rx={14} fill="#FDE68A" stroke="#111" strokeWidth={6} />
          {Array.from({ length: 23 }, (_, i) => (
            <g key={i}>
              <line x1={RX - 46} y1={yPct(i)} x2={RX - 46 + (i % 5 === 0 ? 46 : 24)} y2={yPct(i)} stroke="#111" strokeWidth={i % 5 === 0 ? 5 : 3} />
              {i % 5 === 0 && i > 0 ? (
                <text x={RX - 64} y={yPct(i) + 12} textAnchor="end" fontFamily={F.anton} fontSize={36} fill={GRAF.etiqueta}>
                  −{i} %
                </text>
              ) : null}
            </g>
          ))}
          {/* MÁXIMO */}
          <line x1={RX - 70} y1={yPct(0)} x2={1000} y2={yPct(0)} stroke={GRAF.verde} strokeWidth={5} strokeDasharray="18 14" />
          <text x={RX + 70} y={yPct(0) - 14} fontFamily={F.anton} fontSize={46} fill={GRAF.verde}>MÁXIMO</text>
          {/* línea roja −10 % */}
          <line x1={RX - 70} y1={yPct(10)} x2={1000} y2={yPct(10)} stroke={ROJO} strokeWidth={10} opacity={t < tCor ? parpadeo : 1} />
          {/* línea −20 % */}
          {k20 > 0 ? <line x1={RX - 70} y1={yPct(20)} x2={RX - 70 + (1070 - RX) * k20} y2={yPct(20)} stroke="#B91C1C" strokeWidth={10} /> : null}
        </svg>

        {/* etiqueta de la línea roja: tapada hasta «diez» */}
        <div style={{ position: "absolute", left: RX + 120, top: yPct(10) - 100, width: 520, height: 84 }}>
          <div style={{ position: "absolute", inset: 0, background: ROJO, borderRadius: 16, border: "5px solid #111", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.anton, fontSize: 60, color: "#fff", letterSpacing: 2, scale: String(1 + 0.15 * Math.exp(-(t - tDiez - 0.25) * 8) * (t > tDiez + 0.25 ? 1 : 0)) }}>
            CORRECCIÓN · −10 %
          </div>
          {destapa < 1 ? (
            <div style={{ position: "absolute", inset: -10, background: "#1F2937", borderRadius: 12, border: `6px dashed ${ROJO}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.anton, fontSize: 66, color: ROJO, translate: `${destapa * 700}px ${-destapa * 120}px`, rotate: `${-3 + destapa * 25}deg` }}>
              <span style={{ opacity: t < tCor ? parpadeo : 1 }}>−10 % = ???</span>
            </div>
          ) : null}
        </div>
        {/* etiqueta −20 % */}
        {k20 > 0 ? (
          <div style={{ position: "absolute", left: 560, top: yPct(20) - 66, scale: String(k20), transformOrigin: "0 100%", background: "#7F1D1D", border: "5px solid #111", borderRadius: 14, padding: "0 16px", fontFamily: F.anton, fontSize: 42, color: "#fff" }}>
            BAJISTA · −20 %
          </div>
        ) : null}
        <Oso x={460} y={yPct(20) - 4} k={kOso * 0.7} t={t} />

        {/* la bolita del S&P 500 */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          {t > tJue && t < tCayo + 0.6 ? <line x1={bx} y1={yPct(7) - 70} x2={bx} y2={by} stroke={ROJO} strokeWidth={6} strokeDasharray="10 10" opacity={0.6} /> : null}
          <g transform={`translate(${bx} ${by})`}>
            <circle r={70} fill={ROJO} stroke="#111" strokeWidth={7} />
            <circle r={56} fill="none" stroke="#7F1D1D" strokeWidth={4} />
            <text y={-4} textAnchor="middle" fontFamily={F.anton} fontSize={34} fill="#fff">S&amp;P</text>
            <text y={34} textAnchor="middle" fontFamily={F.anton} fontSize={34} fill="#fff">500</text>
          </g>
        </svg>
        {/* globito −2,9 % junto a la bolita */}
        {t > tCayo + 0.3 && t < tCor ? (
          <div style={{ position: "absolute", left: RX + 110, top: yPct(10) - 220, scale: String(entrada(t, tCayo + 0.3, 0.25)), rotate: "-5deg", background: "#fff", border: "6px solid #111", borderRadius: 20, padding: "4px 22px", fontFamily: F.anton, fontSize: 64, color: ROJO }}>
            −2,9 % EN UN DÍA
          </div>
        ) : null}

        {/* Leo */}
        {kLeo > 0 ? (
          <Leo x={interpolate(kLeo, [0, 1], [1300, 800])} y={yPct(20) - 72} escala={0.8} gesto={gLeo} habla={habla("quiebra") || habla("normal")} suda={t < tCor} boca={boca} t={t} />
        ) : null}
        {/* bocadillo de Leo */}
        {t >= tQui && t < tCor ? (
          <div style={{ position: "absolute", left: 360, top: yPct(10) + 30, scale: String(entrada(t, tQui + 0.1, 0.25)), rotate: "-4deg", background: "#fff", border: "6px solid #111", borderRadius: 26, padding: "4px 24px", fontFamily: F.anton, fontSize: t > tApoc ? 54 : 66, color: "#111" }}>
            {t > tApoc ? "¿EL APOCALIPSIS?" : "¿¡QUIEBRA!?"}
          </div>
        ) : null}
      </div>

      {/* calendario que pasa hojas solo (cuanto) y años 1954 → 2024 con banderitas (promedio) */}
      {kCal > 0 ? (
        <div style={{ position: "absolute", inset: 0, opacity: kCal }}>
          <div style={{ position: "absolute", inset: 0, background: "rgba(5,8,14,0.86)" }} />
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <g transform={`translate(540 ${820}) scale(${0.6 + 0.4 * kCal})`}>
              <rect x={-230} y={-240} width={460} height={430} rx={22} fill="#fff" stroke="#111" strokeWidth={8} />
              <rect x={-230} y={-240} width={460} height={110} rx={22} fill={ROJO} stroke="#111" strokeWidth={8} />
              {[-140, 140].map((rx) => (
                <rect key={rx} x={rx - 12} y={-270} width={24} height={60} rx={10} fill="#374151" />
              ))}
              <text y={-162} textAnchor="middle" fontFamily={F.anton} fontSize={74} fill="#fff">
                {t < tProm ? MESES[Math.floor(hojas) % 12] : "AÑO"}
              </text>
              <text y={110} textAnchor="middle" fontFamily={F.anton} fontSize={t < tProm ? 210 : 170} fill="#111" style={{ fontVariantNumeric: "tabular-nums" }}>
                {t < tProm ? String((Math.floor(hojas * 2.6) % 28) + 1) : String(anio)}
              </text>
              {/* hoja que vuela */}
              {t < tProm && hojas > 0 ? (
                <path d={`M-230 -130 L230 -130 L230 ${-130 + 320 * (1 - (hojas % 1))} L-230 ${-130 + 320 * (1 - (hojas % 1)) + 40} Z`} fill="#F1F5F9" stroke="#111" strokeWidth={4} />
              ) : null}
            </g>
            {/* línea de tiempo 1954–2024 con una banderita roja por caída (promedio: ~1 cada 18 meses) */}
            {t >= tProm ? (
              <g>
                <line x1={110} y1={1100} x2={970} y2={1100} stroke="#E5E7EB" strokeWidth={6} />
                <text x={110} y={1150} fontFamily={F.anton} fontSize={36} fill={GRAF.etiqueta}>1954</text>
                <text x={970} y={1150} textAnchor="end" fontFamily={F.anton} fontSize={36} fill={GRAF.etiqueta}>2024</text>
                <line x1={110} y1={1100} x2={110 + 860 * progAnio} y2={1100} stroke={ROJO} strokeWidth={6} />
                {Array.from({ length: nBanderas }, (_, i) => {
                  const fx = 110 + (860 * (i + 0.5)) / 47;
                  const alto = i % 2 ? 54 : 74;
                  return (
                    <g key={i}>
                      <line x1={fx} y1={1100} x2={fx} y2={1100 - alto} stroke="#E5E7EB" strokeWidth={3} />
                      <path d={`M${fx} ${1100 - alto} l 20 7 l -20 7 Z`} fill={ROJO} />
                    </g>
                  );
                })}
              </g>
            ) : null}
          </svg>
          {k18 > 0 ? (
            <div style={{ position: "absolute", left: 90, right: 120, top: 1180, textAlign: "center", scale: String(0.7 + 0.3 * k18 + 0.12 * Math.exp(-(t - tAnio - 0.25) * 8) * (t > tAnio + 0.25 ? 1 : 0)), opacity: k18 }}>
              <div style={{ display: "inline-block", background: AMARILLO, color: "#111", fontFamily: F.anton, fontSize: 78, padding: "2px 28px", borderRadius: 18, border: "6px solid #111", rotate: "-2deg" }}>≈ 1 CADA 18 MESES</div>
            </div>
          ) : null}
          {t >= tProm ? (
            <div style={{ position: "absolute", left: 90, right: 120, top: 1300, textAlign: "center", fontFamily: F.roboto, fontWeight: 500, fontSize: 26, color: "rgba(255,255,255,0.9)" }}>
              Caídas de 10 % o más del S&amp;P 500 · Capital Group, 1954–2024 · El pasado no garantiza nada
            </div>
          ) : null}
        </div>
      ) : null}

      {/* HUD (protagonista, arriba todo el vídeo) */}
      <div style={{ position: "absolute", top: 225, left: 90, right: 120 }}>
        <div style={{ background: "#0B1220", border: `8px solid ${hud.color}`, borderRadius: 32, padding: "14px 20px 18px", textAlign: "center", scale: String(1 + 0.1 * golpe), boxShadow: `0 0 ${30 + 40 * golpe}px ${hud.color}88, 0 14px 30px rgba(0,0,0,0.4)` }}>
          <div style={{ fontFamily: F.inter, fontWeight: 900, fontSize: 38, color: "#F8FAFC", letterSpacing: 2 }}>{hud.arriba}</div>
          <div style={{ fontFamily: F.anton, fontSize: 170, lineHeight: 1.05, color: hud.color, fontVariantNumeric: "tabular-nums" }}>−{coma(hudVal)} %</div>
          <div style={{ fontFamily: F.inter, fontWeight: 900, fontSize: 40, color: hud.color, letterSpacing: 1 }}>{hud.abajo}</div>
        </div>
      </div>
      {/* la pregunta que queda abierta */}
      {kPreg * (1 - kCal) > 0.01 ? (
        <div style={{ position: "absolute", top: 585, right: 130, scale: String(kPreg * (1 - kCal)), rotate: "5deg", background: AMARILLO, border: "6px solid #111", borderRadius: 16, padding: "0 22px", fontFamily: F.anton, fontSize: 56, color: "#111" }}>
          ¿CADA CUÁNTO?
        </div>
      ) : null}

      {t >= tCayo + 0.35 && t < tCayo + 1.1 ? <Chispas en={tCayo + 0.35} x={RX} y={yPct(10)} color={ROJO} n={24} /> : null}
      {t >= tDiez + 0.25 && t < tDiez + 1 ? <Chispas en={tDiez + 0.25} x={RX + 380} y={yPct(10) - 60} color={ROJO} n={20} /> : null}
      {t >= tAnio + 0.25 && t < tAnio + 1 ? <Chispas en={tAnio + 0.25} x={540} y={1230} color={AMARILLO} n={24} /> : null}
      {t > tNor && t < tNegro ? <Aviso y={570} caja texto="Contenido informativo, no es asesoramiento financiero." /> : null}

      {/* sonido */}
      <Sfx s="impacto" volumen={0.45} en={0.02} />
      <Sfx s="riser" volumen={0.2} en={tAsusta - 0.4} />
      <Sfx s="whoosh" volumen={0.35} en={tJue} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Sfx key={i} s="tick" volumen={0.35} en={tCayo + i * 0.07} />
      ))}
      <Sfx s="impacto" volumen={0.5} en={tCayo + 0.35} />
      <Sfx s="pop" volumen={0.4} en={tQui - 0.1} />
      <Sfx s="swoosh" volumen={0.35} en={tDiez - 0.1} />
      <SfxX s="sfx/sello.mp3" volumen={0.45} en={tDiez + 0.25} />
      <Sfx s="pop" volumen={0.35} en={tVeinte} />
      <Sfx s="whoosh" volumen={0.3} en={tCua + 0.9} />
      <SfxX s="sfx/papel.mp3" volumen={0.35} en={tCuanto} />
      <SfxX s="sfx/tictac.mp3" volumen={0.3} en={tProm} dur={Math.max(1, tAnio - tProm + 0.2)} />
      <Sfx s="ding" volumen={0.35} en={tAnio + 0.25} />
      <Sfx s="click" volumen={0.4} en={tNormal - 0.25} />
      <Sfx s="impacto" volumen={0.4} en={tNegro} />
    </div>
  );
};

/** Corte en seco a negro por ENCIMA de los subtítulos. */
const Negro: React.FC<{ inicios: Inicios }> = ({ inicios }) => {
  const t = useSeg();
  const fin = (inicios.remate.escena + inicios.remate.dur) / 30;
  return t >= fin - 0.35 ? <div style={{ position: "absolute", inset: 0, background: "#000" }} /> : null;
};

const ESCENAS: DefEscena[] = ["hook", "jueves", "quiebra", "correccion", "cuanto", "promedio", "normal", "remate"].map((id) => ({
  id,
  render: () => null,
}));

export const W5023: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5023}
      pista="long-day.mp3"
      nivelMusica={0.8}
      subtitulos="caja"
      subY={440}
      fondoFijo={({ inicios }) => <Regla inicios={inicios} voz={voz} />}
      capa={({ inicios }) => <Negro inicios={inicios} />}
    />
  ) : null;
