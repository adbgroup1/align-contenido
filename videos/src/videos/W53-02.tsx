// W53-02 · «Pagaron 1.650 millones por YouTube. Hoy los factura en 10 días»
// (H84 variación 1 de 2 + H61; escala W52-13 Marvel: compra histórica contra lo que hace hoy, HUD que corre).
// Estilo documental 2D (PersonaPlana, formas planas) + HUD arriba todo el vídeo + calendario DÍA 1 → DÍA 10 (PROGRESO).
// Sin logos (ni de YouTube ni de Google: solo el nombre en texto simple) y sin caras reales: el Comprador (traje,
// maletín) y el Vendedor (sudadera, joven) son genéricos. El gato pixelado es nuestro.
// Cifras: compra anunciada el 9 oct 2006 por 1.650 M$ en acciones (nota de prensa de Google); fundada en feb 2005;
// ingresos 2025 de YouTube > 60.000 M$ (anuncios + suscripciones; Alphabet, resultados Q4 2025, 4 feb 2026);
// 60.000 / 365 = 164,4 M$ al día; 1.650 / 164,4 = 10,04 ≈ 10 días. «Facturar» = ingresos, no beneficio.
import React from "react";
import { Audio, interpolate, Sequence, staticFile } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, clamp, en, entrada, F, useSeg } from "../estilos";
import { DOC, PersonaPlana } from "../estilos/documental";

export const EXTRA_W5302: Record<string, number> = { wow: 0.4, giro: 0.5, cta: 1.0 };

const SUELO = 1370;
const ROJO = "#EF4444";
const VERDE = "#4ADE80";
const NAVY = "#1E3A8A";
const NAVY2 = "#172554";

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

/* ---------- Oficina 2006 (fondo) ---------- */
const Oficina: React.FC<{ t: number }> = ({ t }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <rect x={0} y={0} width={1080} height={SUELO - 40} fill="#1F2B5C" />
    {/* ventana con ciudad */}
    <rect x={70} y={560} width={420} height={330} rx={14} fill="#0B1026" stroke="#3445A8" strokeWidth={10} />
    {Array.from({ length: 6 }, (_, i) => (
      <rect key={i} x={95 + i * 66} y={700 - ((i * 47) % 110)} width={50} height={200 + ((i * 47) % 110)} fill="#26346E" />
    ))}
    {Array.from({ length: 14 }, (_, i) => (
      <rect key={i} x={105 + (i % 6) * 66} y={720 + Math.floor(i / 6) * 50} width={14} height={18} fill={DOC.ambar} opacity={0.35 + 0.4 * Math.abs(Math.sin(t * 1.3 + i))} />
    ))}
    <line x1={280} y1={560} x2={280} y2={890} stroke="#3445A8" strokeWidth={8} />
    <rect x={0} y={SUELO - 40} width={1080} height={700} fill="#3B2A1E" />
    {Array.from({ length: 9 }, (_, i) => (
      <rect key={i} x={i * 130} y={SUELO - 40} width={4} height={700} fill="#2A1C12" />
    ))}
  </svg>
);

/* ---------- Maletín abierto con billetes ---------- */
const Maletin: React.FC<{ x: number; y: number; escala?: number; lleno?: number }> = ({ x, y, escala = 1, lleno = 1 }) => (
  <div style={{ position: "absolute", left: x - 160, top: y - 200, width: 320, height: 200, scale: String(escala), transformOrigin: "50% 100%" }}>
    <svg width={320} height={200} viewBox="0 0 320 200" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <path d="M10 20 L310 20 L290 -40 L30 -40 Z" fill="#5B2A10" stroke="#3B1A08" strokeWidth={5} />
      <rect x={10} y={60} width={300} height={140} rx={14} fill="#7C2D12" stroke="#451A03" strokeWidth={6} />
      <rect x={135} y={-70} width={50} height={26} rx={8} fill="none" stroke="#451A03" strokeWidth={7} />
    </svg>
    {Array.from({ length: Math.round(9 * lleno) }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: 30 + (i % 3) * 90, top: 72 - Math.floor(i / 3) * 20, width: 86, height: 40, borderRadius: 4, background: `linear-gradient(180deg, ${VERDE}, #15803D)`, border: "2px solid #0B3B1E", rotate: `${((i * 13) % 10) - 5}deg` }} />
    ))}
  </div>
);

