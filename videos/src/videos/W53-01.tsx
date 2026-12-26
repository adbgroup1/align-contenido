// W53-01 · «Dos pizzas, 10.000 bitcoins: ¿te las habrías comido?» (corregido el 26 dic 2026)
// CORRECCIÓN: la versión anterior decía «nadie las ha tocado» y era FALSO: quien cobró los 10.000 BTC (el chico que
// encargó las pizzas, Jeremy Sturdivant, 19 años) los gastó en viajes y gastos del día a día (BeInCrypto y Crypto.news,
// 2025; Bitcoin Wiki «Jercos»). No sale su nombre ni su cara.
// (H84 variación 2 de 2, la del activo + H64; escala W52-13 Marvel con HUD que corre y, aquí, también cae).
// Estilo documental 2D (PersonaPlana) sobre azul marino + HUD gigante arriba todo el vídeo + chapas 2010 → 2025 → 2026.
// Cripto SOLO como concepto y riesgo: aviso de riesgo en pantalla con la cifra de 2025 y al final. Sin marcas, sin la
// persona real (el Programador es genérico) y sin predicción de precio.
// Cifras: 22 may 2010, 10.000 BTC por dos pizzas ≈ 41 $ (CriptoNoticias; Expansión, 22 may 2023); máximo ≈126.000 $
// el 6 oct 2025 (Cointribune / Diario Bitcoin; ≈126.200 $) → 1.260 M$; ≈49.267 $ el 26 dic 2026 (Coinbase, vía The Company
// Chronicle; Fortune daba 48.179 $ el 24 dic) → 492,7 ≈ 493 M$; diferencia ≈ 769 M$ («setecientos setenta»); oct 2025 → dic 2026 = 14 meses.
import React from "react";
import { Audio, interpolate, Sequence, staticFile } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, clamp, en, entrada, F, useSeg } from "../estilos";
import { DOC, PersonaPlana } from "../estilos/documental";

export const EXTRA_W5301: Record<string, number> = { cena: 0.2, wow: 0.4, raro: 0.3, giro: 0.3, cta: 1.3 };

const SUELO = 1370;
const ROJO = "#EF4444";
const VERDE = "#4ADE80";
const ORO = "#FBBF24";
const ORO2 = "#B45309";

const limpia = (s: string) => s.replace(/[¡¿«»…!?:.,\[\]]/g, "").toLowerCase();
const usaPalabra = (voz: Voz, inicios: Inicios) => (id: string, pre: string, def = 0) => {
  const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => limpia(x.t).startsWith(pre.toLowerCase()));
  return en(inicios, id, p?.inicio ?? def);
};
const ventana = (t: number, a: number, b: number, f = 0.3) => Math.min(entrada(t, a, f), interpolate(t, [b - 0.25, b], [1, 0], clamp));

const SfxArchivo: React.FC<{ src: string; en: number; volumen?: number }> = ({ src, en: s, volumen = 0.4 }) => (
  <Sequence from={Math.max(0, Math.round(s * 30))} layout="none" durationInFrames={60}>
    <Audio src={staticFile(src)} volume={volumen} />
  </Sequence>
);

/* ---------- Moneda con «B» tachada (concepto) ---------- */
const Moneda: React.FC<{ x: number; y: number; r?: number; rot?: number }> = ({ x, y, r = 34, rot = 0 }) => (
  <svg width={r * 2 + 8} height={r * 2 + 8} viewBox={`${-r - 4} ${-r - 4} ${r * 2 + 8} ${r * 2 + 8}`} style={{ position: "absolute", left: x - r - 4, top: y - r - 4, rotate: `${rot}deg`, overflow: "visible" }}>
    <circle r={r} fill={ORO} stroke={ORO2} strokeWidth={r * 0.14} />
    <circle r={r * 0.72} fill="none" stroke="#FDE68A" strokeWidth={r * 0.06} />
    <text y={r * 0.36} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={r * 1.05} fill={ORO2}>B</text>
    <rect x={-r * 0.14} y={-r * 0.62} width={r * 0.08} height={r * 1.24} fill={ORO2} />
    <rect x={r * 0.06} y={-r * 0.62} width={r * 0.08} height={r * 1.24} fill={ORO2} />
  </svg>
);

