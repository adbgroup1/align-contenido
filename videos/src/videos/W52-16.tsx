import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, clamp, en, entrada, F, useSeg } from "../estilos";
import { FT, Ticket } from "../estilos/ticket";
import type { LineaTicket } from "../estilos/ticket";

// W52-16 · EXPRÉS · «Los Vengadores llevan 1.300 M: de tu entrada de 10 $, ¿cuánto se queda el estudio?» · ESTILO ticket.
// FORMATO: pregunta trampa A/B/C. HUD arriba con los tres botones (PROGRESO: A se tacha, B = EE. UU., C = China);
// debajo, la entrada de cine que se corta (mitad, luego en cuatro); abajo, la impresora térmica con el desglose.
// Cifras SOLO del guion: +1.300 M$ (The Numbers / Deadline, 25-27 dic 2026), estudio ~5 de 10 en EE. UU.,
// ~2,50 en China (25 % para películas extranjeras), palomitas ~80 % de margen bruto (AMC, 9 meses de 2025).
// Sin póster, personajes ni logotipos: la película solo se nombra.

export const EXTRA_W5216: Record<string, number> = { hook: -0.1, elige: 0, mitad: 0.1, bucle: 0, wow: 0.25, cierre: 0.9 };

const SfxX: React.FC<{ s: string; en?: number; volumen?: number }> = ({ s, en: e = 0, volumen = 0.4 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(e * fps))} layout="none" durationInFrames={Math.round(2.5 * fps)}>
      <Audio src={staticFile(s)} volume={volumen} />
    </Sequence>
  );
};

const ORO = "#FACC15";
const ROJO = "#DC2626";
const CREMA = "#FFF7E6";
const NOCHE = "#0B1220";
const VERDE = "#4ADE80";

/* ---------- dibujos ---------- */