/* ---------- Gato pixelado (nuestro) ---------- */
const GATO = [
  "..X....X..",
  ".XXX..XXX.",
  ".XXXXXXXX.",
  "XXOXXXXOXX",
  "XXXXPPXXXX",
  ".XXXXXXXX.",
  "..XXXXXX..",
  "..XX..XX..",
];
const GatoPixel: React.FC<{ x: number; y: number; px: number; t: number; gafas?: boolean }> = ({ x, y, px, t, gafas }) => {
  const baile = Math.sin(t * 8);
  return (
    <div style={{ position: "absolute", left: x - 5 * px, top: y - 8 * px + Math.abs(baile) * -px, rotate: `${baile * 10}deg` }}>
      {GATO.map((fila, r) =>
        fila.split("").map((c, k) =>
          c === "." ? null : (
            <div key={`${r}-${k}`} style={{ position: "absolute", left: k * px, top: r * px, width: px, height: px, background: c === "O" ? (gafas ? "#0B1026" : "#111827") : c === "P" ? "#F472B6" : DOC.ambar }} />
          ),
        ),
      )}
      {gafas ? (
        <div style={{ position: "absolute", left: 1 * px, top: 2.7 * px, width: 8 * px, height: 1.6 * px, display: "flex", justifyContent: "space-between" }}>
          <div style={{ width: 3.2 * px, height: 1.6 * px, background: "#0B1026", borderRadius: px * 0.4, boxShadow: "inset 4px 4px 0 rgba(255,255,255,0.35)" }} />
          <div style={{ width: 3.2 * px, height: 1.6 * px, background: "#0B1026", borderRadius: px * 0.4, boxShadow: "inset 4px 4px 0 rgba(255,255,255,0.35)" }} />
        </div>
      ) : null}
    </div>
  );
};

