import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, Cara, clamp, en, entrada, F, useSeg } from "../estilos";
import type { Gesto } from "../estilos/objetos";

// W50-21 · «Alguien en Washington apretó un botón (y te llegó a ti)» · EXPRÉS (caduca 14 dic) · Reel · ESTILO objetos
// Efecto dominó en plano continuo: botón rojo FED → fila de fichas → ficha-dólar con bíceps → ficha-moneda que se
// tambalea → la sala de Tito (taza azul con ojeras y celular) con su etiqueta flotante «TU DÓLAR: ¿?» → «MÁS CARO».
// HUD arriba que cambia (tasa y tipo de cambio, RADAR #4) y ventanita «MIENTRAS TANTO, EN TU SALA» (bucle abierto
// visible, Tito antes del s. 12). CIERRE remate: Tito cae como ficha, «clac», corte a negro. Sin CTA.
// Cifras: Fed 4,00–4,25 % (9 dic 2026, +0,25); FIX Banxico 19,8703 MXN por dólar (10 dic 2026).

export const EXTRA_W5021: Record<string, number> = { boton: -0.2, tasa: -0.2, dolar: -0.2, peso: -0.15, yaqui: -0.15, fichas: -0.2, parar: -0.1, remate: 0.8 };

const SfxX: React.FC<{ s: string; en?: number; volumen?: number }> = ({ s, en: e = 0, volumen = 0.4 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(e * fps))} layout="none" durationInFrames={Math.round(2 * fps)}>
      <Audio src={staticFile(s)} volume={volumen} />
    </Sequence>
  );
};

const ROJO = "#EF4444";
const VERDE = "#22C55E";
const AMARILLO = "#FACC15";
const PISO = 1380;
const PASO = 140;

type Tipo = "normal" | "billete" | "moneda" | "avion" | "celular" | "carrito" | "gigante";
type Ficha = { x: number; tipo: Tipo; tf: number; w: number; h: number; max: number };

/* ---------- Tito: taza azul con ojeras y celular ---------- */
const Tito: React.FC<{ gesto: Gesto; habla: boolean; t: number; mano: number }> = ({ gesto, habla, t, mano }) => (
  <svg width={300} height={360} viewBox="0 0 300 360" style={{ overflow: "visible", width: 300, height: 360 }}>
    {[0, 1].map((i) => (
      <path key={i} d={`M${110 + i * 60} 50 q ${10 * Math.sin(t * 3 + i)} -18 0 -36 q ${-10 * Math.sin(t * 3 + i)} -18 0 -36`} stroke="#CBD5E1" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
    ))}
    <path d="M250 120 q 70 10 60 80 q -8 60 -70 60" stroke="#111" strokeWidth={34} fill="none" />
    <path d="M250 120 q 70 10 60 80 q -8 60 -70 60" stroke="#3B82F6" strokeWidth={20} fill="none" />
    <path d="M30 70 L270 70 L250 340 Q150 365 50 340 Z" fill="#3B82F6" stroke="#111" strokeWidth={8} />
    <path d="M40 120 L262 120" stroke="#1D4ED8" strokeWidth={10} opacity={0.5} />
    <ellipse cx={150} cy={72} rx={120} ry={20} fill="#451A03" stroke="#111" strokeWidth={6} />
    <Cara x={150} y={175} escala={0.72} gesto={gesto} habla={habla} semilla={4} />
    {/* ojeras */}
    <path d="M100 208 q 23 12 46 0 M154 208 q 23 12 46 0" stroke="#1E3A8A" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
    {/* brazo y celular (o mano que frena) */}
    {mano < 0.5 ? (
      <g>
        <path d="M60 250 Q 20 280 60 300" stroke="#111" strokeWidth={22} fill="none" strokeLinecap="round" />
        <path d="M60 250 Q 20 280 60 300" stroke="#3B82F6" strokeWidth={12} fill="none" strokeLinecap="round" />
        <rect x={50} y={270} width={56} height={90} rx={10} fill="#111" />
        <rect x={56} y={278} width={44} height={70} rx={6} fill={Math.floor(t * 2) % 2 ? "#60A5FA" : "#93C5FD"} />
      </g>
    ) : (
      <g>
        <path d="M40 240 L -60 200" stroke="#111" strokeWidth={24} strokeLinecap="round" />
        <path d="M40 240 L -60 200" stroke="#3B82F6" strokeWidth={14} strokeLinecap="round" />
        <circle cx={-72} cy={196} r={30} fill="#F8FAFC" stroke="#111" strokeWidth={6} />
      </g>
    )}
  </svg>
);