/* ---------- Pizza (8 porciones; n visibles; dorada 0–1) ---------- */
const Pizza: React.FC<{ x: number; y: number; r: number; n?: number; oro?: number; t: number }> = ({ x, y, r, n = 8, oro = 0, t }) => {
  const masa = oro > 0.5 ? ORO : "#F59E0B";
  const queso = oro > 0.5 ? "#FDE68A" : "#FCD34D";
  return (
    <svg width={r * 2 + 20} height={r * 2 + 20} viewBox={`${-r - 10} ${-r - 10} ${r * 2 + 20} ${r * 2 + 20}`} style={{ position: "absolute", left: x - r - 10, top: y - r - 10, overflow: "visible", filter: oro > 0 ? `drop-shadow(0 0 ${30 * oro}px ${ORO})` : "none" }}>
      {Array.from({ length: n }, (_, i) => {
        const a0 = (i / 8) * Math.PI * 2 - Math.PI / 2;
        const a1 = ((i + 1) / 8) * Math.PI * 2 - Math.PI / 2;
        const p = `M0 0 L${Math.cos(a0) * r} ${Math.sin(a0) * r} A${r} ${r} 0 0 1 ${Math.cos(a1) * r} ${Math.sin(a1) * r} Z`;
        const am = (a0 + a1) / 2;
        return (
          <g key={i}>
            <path d={p} fill={masa} stroke="#92400E" strokeWidth={4} />
            <path d={`M0 0 L${Math.cos(a0) * r * 0.86} ${Math.sin(a0) * r * 0.86} A${r * 0.86} ${r * 0.86} 0 0 1 ${Math.cos(a1) * r * 0.86} ${Math.sin(a1) * r * 0.86} Z`} fill={queso} />
            <circle cx={Math.cos(am) * r * 0.55} cy={Math.sin(am) * r * 0.55} r={r * 0.09} fill={oro > 0.5 ? ORO2 : "#DC2626"} />
          </g>
        );
      })}
      {oro > 0.5
        ? [0, 1, 2].map((i) => {
            const ph = (t * 1.2 + i * 0.33) % 1;
            return <path key={i} transform={`translate(${Math.cos(i * 2.1) * r * 0.7} ${Math.sin(i * 2.1) * r * 0.7}) scale(${Math.sin(ph * Math.PI)})`} d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" fill="white" />;
          })
        : null}
    </svg>
  );
};

/* ---------- Caja de pizza con carita ---------- */
const CajaPizza: React.FC<{ x: number; y: number; t: number; semilla: number }> = ({ x, y, t, semilla }) => {
  const parp = Math.sin(t * 2 + semilla * 3) > 0.96;
  return (
    <div style={{ position: "absolute", left: x - 150, top: y - 190, width: 300, height: 190, rotate: `${Math.sin(t * 3 + semilla) * 2}deg` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 300, height: 150, background: "#F5E6C8", border: "5px solid #B08D57", borderRadius: 10, transform: "perspective(500px) rotateX(-28deg)", transformOrigin: "50% 100%" }}>
        <div style={{ position: "absolute", left: 85, top: 40, width: 26, height: parp ? 4 : 26, borderRadius: 13, background: "#0B1026" }} />
        <div style={{ position: "absolute", left: 189, top: 40, width: 26, height: parp ? 4 : 26, borderRadius: 13, background: "#0B1026" }} />
        <div style={{ position: "absolute", left: 110, top: 80, width: 80, height: 34, borderRadius: "0 0 40px 40px", background: "#0B1026" }} />
      </div>
      <div style={{ position: "absolute", left: 0, top: 150, width: 300, height: 40, background: "#E8D3A8", border: "5px solid #B08D57", borderRadius: 8 }} />
    </div>
  );
};

