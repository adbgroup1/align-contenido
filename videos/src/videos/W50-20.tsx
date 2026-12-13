import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, Cara, clamp, en, entrada, F, useSeg } from "../estilos";
import type { Gesto } from "../estilos/objetos";

// W50-20 · «La Calcu sacó la cuenta del salario mínimo 2027» · EXPRÉS (caduca 12 dic) · Reel · ESTILO objetos
// (la Calcu = calculadora con lentes y corbata; el Godín = taza de café con gafete) + contador HUD protagonista
// arriba todo el vídeo, que cambia de unidad (DÍA → HORA → MINUTO → [CENSURADO] → QUINCENA) y de color
// (RADAR #5 + #7). CIERRE remate: la cifra rueda cuesta abajo por la colina «ENERO» y corte a negro. Sin CTA.
// Cifras: Conasami (7 dic 2026): $315.04 → $348.12 diarios (+10.5 %). Derivadas: 33.08/día, 4.13/h (8 h),
// 0.069/min, 496.20/quincena.

export const EXTRA_W5020: Record<string, number> = { hook: 0, dia: 0, hora: 0, aguacate: 0, minuto: 0.05, segundo: 0.1, quincena: 0.1, remate: 1.3 };

const SfxX: React.FC<{ s: string; en?: number; volumen?: number }> = ({ s, en: e = 0, volumen = 0.4 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(e * fps))} layout="none" durationInFrames={Math.round(2.5 * fps)}>
      <Audio src={staticFile(s)} volume={volumen} />
    </Sequence>
  );
};

const VERDE = "#22C55E";
const AMARILLO = "#FACC15";
const NARANJA = "#FB923C";
const MESA_Y = 1390;

/* ---------- La Calcu ---------- */
export const Calcu: React.FC<{ x: number; y: number; escala?: number; gesto?: Gesto; habla?: boolean; pantalla: string; teclea?: boolean; t: number }> = ({ x, y, escala = 1, gesto = "neutral", habla, pantalla, teclea, t }) => (
  <svg width={320} height={440} viewBox="0 0 320 440" style={{ position: "absolute", left: x - 160 * escala, top: y - 440 * escala, width: 320 * escala, height: 440 * escala, overflow: "visible", filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.35))" }}>
    <rect x={10} y={10} width={300} height={430} rx={40} fill="#9CA3AF" stroke="#111" strokeWidth={8} />
    <rect x={22} y={22} width={276} height={60} rx={24} fill="#D1D5DB" opacity={0.6} />
    {/* pantalla */}
    <rect x={36} y={36} width={248} height={84} rx={12} fill="#A7C4A0" stroke="#111" strokeWidth={6} />
    <text x={270} y={100} textAnchor="end" fontFamily="'Courier New', monospace" fontWeight={900} fontSize={pantalla.length > 9 ? 34 : 46} fill="#1F2937">
      {pantalla}
    </text>
    {/* cara */}
    <Cara x={160} y={185} escala={0.78} gesto={gesto} habla={habla} semilla={2} />
    {/* lentes redondos */}
    <circle cx={130} cy={185} r={28} fill="none" stroke="#111" strokeWidth={6} />
    <circle cx={190} cy={185} r={28} fill="none" stroke="#111" strokeWidth={6} />
    <line x1={158} y1={185} x2={162} y2={185} stroke="#111" strokeWidth={6} />
    {/* corbata */}
    <path d="M148 258 L172 258 L166 272 L178 330 L160 350 L142 330 L154 272 Z" fill="#DC2626" stroke="#111" strokeWidth={5} />
    {/* teclado */}
    {Array.from({ length: 3 }, (_, r) =>
      Array.from({ length: 4 }, (_, c) => {
        const i = r * 4 + c;
        const on = teclea && Math.floor(t * 12 + i * 7) % 11 === 0;
        const xk = c < 2 ? 34 + c * 56 : 210 + (c - 2) * 56;
        return <rect key={i} x={xk} y={290 + r * 46} width={44} height={36} rx={8} fill={on ? AMARILLO : c === 3 && r === 2 ? NARANJA : "#F3F4F6"} stroke="#111" strokeWidth={4} />;
      }),
    )}
  </svg>
);