/** Entrada de cine genérica (sin marca): troquel a la izquierda, perforación, «ENTRADA · 10 $». */
const Entrada: React.FC<{ x: number; y: number; w: number; h: number; rot?: number; brillo?: number }> = ({ x, y, w, h, rot = -4, brillo = 0 }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, rotate: `${rot}deg`, filter: `drop-shadow(0 20px 30px rgba(0,0,0,0.5)) drop-shadow(0 0 ${brillo * 40}px ${ORO})` }}>
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <path
        d={`M 30 0 H ${w - 30} A 30 30 0 0 0 ${w} 30 V ${h / 2 - 34} A 34 34 0 0 0 ${w} ${h / 2 + 34} V ${h - 30} A 30 30 0 0 0 ${w - 30} ${h} H 30 A 30 30 0 0 0 0 ${h - 30} V ${h / 2 + 34} A 34 34 0 0 0 0 ${h / 2 - 34} V 30 A 30 30 0 0 0 30 0 Z`}
        fill={ORO}
      />
      <rect x={18} y={18} width={w - 36} height={h - 36} rx={18} fill="none" stroke="#7C2D12" strokeWidth={5} strokeDasharray="2 0" />
      <line x1={w * 0.28} y1={14} x2={w * 0.28} y2={h - 14} stroke="#7C2D12" strokeWidth={5} strokeDasharray="10 12" />
    </svg>
    <div style={{ position: "absolute", left: 0, width: w * 0.28, top: 0, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ rotate: "-90deg", fontFamily: F.anton, fontSize: h * 0.13, color: "#7C2D12", whiteSpace: "nowrap" }}>Nº 0001</div>
    </div>
    <div style={{ position: "absolute", left: w * 0.28, right: 0, top: 0, bottom: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#7C2D12" }}>
      <div style={{ fontFamily: F.anton, fontSize: h * 0.2, lineHeight: 1 }}>ENTRADA</div>
      <div style={{ fontFamily: F.anton, fontSize: h * 0.36, lineHeight: 1.05, color: "#111" }}>10 $</div>
      <div style={{ fontFamily: FT.mono, fontWeight: 700, fontSize: h * 0.08 }}>SALA 3 · FILA G · ASIENTO 12</div>
    </div>
  </div>
);

/** Mano (dedo índice) que baja a pulsar. */
const Dedo: React.FC<{ x: number; y: number; color: string; s?: number; rot?: number }> = ({ x, y, color, s = 1, rot = 0 }) => (
  <svg width={90 * s} height={190 * s} viewBox="-45 -10 90 190" style={{ position: "absolute", left: x - 45 * s, top: y, rotate: `${rot}deg`, transformOrigin: "50% 0", overflow: "visible" }}>
    <rect x={-13} y={-10} width={26} height={70} rx={13} fill="#FCD9B6" stroke="#111" strokeWidth={4} />
    <rect x={-32} y={50} width={64} height={70} rx={22} fill="#FCD9B6" stroke="#111" strokeWidth={4} />
    <rect x={-30} y={118} width={60} height={70} fill={color} stroke="#111" strokeWidth={4} />
  </svg>
);

/** Tijera abierta/cerrada. */
const Tijera: React.FC<{ x: number; y: number; abre: number }> = ({ x, y, abre }) => (
  <svg width={160} height={160} viewBox="-80 -80 160 160" style={{ position: "absolute", left: x - 80, top: y - 80, overflow: "visible" }}>
    <g transform={`rotate(${-18 * abre})`}>
      <path d="M 0 0 L 70 -6 L 70 2 Z" fill="#CBD5E1" stroke="#111" strokeWidth={3} />
      <circle cx={-34} cy={-14} r={18} fill="none" stroke={ROJO} strokeWidth={9} />
      <line x1={-18} y1={-8} x2={2} y2={0} stroke={ROJO} strokeWidth={9} />
    </g>
    <g transform={`rotate(${18 * abre})`}>
      <path d="M 0 0 L 70 6 L 70 -2 Z" fill="#E2E8F0" stroke="#111" strokeWidth={3} />
      <circle cx={-34} cy={14} r={18} fill="none" stroke={ROJO} strokeWidth={9} />
      <line x1={-18} y1={8} x2={2} y2={0} stroke={ROJO} strokeWidth={9} />
    </g>
    <circle r={6} fill="#111" />
  </svg>
);

/** Cubo de palomitas genérico (rayas rojas, sin marca). */
const Palomitas: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <svg width={260 * s} height={300 * s} viewBox="-130 -150 260 300" style={{ position: "absolute", left: x - 130 * s, top: y - 150 * s, rotate: `${rot}deg`, overflow: "visible" }}>
    {[
      [-70, -70], [-30, -95], [15, -100], [60, -80], [90, -55], [-95, -45], [-45, -60], [30, -65], [0, -75], [70, -40], [-75, -25],
    ].map(([cx, cy], i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r={26} fill="#FFFBEB" stroke="#E5C07B" strokeWidth={3} />
        <circle cx={cx + 12} cy={cy - 8} r={14} fill="#FEF3C7" />
      </g>
    ))}
    <path d="M -110 -40 L 110 -40 L 85 140 L -85 140 Z" fill="#F8FAFC" stroke="#111" strokeWidth={5} />
    {[-70, -20, 30, 80].map((xx, i) => (
      <path key={i} d={`M ${xx - 15} -40 L ${xx + 15} -40 L ${xx * 0.78 + 12} 140 L ${xx * 0.78 - 12} 140 Z`} fill={ROJO} />
    ))}
    <rect x={-60} y={20} width={120} height={56} rx={10} fill={ORO} stroke="#111" strokeWidth={4} />
    <text x={0} y={60} textAnchor="middle" fontFamily={F.anton} fontSize={40} fill="#111">10 $</text>
  </svg>
);

