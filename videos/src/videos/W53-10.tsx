// W53-10 · «La misma casa: uno compra, otra alquila. ¿Quién tiene más a los 10 años?» · dos vidas con HUD de saldos ·
// narra Alain (H96 + H64 + H65). Estilo split en vertical (izquierda Tomás compra, derecha Sofía alquila e invierte),
// UNA sola metáfora: la misma casa en las dos mitades; la de Tomás se llena de oro con lo que es suyo, y delante de la de
// Sofía la maceta de sus 90.000 $ se vuelve árbol. PROGRESO: contador AÑO 0 → 20 y corona sobre el que va ganando.
// Bucle visible: «¿LO ES?» y «¿Y AHORA?» se quedan en pantalla mientras corre el contador.
// Cifras (ejemplo hipotético, script del guion, comprobado por Producción el 28 dic): casa 300.000 $, 20 % de entrada +
// 10 % de gastos, préstamo 240.000 $ al 6,5 % a 30 años (cuota 1.517 $), gastos de dueño 1,5 %/año, casa +3 %/año y 6 %
// al vender; alquiler 1.500 $ +3 %/año; Sofía invierte 90.000 $ y la diferencia mensual al 6 % anual (0,5 % al mes).
// Patrimonio de Tomás = casa × 0,94 − deuda. Año 10: 204.045 / 175.522 · año 15: 269.452 / 265.205 (casi empate; Tomás
// pasa en el 16) · año 20: Tomás 375.727, Sofía 339.900. Sin bancos, hipotecas ni inmobiliarias con nombre.
import React from "react";
import { interpolate } from "remotion";
import { Bocadillo, Chispas, DefEscena, Inicios, Montaje, Personaje, PropsVoz, Sfx, Voz } from "../kit";
import { clamp, en, entrada, F, useSeg } from "../estilos";
import { Alain, type PoseAlain } from "../estilos/alain";

export const EXTRA_W5310: Record<string, number> = { hook: 0.15, promesa: 0.2, tomas: 0.2, bucle: 1.7, anio10: 0.3, bucle2: 1.0, wow: 0.9, cierre: 1.5 };

const ORO = "#F5C542";
const TEAL = "#2DD4BF";
const BLANCO = "#F8FAFC";
const GRIS = "#94A3B8";

// Patrimonio al final de cada año (0 → 20), del script del guion.
const TOM = [42000, 53143, 64719, 76748, 89251, 102249, 115766, 129825, 144453, 159676, 175522, 192021, 209204, 227106, 245760, 265205, 285478, 306622, 328681, 351699, 375727];
const SOF = [90000, 100386, 110996, 121832, 132895, 144185, 155703, 167448, 179421, 191621, 204045, 216692, 229560, 242646, 255944, 269452, 283163, 297071, 311169, 325449, 339900];
const valor = (arr: number[], a: number) => {
  const i = Math.max(0, Math.min(19, Math.floor(a)));
  return arr[i] + (arr[i + 1] - arr[i]) * Math.max(0, Math.min(1, a - i));
};
const miles = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const limpia = (s: string) => s.replace(/[¡¿«»…!?:;.,\[\]]/g, "").toLowerCase();
const usaPalabra = (voz: Voz, inicios: Inicios) => (id: string, pre: string, def = 0, n = 0) => {
  const ps = voz.escenas.find((e) => e.id === id)?.palabras.filter((x) => limpia(x.t).startsWith(pre.toLowerCase())) ?? [];
  return en(inicios, id, ps[n]?.inicio ?? def);
};