/* ---------- El Godín (taza de café con gafete) ---------- */
export const Godin: React.FC<{ x: number; y: number; escala?: number; gesto?: Gesto; habla?: boolean; dormido?: boolean; t: number }> = ({ x, y, escala = 1, gesto = "neutral", habla, dormido, t }) => (
  <svg width={300} height={340} viewBox="0 0 300 340" style={{ position: "absolute", left: x - 150 * escala, top: y - 340 * escala, width: 300 * escala, height: 340 * escala, overflow: "visible", filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.35))" }}>
    {/* vapor */}
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${90 + i * 50} 40 q ${12 * Math.sin(t * 3 + i)} -20 0 -40 q ${-12 * Math.sin(t * 3 + i)} -20 0 -40`} stroke="#CBD5E1" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
    ))}
    {/* asa */}
    <path d="M250 110 q 70 10 60 80 q -8 60 -70 60" stroke="#111" strokeWidth={34} fill="none" />
    <path d="M250 110 q 70 10 60 80 q -8 60 -70 60" stroke="#F8FAFC" strokeWidth={20} fill="none" />
    <path d="M30 60 L270 60 L250 320 Q150 345 50 320 Z" fill="#F8FAFC" stroke="#111" strokeWidth={8} />
    <ellipse cx={150} cy={62} rx={120} ry={20} fill="#78350F" stroke="#111" strokeWidth={6} />
    {dormido ? (
      <g>
        <path d="M90 150 q 22 16 44 0 M166 150 q 22 16 44 0" stroke="#111" strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d="M128 205 q 22 10 44 0" stroke="#111" strokeWidth={7} fill="none" strokeLinecap="round" />
        <text x={230 + 6 * Math.sin(t * 3)} y={20 - ((t * 30) % 30)} fontFamily={F.anton} fontSize={44} fill="#64748B">z</text>
        <text x={258} y={-20 - ((t * 30) % 30)} fontFamily={F.anton} fontSize={56} fill="#64748B" opacity={0.7}>Z</text>
      </g>
    ) : (
      <Cara x={150} y={150} escala={0.72} gesto={gesto} habla={habla} semilla={6} />
    )}
    {/* gafete */}
    <line x1={110} y1={225} x2={150} y2={250} stroke="#2563EB" strokeWidth={5} />
    <line x1={190} y1={225} x2={150} y2={250} stroke="#2563EB" strokeWidth={5} />
    <rect x={112} y={248} width={76} height={56} rx={8} fill="#FFFFFF" stroke="#111" strokeWidth={4} />
    <rect x={120} y={256} width={22} height={26} rx={4} fill="#93C5FD" />
    <rect x={148} y={260} width={32} height={6} rx={3} fill="#111" />
    <rect x={148} y={274} width={24} height={6} rx={3} fill="#9CA3AF" />
  </svg>
);

const Aguacate: React.FC<{ x: number; y: number; k: number; t: number }> = ({ x, y, k, t }) =>
  k <= 0.01 ? null : (
    <svg width={200} height={240} viewBox="-100 -120 200 240" style={{ position: "absolute", left: x - 100, top: y - 120, width: 200, height: 240, overflow: "visible", scale: String(k), rotate: `${8 * Math.sin(t * 4)}deg` }}>
      <path d="M0 -105 C 40 -105 55 -50 70 10 C 90 80 50 112 0 112 C -50 112 -90 80 -70 10 C -55 -50 -40 -105 0 -105 Z" fill="#14532D" stroke="#111" strokeWidth={7} />
      <path d="M0 -85 C 30 -85 40 -40 54 12 C 70 70 38 94 0 94 C -38 94 -70 70 -54 12 C -40 -40 -30 -85 0 -85 Z" fill="#BEF264" />
      <circle cx={0} cy={40} r={34} fill="#92400E" stroke="#111" strokeWidth={5} />
      <circle cx={-10} cy={30} r={8} fill="#D97706" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${Math.cos(i * 1.6 + t * 2) * 110} ${Math.sin(i * 1.6 + t * 2) * 110 - 10} l 0 -22 M${Math.cos(i * 1.6 + t * 2) * 110 - 11} ${Math.sin(i * 1.6 + t * 2) * 110 - 21} l 22 0`} stroke="#FDE047" strokeWidth={6} strokeLinecap="round" />
      ))}
    </svg>
  );