/* ---------- Vitrina de museo ---------- */
const Vitrina: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <>
    <div style={{ position: "absolute", left: 300, top: 1100, width: 480, height: 270, background: "linear-gradient(180deg,#334155,#1E293B)", borderRadius: 10 }} />
    <div style={{ position: "absolute", left: 270, top: 1080, width: 540, height: 36, background: "#475569", borderRadius: 8 }} />
    {children}
    <div style={{ position: "absolute", left: 290, top: 640, width: 500, height: 450, border: "6px solid rgba(203,213,225,0.9)", borderRadius: 14, background: "linear-gradient(135deg, rgba(255,255,255,0.14), rgba(255,255,255,0.03) 40%, rgba(255,255,255,0.12))" }} />
    <div style={{ position: "absolute", left: 420, top: 1180, width: 240, height: 64, background: ROJO, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.anton, fontSize: 40, color: "white", border: "4px solid white" }}>PRECIO HOY</div>
  </>
);

/* ---------- Repartidor (gorra sin marca) ---------- */
const Repartidor: React.FC<{ x: number; rot?: number; ojos?: "abiertos" | "sorpresa" | "cerrados"; boca?: "o" | "sonrisa" | "preocupado" }> = ({ x, rot = 0, ojos = "abiertos", boca = "sonrisa" }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, rotate: `${rot}deg`, transformOrigin: `${x}px ${SUELO - 40}px` }}>
    <PersonaPlana x={x} y={SUELO - 40} escala={1.0} cuerpo={ROJO} cuerpo2="#B91C1C" ojos={ojos} boca={boca} brazoDer={40} brazoIzq={20} semilla={7} />
    <div style={{ position: "absolute", left: x - 80, top: SUELO - 40 - 440 + 6, width: 160, height: 50, borderRadius: "80px 80px 6px 6px", background: "#B91C1C" }} />
    <div style={{ position: "absolute", left: x - 10, top: SUELO - 40 - 440 + 44, width: 110, height: 16, borderRadius: 8, background: "#991B1B" }} />
  </div>
);