/* ---------- La casa (la misma en las dos mitades) ---------- */
const Casa: React.FC<{ x: number; y: number; s?: number; lleno?: number; color: string; cartel?: string; idc: string }> = ({ x, y, s = 1, lleno = 0, color, cartel, idc }) => (
  <svg width={320} height={320} viewBox="-160 -200 320 320" style={{ position: "absolute", left: x - 160 * s, top: y - 200 * s, width: 320 * s, height: 320 * s, overflow: "visible" }}>
    <defs>
      <clipPath id={`casa-${idc}`}>
        <path d="M -120 -60 L 0 -170 L 120 -60 L 120 110 L -120 110 Z" />
      </clipPath>
    </defs>
    <path d="M -120 -60 L 0 -170 L 120 -60 L 120 110 L -120 110 Z" fill="#1E293B" />
    <g clipPath={`url(#casa-${idc})`}>
      <rect x={-130} y={110 - 290 * lleno} width={260} height={290 * lleno + 4} fill={ORO} opacity={0.95} />
      <rect x={-130} y={110 - 290 * lleno} width={260} height={10} fill="#FDE68A" opacity={lleno > 0.01 ? 1 : 0} />
    </g>
    <path d="M -140 -50 L 0 -182 L 140 -50" stroke={color} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -120 -60 L -120 110 L 120 110 L 120 -60" stroke={color} strokeWidth={8} fill="none" />
    <rect x={-80} y={-30} width={56} height={50} rx={6} fill="#0F172A" stroke={color} strokeWidth={5} />
    <rect x={24} y={-30} width={56} height={50} rx={6} fill="#0F172A" stroke={color} strokeWidth={5} />
    <rect x={-26} y={36} width={52} height={74} rx={6} fill="#0B1222" stroke={color} strokeWidth={5} />
    <circle cx={14} cy={76} r={4} fill={color} />
    <rect x={60} y={-150} width={26} height={50} fill={color} />
    {cartel ? (
      <g>
        <rect x={-95} y={122} width={190} height={34} rx={8} fill={color} />
        <text x={0} y={147} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={22} fill="#0F172A">{cartel}</text>
      </g>
    ) : null}
  </svg>
);

/* ---------- Saco de dinero ---------- */
const Saco: React.FC<{ x: number; y: number; s?: number; op?: number; color?: string; rot?: number }> = ({ x, y, s = 1, op = 1, color = ORO, rot = 0 }) =>
  op <= 0.01 ? null : (
    <div style={{ position: "absolute", left: x - 80 * s, top: y - 90 * s, width: 160 * s, height: 160 * s, opacity: op }}>
      <svg viewBox="-80 -90 160 160" width="100%" height="100%" style={{ overflow: "visible", rotate: `${rot}deg` }}>
        <path d="M -24 -62 Q 0 -80 24 -62 L 14 -46 L -14 -46 Z" fill="#B45309" />
        <path d="M -14 -46 Q -70 -20 -60 30 Q -50 66 0 66 Q 50 66 60 30 Q 70 -20 14 -46 Z" fill="#D97706" />
        <rect x={-18} y={-50} width={36} height={10} rx={4} fill="#78350F" />
        <text x={0} y={30} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={40} fill={color === ORO ? "#FEF3C7" : "#ECFEFF"}>$</text>
      </svg>
      <div style={{ position: "absolute", left: -40, right: -40, top: 160 * s + 2, textAlign: "center", fontFamily: F.anton, fontSize: 40 * Math.max(0.7, s), color: BLANCO, textShadow: "0 2px 10px #000" }}>90.000 $</div>
    </div>
  );

/* ---------- Maceta → árbol (la inversión de Sofía) ---------- */
const Arbol: React.FC<{ x: number; y: number; k: number; monedas: number; t: number }> = ({ x, y, k, monedas, t }) => {
  // k 0 → brote; 1 → árbol grande
  const tronco = 30 + 250 * k;
  const copa = 20 + 120 * k;
  const vaiven = Math.sin(t * 2.2) * 3;
  return (
    <svg width={400} height={520} viewBox="-200 -460 400 520" style={{ position: "absolute", left: x - 200, top: y - 460, overflow: "visible" }}>
      <g transform={`rotate(${vaiven} 0 -20)`}>
        <rect x={-6 - 8 * k} y={-20 - tronco} width={12 + 16 * k} height={tronco} rx={6} fill="#92400E" />
        <circle cx={0} cy={-20 - tronco} r={copa} fill="#14B8A6" />
        <circle cx={-copa * 0.6} cy={-20 - tronco + copa * 0.35} r={copa * 0.62} fill="#0D9488" />
        <circle cx={copa * 0.6} cy={-20 - tronco + copa * 0.3} r={copa * 0.6} fill="#2DD4BF" />
        {Array.from({ length: 14 }, (_, i) => {
          if (i >= monedas) return null;
          const a = i * 2.399;
          const rr = copa * 0.75 * Math.sqrt((i + 1) / 14);
          return <circle key={i} cx={Math.cos(a) * rr} cy={-20 - tronco + Math.sin(a) * rr * 0.8} r={9 + 5 * k} fill={ORO} stroke="#B45309" strokeWidth={3} />;
        })}
      </g>
      <path d="M -60 -24 L 60 -24 L 46 50 L -46 50 Z" fill="#C2410C" />
      <rect x={-68} y={-34} width={136} height={18} rx={6} fill="#EA580C" />
    </svg>
  );
};