/* ---------- la escena continua ---------- */
const Cine: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = (id: string, pre: string, def = 0) => {
    const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => x.t.replace(/[¡¿«…!?:.,]/g, "").toLowerCase().startsWith(pre.toLowerCase()));
    return en(inicios, id, p?.inicio ?? def);
  };
  const ini = (id: string) => en(inicios, id, 0);
  const fin = (inicios.cierre.escena + inicios.cierre.dur) / 30;

  const tEntrada = w("hook", "entrada", 3.89);
  const tCuanto = w("hook", "cuánto", 5.14);
  const tElige = ini("elige");
  const tNueve = w("elige", "nueve", 1.18);
  const tMitad = ini("mitad");
  const tCinco = w("mitad", "cinco", 1.27);
  const tOtra = w("mitad", "otra", 2.27);
  const tBucle = ini("bucle");
  const tChina = w("bucle", "china", 0.95);
  const tWow = ini("wow");
  const tPalom = w("wow", "palomitas", 5.01);
  const tOcho = w("wow", "ocho", 6.13);
  const tCierre = ini("cierre");

  // ---- marquesina: bombillas
  const bombillas = Array.from({ length: 14 }, (_, i) => i);

  // ---- botones A/B/C (HUD)
  const parpadeo = t < tElige ? (Math.floor(t * 4) % 3) : -1;
  const botones = [
    { k: "A", v: "9 $" },
    { k: "B", v: "5 $" },
    { k: "C", v: "2,50 $" },
  ];
  const tachaA = interpolate(t, [tCinco - 0.1, tCinco + 0.25], [0, 1], clamp);
  const marcaB = t >= tCinco ? 1 : 0;
  const marcaC = t >= tWow + 0.05 ? 1 : 0;
  const enCierre = t >= tCierre;

  // ---- entrada de cine (zona media): grande en el gancho, luego a la franja de reparto
  const kBaja = interpolate(t, [tMitad - 0.15, tMitad + 0.35], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const corte1 = interpolate(t, [tOtra - 0.35, tOtra], [0, 1], clamp);
  const corte2 = interpolate(t, [tWow + 0.05, tWow + 0.4], [0, 1], clamp);
  const tijeraOn = (t >= tOtra - 0.6 && t < tOtra + 0.3) || (t >= tWow - 0.2 && t < tWow + 0.6);
  const tijeraX = t < tBucle ? interpolate(t, [tOtra - 0.6, tOtra], [140, 540], clamp) : interpolate(t, [tWow - 0.2, tWow + 0.4], [140, 940], clamp);
  const abre = Math.abs(Math.sin(t * 14));

  // ---- tique
  const lineas: LineaTicket[] = [
    { en: tMitad + 0.2, concepto: "ENTRADA", importe: "10,00 $" },
    { en: tMitad + 0.5, concepto: "", tipo: "sep" },
    { en: tCinco, concepto: "ESTUDIO (EE. UU.)", importe: "~5,00" },
    { en: tOtra + 0.1, concepto: "CINE", importe: "~5,00" },
    { en: tChina - 0.1, concepto: "ESTUDIO (CHINA)", importe: t >= tWow + 0.05 ? "~2,50" : "  ?  " },
    { en: tPalom - 0.1, concepto: "PALOMITAS", importe: "10,00 $" },
    { en: tOcho, concepto: "MARGEN", importe: "~8 $", tipo: "total" },
  ];
  const ticketOn = t >= tMitad - 0.1 && t < tCierre + 0.2;
  const salePapel = tCierre - 0.35;

  // ---- dedos sobre A
  const kDedos = t >= tElige && t < tMitad ? 1 : 0;
  const pulsa = (f: number) => Math.max(0, Math.sin((t - tElige) * 10 + f)) * 26;

  // ---- palomitas que caen
  const caePal = interpolate(t, [tPalom - 0.25, tPalom + 0.25], [-500, 0], { ...clamp, easing: (x) => x * x });
  const palOn = t >= tPalom - 0.25 && t < tCierre;

  // ---- rótulo de la franja media (escenas 1-2)
  const hookOn = t < tMitad;
  const total = 1300;
  const latido = 1 + 0.06 * Math.max(0, Math.sin(t * 5));

  const sac = [0.02, tOcho, tCinco].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 11) : 0), 0);
  const dx = Math.sin(t * 90) * 10 * sac;
  const dy = Math.cos(t * 77) * 8 * sac;

  // ---- reparto de la franja (escena 3 en adelante)
  const franjaY = 545;
  const franjaW = 860;
  const franjaX = 540 - franjaW / 2 - 15;
  const piezasMitad = [
    { de: 0, a: 0.5, etq: "CINE", color: "#475569" },
    { de: 0.5, a: 1, etq: "ESTUDIO", color: ORO },
  ];
  const piezasChina = [
    { de: 0, a: 0.75, etq: "CINE + CHINA", color: "#475569" },
    { de: 0.75, a: 1, etq: "ESTUDIO", color: ORO },
  ];
  const piezas = t >= tWow + 0.05 ? piezasChina : piezasMitad;
  const sep = t >= tWow + 0.05 ? 22 * corte2 : 22 * corte1;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "linear-gradient(180deg, #3B0A12 0%, #22070C 45%, #120407 100%)" }}>
      {/* cortinas y moqueta */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={i} x={i * 126 - 10} y={0} width={60} height={1300} fill="#000" opacity={0.12} />
        ))}
        <rect x={0} y={1300} width={1080} height={620} fill="#1A0509" />
        {Array.from({ length: 12 }, (_, i) => (
          <circle key={i} cx={(i * 97) % 1080} cy={1340 + ((i * 53) % 500)} r={10} fill={ORO} opacity={0.07} />
        ))}
        {/* marquesina de bombillas arriba */}
        {bombillas.map((i) => {
          const on = Math.floor(t * 5 + i) % 2 === 0;
          return <circle key={i} cx={60 + i * 74} cy={212} r={10} fill={on ? "#FDE68A" : "#78350F"} opacity={on ? 1 : 0.6} />;
        })}
      </svg>

      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        {/* ---- HUD: botones A/B/C ---- */}
        <div style={{ position: "absolute", top: 248, left: 90, right: 120, display: "flex", justifyContent: "space-between", opacity: t >= tMitad && t < tCierre - 0.05 ? 0.95 : 1 }}>
          {botones.map((b, i) => {
            const brilla = parpadeo === i || (kDedos && i === 0) || (enCierre && Math.floor(t * 4) % 3 === i);
            const tachado = i === 0 && tachaA > 0 && !enCierre;
            const etiqueta = !enCierre && ((i === 1 && marcaB) || (i === 2 && marcaC)) ? (i === 1 ? "EE. UU." : "CHINA") : null;
            const borde = etiqueta ? VERDE : brilla ? ORO : "#475569";
            return (
              <div key={b.k} style={{ position: "relative", width: 270, height: 170, borderRadius: 30, background: brilla ? "#1E293B" : NOCHE, border: `7px solid ${borde}`, boxShadow: brilla ? `0 0 40px ${ORO}88` : "0 10px 20px rgba(0,0,0,0.5)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", scale: i === 0 && kDedos ? String(1 - pulsa(0) / 400) : "1" }}>
                <div style={{ fontFamily: F.anton, fontSize: 52, color: brilla ? ORO : CREMA, lineHeight: 1 }}>{b.k}</div>
                <div style={{ fontFamily: F.anton, fontSize: 64, color: CREMA, lineHeight: 1.05, opacity: tachado ? 0.45 : 1 }}>{b.v}</div>
                {tachado ? (
                  <svg width={270} height={170} style={{ position: "absolute", left: -7, top: -7 }}>
                    <line x1={30} y1={140} x2={30 + 210 * tachaA} y2={140 - 110 * tachaA} stroke={ROJO} strokeWidth={14} strokeLinecap="round" />
                  </svg>
                ) : null}
                {etiqueta ? (
                  <div style={{ position: "absolute", bottom: -26, background: VERDE, color: "#052e16", fontFamily: F.inter, fontWeight: 900, fontSize: 26, padding: "2px 14px", borderRadius: 999, scale: String(entrada(t, i === 1 ? tCinco : tWow + 0.05, 0.3)) }}>
                    {etiqueta}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        {/* dedos que pulsan A (escena 2) */}
        {kDedos ? (
          <div style={{ position: "absolute", inset: 0 }}>
            {[
              { x: 160, c: "#2563EB", r: -14, f: 0 },
              { x: 240, c: "#16A34A", r: 6, f: 1.7 },
              { x: 320, c: "#9333EA", r: 18, f: 3.1 },
            ].map((d, i) => (
              <Dedo key={i} x={d.x} y={360 - pulsa(d.f) + interpolate(t, [tElige, tElige + 0.3 + i * 0.1], [400, 0], clamp)} color={d.c} rot={180 + d.r} s={0.9} />
            ))}
          </div>
        ) : null}

        {/* ---- zona media, escenas 1-2: cifra + pregunta + entrada gigante ---- */}
        {hookOn ? (
          <div style={{ position: "absolute", inset: 0, opacity: 1 - kBaja }}>
            <div style={{ position: "absolute", top: 470, left: 90, right: 120, textAlign: "center" }}>
              <div style={{ display: "inline-block", background: "rgba(11,18,32,0.85)", borderRadius: 22, padding: "4px 28px" }}>
                <span style={{ display: "inline-block", fontFamily: F.anton, fontSize: 104, color: ORO, scale: String(latido) }}>+{total === 1300 ? "1.300" : total} M$</span>
                <span style={{ fontFamily: F.anton, fontSize: 56, color: CREMA }}> EN CINES</span>
              </div>
            </div>
            <Entrada x={540} y={850} w={760} h={330} rot={-4 + Math.sin(t * 2) * 1.5} brillo={t >= tEntrada && t < tEntrada + 0.6 ? 1 : 0} />
            <div style={{ position: "absolute", top: 1060, left: 90, right: 120, textAlign: "center" }}>
              <div style={{ display: "inline-block", fontFamily: F.anton, fontSize: 70, lineHeight: 1.05, color: NOCHE, background: CREMA, padding: "6px 26px", borderRadius: 18, rotate: "-1.5deg", border: "5px solid #111" }}>
                {t < tElige ? "¿CUÁNTO SE QUEDA EL ESTUDIO?" : "ELIGE: ¿A, B O C?"}
              </div>
              {t >= tNueve ? (
                <div style={{ marginTop: 14, fontFamily: F.anton, fontSize: 60, color: ORO, scale: String(entrada(t, tNueve, 0.3)) }}>¿9 $ PARECE LO LÓGICO?</div>
              ) : null}
            </div>
          </div>
        ) : null}

        {/* ---- franja de reparto (escena 3 en adelante) ---- */}
        {t >= tMitad - 0.15 && t < tPalom - 0.05 ? (
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: kBaja * interpolate(t, [tPalom - 0.3, tPalom - 0.05], [1, 0], clamp) }}>
            <div style={{ position: "absolute", left: franjaX, top: franjaY - 50, width: franjaW + 30, fontFamily: F.inter, fontWeight: 900, fontSize: 30, color: CREMA, textAlign: "center" }}>
              {t >= tWow + 0.05 ? "TU ENTRADA DE 10 $, EN CHINA" : t >= tBucle ? "TU ENTRADA DE 10 $ · ¿Y EN CHINA?" : "TU ENTRADA DE 10 $, EN EE. UU."}
            </div>
            {piezas.map((p, i) => {
              const x0 = franjaX + p.de * franjaW + (i === 1 ? sep : 0);
              const ancho = (p.a - p.de) * franjaW;
              const esEstudio = p.etq === "ESTUDIO";
              const interroga = esEstudio && t >= tBucle && t < tWow + 0.05;
              return (
                <div key={p.etq} style={{ position: "absolute", left: x0, top: franjaY, width: ancho, height: 120, borderRadius: 16, background: interroga ? "#1E293B" : p.color, border: `5px solid ${esEstudio ? "#111" : "#1E293B"}`, display: "flex", alignItems: "center", justifyContent: "center", translate: esEstudio && i === 1 ? `0 ${-10 * Math.sin(Math.min(1, t >= tWow ? corte2 : corte1) * Math.PI)}px` : undefined }}>
                  <span style={{ fontFamily: F.anton, fontSize: ancho < 300 ? 40 : 50, color: esEstudio && !interroga ? "#111" : CREMA, whiteSpace: "nowrap" }}>
                    {interroga ? "¿ ? ? ?" : esEstudio ? (t >= tWow + 0.05 ? "~2,50 $" : "ESTUDIO ~5") : p.etq === "CINE" ? "CINE ~5" : "EL RESTO ~7,50"}
                  </span>
                </div>
              );
            })}
            {tijeraOn ? <Tijera x={tijeraX} y={franjaY + 60} abre={abre} /> : null}
          </div>
        ) : null}

        {/* ---- impresora y tique (escena 3 en adelante) ---- */}
        {ticketOn ? (
          <div style={{ position: "absolute", inset: 0, opacity: interpolate(t, [tMitad - 0.1, tMitad + 0.2], [0, 1], clamp) }}>
            <Ticket x={460} y={745} ancho={640} desde={tMitad} cabecera={["CINE · 1.300 M$", "DESGLOSE DE TU ENTRADA"]} lineas={lineas} sale={salePapel} destino={{ x: 960, y: 300 }} />
          </div>
        ) : null}

        {/* palomitas */}
        {palOn ? (
          <div style={{ position: "absolute", inset: 0, opacity: interpolate(t, [tCierre - 0.35, tCierre - 0.05], [1, 0], clamp) }}>
            <Palomitas x={870} y={1150 + caePal} s={0.8} rot={8} />
            <div style={{ position: "absolute", left: 90, right: 120, top: 470, textAlign: "center", scale: String(entrada(t, tPalom - 0.1, 0.3)) }}>
              <div style={{ fontFamily: F.anton, fontSize: 64, color: CREMA, lineHeight: 1 }}>PALOMITAS: 10 $</div>
              <div style={{ display: "inline-block", marginTop: 8, fontFamily: F.anton, fontSize: 104, lineHeight: 1.05, color: NOCHE, background: VERDE, padding: "2px 28px", borderRadius: 20, border: "6px solid #111", rotate: "-2deg", scale: String(t >= tOcho ? 1 + 0.25 * Math.exp(-(t - tOcho) * 6) : 0) }}>~8 $ DE MARGEN</div>
            </div>
          </div>
        ) : null}

        {/* ---- cierre ---- */}
        {enCierre ? (
          <div style={{ position: "absolute", inset: 0 }}>
            <div style={{ position: "absolute", left: 90, right: 120, top: 560, textAlign: "center", scale: String(entrada(t, tCierre, 0.35)) }}>
              <div style={{ display: "inline-block", fontFamily: F.anton, fontSize: 120, lineHeight: 1.05, color: NOCHE, background: ORO, padding: "10px 40px", borderRadius: 26, border: "7px solid #111", rotate: "-2deg" }}>
                ¿A, B O C?
              </div>
              <div style={{ marginTop: 26, fontFamily: F.anton, fontSize: 62, color: CREMA }}>¿CUÁL HABÍAS ELEGIDO?</div>
              <div style={{ marginTop: 10, fontFamily: F.inter, fontWeight: 900, fontSize: 40, color: ORO }}>LA PELÍCULA LA PAGA LA ENTRADA.</div>
              <div style={{ fontFamily: F.inter, fontWeight: 900, fontSize: 40, color: ORO }}>EL CINE, TUS PALOMITAS.</div>
            </div>
            <div style={{ position: "absolute", left: 100, right: 130, top: 1150, textAlign: "center", fontFamily: F.inter, fontWeight: 700, fontSize: 25, color: "#E7D8C9", opacity: entrada(t, tCierre + 0.3, 0.3) }}>
              Cifras públicas aproximadas; dependen del país y de la película. Fuentes: The Numbers, Deadline, Fortune, AMC (2025).
            </div>
            <Aviso y={1250} texto="Contenido informativo, no es asesoramiento financiero." />
          </div>
        ) : null}
      </div>

      {t < 0.9 ? <Chispas en={0.05} x={540} y={520} color={ORO} n={30} /> : null}
      {t >= tOcho && t < tOcho + 0.9 ? <Chispas en={tOcho} x={540} y={620} color={VERDE} n={34} /> : null}
      {t >= fin - 0.3 ? <div style={{ position: "absolute", inset: 0, background: "#000", opacity: interpolate(t, [fin - 0.3, fin], [0, 1], clamp) }} /> : null}

      {/* sonido */}
      <SfxX s="sfx/caja-registradora.mp3" volumen={0.4} en={0.05} />
      <Sfx s="ding" volumen={0.3} en={tEntrada} />
      <Sfx s="pop" volumen={0.3} en={tCuanto} />
      <Sfx s="click" volumen={0.4} en={tElige + 0.2} />
      <Sfx s="click" volumen={0.35} en={tElige + 0.55} />
      <Sfx s="click" volumen={0.35} en={tElige + 0.9} />
      <SfxX s="sfx/papel.mp3" volumen={0.4} en={tMitad + 0.1} />
      <Sfx s="impacto" volumen={0.35} en={tCinco} />
      <Sfx s="swoosh" volumen={0.3} en={tOtra - 0.3} />
      <Sfx s="pop" volumen={0.35} en={tChina} />
      <Sfx s="riser" volumen={0.3} en={tChina - 0.4} />
      <Sfx s="swoosh" volumen={0.3} en={tWow + 0.05} />
      <SfxX s="sfx/sello.mp3" volumen={0.35} en={tWow + 0.1} />
      <Sfx s="impacto" volumen={0.35} en={tPalom} />
      <Sfx s="ding" volumen={0.4} en={tOcho} />
      <SfxX s="sfx/caja-registradora.mp3" volumen={0.35} en={tOcho + 0.5} />
      <Sfx s="whoosh" volumen={0.35} en={salePapel} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "elige", "mitad", "bucle", "wow", "cierre"].map((id) => ({ id, render: () => null }));

export const W5216: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5216}
      pista="tech-synthpop.mp3"
      nivelMusica={0.8}
      subtitulos="caja"
      subY={440}
      fondoFijo={({ inicios }) => <Cine inicios={inicios} voz={voz} />}
    />
  ) : null;