const fmt$ = (n: number) => `${Math.round(n).toLocaleString("es-MX").replace(/,/g, ".")} $`;

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = usaPalabra(voz, inicios);
  const ini = (id: string) => inicios[id].escena / 30;

  const tPizzas = w("hook", "pizzas", 1.6);
  const tBit = w("hook", "bitcoins", 2.6);
  const tProm = ini("promesa");
  const tHoy = w("promesa", "hoy", 1.2);
  const tAnio = tHoy;
  const tElige = w("promesa", "elige", 1.5);
  const tGuarda = w("promesa", "guardas", 3.4);
  const tCena = ini("cena");
  const tCuarenta = w("cena", "cuarenta", 1.6);
  const tNormal = w("cena", "normal", 3.4);
  const tMon = ini("monedas");
  const tNadie = w("monedas", "chico", 1.0);
  const tWow = ini("wow");
  const tRecord = w("wow", "récord", 2.2);
  const tMil = w("wow", "mil", 3.4);
  const tDolares = w("wow", "dólares", 5.8);
  const tRaro = ini("raro");
  const tTocado = w("raro", "gastó", 2.3);
  const tGiro = ini("giro");
  const tCuatro = w("giro", "cuatrocientos", 0.8);
  const tPerd = w("giro", "setecientos", 3.6);
  const tCatorce = w("giro", "catorce", 5.4);
  const tSube = w("giro", "sube", 6.6);
  const tCta = ini("cta");

  // ---- HUD (corre y cae) ----
  const sube = interpolate(t, [tMil - 0.3, tDolares + 0.3], [41, 1_260_000_000], { ...clamp, easing: (x) => x ** 3 });
  const baja = interpolate(t, [tCuatro - 0.2, tPerd], [1_260_000_000, 492_670_000], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  type H = { linea: string; cifra: string; nota?: string; color: string; riesgo?: boolean };
  let hud: H;
  if (t < tProm) hud = { linea: "22 MAY 2010 · VALOR: 41 $", cifra: "2 PIZZAS = 10.000 BTC", color: VERDE };
  else if (t < tCena) hud = t < tElige ? { linea: "2 PIZZAS · 10.000 BITCOINS", cifra: "¿CUÁNTO VALEN HOY?", color: DOC.ambar } : { linea: "TÚ ELIGES, YA", cifra: t < tGuarda ? "¿PIZZAS…" : "¿PIZZAS O MONEDAS?", color: DOC.ambar };
  else if (t < tMon) hud = { linea: "2010 · UNA CENA NORMAL", cifra: "41 $", color: VERDE };
  else if (t < tWow) hud = { linea: "¿LAS GUARDÓ?", cifra: "41 $", color: DOC.ambar };
  else if (t < tRaro) hud = { linea: t < tRecord ? "OCT 2025" : "6 OCT 2025 · RÉCORD", cifra: fmt$(sube), nota: "récord ≈126.000 $ por bitcoin", color: VERDE, riesgo: true };
  else if (t < tGiro) hud = { linea: t < tTocado ? "¿LAS GUARDÓ? NO" : "LAS GASTÓ", cifra: t < tTocado ? "1.260.000.000 $" : "VIAJES Y DÍA A DÍA", color: DOC.ambar };
  else if (t < tCta) hud = { linea: t < tPerd ? "26 DIC 2026 · HOY" : "−770 M EN 14 MESES", cifra: fmt$(baja), nota: "≈49.300 $/bitcoin · 26 dic 2026 · Coinbase", color: ROJO, riesgo: true };
  else hud = { linea: "2010: 41 $ · 2025: 1.260 M$ · HOY: 493 M$", cifra: "¿TE LAS HABRÍAS COMIDO?", color: DOC.ambar };
  const cambios = [tProm, tElige, tCena, tTocado, tMon, tWow, tDolares + 0.3, tRaro, tGiro, tPerd, tCta];
  const ultimo = cambios.filter((c) => t >= c).sort((a, b) => b - a)[0] ?? -9;
  const golpe = Math.exp(-(t - ultimo) * 8);
  const tiembla = t >= tMon && t < tWow ? interpolate(t, [tMon, tWow], [0.3, 1], clamp) : t >= tMil - 0.3 && t < tDolares + 0.3 ? 0.6 : 0;
  const hdx = Math.sin(t * 70) * 5 * tiembla;

  // casillas HOY · HACE UN AÑO
  const kCasillas = entrada(t, tHoy - 0.2, 0.3);
  const casillaAnio = t >= tDolares + 0.3 ? "1.260 M$" : "?";
  const casillaHoy = t >= tPerd ? "493 M$" : "?";

  // ---- fases ----
  const enCasa = t < tRaro;
  const enViaje = t >= tRaro && t < tGiro;
  const enMuseo = t >= tGiro && t < tCta;
  const progX = interpolate(t, [0, 2.4], [260, 300], clamp);
  const entrega = interpolate(t, [tPizzas, tBit + 0.4], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  const zoomCajas = t >= tProm && t < tCena ? interpolate(t, [tProm, tCena], [1, 1.12], clamp) : 1;
  const comiendo = t >= tCena && t < tMon;
  const rodar = interpolate(t, [tMon + 0.2, tNadie + 0.6], [0, 1], { ...clamp, easing: (x) => x * x });
  const oro = interpolate(t, [tMil, tDolares], [0, 1], clamp);
  const desmayo = interpolate(t, [tDolares + 0.1, tDolares + 0.6], [0, -88], { ...clamp, easing: (x) => x * x });
  const kRepWow = entrada(t, tRecord - 0.2, 0.3);
  const porciones = t < tGiro ? 8 : Math.max(3, 8 - Math.floor(interpolate(t, [tCuatro, tPerd + 0.4], [0, 5.99], clamp)));
  const encoge = t >= tGiro ? interpolate(t, [tCuatro, tPerd + 0.4], [1, 0.8], clamp) : 1;
  const kSube = ventana(t, tSube - 0.15, tCta + 0.1, 0.25);
  const kCta = entrada(t, tCta, 0.3);

  // chapas de progreso 2010 → 2025 → 2026
  const chapas = [
    { txt: "2010", on: t >= 0 },
    { txt: "2025", on: t >= tWow },
    { txt: "2026", on: t >= tGiro },
  ];

  const sac = [tBit, tDolares + 0.3, tPerd, tSube].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 9 * sac;
  const dy = Math.cos(t * 77) * 7 * sac;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: `radial-gradient(ellipse at 50% 60%, ${DOC.indigo} 0%, ${DOC.noche} 75%)` }}>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        {/* suelo */}
        <div style={{ position: "absolute", left: 0, right: 0, top: SUELO - 40, height: 700, background: enMuseo ? "#1E293B" : "#312E81" }} />
        {enMuseo
          ? Array.from({ length: 6 }, (_, i) => <div key={i} style={{ position: "absolute", left: 60 + i * 190, top: 560, width: 18, height: 760, background: "rgba(203,213,225,0.08)" }} />)
          : null}

        {/* ===== Casa 2010 ===== */}
        {enCasa ? (
          <div style={{ position: "absolute", inset: 0, scale: String(zoomCajas), transformOrigin: "640px 1150px" }}>
            {/* puerta */}
            <div style={{ position: "absolute", left: 900, top: 820, width: 170, height: 510, background: "#1E1B4B", border: "8px solid #6366F1", borderRight: "none", borderRadius: "10px 0 0 0" }} />
            {/* mesa */}
            <div style={{ position: "absolute", left: 360, top: 1150, width: 520, height: 30, borderRadius: 10, background: "#92400E" }} />
            <div style={{ position: "absolute", left: 400, top: 1180, width: 26, height: 150, background: "#78350F" }} />
            <div style={{ position: "absolute", left: 810, top: 1180, width: 26, height: 150, background: "#78350F" }} />
            {true ? (
              <>
                <CajaPizza x={530} y={1150} t={t} semilla={1} />
                <CajaPizza x={760} y={1150} t={t} semilla={2} />
              </>
            ) : null}
            {/* programador: sudadera gris, gafas redondas */}
            <PersonaPlana x={progX} y={SUELO - 40} escala={1.15} cuerpo="#6B7280" cuerpo2="#4B5563" lentes ojos={comiendo ? "cerrados" : t >= tMon && t < tWow ? "sorpresa" : "abiertos"} boca={comiendo ? "sonrisa" : t >= tMon ? "o" : "sonrisa"} brazoDer={t < tProm ? 20 + 60 * entrega : comiendo ? 110 : 30} brazoIzq={20} semilla={1}>
              {comiendo ? <path d="M0 0 L60 -20 L50 30 Z" fill="#FCD34D" stroke="#92400E" strokeWidth={4} /> : null}
            </PersonaPlana>
            {/* pila de monedas: del programador a las pizzas, luego ruedan por la puerta */}
            {Array.from({ length: 7 }, (_, i) => {
              const x0 = progX + 90;
              const x1 = 640;
              const baseX = interpolate(entrega, [0, 1], [x0, x1]);
              const rx = baseX + rodar * (500 + i * 40);
              const ry = 1120 - i * 14 + rodar * (210 + i * 14);
              if (t >= tWow) return null;
              return <Moneda key={i} x={rx} y={ry} r={30} rot={rodar * 720 + i * 20} />;
            })}
          </div>
        ) : null}

        {/* ===== Wow: la pizza se vuelve dorada; el repartidor se desmaya ===== */}
        {t >= tWow && t < tRaro ? (
          <>
            <Pizza x={560} y={900} r={230 * (1 + 0.1 * oro)} oro={oro} t={t} />
            {kRepWow > 0 ? (
              <div style={{ opacity: kRepWow }}>
                <Repartidor x={880} rot={-desmayo} ojos={t >= tDolares ? "cerrados" : "sorpresa"} boca="o" />
                {t < tDolares + 0.1 ? <div style={{ position: "absolute", left: 760, top: 1000, width: 110, height: 140, background: "white", borderRadius: 6, border: "3px solid #94A3B8", rotate: "-10deg", fontFamily: F.inter, fontWeight: 900, fontSize: 22, color: "#0B1026", padding: 8, lineHeight: 1.4 }}>RECIBO<br />2 PIZZAS<br />———</div> : null}
              </div>
            ) : null}
          </>
        ) : null}

        {/* ===== Museo: la pizza dorada en vitrina ===== */}
        {enMuseo ? (
          <Vitrina>
            <Pizza x={540} y={870} r={190 * encoge} n={porciones} oro={1} t={t} />
          </Vitrina>
        ) : null}
        {/* ===== Las gastó: el chico se va de viaje y las monedas salen volando ===== */}
        {enViaje ? (
          <>
            <div style={{ position: "absolute", left: 0, right: 0, top: SUELO - 40, height: 700, background: "#312E81" }} />
            <Repartidor x={interpolate(t, [tRaro, tGiro], [380, 520], clamp)} ojos="abiertos" boca="sonrisa" />
            <div style={{ position: "absolute", left: interpolate(t, [tRaro, tGiro], [480, 620], clamp), top: SUELO - 200, width: 150, height: 120, background: "#0EA5E9", border: "6px solid #0B1026", borderRadius: 16 }}>
              <div style={{ position: "absolute", left: 45, top: -34, width: 50, height: 30, border: "6px solid #0B1026", borderBottom: "none", borderRadius: "10px 10px 0 0" }} />
            </div>
            {Array.from({ length: 10 }, (_, i) => {
              const t0 = tTocado - 0.2 + i * 0.22;
              const k = interpolate(t, [t0, t0 + 1.1], [0, 1], clamp);
              if (k <= 0 || k >= 1) return null;
              return <Moneda key={i} x={560 + k * (420 + (i % 3) * 60)} y={1050 - Math.sin(k * Math.PI) * (260 + (i % 4) * 50) - k * 120} r={26} rot={k * 540} />;
            })}
            {[{ e: "✈️", x: 860, y: 760 }, { e: "🍔", x: 900, y: 950 }, { e: "⛽", x: 820, y: 1100 }].map((o, i) => (
              <div key={i} style={{ position: "absolute", left: o.x, top: o.y, fontSize: 90, scale: String(entrada(t, tTocado + 0.3 + i * 0.4, 0.3)) }}>{o.e}</div>
            ))}
            {t > tRaro + 0.6 ? (
              <div style={{ position: "absolute", left: 150, top: 720, scale: String(entrada(t, tRaro + 0.6, 0.25)) }}>
                <div style={{ background: "white", borderRadius: 30, padding: "14px 22px", fontFamily: F.anton, fontSize: 58, color: "#0B1026", boxShadow: "0 8px 0 rgba(0,0,0,0.25)" }}>¡A VIAJAR!</div>
              </div>
            ) : null}
          </>
        ) : null}
        {kSube > 0 ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 1110, textAlign: "center", scale: String(kSube) }}>
            <span style={{ display: "inline-block", background: "white", color: "#0B1026", fontFamily: F.anton, fontSize: 60, padding: "4px 26px", borderRadius: 22, border: `7px solid ${ROJO}`, rotate: "-3deg" }}>LO QUE SUBE ASÍ, <span style={{ color: ROJO }}>BAJA ASÍ</span></span>
          </div>
        ) : null}

        {/* ===== Cierre: el programador con la última porción ===== */}
        {kCta > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kCta), background: `radial-gradient(ellipse at 50% 60%, ${DOC.indigo} 0%, ${DOC.noche} 75%)` }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: SUELO - 40, height: 700, background: "#312E81" }} />
            <PersonaPlana x={540} y={SUELO - 40} escala={1.25} cuerpo="#6B7280" cuerpo2="#4B5563" lentes ojos="guino" boca="picara" brazoDer={120 + 8 * Math.sin(t * 5)} brazoIzq={120 + 8 * Math.sin(t * 5)} semilla={1}>
              <path d="M0 0 L60 -20 L50 30 Z" fill="#FCD34D" stroke="#92400E" strokeWidth={4} />
            </PersonaPlana>
            <div style={{ position: "absolute", left: 650, top: 760, fontFamily: F.anton, fontSize: 70, color: DOC.ambar, rotate: "10deg", opacity: entrada(t, tCta + 0.5, 0.3), textShadow: "0 4px 0 #0B1026" }}>¿Y TÚ?</div>
          </div>
        ) : null}
      </div>

      {/* ===== HUD gigante ===== */}
      <div style={{ position: "absolute", top: 225, left: 90, right: 120, height: 230, translate: `${hdx}px 0` }}>
        <div style={{ position: "absolute", inset: 0, background: "#0B1220", border: `7px solid ${hud.color}`, borderRadius: 30, scale: String(1 + 0.05 * golpe), boxShadow: `0 0 ${18 + 36 * golpe}px ${hud.color}88, 0 14px 30px rgba(0,0,0,0.4)` }}>
          <div style={{ position: "absolute", left: 22, right: 22, top: 14, fontFamily: F.anton, fontSize: hud.linea.length > 34 ? 36 : hud.linea.length > 22 ? 46 : 58, color: hud.color, lineHeight: 1.05, textAlign: "center", whiteSpace: "nowrap" }}>{hud.linea}</div>
          <div style={{ position: "absolute", left: 16, right: 16, top: 84, fontFamily: F.inter, fontWeight: 900, fontSize: hud.cifra.length > 22 ? 56 : hud.cifra.length > 15 ? 64 : hud.cifra.length > 12 ? 80 : 104, color: "#F8FAFC", lineHeight: 1.1, textAlign: "center", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", marginTop: hud.cifra.length > 22 ? 22 : hud.cifra.length > 15 ? 14 : 0 }}>{hud.cifra}</div>
        </div>
      </div>
      {hud.nota || hud.riesgo ? (
        <div style={{ position: "absolute", top: 466, left: 90, right: 120, textAlign: "center", fontFamily: F.inter, fontWeight: 700, fontSize: 27, color: "rgba(248,250,252,0.95)", lineHeight: 1.4 }}>
          <span style={{ background: "rgba(11,16,38,0.85)", padding: "4px 14px", borderRadius: 10 }}>{hud.nota}{hud.riesgo ? " · Cripto: alto riesgo" : ""}</span>
        </div>
      ) : null}

      {/* casillas HOY · HACE UN AÑO */}
      {kCasillas > 0 && t < tCta ? (
        <div style={{ position: "absolute", top: 530, left: 150, right: 180, display: "flex", justifyContent: "space-between", opacity: Math.min(1, kCasillas) }}>
          {[
            { tit: "RÉCORD 2025", v: casillaAnio, c: VERDE, on: t >= tAnio - 0.2 },
            { tit: "HOY", v: casillaHoy, c: ROJO, on: true },
          ].map((b) => (
            <div key={b.tit} style={{ width: 340, height: 104, borderRadius: 18, background: "rgba(11,18,32,0.9)", border: `5px solid ${b.v === "?" ? "#64748B" : b.c}`, textAlign: "center", opacity: b.on ? 1 : 0.3 }}>
              <div style={{ fontFamily: F.anton, fontSize: 30, color: "#CBD5E1", marginTop: 4 }}>{b.tit}</div>
              <div style={{ fontFamily: F.inter, fontWeight: 900, fontSize: 46, color: b.v === "?" ? "#94A3B8" : b.c, lineHeight: 1.1, rotate: b.v === "?" ? `${Math.sin(t * 8) * 6}deg` : "0deg" }}>{b.v}</div>
            </div>
          ))}
        </div>
      ) : null}

      {/* chapas 2010 → 2025 → 2026 */}
      {t < tCta ? (
        <div style={{ position: "absolute", top: 1290, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 26 }}>
          {chapas.map((c, i) => (
            <div key={c.txt} style={{ display: "flex", alignItems: "center", gap: 26 }}>
              <div style={{ width: 150, height: 58, borderRadius: 29, background: "#0B1220", border: `5px solid ${c.on ? (i === 2 ? ROJO : DOC.ambar) : "#475569"}`, color: c.on ? (i === 2 ? ROJO : DOC.ambar) : "#64748B", fontFamily: F.anton, fontSize: 38, display: "flex", alignItems: "center", justifyContent: "center" }}>{c.txt}</div>
              {i < 2 ? <div style={{ fontFamily: F.anton, fontSize: 40, color: "#64748B" }}>→</div> : null}
            </div>
          ))}
        </div>
      ) : null}

      {t >= tCta + 0.2 ? <Aviso y={1255} caja texto="Cripto: alto riesgo, puedes perderlo todo. Lo pasado no garantiza nada. Contenido informativo, no es asesoramiento financiero." /> : null}

      {/* efectos */}
      <Sfx s="impacto" volumen={0.45} en={0.05} />
      <Sfx s="pop" volumen={0.35} en={tPizzas} />
      {[0, 0.15, 0.3].map((d) => (
        <Sfx key={d} s="tick" volumen={0.35} en={tBit + d} />
      ))}
      <Sfx s="pop" volumen={0.35} en={tHoy} />
      <Sfx s="pop" volumen={0.35} en={tAnio} />
      <Sfx s="ding" volumen={0.3} en={tCuarenta} />
      <Sfx s="swoosh" volumen={0.3} en={tNormal} />
      <Sfx s="whoosh" volumen={0.35} en={tMon + 0.2} />
      <Sfx s="riser" volumen={0.3} en={tRecord - 0.8} />
      {Array.from({ length: 9 }, (_, i) => (
        <SfxArchivo key={i} src="sfx/caja-registradora.mp3" en={tMil - 0.3 + i * ((tDolares - tMil + 0.6) / 9)} volumen={0.18} />
      ))}
      <Sfx s="impacto" volumen={0.55} en={tDolares + 0.3} />
      <Chispas en={tDolares + 0.3} x={560} y={900} color={ORO} n={28} />
      <Sfx s="pop" volumen={0.35} en={tRaro + 0.1} />
      <Sfx s="pop" volumen={0.4} en={tTocado - 0.3} />
      <SfxArchivo src="sfx/resta.mp3" en={tCuatro - 0.2} volumen={0.4} />
      <Sfx s="impacto" volumen={0.45} en={tPerd} />
      <Sfx s="tick" volumen={0.35} en={tCatorce} />
      <SfxArchivo src="sfx/sello.mp3" en={tSube - 0.1} volumen={0.45} />
      <Sfx s="pop" volumen={0.4} en={tCta + 0.4} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "promesa", "cena", "monedas", "wow", "raro", "giro", "cta"].map((id) => ({ id, render: () => null }));

export const W5301: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5301}
      pista="long-day.mp3"
      nivelMusica={0.9}
      subtitulos="caja"
      subY={440}
      fondoFijo={({ inicios }) => <Escenario inicios={inicios} voz={voz} />}
    />
  ) : null;