/* ---------- Iconos de las fichas (sin marcas) ---------- */
const Icono: React.FC<{ tipo: Tipo; w: number; h: number; k: number }> = ({ tipo, w, h, k }) => {
  const cx = w / 2;
  const cy = h * 0.3;
  if (tipo === "avion")
    return <path transform={`translate(${cx} ${cy}) scale(1.4)`} d="M-30 4 L30 -4 L34 0 L30 4 L-30 -4 Z M-4 -2 L8 -26 L14 -26 L8 -2 Z M-4 2 L8 26 L14 26 L8 2 Z M-28 0 L-34 -12 L-30 -12 L-22 0 Z" fill="#0EA5E9" stroke="#111" strokeWidth={3} />;
  if (tipo === "celular")
    return (
      <g transform={`translate(${cx - 22} ${cy - 38})`}>
        <rect width={44} height={76} rx={8} fill="#111" />
        <rect x={5} y={7} width={34} height={58} rx={4} fill="#A78BFA" />
      </g>
    );
  if (tipo === "carrito")
    return (
      <g transform={`translate(${cx - 34} ${cy - 30})`} stroke="#111" strokeWidth={5} fill="none" strokeLinejoin="round">
        <path d="M0 4 L12 4 L22 44 L62 44 L70 16 L16 16" />
        <circle cx={28} cy={56} r={6} fill="#111" />
        <circle cx={56} cy={56} r={6} fill="#111" />
      </g>
    );
  if (tipo === "moneda")
    return (
      <g transform={`translate(${cx} ${cy})`}>
        <circle r={40} fill={AMARILLO} stroke="#111" strokeWidth={5} />
        <text y={20} textAnchor="middle" fontFamily={F.anton} fontSize={56} fill="#111">$</text>
      </g>
    );
  if (tipo === "billete")
    return (
      <g transform={`translate(${cx} ${h * 0.42}) scale(${k})`}>
        <circle r={36} fill="#14532D" stroke="#111" strokeWidth={4} />
        <text y={20} textAnchor="middle" fontFamily={F.anton} fontSize={56} fill="#BBF7D0">$</text>
      </g>
    );
  return null;
};

/** Una ficha que cae hacia la derecha girando sobre su esquina inferior derecha. */
const FichaSvg: React.FC<{ f: Ficha; t: number; cam: number; tamb?: number; inflar?: number }> = ({ f, t, cam, tamb = 0, inflar = 0 }) => {
  const a = interpolate(t, [f.tf, f.tf + 0.28], [0, f.max], { ...clamp, easing: (x) => x * x });
  const w = f.w * (1 + 0.25 * inflar);
  const h = f.h * (1 + 0.15 * inflar);
  const x = f.x - cam + 540;
  if (x < -400 || x > 1500) return null;
  const color = f.tipo === "billete" ? "#4ADE80" : f.tipo === "gigante" ? "#F8FAFC" : "#F8FAFC";
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", left: x - w, top: PISO - h, width: w, height: h, overflow: "visible", transformOrigin: "100% 100%", rotate: `${a + tamb}deg`, filter: "drop-shadow(0 12px 14px rgba(0,0,0,0.3))" }}>
      <rect x={3} y={3} width={w - 6} height={h - 6} rx={16} fill={color} stroke="#111" strokeWidth={7} />
      {f.tipo === "normal" || f.tipo === "gigante" ? (
        <g fill="#111">
          <line x1={10} y1={h / 2} x2={w - 10} y2={h / 2} stroke="#111" strokeWidth={6} />
          {[0.22, 0.32].map((p, i) => <circle key={i} cx={w * (i ? 0.68 : 0.32)} cy={h * p} r={w * 0.09} />)}
          {[0.68, 0.78].map((p, i) => <circle key={i} cx={w * (i ? 0.32 : 0.68)} cy={h * p} r={w * 0.09} />)}
        </g>
      ) : (
        <Icono tipo={f.tipo} w={w} h={h} k={1 + inflar * 0.4} />
      )}
      {f.tipo === "billete" && inflar > 0.05 ? (
        // bíceps
        <g stroke="#111" strokeWidth={6} fill="#4ADE80">
          <path d={`M${w - 8} ${h * 0.62} q ${50 * inflar} -10 ${60 * inflar} -60 q 20 -10 24 10 q -6 20 -30 24`} />
          <path d={`M8 ${h * 0.62} q ${-50 * inflar} -10 ${-60 * inflar} -60 q -20 -10 -24 10 q 6 20 30 24`} />
        </g>
      ) : null}
    </svg>
  );
};