/* ---------- Pantallita 2006 ---------- */
const Pantallita: React.FC<{ x: number; y: number; t: number; nombre: number; postit: number }> = ({ x, y, t, nombre, postit }) => (
  <div style={{ position: "absolute", left: x - 230, top: y, width: 460, height: 380 }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 460, height: 320, borderRadius: 22, background: "#CBD5E1", border: "10px solid #475569" }} />
    <div style={{ position: "absolute", left: 30, top: 70, width: 400, height: 220, borderRadius: 8, background: "#0F172A", overflow: "hidden", filter: "contrast(1.1)" }}>
      <GatoPixel x={200} y={190} px={16} t={t} />
      {/* rayas de baja resolución */}
      {Array.from({ length: 22 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: i * 10, height: 3, background: "rgba(255,255,255,0.06)" }} />
      ))}
    </div>
    {/* barra del nombre */}
    <div style={{ position: "absolute", left: 30, top: 16, width: 400, height: 46, borderRadius: 8, background: "#F8FAFC", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.inter, fontWeight: 900, fontSize: 38, color: "#0B1026", letterSpacing: 4, opacity: nombre }}>YOUTUBE</div>
    {postit > 0.01 ? (
      <div style={{ position: "absolute", left: 120, top: 4 + (1 - postit) * 520, width: 220, height: 70, rotate: `${-6 + (1 - postit) * 50}deg`, background: "#FDE047", boxShadow: "0 6px 0 rgba(0,0,0,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.marker, fontSize: 52, color: "#0B1026", opacity: Math.min(1, postit * 1.5) }}>???</div>
    ) : null}
    <div style={{ position: "absolute", left: 200, top: 320, width: 60, height: 50, background: "#475569" }} />
  </div>
);

/* ---------- Calendario de pared ---------- */
const Calendario: React.FC<{ x: number; y: number; anio: string; dia: number; escala?: number; flip: number }> = ({ x, y, anio, dia, escala = 1, flip }) => (
  <div style={{ position: "absolute", left: x - 170, top: y, width: 340, height: 360, scale: String(escala), transformOrigin: "50% 0%" }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: 18, background: "#F8FAFC", boxShadow: "0 14px 30px rgba(0,0,0,0.45)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 90, borderRadius: "18px 18px 0 0", background: ROJO, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.anton, fontSize: 60, color: "white", letterSpacing: 4 }}>{anio}</div>
    {[70, 270].map((cx) => (
      <div key={cx} style={{ position: "absolute", left: cx - 12, top: -18, width: 24, height: 40, borderRadius: 12, background: "#475569" }} />
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 100, textAlign: "center", fontFamily: F.anton, fontSize: 52, color: "#475569" }}>DÍA</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: F.inter, fontWeight: 900, fontSize: 170, lineHeight: 1.1, color: "#0B1026", fontVariantNumeric: "tabular-nums" }}>{dia}</div>
    {/* hoja que se arranca */}
    {flip > 0.01 && flip < 0.99 ? (
      <div style={{ position: "absolute", left: 0, right: 0, top: 90, height: 270, background: "#E2E8F0", transformOrigin: "50% 0%", transform: `perspective(600px) rotateX(${flip * 110}deg)`, opacity: 1 - flip, borderRadius: "0 0 18px 18px" }} />
    ) : null}
  </div>
);

/* ---------- Balanza ---------- */
const Balanza: React.FC<{ k: number; t: number }> = ({ k, t }) => {
  const ang = Math.sin(t * 2.2) * 9;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: Math.min(1, k), scale: String(0.8 + 0.2 * k), transformOrigin: "540px 1000px" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={525} y={760} width={30} height={520} fill="#CBD5E1" />
        <rect x={420} y={1270} width={240} height={30} rx={10} fill="#CBD5E1" />
        <g transform={`rotate(${ang} 540 760)`}>
          <rect x={220} y={750} width={640} height={20} rx={10} fill="#E2E8F0" />
          <line x1={240} y1={760} x2={240} y2={930} stroke="#CBD5E1" strokeWidth={5} />
          <line x1={840} y1={760} x2={840} y2={930} stroke="#CBD5E1" strokeWidth={5} />
        </g>
        <circle cx={540} cy={760} r={22} fill={DOC.ambar} />
      </svg>
      {/* platos (siguen la inclinación) */}
      {[
        { cx: 240, dy: -Math.sin((ang * Math.PI) / 180) * 300 },
        { cx: 840, dy: Math.sin((ang * Math.PI) / 180) * 300 },
      ].map((p, i) => (
        <div key={i} style={{ position: "absolute", left: p.cx - 150, top: 930 + p.dy, width: 300, height: 40, borderRadius: "0 0 150px 150px", background: "#94A3B8" }}>
          {i === 0 ? (
            <div style={{ position: "absolute", left: 0, top: -150, scale: "0.7", transformOrigin: "50% 100%" }}>
              <Maletin x={150} y={160} />
            </div>
          ) : (
            <div style={{ position: "absolute", left: 40, top: -100, width: 220, height: 96, rotate: "-5deg", background: "#FDE047", boxShadow: "0 6px 0 rgba(0,0,0,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.marker, fontSize: 68, color: "#0B1026" }}>???</div>
          )}
        </div>
      ))}
    </div>
  );
};

/* ---------- Pared de maletines (apuestas) ---------- */
const ParedApuestas: React.FC<{ t: number; t0: number }> = ({ t, t0 }) => (
  <>
    {Array.from({ length: 20 }, (_, i) => {
      const c = i % 4;
      const r = Math.floor(i / 4);
      const exito = i === 9;
      const ap = entrada(t, t0 + ((i * 7) % 20) * 0.05, 0.25);
      const tacha = !exito && i % 5 !== 2 ? entrada(t, t0 + 1.4 + ((i * 3) % 20) * 0.06, 0.2) : 0;
      return (
        <div key={i} style={{ position: "absolute", left: 120 + c * 220, top: 560 + r * 140, width: 180, height: 110, opacity: ap, scale: String(0.6 + 0.4 * ap) }}>
          <div style={{ position: "absolute", left: 0, top: 18, width: 180, height: 92, borderRadius: 12, background: exito ? "#B45309" : "#7C2D12", border: `5px solid ${exito ? DOC.ambar : "#451A03"}`, boxShadow: exito ? `0 0 24px ${DOC.ambar}` : "none" }} />
          <div style={{ position: "absolute", left: 70, top: 0, width: 40, height: 22, borderRadius: 6, border: "5px solid #451A03" }} />
          <div style={{ position: "absolute", left: 52, top: 36, width: 76, height: 56, borderRadius: 8, background: "#F8FAFC", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.anton, fontSize: 44, color: "#0B1026" }}>{exito ? "✓" : "?"}</div>
          {tacha > 0 ? (
            <svg width={200} height={130} viewBox="0 0 200 130" style={{ position: "absolute", left: -10, top: -6 }}>
              <path d={`M10 10 L${10 + 180 * tacha} ${10 + 110 * tacha}`} stroke={ROJO} strokeWidth={14} strokeLinecap="round" />
              <path d={`M190 10 L${190 - 180 * tacha} ${10 + 110 * tacha}`} stroke={ROJO} strokeWidth={14} strokeLinecap="round" />
            </svg>
          ) : null}
        </div>
      );
    })}
  </>
);

const fmtM = (n: number) => `${Math.round(n).toLocaleString("es-MX").replace(/,/g, ".")} M$`;

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = usaPalabra(voz, inicios);
  const ini = (id: string) => inicios[id].escena / 30;

  const tDiez = w("hook", "diez", 3.6);
  const tProm = ini("promesa");
  const tApuesta = w("promesa", "apuesta", 2.8);
  const tCompra = ini("compra");
  const tCaseros = w("compra", "caseros", 2.0);
  const tGoogle = w("compra", "google", 4.0);
  const tVend = ini("vendedor");
  const tDem = ini("demasiado");
  const tDemas = w("demasiado", "demasiado", 1.0);
  const tCal = w("demasiado", "calendario", 2.2);
  const tWow = ini("wow");
  const tSesenta = w("wow", "sesenta", 2.2);
  const tCiento = w("wow", "ciento", 4.0);
  const tDia = w("wow", "día", 6.0);
  const tLoco = ini("loco");
  const tGiro = ini("giro");
  const tBien = w("giro", "bien", 4.4);
  const tOtras = w("giro", "otras", 5.2);
  const tViendo = w("giro", "viendo", 7.4);
  const tCta = ini("cta");

  // ---- calendario: del día 1 al día 10 durante el wow ----
  const tC0 = tCiento - 0.2;
  const tC1 = tDia + 0.9;
  const prog = interpolate(t, [tC0, tC1], [0, 1], clamp);
  const diaF = 1 + prog * 9;
  const dia = t < tC0 ? 1 : Math.min(10, Math.floor(diaF + 1e-6));
  const flip = t >= tC0 && t < tC1 + 0.2 ? (diaF % 1) : 0;
  const facturado = t < tC0 ? 0 : Math.min(1650, prog * 1650);
  const llega10 = t >= tC1;

  // ---- HUD ----
  type H = { linea: string; cifra: string; nota?: string; color: string };
  let hud: H;
  if (t < tProm) hud = { linea: "PAGARON 1.650 M$ · HOY LO FACTURA EN", cifra: "10 DÍAS", color: VERDE };
  else if (t < tCompra) hud = { linea: "1.650 M$ · ¿POR QUÉ?", cifra: "PRECIO = ¿?", color: DOC.ambar };
  else if (t < tDem) hud = { linea: "9 OCT 2006 · YOUTUBE", cifra: "1.650 M$", nota: "en acciones · nota de prensa de Google", color: VERDE };
  else if (t < tCal) hud = { linea: "2006", cifra: "¿DEMASIADO?", color: ROJO };
  else if (t < tWow) hud = { linea: "2025 · FACTURADO", cifra: "0 M$", color: DOC.coral };
  else if (t < tLoco) hud = { linea: llega10 ? "DÍA 10 · YA SE PAGÓ" : `2025 · FACTURADO · DÍA ${dia}`, cifra: fmtM(facturado), nota: "2025: + de 60.000 M$ (anuncios y suscripciones) · ≈164 M$ al día · ingresos, no beneficio", color: VERDE };
  else if (t < tGiro) hud = { linea: "1.650 M$ = 10 DÍAS", cifra: "¿Y LO MÁS LOCO?", color: DOC.ambar };
  else if (t < tCta) hud = { linea: "PRECIO =", cifra: "APUESTA SOBRE EL FUTURO", nota: "No es una recomendación de inversión", color: DOC.ambar };
  else hud = { linea: "MÁNDASELO AL QUE DICE", cifra: "TODO LO CARO ES UNA ESTAFA", color: VERDE };
  const cambios = [tDiez - 0.1, tProm, tCompra, tDem, tCal, tWow, tC1, tLoco, tGiro, tCta];
  const ultimo = cambios.filter((c) => t >= c).sort((a, b) => b - a)[0] ?? -9;
  const golpe = Math.exp(-(t - ultimo) * 8);

  // ---- fases ----
  const fOficina = t < tGiro ? 1 : 0;
  const kBal = ventana(t, tProm + 0.05, tCompra + 0.1, 0.3);
  const kPant = ventana(t, tCompra + 0.05, tDem + 0.3, 0.3);
  const postit = interpolate(t, [tCaseros - 0.2, tCaseros + 0.5], [1, 0], clamp);
  const nombre = interpolate(t, [tCaseros - 0.1, tCaseros + 0.4], [0, 1], clamp);
  const kNego = t < tProm || (t >= tVend - 0.2 && t < tCal) ? 1 : 0;
  const compX = t < tVend ? 330 : interpolate(t, [tVend + 0.3, tVend + 1.6], [330, -250], { ...clamp, easing: (x) => x * x });
  const apreton = t < tProm - 0.2;
  const kSusurro = ventana(t, tVend, tDem + 0.2, 0.25);
  const kSelloDem = ventana(t, tDemas - 0.1, tCal, 0.25);
  // calendario: pequeño a la derecha en el hook, grande en el centro desde «calendario»
  const kCalGrande = interpolate(t, [tCal - 0.1, tCal + 0.5], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const alejar = interpolate(t, [tLoco, tLoco + 1.4], [1, 0.62], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  const calX = interpolate(kCalGrande, [0, 1], [860, 540]);
  const calY = interpolate(kCalGrande, [0, 1], [600, 560]);
  const calE = interpolate(kCalGrande, [0, 1], [0.62, 1.45]) * alejar;
  const anio = t < tCal ? "2006" : "2025";
  const kMaletinCae = interpolate(t, [tC1 - 0.1, tC1 + 0.5], [0, 1], clamp);

  // ---- giro: pared de apuestas → todo dentro de un móvil ----
  const kGiro = entrada(t, tGiro, 0.3);
  const zoomOut = interpolate(t, [tViendo - 0.4, tViendo + 0.8], [1, 0.42], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const kMovil = interpolate(t, [tViendo - 0.4, tViendo + 0.3], [0, 1], clamp);
  const kGatoStar = entrada(t, tViendo + 0.5, 0.3);

  // ---- cierre ----
  const kCta = entrada(t, tCta, 0.3);
  const dedos = Math.floor((t - tCta) * 3) % 5;

  const sac = [tDiez - 0.1, tDemas, tC1, tOtras].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 9 * sac;
  const dy = Math.cos(t * 77) * 7 * sac;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#1F2B5C" }}>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        {fOficina ? (
          <>
            <Oficina t={t} />
            {/* balanza (promesa) */}
            {kBal > 0 ? <Balanza k={kBal} t={t} /> : null}

            {/* pantallita 2006 (compra) */}
            {kPant > 0 ? (
              <div style={{ opacity: Math.min(1, kPant), scale: String(1.15 + 0.2 * kPant), transformOrigin: "540px 560px" }}>
                <Pantallita x={540} y={560} t={t} nombre={nombre} postit={postit} />
              </div>
            ) : null}

            {/* calendario */}
            {t < tCompra || t >= tDem ? (
              <div style={{ opacity: t < tProm ? 1 : entrada(t, tDem, 0.3) }}>
                <Calendario x={calX} y={calY} anio={anio} dia={dia} escala={calE} flip={flip} />
                {/* el maletín entero cabe en una hoja */}
                {kMaletinCae > 0 && t < tGiro ? (
                  <div style={{ position: "absolute", left: 0, top: 0, opacity: Math.min(1, kMaletinCae * 2) }}>
                    <Maletin x={interpolate(kMaletinCae, [0, 1], [540, 905])} y={interpolate(kMaletinCae, [0, 1], [380, 1070])} escala={0.5 * alejar} />
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* negociación: comprador + vendedor */}
            {kNego ? (
              <>
                {t < tProm ? <Maletin x={540} y={SUELO - 30} lleno={1} /> : null}
                <PersonaPlana x={compX} y={SUELO - 40} escala={1.2} cuerpo={NAVY} cuerpo2={NAVY2} ojos={t < tProm ? "sorpresa" : "abiertos"} boca={t < tProm ? "preocupado" : "sonrisa"} brazoDer={apreton ? 75 : 30} brazoIzq={20} semilla={1}>
                  {!apreton ? <rect x={-30} y={0} width={60} height={80} rx={4} fill="#F8FAFC" stroke="#94A3B8" strokeWidth={4} /> : null}
                </PersonaPlana>
                {/* gotas de sudor del comprador */}
                {t < tProm
                  ? [0, 1].map((i) => {
                      const ph = ((t * 1.3 + i * 0.5) % 1);
                      return <div key={i} style={{ position: "absolute", left: compX + 50 + i * 26, top: SUELO - 40 - 520 + ph * 90, width: 18, height: 26, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "#93C5FD", opacity: 1 - ph }} />;
                    })
                  : null}
                {t < tProm ? (
                  <svg width={50} height={137} viewBox="0 0 40 110" style={{ position: "absolute", left: compX - 25, top: SUELO - 40 - 328 }}>
                    <path d="M12 0 L28 0 L24 14 L32 86 L20 104 L8 86 L16 14 Z" fill={ROJO} stroke="#991B1B" strokeWidth={3} />
                  </svg>
                ) : null}
                {/* vendedor joven con sudadera */}
                <PersonaPlana x={760} y={SUELO - 40} escala={1.05} cuerpo={DOC.coral} cuerpo2={DOC.coralOsc} ojos={t < tProm ? "abiertos" : "guino"} boca={t < tProm ? "sonrisa" : "picara"} brazoDer={apreton ? 80 : 25} brazoIzq={15} espejo semilla={3} />
                {/* capucha */}
                <div style={{ position: "absolute", left: 760 - 100, top: SUELO - 40 - 440 * 1.05 + 150, width: 200, height: 60, borderRadius: "0 0 100px 100px", border: `14px solid ${DOC.coralOsc}`, borderTop: "none" }} />
                {/* socio */}
                {t >= tVend - 0.2 ? (
                  <div style={{ opacity: entrada(t, tVend - 0.2, 0.3) }}>
                    <PersonaPlana x={960} y={SUELO - 40} escala={0.95} cuerpo={DOC.turquesa} cuerpo2={DOC.turquesaOsc} lentes ojos="sorpresa" boca="o" brazoDer={20} brazoIzq={20} espejo semilla={5} />
                  </div>
                ) : null}
                {kSusurro > 0 ? (
                  <div style={{ position: "absolute", left: 520, top: 640, width: 470, scale: String(kSusurro), transformOrigin: "80% 100%" }}>
                    <div style={{ background: "white", borderRadius: 30, padding: "18px 24px", fontFamily: F.anton, fontSize: 56, color: "#0B1026", textAlign: "center", lineHeight: 1.05, boxShadow: "0 8px 0 rgba(0,0,0,0.25)" }}>¿Y SI PEDIMOS <span style={{ color: ROJO }}>1.700</span>?</div>
                    <div style={{ marginLeft: 300, width: 0, height: 0, borderLeft: "24px solid transparent", borderRight: "24px solid transparent", borderTop: "34px solid white" }} />
                  </div>
                ) : null}
                {t >= tVend + 0.3 && t < tDem ? (
                  <div style={{ position: "absolute", left: Math.max(30, compX - 120), top: 960, fontFamily: F.anton, fontSize: 52, color: DOC.ambar, rotate: "-6deg", opacity: entrada(t, tVend + 0.3, 0.25), textShadow: "0 4px 0 #0B1026" }}>¡FIRMADO!</div>
                ) : null}
              </>
            ) : null}

            {kSelloDem > 0 ? (
              <div style={{ position: "absolute", left: 0, right: 0, top: 1020, textAlign: "center" }}>
                <span style={{ display: "inline-block", rotate: "-10deg", scale: String(1.8 - 0.8 * Math.min(1, kSelloDem)), opacity: Math.min(1, kSelloDem), fontFamily: F.anton, fontSize: 90, color: ROJO, border: `9px solid ${ROJO}`, borderRadius: 18, padding: "0 24px", background: "rgba(255,255,255,0.92)" }}>¿DEMASIADO?</span>
              </div>
            ) : null}

            {/* campanita del día 10 */}
            {llega10 && t < tGiro ? (
              <div style={{ position: "absolute", left: 0, right: 0, top: 1100, textAlign: "center", opacity: entrada(t, tC1, 0.2) }}>
                <span style={{ display: "inline-block", background: VERDE, color: "#0B1026", fontFamily: F.anton, fontSize: 64, padding: "6px 30px", borderRadius: 24, border: "6px solid #0B1026", rotate: `${Math.sin((t - tC1) * 14) * 6 * Math.exp(-(t - tC1) * 2)}deg` }}>DÍA 10: PAGADO</span>
              </div>
            ) : null}
          </>
        ) : null}

        {/* ===== Giro: la pared de apuestas, dentro de tu móvil ===== */}
        {kGiro > 0 && t < tCta ? (
          <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kGiro), background: `radial-gradient(ellipse at 50% 55%, ${DOC.indigo} 0%, ${DOC.noche} 75%)` }}>
            <div style={{ position: "absolute", inset: 0, scale: String(zoomOut), transformOrigin: "540px 900px" }}>
              <ParedApuestas t={t} t0={tGiro + 0.2} />
              {/* marco del móvil que aparece al alejar */}
              <div style={{ position: "absolute", left: 60, top: 380, width: 960, height: 1100, borderRadius: 60, border: `${30 * kMovil}px solid #111827`, boxShadow: kMovil > 0 ? `0 0 0 ${6 * kMovil}px #475569` : "none", opacity: kMovil }} />
            </div>
            {/* el gato de 2006, ahora con gafas y representante */}
            {kGatoStar > 0 ? (
              <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: Math.min(1, kGatoStar) }}>
                <GatoPixel x={540} y={1060} px={12 + 6 * kGatoStar} t={t} gafas />
                <div style={{ position: "absolute", left: 640, top: 1060, rotate: "6deg", background: "#F8FAFC", color: "#0B1026", fontFamily: F.marker, fontSize: 34, padding: "6px 14px", borderRadius: 8, border: "4px solid #0B1026", scale: String(kGatoStar) }}>MI REPRESENTANTE →</div>
              </div>
            ) : null}
            {t >= tBien - 0.1 && t < tViendo - 0.4 ? (
              <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontFamily: F.anton, fontSize: 60, color: "#F8FAFC", textShadow: "0 4px 0 #0B1026" }}>
                <span style={{ color: VERDE, opacity: entrada(t, tBien - 0.1, 0.2) }}>1 SALIÓ BIEN</span>
                <span style={{ opacity: entrada(t, tOtras - 0.1, 0.2) }}> · <span style={{ color: ROJO }}>MUCHAS, NO</span></span>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* ===== Cierre: el vendedor de 2006 sigue haciendo la cuenta ===== */}
        {kCta > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kCta) }}>
            <Oficina t={t} />
            <div style={{ position: "absolute", inset: 0, background: "rgba(11,16,38,0.35)" }} />
            <PersonaPlana x={540} y={SUELO - 40} escala={1.15} cuerpo={DOC.coral} cuerpo2={DOC.coralOsc} ojos="abajo" boca="preocupado" brazoDer={70 + 10 * Math.sin(t * 6)} brazoIzq={60} semilla={3} />
            <div style={{ position: "absolute", left: 540 - 110, top: SUELO - 40 - 440 * 1.15 + 165, width: 220, height: 66, borderRadius: "0 0 110px 110px", border: `15px solid ${DOC.coralOsc}`, borderTop: "none" }} />
            <div style={{ position: "absolute", left: 640, top: 760, fontFamily: F.marker, fontSize: 64, color: DOC.ambar, rotate: "8deg", textShadow: "0 4px 0 #0B1026" }}>{["1.650…", "÷ 10…", "= 165…", "¿×365?", "…"][dedos]}</div>
            <div style={{ position: "absolute", left: 140, top: 760, fontFamily: F.anton, fontSize: 50, color: "#F8FAFC", opacity: 0.85 }}>2006</div>
          </div>
        ) : null}
      </div>

      {/* ===== HUD ===== */}
      <div style={{ position: "absolute", top: 225, left: 90, right: 120, height: 230 }}>
        <div style={{ position: "absolute", inset: 0, background: "#0B1220", border: `7px solid ${hud.color}`, borderRadius: 30, scale: String(1 + 0.05 * golpe), boxShadow: `0 0 ${18 + 36 * golpe}px ${hud.color}88, 0 14px 30px rgba(0,0,0,0.4)` }}>
          <div style={{ position: "absolute", left: 26, right: 26, top: 14, fontFamily: F.anton, fontSize: hud.linea.length > 22 ? 46 : 58, color: hud.color, lineHeight: 1.05, textAlign: "center" }}>{hud.linea}</div>
          <div style={{ position: "absolute", left: 20, right: 20, top: 84, fontFamily: F.inter, fontWeight: 900, fontSize: hud.cifra.length > 22 ? 50 : hud.cifra.length > 18 ? 58 : hud.cifra.length > 12 ? 82 : 104, color: "#F8FAFC", lineHeight: 1.1, textAlign: "center", fontVariantNumeric: "tabular-nums", marginTop: hud.cifra.length > 18 ? 22 : 0, whiteSpace: "nowrap" }}>{hud.cifra}</div>
        </div>
      </div>
      {t < tProm ? (
        <div style={{ position: "absolute", top: 410, right: 150, rotate: "-7deg", background: "#FDE047", padding: "2px 22px", fontFamily: F.marker, fontSize: 50, color: "#0B1026", boxShadow: "0 6px 0 rgba(0,0,0,0.3)" }}>???</div>
      ) : null}
      {hud.nota ? (
        <div style={{ position: "absolute", top: 468, left: 90, right: 120, textAlign: "center", fontFamily: F.inter, fontWeight: 700, fontSize: 27, color: "rgba(248,250,252,0.94)", lineHeight: 1.35 }}>
          <span style={{ background: "rgba(11,16,38,0.82)", padding: "4px 14px", borderRadius: 10, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>{hud.nota}</span>
        </div>
      ) : null}

      {/* progreso DÍA 1 → 10 */}
      {t >= tCal && t < tGiro ? (
        <div style={{ position: "absolute", top: 1215, left: 130, right: 160, display: "flex", justifyContent: "space-between", opacity: entrada(t, tCal, 0.3) * (t < tLoco ? 1 : interpolate(t, [tLoco, tLoco + 0.6], [1, 0.4], clamp)) }}>
          {Array.from({ length: 10 }, (_, i) => {
            const on = t >= tC0 && dia >= i + 1;
            return <div key={i} style={{ width: 62, height: 30, borderRadius: 15, background: on ? VERDE : "#334155", border: "3px solid #0B1026", scale: on && dia === i + 1 && !llega10 ? "1.25" : "1" }} />;
          })}
        </div>
      ) : null}

      {t >= tCta + 0.2 ? <Aviso y={1262} caja texto="Ingresos, no beneficio. Lo pasado no garantiza nada. Contenido informativo, no es asesoramiento financiero." /> : null}

      {/* efectos */}
      <Sfx s="impacto" volumen={0.45} en={0.05} />
      {[0, 0.3, 0.6].map((d) => (
        <SfxArchivo key={d} src="sfx/caja-registradora.mp3" en={0.6 + d} volumen={0.2} />
      ))}
      <Sfx s="impacto" volumen={0.5} en={tDiez - 0.1} />
      <Sfx s="pop" volumen={0.35} en={tProm + 0.1} />
      <Sfx s="pop" volumen={0.4} en={tApuesta} />
      <SfxArchivo src="sfx/papel.mp3" en={tCaseros - 0.2} volumen={0.5} />
      <Sfx s="ding" volumen={0.35} en={tGoogle} />
      <Sfx s="pop" volumen={0.4} en={tVend} />
      <Sfx s="swoosh" volumen={0.3} en={tVend + 0.4} />
      <SfxArchivo src="sfx/sello.mp3" en={tDemas - 0.05} volumen={0.5} />
      <Sfx s="whoosh" volumen={0.35} en={tCal - 0.1} />
      <Sfx s="pop" volumen={0.35} en={tSesenta} />
      <Sfx s="riser" volumen={0.28} en={tC0 - 1.2} />
      {Array.from({ length: 10 }, (_, i) => (
        <SfxArchivo key={i} src="sfx/caja-registradora.mp3" en={tC0 + (i * (tC1 - tC0)) / 10} volumen={0.16} />
      ))}
      <Sfx s="ding" volumen={0.5} en={tC1} />
      <Chispas en={tC1} x={540} y={1160} color={VERDE} n={24} />
      <Sfx s="whoosh" volumen={0.3} en={tLoco} />
      <Sfx s="pop" volumen={0.3} en={tGiro + 0.2} />
      <Sfx s="impacto" volumen={0.4} en={tOtras} />
      <Sfx s="swoosh" volumen={0.35} en={tViendo - 0.4} />
      <Sfx s="pop" volumen={0.4} en={tViendo + 0.5} />
      <Sfx s="click" volumen={0.4} en={tCta + 0.1} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "promesa", "compra", "vendedor", "demasiado", "wow", "loco", "giro", "cta"].map((id) => ({ id, render: () => null }));

export const W5302: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5302}
      pista="tech-synthpop.mp3"
      nivelMusica={0.9}
      subtitulos="caja"
      subY={440}
      fondoFijo={({ inicios }) => <Escenario inicios={inicios} voz={voz} />}
    />
  ) : null;