/* ---------- Botón de apuesta ---------- */
const Boton: React.FC<{ x: number; y: number; w: number; txt: string; color: string; k: number; brilla: number }> = ({ x, y, w, txt, color, k, brilla }) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: w, padding: "22px 0", borderRadius: 30, background: "#0F172A", border: `7px solid ${color}`, textAlign: "center", scale: String(Math.min(1, k) + 0.08 * brilla), opacity: Math.min(1, k), boxShadow: `0 0 ${20 + 50 * brilla}px ${color}99`, fontFamily: F.anton, fontSize: 78, color: BLANCO }}>{txt}</div>
  );

/* ---------- Contrato (cierre) ---------- */
const Contrato: React.FC<{ x: number; y: number; rot: number; titulo: string; color: string; k: number }> = ({ x, y, rot, titulo, color, k }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 330, height: 420, borderRadius: 16, background: "#F8FAFC", rotate: `${rot}deg`, boxShadow: "0 20px 40px rgba(0,0,0,0.4)", scale: String(Math.min(1, k)), opacity: Math.min(1, k * 1.4), borderTop: `22px solid ${color}` }}>
    <div style={{ fontFamily: F.anton, fontSize: 56, color: "#0F172A", textAlign: "center", marginTop: 26 }}>{titulo}</div>
    {[0, 1, 2, 3, 4].map((i) => (
      <div key={i} style={{ margin: "22px 34px 0", height: 12, borderRadius: 6, background: "#CBD5E1", width: i === 4 ? 140 : 262 }} />
    ))}
    <div style={{ position: "absolute", left: 34, right: 34, bottom: 46, borderBottom: "4px dashed #64748B" }} />
    <div style={{ position: "absolute", left: 34, bottom: 12, fontFamily: F.roboto, fontWeight: 700, fontSize: 22, color: "#64748B" }}>FIRMA AQUÍ</div>
  </div>
);

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = usaPalabra(voz, inicios);
  const ini = (id: string) => inicios[id].escena / 30;

  const tUno = w("hook", "uno", 1.1);
  const tOtra = w("hook", "otra", 2.0);
  const tQuien = w("hook", "quién", 4.4);
  const tProm = ini("promesa");
  const tApuesta = w("promesa", "apuesta", 0);
  const tVeinte0 = w("promesa", "veinte", 1.2);
  const tCuerpo = ini("cuerpo");
  const tTomas1 = w("cuerpo", "tomás", 1.8);
  const tSofia1 = w("cuerpo", "sofía", 4.3);
  const tInvierte = w("cuerpo", "invierte", 5.3);
  const tTomasL = ini("tomas");
  const tBucle = ini("bucle");
  const tA10 = ini("anio10");
  const tSofia10 = w("anio10", "sofía", 0.9);
  const tGana = w("anio10", "gana", 5.8);
  const tB2 = ini("bucle2");
  const tTampoco = w("bucle2", "tampoco", 2.9);
  const tWow = ini("wow");
  const tEmpatan = w("wow", "empatan", 1.0);
  const tVeinte = w("wow", "veinte", 2.6);
  const tTrescientos = w("wow", "trescientos", 4.3);
  const tCierre = ini("cierre");
  const tFirm = w("cierre", "tú", 2.2);

  // contador: 0 → 10 (bucle), 10 → 15 (bucle2 → wow), 15 → 20 (wow)
  const a10 = tA10 - 0.05;
  const a15 = tEmpatan + 0.1;
  const anioF = interpolate(t, [tBucle + 0.9, a10, tTampoco + 0.5, a15, tEmpatan + 0.9, tVeinte + 0.4], [0, 10, 10, 15, 15, 20], clamp);
  const anio = Math.floor(anioF + 1e-6);
  const contando = t >= tBucle + 0.9;
  const vT = valor(TOM, anioF);
  const vS = valor(SOF, anioF);
  const lider = !contando ? null : anioF > 15.85 ? "T" : anioF >= 14.5 && anioF <= 15.85 ? "=" : "S";

  // llenado de la casa de Tomás (lo que es suyo, sobre 376.000 $)
  const llenoT = t < tCuerpo ? 0 : contando ? 0.08 + 0.86 * (vT / 375727) : 0.08 * entrada(t, tTomas1 + 0.9, 0.5);
  const kArbol = contando ? Math.min(1, (vS - 90000) / 250000) : 0;
  const monedas = contando ? Math.round(2 + 12 * kArbol) : t >= tInvierte + 0.6 ? 1 : 0;
  const macetaK = entrada(t, tSofia1 + 0.3, 0.4);

  // Alain
  let pose: PoseAlain = "presenta";
  if (t >= tProm) pose = "senala";
  if (t >= tCuerpo) pose = "habla";
  if (t >= tTomasL) pose = "brazos-cruzados";
  if (t >= tBucle) pose = "piensa";
  if (t >= tA10) pose = "habla";
  if (t >= tGana) pose = "sorpresa";
  if (t >= tB2) pose = "encoge";
  if (t >= tWow) pose = "habla";
  if (t >= tTrescientos) pose = "idea";
  if (t >= tCierre) pose = "habla";
  if (t >= tFirm + 0.5) pose = "pulgar";
  const escena = voz.escenas.find((e) => t >= ini(e.id) && t < ini(e.id) + inicios[e.id].dur / 30);
  const palabrasAbs = escena ? escena.palabras.map((p) => ({ ...p, inicio: p.inicio + inicios[escena.id].voz / 30, fin: p.fin + inicios[escena.id].voz / 30 })) : [];

  const sac = [tProm + 0.05, tGana, tEmpatan, tTrescientos].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 7 * sac;

  // posiciones
  const CASA_T = { x: 290, y: 960 };
  const CASA_S = { x: 790, y: 960 };
  const SUELO = 1090;
  const enCierre = t >= tCierre;
  const opMundo = interpolate(t, [tCierre, tCierre + 0.35], [1, 0], clamp);

  // sacos del cuerpo
  const vueloT = interpolate(t, [tTomas1 + 0.3, tTomas1 + 1.0], [0, 1], { ...clamp, easing: (x) => x * x });
  const vueloS = interpolate(t, [tInvierte + 0.1, tInvierte + 0.7], [0, 1], { ...clamp, easing: (x) => x * x });
  const kSacos = entrada(t, tCuerpo + 0.1, 0.35);

  // dedos levantados
  const dedoTomas = (t >= tTomasL && t < tBucle + 0.4) || (t >= tTrescientos + 0.8 && t < tCierre);
  const dedoSofia = t >= tGana + 0.2 && t < tB2;

  const golpe = (g: number) => (t >= g ? Math.exp(-(t - g) * 5) : 0);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {/* fondo: dos mitades */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, background: "linear-gradient(180deg, #2A2210 0%, #1A160C 55%, #0B0A06 100%)" }} />
      <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, background: "linear-gradient(180deg, #0D2C2B 0%, #0A1D1D 55%, #050C0C 100%)" }} />
      {/* estrellitas que se mueven */}
      {Array.from({ length: 16 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: (i * 137 + t * 8) % 1080, top: 420 + ((i * 89) % 260), width: 4, height: 4, borderRadius: 2, background: "#ffffff", opacity: 0.15 + 0.15 * Math.sin(t * 2 + i) }} />
      ))}
      {/* suelo */}
      <div style={{ position: "absolute", left: 0, right: 0, top: SUELO, height: 910, background: "linear-gradient(180deg, #111827 0%, #070B14 40%)" }} />
      <div style={{ position: "absolute", left: 0, width: 540, top: SUELO, height: 8, background: ORO, opacity: 0.6 }} />
      <div style={{ position: "absolute", left: 540, width: 540, top: SUELO, height: 8, background: TEAL, opacity: 0.6 }} />
      {/* divisor */}
      <div style={{ position: "absolute", left: 535, top: 0, width: 10, height: 1920, background: "#0F172A", boxShadow: "0 0 24px rgba(0,0,0,0.6)" }} />

      <div style={{ position: "absolute", inset: 0, translate: `${dx}px 0` }}>
        {/* ===== Gancho: título (visible en el fotograma 0) ===== */}
        {t < tProm + 0.4 ? (
          <div style={{ position: "absolute", left: 90, right: 120, top: 235, textAlign: "center", opacity: interpolate(t, [tProm, tProm + 0.35], [1, 0], clamp) }}>
            <div style={{ fontFamily: F.anton, fontSize: 82, lineHeight: 1, color: BLANCO }}>LA MISMA CASA</div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, fontFamily: F.anton, fontSize: 60 }}>
              <span style={{ color: ORO, scale: String(1 + 0.15 * golpe(tUno)) }}>🔑 COMPRA</span>
              <span style={{ color: TEAL, scale: String(1 + 0.15 * golpe(tOtra)) }}>ALQUILA 🔑</span>
            </div>
            <div style={{ marginTop: 18, background: BLANCO, color: "#0F172A", fontFamily: F.anton, fontSize: 58, lineHeight: 1.05, padding: "10px 18px", borderRadius: 18, scale: String(1 + 0.08 * golpe(tQuien)) }}>¿QUIÉN TIENE MÁS A LOS 10 AÑOS?</div>
          </div>
        ) : null}

        {/* ===== HUD: año y barra (desde la promesa) ===== */}
        {t >= tProm && !enCierre ? (
          <div style={{ position: "absolute", inset: 0, opacity: entrada(t, tProm, 0.3) }}>
            <div style={{ position: "absolute", left: 90, top: 236, fontFamily: F.anton, fontSize: 52, color: ORO }}>TOMÁS<div style={{ fontFamily: F.roboto, fontWeight: 900, fontSize: 26, color: "#FDE68A", letterSpacing: 2 }}>COMPRA</div></div>
            <div style={{ position: "absolute", right: 120, top: 236, textAlign: "right", fontFamily: F.anton, fontSize: 52, color: TEAL }}>SOFÍA<div style={{ fontFamily: F.roboto, fontWeight: 900, fontSize: 26, color: "#99F6E4", letterSpacing: 2 }}>ALQUILA + INVIERTE</div></div>
            <div style={{ position: "absolute", left: 340, width: 400, top: 226, textAlign: "center", fontFamily: F.anton, color: BLANCO }}>
              <div style={{ fontSize: 30, color: GRIS, letterSpacing: 4 }}>AÑO</div>
              <div style={{ fontSize: 110, lineHeight: 0.95, scale: String(1 + 0.12 * (contando ? Math.exp(-((anioF % 1) * 5)) : 0)) }}>{anio}</div>
            </div>
            <div style={{ position: "absolute", left: 90, right: 120, top: 372, height: 14, borderRadius: 7, background: "#1F2937" }}>
              <div style={{ width: `${(anioF / 20) * 100}%`, height: "100%", borderRadius: 7, background: lider === "T" ? ORO : TEAL }} />
              {[10, 15, 20].map((m) => (
                <div key={m} style={{ position: "absolute", left: `${(m / 20) * 100}%`, top: -6, width: 4, height: 26, marginLeft: -2, background: anioF >= m ? BLANCO : "#475569" }}>
                  <div style={{ position: "absolute", top: 28, left: -30, width: 60, textAlign: "center", fontFamily: F.roboto, fontWeight: 900, fontSize: 22, color: anioF >= m ? BLANCO : "#64748B" }}>{m}</div>
                </div>
              ))}
            </div>
            <div style={{ position: "absolute", left: 90, right: 120, top: 428, textAlign: "center", fontFamily: F.roboto, fontWeight: 700, fontSize: 24, color: "#CBD5E1", opacity: t >= tCuerpo ? 1 : 0 }}>EJEMPLO HIPOTÉTICO · no garantiza nada</div>
          </div>
        ) : null}

        {/* ===== Mundo: las dos casas, personajes y contadores ===== */}
        {opMundo > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: opMundo }}>
            <Casa x={CASA_T.x} y={CASA_T.y} s={1.3} lleno={llenoT} color={ORO} idc="t" cartel={t >= tCuerpo ? "TOMÁS: DUEÑO" : undefined} />
            <Casa x={CASA_S.x} y={CASA_S.y} s={1.3} color={TEAL} idc="s" cartel={t >= tCuerpo ? "SOFÍA: ALQUILA" : undefined} />

            {/* contadores de patrimonio */}
            {contando ? (
              <>
                {[{ x: 300, v: vT, c: ORO, k: "T", et: "SI VENDE HOY" }, { x: 790, v: vS, c: TEAL, k: "S", et: "SU INVERSIÓN" }].map((b) => (
                  <div key={b.k} style={{ position: "absolute", left: b.x - 220, width: 440, top: 478, textAlign: "center" }}>
                    <div style={{ fontFamily: F.roboto, fontWeight: 900, fontSize: 24, letterSpacing: 2, color: "#CBD5E1" }}>{b.et}</div>
                    <div style={{ fontFamily: F.anton, fontSize: lider === b.k ? 86 : 70, lineHeight: 1.05, color: lider === b.k || lider === "=" ? b.c : "#64748B", textShadow: lider === b.k ? `0 0 30px ${b.c}88` : "none" }}>{miles(b.v)} $</div>
                    {lider === b.k ? <div style={{ position: "absolute", left: b.k === "T" ? 0 : 380, top: 40, fontSize: 52, rotate: `${Math.sin(t * 4) * 8}deg` }}>👑</div> : null}
                  </div>
                ))}
              </>
            ) : t >= tCuerpo ? (
              <>
                <div style={{ position: "absolute", left: 90, width: 420, top: 480, textAlign: "center", fontFamily: F.anton, fontSize: 46, lineHeight: 1.1, color: ORO, opacity: entrada(t, tTomas1, 0.3) }}>CASA 300.000 $<br /><span style={{ color: BLANCO, fontSize: 38 }}>PONE 90.000 $</span></div>
                <div style={{ position: "absolute", left: 570, width: 400, top: 480, textAlign: "center", fontFamily: F.anton, fontSize: 46, lineHeight: 1.1, color: TEAL, opacity: entrada(t, tSofia1, 0.3) }}>ALQUILER 1.500 $/MES<br /><span style={{ color: BLANCO, fontSize: 38 }}>INVIERTE 90.000 $</span></div>
              </>
            ) : null}

            {/* sacos del cuerpo */}
            {t >= tCuerpo && t < tTomasL + 0.2 ? (
              <>
                <Saco x={interpolate(vueloT, [0, 1], [150, CASA_T.x])} y={interpolate(vueloT, [0, 1], [860, 980]) - Math.sin(vueloT * Math.PI) * 160} s={(1 - 0.85 * vueloT) * kSacos} op={1 - interpolate(vueloT, [0.85, 1], [0, 1], clamp)} rot={vueloT * 300} />
                <Saco x={interpolate(vueloS, [0, 1], [930, 935])} y={interpolate(vueloS, [0, 1], [860, 1050]) - Math.sin(vueloS * Math.PI) * 120} s={(1 - 0.85 * vueloS) * kSacos} op={1 - interpolate(vueloS, [0.85, 1], [0, 1], clamp)} color={TEAL} rot={-vueloS * 200} />
              </>
            ) : null}

            {/* la maceta de Sofía */}
            {t >= tSofia1 + 0.3 ? (
              <div style={{ position: "absolute", inset: 0, scale: String(macetaK), transformOrigin: "930px 1080px" }}>
                <Arbol x={935} y={1070} k={kArbol} monedas={monedas} t={t} />
              </div>
            ) : null}

            {/* personajes */}
            <Personaje x={130} y={SUELO + 2} escala={1.15} color={ORO} expresion={t >= tGana && t < tWow ? "preocupado" : t >= tTrescientos ? "feliz" : "neutral"} pose={dedoTomas ? "senala" : "quieto"} mirar="der" bigote semilla={1} />
            <Personaje x={650} y={SUELO + 2} escala={1.1} color={TEAL} expresion={t >= tGana && t < tWow ? "feliz" : t >= tTrescientos ? "sorpresa" : "neutral"} pose={dedoSofia ? "senala" : "quieto"} mirar="izq" accesorio="lazo" colorAccesorio={ORO} semilla={3} />

            <div style={{ position: "absolute", inset: 0, fontFamily: F.roboto }}>
            {/* la frase del cuñado */}
            {t >= tTomasL && t < tBucle ? <Bocadillo texto="«ALQUILAR ES TIRAR EL DINERO»" x={330} y={600} ancho={520} size={48} delay={tTomasL} colaX={-150} /> : null}
            {dedoSofia ? <Bocadillo texto="☝️ ¿DECÍAS?" x={760} y={600} ancho={300} size={44} delay={tGana + 0.2} colaX={-80} /> : null}
            {t >= tTrescientos + 0.8 && t < tCierre ? <Bocadillo texto="☝️ ¿DECÍAS?" x={300} y={600} ancho={300} size={44} delay={tTrescientos + 0.8} colaX={-120} /> : null}

            </div>
            {/* bucles visibles */}
            {t >= tBucle && t < tA10 + 0.2 ? (
              <div style={{ position: "absolute", left: 290, width: 500, top: 740, textAlign: "center", fontFamily: F.anton, fontSize: 130, color: BLANCO, textShadow: "0 0 30px #000", scale: String(entrada(t, tBucle, 0.25)), rotate: `${Math.sin(t * 5) * 4}deg` }}>¿LO ES?</div>
            ) : null}
            {t >= tB2 && t < tEmpatan ? (
              <div style={{ position: "absolute", left: 290, width: 500, top: 720, textAlign: "center", fontFamily: F.anton, fontSize: 104, color: BLANCO, textShadow: "0 0 30px #000", scale: String(entrada(t, tB2, 0.25)), rotate: `${Math.sin(t * 5) * 4}deg` }}>¿Y AHORA?</div>
            ) : null}

            {/* sellos */}
            {t >= tGana && t < tB2 ? (
              <div style={{ position: "absolute", left: 560, top: 800, padding: "6px 22px", border: `7px solid ${TEAL}`, borderRadius: 18, fontFamily: F.anton, fontSize: 54, color: TEAL, rotate: "-8deg", scale: String(entrada(t, tGana, 0.2)), background: "#04121299" }}>GANA LA QUE ALQUILA</div>
            ) : null}
            {t >= tEmpatan && t < tVeinte + 0.2 ? (
              <div style={{ position: "absolute", left: 250, top: 760, padding: "6px 26px", border: `7px solid ${BLANCO}`, borderRadius: 18, fontFamily: F.anton, fontSize: 64, color: BLANCO, rotate: "-5deg", scale: String(entrada(t, tEmpatan, 0.2)), background: "#000000AA" }}>AÑO 15: CASI EMPATE</div>
            ) : null}
            {t >= tTrescientos && t < tCierre ? (
              <div style={{ position: "absolute", left: 90, top: 800, padding: "6px 22px", border: `7px solid ${ORO}`, borderRadius: 18, fontFamily: F.anton, fontSize: 54, color: ORO, rotate: "-6deg", scale: String(entrada(t, tTrescientos, 0.2)), background: "#120E0499" }}>AÑO 20: GANA TOMÁS</div>
            ) : null}
          </div>
        ) : null}

        {/* ===== Promesa: la apuesta ===== */}
        {t >= tProm && t < tCuerpo + 0.3 ? (
          <div style={{ position: "absolute", inset: 0, opacity: interpolate(t, [tCuerpo, tCuerpo + 0.3], [1, 0], clamp), background: "rgba(2,6,23,0.55)" }}>
            <div style={{ position: "absolute", left: 90, right: 120, top: 500, textAlign: "center", fontFamily: F.anton, fontSize: 96, color: "#FDE68A", rotate: "-3deg", scale: String(entrada(t, tApuesta, 0.25)) }}>APUESTA 👇</div>
            <Boton x={100} y={660} w={400} txt="TOMÁS" color={ORO} k={entrada(t, tApuesta + 0.15, 0.3)} brilla={Math.max(0, Math.sin(t * 6)) * 0.6} />
            <Boton x={560} y={660} w={400} txt="SOFÍA" color={TEAL} k={entrada(t, tApuesta + 0.3, 0.3)} brilla={Math.max(0, Math.sin(t * 6 + Math.PI)) * 0.6} />
            <div style={{ position: "absolute", left: 90, right: 120, top: 860, textAlign: "center", fontFamily: F.anton, fontSize: 64, color: BLANCO, opacity: entrada(t, tVeinte0 - 0.3, 0.3) }}>AÑO 10… Y AÑO 20</div>
          </div>
        ) : null}

        {/* ===== Cierre: dos contratos ===== */}
        {enCierre ? (
          <div style={{ position: "absolute", inset: 0, opacity: entrada(t, tCierre, 0.3) }}>
            <div style={{ position: "absolute", left: 90, right: 120, top: 250, textAlign: "center", fontFamily: F.anton, fontSize: 62, lineHeight: 1.1, color: BLANCO }}>DEPENDE DE LOS <span style={{ color: ORO }}>AÑOS QUE TE QUEDES</span><br />…Y DE <span style={{ color: TEAL }}>INVERTIR DE VERDAD</span></div>
            <Contrato x={110} y={440} rot={-7 + Math.sin(t * 2) * 1.5} titulo="COMPRO" color={ORO} k={entrada(t, tCierre + 0.3, 0.35)} />
            <Contrato x={600} y={440} rot={7 - Math.sin(t * 2) * 1.5} titulo="ALQUILO" color={TEAL} k={entrada(t, tCierre + 0.5, 0.35)} />
            <div style={{ position: "absolute", left: 500, top: 520 + Math.sin(t * 3) * 30, width: 40, height: 220, borderRadius: 12, background: "linear-gradient(180deg, #1E293B, #475569)", rotate: `${Math.sin(t * 2.5) * 25}deg`, transformOrigin: "50% 90%" }}>
              <div style={{ position: "absolute", bottom: -26, left: 8, width: 0, height: 0, borderLeft: "12px solid transparent", borderRight: "12px solid transparent", borderTop: "28px solid #E2E8F0" }} />
            </div>
            <div style={{ position: "absolute", left: 90, right: 120, top: 900, textAlign: "center" }}>
              <span style={{ display: "inline-block", background: "#FDE68A", color: "#0B1026", fontFamily: F.anton, fontSize: 64, padding: "6px 30px", borderRadius: 999, scale: String(entrada(t, tFirm - 0.1, 0.3)) }}>¿TÚ QUÉ FIRMARÍAS? 👇</span>
            </div>
            <div style={{ position: "absolute", left: 90, width: 300, top: 1010, background: "rgba(17,24,39,0.85)", color: "#fff", fontFamily: F.roboto, fontWeight: 500, fontSize: 24, lineHeight: 1.3, padding: "8px 14px", borderRadius: 10 }}>
              <b style={{ color: "#FDE68A" }}>Ejemplo hipotético.</b> Contenido informativo, no es asesoramiento financiero.
            </div>
          </div>
        ) : null}
      </div>

      <Alain pose={pose} palabras={pose === "habla" ? palabrasAbs : undefined} alto={420} x={400} bottom={470} entrada={false} />

      {/* efectos */}
      <Sfx s="impacto" volumen={0.4} en={0.05} />
      <Sfx s="pop" volumen={0.35} en={tUno} />
      <Sfx s="pop" volumen={0.35} en={tOtra} />
      <Sfx s="click" volumen={0.4} en={tApuesta + 0.2} />
      <Sfx s="swoosh" volumen={0.3} en={tTomas1 + 0.3} />
      <Sfx s="pop" volumen={0.35} en={tTomas1 + 1.0} />
      <Sfx s="swoosh" volumen={0.3} en={tInvierte + 0.1} />
      <Sfx s="pop" volumen={0.35} en={tInvierte + 0.7} />
      <Sfx s="pop" volumen={0.4} en={tTomasL + 0.1} />
      <Sfx s="riser" volumen={0.3} en={tBucle + 0.5} />
      <Sfx s="ding" volumen={0.4} en={tSofia10} />
      <Sfx s="impacto" volumen={0.4} en={tGana} />
      <Sfx s="whoosh" volumen={0.35} en={tTampoco + 0.4} />
      <Sfx s="ding" volumen={0.4} en={tEmpatan} />
      <Sfx s="riser" volumen={0.3} en={tVeinte - 1.2} />
      <Sfx s="impacto" volumen={0.45} en={tTrescientos} />
      <Chispas en={tTrescientos} x={300} y={560} color={ORO} n={16} />
      <Sfx s="click" volumen={0.4} en={tFirm} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "promesa", "cuerpo", "tomas", "bucle", "anio10", "bucle2", "wow", "cierre"].map((id) => ({ id, render: () => null }));

export const W5310: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje videoId={videoId} voz={voz} escenas={ESCENAS} extra={EXTRA_W5310} pista="lofi-polaroids.mp3" subtitulos="caja" subY={430} fondoFijo={({ inicios }) => <Escenario inicios={inicios} voz={voz} />} />
  ) : null;