const Escena: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = (id: string, pre: string, def = 0) => {
    const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => x.t.replace(/[¡¿«…!?:.,]/g, "").toLowerCase().startsWith(pre.toLowerCase()));
    return en(inicios, id, p?.inicio ?? def);
  };
  const ini = (id: string) => en(inicios, id, 0);
  const dur = (id: string) => voz.escenas.find((e) => e.id === id)!.segundos;
  const tTasa = ini("tasa");
  const tSubio = w("tasa", "subió", 2.2);
  const tDolar = ini("dolar");
  const tFuerte = w("dolar", "fuerte", 2.6);
  const tPeso = ini("peso");
  const tVeinte = w("peso", "veinte", 2.4);
  const tYaqui = ini("yaqui");
  const tFichas = ini("fichas");
  const tViaje = w("fichas", "viaje", 0.2);
  const tImport = w("fichas", "importado", 1.0);
  const tDolares = w("fichas", "dólares", 3.6);
  const tSonFichas = w("fichas", "fichas", 5.2);
  const tParar = ini("parar");
  const tRem = ini("remate");
  const tUltima = w("remate", "última", 1.3);
  const fin = (inicios.remate.escena + inicios.remate.dur) / 30;
  const tCae = tUltima + 0.25;
  const tNegro = Math.min(fin - 0.35, tCae + 0.9);

  // ---- la fila de fichas (posiciones del mundo y tiempo de caída)
  const fichas: Ficha[] = [];
  const tramo = (x0: number, x1: number, t0: number, t1: number) => {
    const n = Math.max(1, Math.round((x1 - x0) / PASO));
    for (let i = 0; i <= n; i++) fichas.push({ x: x0 + i * PASO, tipo: "normal", tf: t0 + ((t1 - t0) * i) / n, w: 60, h: 230, max: 38 });
  };
  tramo(600, 1780, 0.12, tFuerte - 0.3);
  fichas.push({ x: 1990, tipo: "billete", tf: tFuerte + 0.15, w: 120, h: 300, max: 35 });
  tramo(2140, 2840, tFuerte + 0.35, tVeinte - 0.1);
  fichas.push({ x: 3020, tipo: "moneda", tf: tPeso + dur("peso") - 0.1, w: 110, h: 250, max: 36 });
  tramo(3160, 3560, tPeso + dur("peso") + 0.1, tYaqui + 1.0);
  fichas.push({ x: 3700, tipo: "avion", tf: tViaje + 0.1, w: 110, h: 250, max: 36 });
  fichas.push({ x: 3820, tipo: "celular", tf: tImport + 0.1, w: 110, h: 250, max: 36 });
  fichas.push({ x: 3940, tipo: "carrito", tf: tDolares + 0.1, w: 110, h: 250, max: 34 });
  const gigante: Ficha = { x: 4110, tipo: "gigante", tf: tCae - 0.2, w: 150, h: 470, max: 22 };
  // la gigante se inclina poco a poco en «parar» (la frena Tito) y empuja en «última»
  const inclina = interpolate(t, [tSonFichas, tParar + 0.6], [0, 16], clamp);

  // ---- cámara (centro del encuadre en x del mundo)
  const cam = interpolate(
    t,
    [0, tTasa, tDolar, tFuerte, tPeso, tVeinte, tYaqui - 0.3, tYaqui + 0.3, tFichas, tDolares, tParar, 999],
    [600, 620, 1400, 1960, 2500, 2950, 3250, 4060, 4060, 4035, 4180, 4180],
    { ...clamp, easing: (x) => 0.5 - 0.5 * Math.cos(Math.PI * x) },
  );

  // ---- botón FED (fotograma 0: ya hundiéndose)
  const hundido = interpolate(t, [0, 0.12, 0.3, 0.45], [0.4, 1, 1, 0.85], clamp);
  const bx = 380 - cam + 540;

  // ---- HUD
  type Est = { arriba: string; val: string; uni: string; color: string; tam: number };
  const tic = interpolate(t, [tPeso + 0.3, tVeinte + 0.3], [0, 19.87], clamp);
  let e: Est | null;
  if (t < tTasa) e = { arriba: "", val: "WASHINGTON", uni: "", color: ROJO, tam: 150 };
  else if (t < tSubio) e = { arriba: "TASA DE LA FED", val: "3,75 – 4,00 %", uni: "ANTES", color: "#F8FAFC", tam: 140 };
  else if (t < tDolar) e = { arriba: "TASA DE LA FED · 9 DIC 2026", val: "4,00 – 4,25 %", uni: "+0,25 PUNTOS", color: ROJO, tam: 140 };
  else if (t < tPeso) e = { arriba: "CUANDO LA FED SUBE…", val: "DÓLAR", uni: "SUELE PONERSE MÁS FUERTE", color: VERDE, tam: 170 };
  else if (t < tYaqui) e = { arriba: "FIX BANXICO · 10 DIC", val: `1 US$ ≈ ${tic.toFixed(2).replace(".", ",")}`, uni: "PESOS MEXICANOS", color: AMARILLO, tam: 128 };
  else e = null;
  const cambios = [0.02, tSubio, tDolar, tVeinte + 0.6];
  const ultimo = cambios.filter((c) => t >= c).pop() ?? -9;
  const golpe = t >= ultimo ? Math.exp(-(t - ultimo) * 9) : 0;

  // ---- Tito
  const tx = 4330 - cam + 540;
  const ESC = 1.25;
  const tagX = Math.min(740, Math.max(300, 540 + (4330 - cam) * ESC));
  const habla = (id: string) => t >= ini(id) && t < ini(id) + dur(id) - 0.15;
  const gTito: Gesto = t < tFichas ? "neutral" : t < tParar ? "sorpresa" : t < tRem ? "sorpresa" : "triste";
  const mano = t >= tParar ? 1 : 0;
  const caeTito = interpolate(t, [tCae, tCae + 0.35], [0, 88], { ...clamp, easing: (x) => x * x });
  const kEtiq = entrada(t, tYaqui + 0.2, 0.25);
  const masCaro = t >= tDolares + 0.2;
  // ventanita «mientras tanto» (Tito antes del s. 12)
  const kVent = interpolate(t, [tDolar + 0.3, tDolar + 0.6, tYaqui - 0.4, tYaqui - 0.2], [0, 1, 1, 0], clamp);

  const sac = [0.05, tSubio, tFuerte + 0.15, tCae + 0.35].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 11) : 0), 0);
  const dx = Math.sin(t * 90) * 12 * sac;
  const dy = Math.cos(t * 77) * 9 * sac;
  const fondoX = -cam * 0.25;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#E0E7FF" }}>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px`, scale: String(ESC), transformOrigin: `540px ${PISO}px` }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <linearGradient id="cielo21" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1E293B" />
              <stop offset="1" stopColor="#475569" />
            </linearGradient>
          </defs>
          <rect width={1080} height={1920} fill="url(#cielo21)" />
          {/* skyline genérico al fondo (paralaje) */}
          <g transform={`translate(${fondoX} 0)`}>
            {Array.from({ length: 22 }, (_, i) => (
              <rect key={i} x={i * 120 - 40} y={1050 - ((i * 53) % 220)} width={100} height={400} fill="#334155" />
            ))}
            {/* edificio con cúpula genérica (Washington) */}
            <g transform="translate(180 760)">
              <rect x={0} y={150} width={420} height={240} fill="#CBD5E1" stroke="#111" strokeWidth={6} />
              {Array.from({ length: 7 }, (_, i) => <rect key={i} x={24 + i * 56} y={180} width={22} height={200} fill="#94A3B8" />)}
              <path d="M90 150 Q 210 -20 330 150 Z" fill="#E2E8F0" stroke="#111" strokeWidth={6} />
              <rect x={200} y={-10} width={20} height={40} fill="#E2E8F0" stroke="#111" strokeWidth={4} />
            </g>
          </g>
          {/* sala de Tito: pared cálida a partir de x=3550 del mundo */}
          <rect x={3550 - cam + 540} y={0} width={3000} height={PISO} fill="#FDE68A" />
          <rect x={3550 - cam + 540} y={0} width={18} height={PISO} fill="#111" opacity={0.3} />
          <g transform={`translate(${4600 - cam + 540} 700)`}>
            <rect x={0} y={0} width={260} height={200} rx={8} fill="#BAE6FD" stroke="#F8FAFC" strokeWidth={14} />
            <rect x={-30} y={330} width={330} height={110} rx={30} fill="#B45309" stroke="#111" strokeWidth={6} />
          </g>
          {/* suelo */}
          <rect x={-20} y={PISO} width={1120} height={600} fill="#1F2937" />
          <rect x={3550 - cam + 540} y={PISO} width={3000} height={600} fill="#92400E" />
          <rect x={-20} y={PISO} width={1120} height={14} fill="#000" opacity={0.3} />
        </svg>

        {/* botón FED */}
        {bx > -400 ? (
          <svg width={360} height={300} viewBox="0 0 360 300" style={{ position: "absolute", left: bx - 180, top: PISO - 300, width: 360, height: 300, overflow: "visible" }}>
            <rect x={20} y={180} width={320} height={120} rx={20} fill="#334155" stroke="#111" strokeWidth={8} />
            <ellipse cx={180} cy={180 + 40 * hundido} rx={130} ry={46} fill="#7F1D1D" stroke="#111" strokeWidth={8} />
            <rect x={50} y={80 + 60 * hundido} width={260} height={Math.max(0, 100 - 60 * hundido)} fill={ROJO} />
            <ellipse cx={180} cy={80 + 60 * hundido} rx={130} ry={46} fill="#F87171" stroke="#111" strokeWidth={8} />
            <text x={180} y={98 + 60 * hundido} textAnchor="middle" fontFamily={F.anton} fontSize={64} fill="#FFFFFF">FED</text>
            <text x={180} y={270} textAnchor="middle" fontFamily={F.inter} fontWeight={900} fontSize={30} fill="#F8FAFC">NO TOCAR</text>
          </svg>
        ) : null}

        {fichas.map((f, i) => (
          <FichaSvg
            key={i}
            f={f}
            t={t}
            cam={cam}
            inflar={f.tipo === "billete" ? interpolate(t, [tDolar + 0.3, tFuerte], [0, 1], clamp) : 0}
            tamb={f.tipo === "moneda" && t > tPeso && t < f.tf ? 7 * Math.sin((t - tPeso) * 9) : 0}
          />
        ))}
        {/* gigante: se inclina contra la mano de Tito y luego empuja */}
        <FichaSvg f={{ ...gigante, max: 0 }} t={t} cam={cam} tamb={t < tCae ? inclina : inclina + interpolate(t, [tCae - 0.05, tCae + 0.3], [0, 52], { ...clamp, easing: (x) => x * x })} />

        {/* Tito */}
        {tx > -300 && tx < 1400 ? (
          <div style={{ position: "absolute", left: tx - 150, top: PISO - 360, width: 300, height: 360, transformOrigin: "100% 100%", rotate: `${caeTito}deg` }}>
            <Tito gesto={gTito} habla={habla("yaqui") || habla("parar") || habla("remate")} t={t} mano={mano} />
          </div>
        ) : null}
        {t >= tFuerte + 0.15 && t < tFuerte + 1 ? <Chispas en={tFuerte + 0.15} x={1990 - cam + 540 - 60} y={PISO - 300} color={VERDE} n={22} /> : null}
      </div>

        {/* etiqueta flotante encima de Tito */}
      {t >= tYaqui && t < tCae ? (
        <div style={{ position: "absolute", left: tagX - 260, top: PISO - 360 * ESC - 150 + 8 * Math.sin(t * 3), width: 520, display: "flex", justifyContent: "center" }}>
          <div style={{ scale: String(kEtiq * (masCaro ? 1 + 0.15 * Math.exp(-(t - tDolares - 0.2) * 8) : 1)), background: masCaro ? ROJO : "#0B1220", color: "#F8FAFC", fontFamily: F.anton, fontSize: 64, padding: "6px 26px", borderRadius: 22, border: "6px solid #F8FAFC", whiteSpace: "nowrap" }}>
            {masCaro ? "TU DÓLAR: MÁS CARO" : "TU DÓLAR: ¿?"}
          </div>
        </div>
      ) : null}
      {/* ventanita: mientras tanto, en tu sala */}
      {kVent > 0 ? (
        <div style={{ position: "absolute", left: 600, top: 640, width: 360, height: 400, scale: String(kVent), background: "#FDE68A", border: "8px solid #F8FAFC", borderRadius: 30, overflow: "hidden", boxShadow: "0 14px 30px rgba(0,0,0,0.45)" }}>
          <div style={{ position: "absolute", top: 12, left: 0, right: 0, textAlign: "center", fontFamily: F.inter, fontWeight: 900, fontSize: 28, color: "#111" }}>MIENTRAS TANTO, EN TU SALA…</div>
          <div style={{ position: "absolute", left: 50, top: 70, scale: "0.8", transformOrigin: "0 0" }}>
            <Tito gesto="neutral" habla={false} t={t} mano={0} />
          </div>
          <div style={{ position: "absolute", top: 70, left: 220, fontFamily: F.anton, fontSize: 60, color: "#64748B", opacity: 0.6 + 0.4 * Math.sin(t * 4) }}>?</div>
        </div>
      ) : null}

      {/* HUD */}
      {e ? (
        <div style={{ position: "absolute", top: 230, left: 90, right: 120, display: "flex", justifyContent: "center" }}>
          <div style={{ width: "100%", background: "#0B1220", border: `8px solid ${e.color}`, borderRadius: 34, padding: "16px 20px 20px", textAlign: "center", scale: String(1 + 0.12 * golpe), boxShadow: `0 0 ${30 + 40 * golpe}px ${e.color}88, 0 14px 30px rgba(0,0,0,0.4)` }}>
            {e.arriba ? <div style={{ fontFamily: F.inter, fontWeight: 900, fontSize: 38, color: "#F8FAFC", letterSpacing: 2 }}>{e.arriba}</div> : null}
            <div style={{ fontFamily: F.anton, fontSize: e.tam, lineHeight: 1.05, color: e.color, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", display: "flex", alignItems: "center", justifyContent: "center", gap: 24 }}>
              {t < tTasa ? <span style={{ width: 90, height: 90, borderRadius: 45, background: ROJO, boxShadow: `0 0 ${20 + 30 * Math.abs(Math.sin(t * 6))}px ${ROJO}`, display: "inline-block" }} /> : null}
              {e.val}
            </div>
            {e.uni ? <div style={{ fontFamily: F.inter, fontWeight: 900, fontSize: 44, color: e.color, letterSpacing: 3 }}>{e.uni}</div> : null}
          </div>
        </div>
      ) : null}
      {/* «¿…?» mientras Tito frena la gigante */}
      {t >= tParar + 0.3 && t < tRem ? (
        <div style={{ position: "absolute", top: 300, left: 0, right: 0, textAlign: "center", fontFamily: F.anton, fontSize: 200, color: "#111", scale: String(entrada(t, tParar + 0.3, 0.25)) }}>¿…?</div>
      ) : null}
      {t >= tRem && t < tNegro ? <Aviso y={250} caja texto="Contenido informativo, no es asesoramiento financiero." /> : null}
      {t >= tNegro ? <div style={{ position: "absolute", inset: 0, background: "#000" }} /> : null}

      {/* sonido */}
      <Sfx s="click" volumen={0.5} en={0} />
      <Sfx s="impacto" volumen={0.4} en={0.05} />
      <SfxX s="sfx/domino-clac.mp3" volumen={0.6} en={0.15} />
      <SfxX s="sfx/domino-cascada.mp3" volumen={0.35} en={0.6} />
      <SfxX s="sfx/domino-cascada.mp3" volumen={0.3} en={tTasa + 0.5} />
      <Sfx s="ding" volumen={0.35} en={tSubio} />
      <SfxX s="sfx/domino-cascada.mp3" volumen={0.3} en={tDolar + 0.4} />
      <Sfx s="riser" volumen={0.2} en={tDolar + 0.3} />
      <Sfx s="impacto" volumen={0.4} en={tFuerte + 0.15} />
      <SfxX s="sfx/domino-cascada.mp3" volumen={0.35} en={tFuerte + 0.4} />
      <SfxX s="sfx/tictac.mp3" volumen={0.3} en={tPeso + 0.3} />
      <SfxX s="sfx/domino-clac.mp3" volumen={0.55} en={tPeso + dur("peso")} />
      <Sfx s="pop" volumen={0.35} en={tYaqui + 0.2} />
      <SfxX s="sfx/domino-clac.mp3" volumen={0.55} en={tViaje + 0.3} />
      <SfxX s="sfx/domino-clac.mp3" volumen={0.55} en={tImport + 0.3} />
      <SfxX s="sfx/domino-clac.mp3" volumen={0.55} en={tDolares + 0.3} />
      <SfxX s="sfx/sello.mp3" volumen={0.4} en={tDolares + 0.2} />
      <Sfx s="whoosh" volumen={0.3} en={tParar + 0.1} />
      <SfxX s="sfx/domino-clac.mp3" volumen={0.7} en={tCae + 0.3} />
      <Sfx s="impacto" volumen={0.45} en={tCae + 0.32} />
    </div>
  );
};

/** Corte en seco a negro por ENCIMA de los subtítulos. */
const Negro: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const fin = (inicios.remate.escena + inicios.remate.dur) / 30;
  const p = voz.escenas.find((e) => e.id === "remate")?.palabras.find((x) => x.t.toLowerCase().startsWith("última"));
  const tCae = en(inicios, "remate", p?.inicio ?? 1.3) + 0.25;
  return t >= Math.min(fin - 0.35, tCae + 0.9) ? <div style={{ position: "absolute", inset: 0, background: "#000" }} /> : null;
};

const ESCENAS: DefEscena[] = ["boton", "tasa", "dolar", "peso", "yaqui", "fichas", "parar", "remate"].map((id) => ({ id, render: () => null }));

export const W5021: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5021}
      pista="minimal-ambient-tech.mp3"
      nivelMusica={0.8}
      subtitulos="caja"
      subY={440}
      fondoFijo={({ inicios }) => <Escena inicios={inicios} voz={voz} />}
      capa={({ inicios }) => <Negro inicios={inicios} voz={voz} />}
    />
  ) : null;