/* ---------- La oficina ---------- */
const Oficina: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = (id: string, pre: string, def = 0) => {
    const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => x.t.replace(/[¡¿«…!?:.,]/g, "").toLowerCase().startsWith(pre.toLowerCase()));
    return en(inicios, id, p?.inicio ?? def);
  };
  const ini = (id: string) => en(inicios, id, 0);
  const tSube = w("hook", "sube", 2.4);
  const tCiento = w("hook", "ciento", 4.1);
  const tDia = ini("dia");
  const tTreinta = w("dia", "treinta", 2.7);
  const tAlDia = w("dia", "día", 7.3);
  const tHora = ini("hora");
  const tCuatro = w("hora", "cuatro", 2.1);
  const tAgu = ini("aguacate");
  const tAguacate = w("aguacate", "aguacate", 3.1);
  const tMin = ini("minuto");
  const tCasi = w("minuto", "casi", 0.8);
  const tSeg = ini("segundo");
  const tQui = ini("quincena");
  const tCuatroc = w("quincena", "cuatrocientos", 0.9);
  const tDesde = w("quincena", "desde", 3.2);
  const tRem = ini("remate");
  const tCuesta = w("remate", "cuesta", 2.4);
  const dur = (id: string) => voz.escenas.find((e) => e.id === id)!.segundos;
  const fin = (inicios.remate.escena + inicios.remate.dur) / 30;
  const tNegro = fin - 0.4;

  // ---- HUD: estado según el tiempo
  const conteo = interpolate(t, [tSube - 0.1, tCiento + 0.2], [315.04, 348.12], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  type Est = { val: string; uni: string; color: string; tam: number; arriba: string };
  let e: Est;
  if (t < tTreinta) e = { val: `$${conteo.toFixed(2)}`, uni: "AL DÍA", color: t > tSube ? VERDE : "#F8FAFC", tam: 190, arriba: "SALARIO MÍNIMO 2027" };
  else if (t < tCuatro) e = { val: "+$33.08", uni: "/ DÍA", color: VERDE, tam: 190, arriba: "LA CALCU SACÓ LA CUENTA" };
  else if (t < tCasi) e = { val: "+$4.13", uni: "/ HORA", color: AMARILLO, tam: 170, arriba: "JORNADA DE 8 HORAS" };
  else if (t < tSeg + 0.35) e = { val: "+$0.07", uni: "/ MINUTO", color: NARANJA, tam: 140, arriba: "CASI 7 CENTAVOS" };
  else if (t < tCuatroc) e = { val: "+$0.00…", uni: "/ SEGUNDO", color: "#94A3B8", tam: 140, arriba: "MEJOR NO" };
  else e = { val: "+$496", uni: "/ QUINCENA", color: VERDE, tam: 210, arriba: "DESDE EL 1 DE ENERO" };
  const cambios = [tSube, tTreinta, tCuatro, tCasi, tSeg + 0.35, tCuatroc];
  const ultimo = cambios.filter((c) => t >= c).pop() ?? -9;
  const golpe = Math.exp(-(t - ultimo) * 9) * (t >= ultimo ? 1 : 0);
  const hudScale = 1 + 0.12 * golpe;
  const censura = interpolate(t, [tSeg + 0.35, tSeg + 0.5], [0, 1], clamp) * (t < tCuatroc ? 1 : 0);
  // en el remate la cifra se desprende del HUD y rueda por la colina
  const kCae = interpolate(t, [tRem + 0.2, tRem + 0.7], [0, 1], clamp);

  // ---- personajes
  const kCalcu = interpolate(t, [tDia - 0.05, tDia + 0.3], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const rebote = kCalcu < 1 ? 1 + 0.25 * Math.sin(kCalcu * Math.PI) : 1;
  const habla = (id: string) => t >= ini(id) && t < ini(id) + dur(id) - 0.15;
  const gCalcu: Gesto = t < tHora ? "neutral" : t < tAgu ? "malvada" : t < tSeg ? "neutral" : t < tQui ? "sorpresa" : "feliz";
  const dormido = t < tCuatro;
  const gGodin: Gesto = t < tAgu ? "sorpresa" : t < tMin ? "feliz" : t < tSeg ? "triste" : t < tQui ? "sorpresa" : t < tRem ? "neutral" : "triste";
  const salto = t >= tAgu && t < tAgu + 1.2 ? Math.abs(Math.sin((t - tAgu) * 7)) * 90 * (1 - (t - tAgu) / 1.2) : 0;
  const kAgu = interpolate(t, [tAguacate - 0.1, tAguacate + 0.2], [0, 1], clamp) * interpolate(t, [tCasi, tCasi + 0.3, tSeg, tSeg + 0.2], [1, 0.35, 0.35, 0], clamp);
  const kMano = interpolate(t, [tSeg, tSeg + 0.25, tQui - 0.1, tQui + 0.15], [0, 1, 1, 0], clamp);
  const pantalla = t < tTreinta ? "348.12" : t < tCuatro ? "33.08" : t < tCasi ? "4.135" : t < tCuatroc ? "0.0689" : "496.2";
  // calendario: DIC 10 → ENE 1
  const flip = interpolate(t, [tDesde - 0.1, tDesde + 0.3], [0, 1], clamp);
  // colina del remate
  const kColina = interpolate(t, [tRem - 0.1, tRem + 0.35], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const rodar = interpolate(t, [tRem + 0.7, tNegro], [0, 1], { ...clamp, easing: (x) => x * x });
  // sacudida
  const sac = [0.02, tTreinta, tCuatro, tAguacate, tSeg + 0.35, tCuatroc].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 11) : 0), 0);
  const dx = Math.sin(t * 90) * 14 * sac;
  const dy = Math.cos(t * 77) * 10 * sac;

  // posición de la moneda en el remate (de la colina, de arriba-izquierda a abajo-derecha)
  const colX = (u: number) => interpolate(u, [0, 1], [120, 1200]);
  const colY = (x: number) => 820 + (x - 0) * 0.55;
  const mx = colX(rodar);
  const my = interpolate(kCae, [0, 1], [400, colY(120) - 95]) + (rodar > 0 ? colY(mx) - colY(120) : 0);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#DCEAF5" }}>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        {/* pared, ventana con persianas, calendario, escritorio */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <rect width={1080} height={1920} fill="#DCEAF5" />
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x={i * 90} y={0} width={45} height={MESA_Y} fill="#D3E3F0" />
          ))}
          <rect x={90} y={600} width={420} height={260} rx={10} fill="#BAE6FD" stroke="#F8FAFC" strokeWidth={16} />
          {Array.from({ length: 7 }, (_, i) => (
            <rect key={i} x={98} y={610 + i * 36} width={404} height={20} fill="#E2E8F0" opacity={0.95} />
          ))}
          {/* calendario */}
          <g transform="translate(770 600) scale(0.9)">
            <rect x={-10} y={-10} width={200} height={230} rx={10} fill="#111" opacity={0.15} />
            <rect x={0} y={0} width={180} height={210} rx={10} fill="#FFFFFF" stroke="#111" strokeWidth={5} />
            <rect x={0} y={0} width={180} height={58} rx={10} fill={flip > 0.5 ? VERDE : "#DC2626"} stroke="#111" strokeWidth={5} />
            <text x={90} y={44} textAnchor="middle" fontFamily={F.anton} fontSize={40} fill="#FFFFFF">{flip > 0.5 ? "ENE" : "DIC"}</text>
            <text x={90} y={168} textAnchor="middle" fontFamily={F.anton} fontSize={110} fill="#111">{flip > 0.5 ? "1" : "10"}</text>
            {flip > 0 && flip < 1 ? <path d={`M0 58 L180 58 L180 ${58 + 152 * (1 - flip)} L0 ${58 + 152 * (1 - flip) + 30} Z`} fill="#F1F5F9" stroke="#111" strokeWidth={4} /> : null}
          </g>
          {/* escritorio */}
          <rect x={-20} y={MESA_Y} width={1120} height={40} fill="#A16207" />
          <rect x={-20} y={MESA_Y + 40} width={1120} height={700} fill="#713F12" />
          <rect x={-20} y={MESA_Y + 40} width={1120} height={14} fill="#000" opacity={0.25} />
        </svg>

        <Godin x={760} y={MESA_Y + 8 - salto} escala={1.45} gesto={gGodin} habla={habla("aguacate") || habla("segundo") || habla("remate")} dormido={dormido} t={t} />
        <Aguacate x={640} y={820 - salto * 0.4} k={kAgu} t={t} />
        {kCalcu > 0 ? <Calcu x={300} y={MESA_Y + 8} escala={1.5 * kCalcu * rebote} gesto={gCalcu} habla={habla("dia") || habla("hora") || habla("minuto") || habla("quincena")} pantalla={pantalla} teclea={habla("dia") || habla("hora") || habla("minuto") || habla("quincena")} t={t} /> : null}
        {/* mano del Godín tapando la pantalla de la Calcu */}
        {kMano > 0 ? (
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            {(() => {
              const hx = interpolate(kMano, [0, 1], [640, 300]);
              const hy = interpolate(kMano, [0, 1], [1180, 855]);
              return (
                <g>
                  <path d={`M640 1180 Q ${(700 + hx) / 2} ${hy - 80} ${hx} ${hy}`} stroke="#111" strokeWidth={30} fill="none" strokeLinecap="round" />
                  <path d={`M640 1180 Q ${(700 + hx) / 2} ${hy - 80} ${hx} ${hy}`} stroke="#F8FAFC" strokeWidth={18} fill="none" strokeLinecap="round" />
                  <g transform={`translate(${hx} ${hy})`}>
                    <rect x={-150} y={-60} width={300} height={120} rx={60} fill="#F8FAFC" stroke="#111" strokeWidth={7} />
                    {[-90, -30, 30, 90].map((fx) => (
                      <line key={fx} x1={fx} y1={-40} x2={fx} y2={40} stroke="#CBD5E1" strokeWidth={5} />
                    ))}
                  </g>
                </g>
              );
            })()}
          </svg>
        ) : null}
        {t >= tAguacate && t < tAguacate + 0.8 ? <Chispas en={tAguacate} x={640} y={820} color="#BEF264" n={20} /> : null}

        {/* colina ENERO (remate) */}
        {kColina > 0 ? (
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <g transform={`translate(0 ${900 * (1 - kColina)})`}>
              <rect width={1080} height={1920} fill="#FDE68A" opacity={0.92} />
              <path d={`M-20 ${colY(-20)} L1100 ${colY(1100)} L1100 1920 L-20 1920 Z`} fill="#92400E" stroke="#111" strokeWidth={8} />
              <path d={`M-20 ${colY(-20) + 40} L1100 ${colY(1100) + 40}`} stroke="#B45309" strokeWidth={10} strokeDasharray="30 26" />
              {/* letrero */}
              <g transform={`translate(330 ${colY(330) - 150})`}>
                <rect x={-8} y={0} width={16} height={160} fill="#451A03" />
                <rect x={-120} y={-80} width={240} height={96} rx={10} fill="#FFFFFF" stroke="#111" strokeWidth={6} />
                <text x={0} y={-12} textAnchor="middle" fontFamily={F.anton} fontSize={70} fill="#DC2626">ENERO</text>
              </g>
              <g transform="translate(860 1700)">
                <text x={0} y={0} textAnchor="middle" fontFamily={F.anton} fontSize={60} fill="#FDE68A" opacity={0.9}>↘ CUESTA</text>
              </g>
            </g>
          </svg>
        ) : null}
        {/* la cifra que cae y rueda */}
        {kCae > 0 ? (
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <g transform={`translate(${mx} ${my}) rotate(${rodar * 900})`}>
              <circle r={95} fill={VERDE} stroke="#111" strokeWidth={8} />
              <circle r={74} fill="none" stroke="#14532D" strokeWidth={5} />
              <text y={22} textAnchor="middle" fontFamily={F.anton} fontSize={68} fill="#FFFFFF">$496</text>
            </g>
          </svg>
        ) : null}
      </div>

      {/* HUD (protagonista, arriba todo el vídeo) */}
      <div style={{ position: "absolute", top: 230, left: 90, right: 120, display: "flex", justifyContent: "center", opacity: t > tRem + 0.2 ? 0.0 : 1 }}>
        <div style={{ position: "relative", width: "100%", background: "#0B1220", border: `8px solid ${e.color}`, borderRadius: 34, padding: "18px 20px 22px", textAlign: "center", scale: String(hudScale), boxShadow: `0 0 ${30 + 40 * golpe}px ${e.color}88, 0 14px 30px rgba(0,0,0,0.4)` }}>
          <div style={{ fontFamily: F.inter, fontWeight: 900, fontSize: 40, color: "#F8FAFC", letterSpacing: 2 }}>
            {e.arriba}
            {t < tTreinta ? <span style={{ marginLeft: 16, background: VERDE, color: "#052E16", padding: "2px 14px", borderRadius: 12 }}>+10.5 %</span> : null}
          </div>
          <div style={{ fontFamily: F.anton, fontSize: e.tam, lineHeight: 1.05, color: e.color, fontVariantNumeric: "tabular-nums" }}>{e.val}</div>
          <div style={{ fontFamily: F.inter, fontWeight: 900, fontSize: 56, color: e.color, letterSpacing: 4 }}>{e.uni}</div>
          {censura > 0 ? (
            <div style={{ position: "absolute", left: 30, right: 30, top: "38%", height: 130, background: "#000", rotate: "-4deg", scale: String(0.6 + 0.4 * censura), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.anton, fontSize: 96, color: "#EF4444", letterSpacing: 6, border: "6px solid #EF4444" }}>
              CENSURADO
            </div>
          ) : null}
        </div>
      </div>
      {/* frase del Godín */}
      {t >= tAgu + 0.3 && t < tAguacate + 0.1 ? (
        <div style={{ position: "absolute", top: 640, left: 400, right: 330, display: "flex", justifyContent: "center" }}>
          <div style={{ scale: String(entrada(t, tAgu + 0.3, 0.25)), background: "#FFFFFF", color: "#111", fontFamily: F.anton, fontSize: 84, padding: "6px 26px", borderRadius: 26, border: "6px solid #111", rotate: "4deg" }}>¡¿POR HORA?!</div>
        </div>
      ) : null}
      {t >= tSube && t < tSube + 0.8 ? <Chispas en={tSube + 0.6} x={540} y={420} color={VERDE} n={26} /> : null}
      {t >= tCuatroc && t < tCuatroc + 0.8 ? <Chispas en={tCuatroc} x={540} y={420} color={VERDE} n={30} /> : null}
      {t > tRem + 0.3 && t < tNegro ? <Aviso y={250} caja texto="Contenido informativo, no es asesoramiento financiero." /> : null}
      {/* corte en seco a negro */}
      {t >= tNegro ? <div style={{ position: "absolute", inset: 0, background: "#000" }} /> : null}

      {/* sonido */}
      <Sfx s="impacto" volumen={0.45} en={0.02} />
      <Sfx s="riser" volumen={0.25} en={tSube - 0.3} />
      <Sfx s="ding" volumen={0.35} en={tCiento + 0.2} />
      <Sfx s="pop" volumen={0.4} en={tDia} />
      <SfxX s="sfx/caja-registradora.mp3" volumen={0.4} en={tTreinta} />
      <Sfx s="ding" volumen={0.3} en={tAlDia} />
      <SfxX s="sfx/caja-registradora.mp3" volumen={0.4} en={tCuatro} />
      <Sfx s="pop" volumen={0.4} en={tAguacate} />
      <Sfx s="swoosh" volumen={0.3} en={tCasi} />
      <SfxX s="sfx/sello.mp3" volumen={0.45} en={tSeg + 0.35} />
      <SfxX s="sfx/caja-registradora.mp3" volumen={0.45} en={tCuatroc} />
      <SfxX s="sfx/papel.mp3" volumen={0.4} en={tDesde - 0.1} />
      <Sfx s="whoosh" volumen={0.4} en={tRem + 0.2} />
      <Sfx s="swoosh" volumen={0.35} en={tCuesta} />
      <Sfx s="impacto" volumen={0.4} en={tNegro} />
    </div>
  );
};

/** Corte en seco a negro por ENCIMA de los subtítulos (el remate termina limpio). */
const Negro: React.FC<{ inicios: Inicios }> = ({ inicios }) => {
  const t = useSeg();
  const fin = (inicios.remate.escena + inicios.remate.dur) / 30;
  return t >= fin - 0.4 ? <div style={{ position: "absolute", inset: 0, background: "#000" }} /> : null;
};

const ESCENAS: DefEscena[] = ["hook", "dia", "hora", "aguacate", "minuto", "segundo", "quincena", "remate"].map((id) => ({
  id,
  render: () => null,
}));

export const W5020: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5020}
      pista="sunlight.mp3"
      nivelMusica={0.8}
      subtitulos="caja"
      subY={440}
      fondoFijo={({ inicios }) => <Oficina inicios={inicios} voz={voz} />}
      capa={({ inicios }) => <Negro inicios={inicios} />}
    />
  ) : null;
