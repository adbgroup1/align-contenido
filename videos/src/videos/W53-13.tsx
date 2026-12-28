// W53-13 · «Un millón de ventas, 200.000 de EBITDA… y cerró» · cascada de cifras con personaje · H95 + H64.
// Estilo pizarra (variante pizarrón de `libreta`). Una sola metáfora: la caja fuerte del restaurante, que baja con cada cifra.
// PROGRESO: 4 casillas que se llenan (1 de 4 … 4 de 4). Bucle visible: la casilla 4 con un «?» que tiembla hasta el final.
// Cifras (ejemplo hipotético, script del guion): EBITDA 200.000; depreciación 90.000 → EBIT 110.000; − intereses 60.000 =
// 50.000; impuestos 25 % = 12.500. Caja: 200.000 − 60.000 − 80.000 (devolver el préstamo) − 70.000 (horno) − 12.500 = −22.500 $.
// Don Rogelio es inventado; ninguna empresa real. Definición de EBITDA: Investopedia; CNMV, glosario.
import React from "react";
import { interpolate } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { clamp, en, entrada, F, GIS, Pizarron, useSeg } from "../estilos";

export const EXTRA_W5313: Record<string, number> = { hook: 0.2, promesa: 0.2, bucle: 0.9, cascada: 0.3, bucle2: 0.2, wow: 0.5, remate: 0.4, cierre: 1.1 };

const AMARILLO = "#FDE68A";
const ROJO = "#FCA5A5";
const ROJO_F = "#EF4444";
const VERDE = "#86EFAC";
const PIEL = "#F2C9A0";

const limpia = (s: string) => s.replace(/[¡¿«»…!?:;.,\[\]]/g, "").toLowerCase();
const usaPalabra = (voz: Voz, inicios: Inicios) => (id: string, pre: string, def = 0, n = 0) => {
  const ps = voz.escenas.find((e) => e.id === id)?.palabras.filter((x) => limpia(x.t).startsWith(pre.toLowerCase())) ?? [];
  return en(inicios, id, ps[n]?.inicio ?? def);
};
const miles = (n: number) => (n < 0 ? "−" : "") + Math.abs(Math.round(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const ventana = (t: number, a: number, b: number, f = 0.3) => Math.min(entrada(t, a, f), interpolate(t, [b - 0.25, b], [1, 0], clamp));
const pulso = (t: number, g: number, k = 6) => (t >= g ? Math.exp(-(t - g) * k) : 0);

/* ---------- Texto de gis ---------- */
const Gis: React.FC<{ x: number; y: number; size?: number; color?: string; k?: number; w?: number; rot?: number; children: React.ReactNode }> = ({ x, y, size = 80, color = GIS, k = 1, w = 860, rot = -2, children }) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: size, lineHeight: 1.02, color, rotate: `${rot}deg`, opacity: Math.min(1, k), scale: String(0.7 + 0.3 * Math.min(1, k)), textShadow: "0 0 2px rgba(255,255,255,0.35)" }}>
      {children}
    </div>
  );

/* ---------- Don Rogelio (bigote, gorro y delantal de chef) ---------- */
const Rogelio: React.FC<{ x: number; y: number; s?: number; t: number; copa: number; cara: "feliz" | "nervioso" | "triste"; tarjeta?: number }> = ({ x, y, s = 1, t, copa, cara, tarjeta = 0 }) => {
  const resp = Math.sin(t * 2.4) * 3;
  const parp = (t * 0.7) % 1 > 0.95;
  // copa: 1 = arriba brindando, 0 = en la mesa
  const brazoAng = interpolate(copa, [0, 1], [30, -120]);
  return (
    <svg width={360} height={520} viewBox="-180 -500 360 520" style={{ position: "absolute", left: x - 180 * s, top: y - 500 * s, width: 360 * s, height: 520 * s, overflow: "visible" }}>
      <g transform={`translate(0 ${resp})`}>
        {/* cuerpo */}
        <path d="M -95 0 Q -110 -200 -70 -240 L 70 -240 Q 110 -200 95 0 Z" fill="#E2E8F0" />
        {/* delantal */}
        <path d="M -60 -200 L 60 -200 L 70 0 L -70 0 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={4} />
        <rect x={-30} y={-160} width={60} height={40} rx={8} fill="none" stroke="#CBD5E1" strokeWidth={4} />
        {/* tarjeta del EBITDA en el bolsillo */}
        {tarjeta > 0 ? (
          <g transform={`translate(0 ${-150 + 40 * tarjeta})`}>
            <rect x={-26} y={-34} width={52} height={36} rx={4} fill={AMARILLO} />
            <text x={0} y={-10} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={11} fill="#0F172A">EBITDA</text>
          </g>
        ) : null}
        {/* brazo izquierdo */}
        <path d="M -80 -220 Q -130 -150 -110 -90" stroke="#E2E8F0" strokeWidth={34} fill="none" strokeLinecap="round" />
        {/* brazo derecho con copa */}
        <g transform={`rotate(${brazoAng} 80 -220)`}>
          <line x1={80} y1={-220} x2={80} y2={-110} stroke="#E2E8F0" strokeWidth={34} strokeLinecap="round" />
          <circle cx={80} cy={-104} r={20} fill={PIEL} />
          <g transform="translate(80 -104)">
            <path d="M -18 -60 L 18 -60 Q 16 -24 0 -20 Q -16 -24 -18 -60 Z" fill="rgba(253,230,138,0.8)" stroke={GIS} strokeWidth={3} />
            <line x1={0} y1={-20} x2={0} y2={6} stroke={GIS} strokeWidth={4} />
          </g>
        </g>
        {/* cabeza */}
        <circle cx={0} cy={-300} r={78} fill={PIEL} />
        {/* gorro de chef */}
        <rect x={-58} y={-385} width={116} height={40} rx={8} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={3} />
        <circle cx={-40} cy={-405} r={34} fill="#FFFFFF" />
        <circle cx={0} cy={-425} r={42} fill="#FFFFFF" />
        <circle cx={40} cy={-405} r={34} fill="#FFFFFF" />
        {/* ojos */}
        {parp ? (
          <g stroke="#1E293B" strokeWidth={5} strokeLinecap="round">
            <line x1={-36} y1={-310} x2={-16} y2={-310} />
            <line x1={16} y1={-310} x2={36} y2={-310} />
          </g>
        ) : (
          <g fill="#1E293B">
            <circle cx={-26} cy={-310} r={cara === "nervioso" ? 11 : 8} />
            <circle cx={26} cy={-310} r={cara === "nervioso" ? 11 : 8} />
          </g>
        )}
        {/* cejas */}
        <g stroke="#3F2A1A" strokeWidth={6} strokeLinecap="round">
          <line x1={-42} y1={cara === "triste" ? -330 : -334} x2={-14} y2={cara === "triste" ? -338 : cara === "nervioso" ? -340 : -332} />
          <line x1={14} y1={cara === "triste" ? -338 : cara === "nervioso" ? -340 : -332} x2={42} y2={cara === "triste" ? -330 : -334} />
        </g>
        {/* bigote */}
        <path d="M -52 -268 Q -26 -292 0 -276 Q 26 -292 52 -268 Q 30 -262 0 -270 Q -30 -262 -52 -268 Z" fill="#3F2A1A" />
        {/* boca */}
        {cara === "feliz" ? (
          <path d="M -24 -256 Q 0 -232 24 -256" stroke="#7F1D1D" strokeWidth={6} fill="none" strokeLinecap="round" />
        ) : cara === "nervioso" ? (
          <path d="M -22 -248 q 7 -8 14 0 t 14 0 t 14 0" stroke="#7F1D1D" strokeWidth={5} fill="none" strokeLinecap="round" />
        ) : (
          <path d="M -22 -244 Q 0 -262 22 -244" stroke="#7F1D1D" strokeWidth={6} fill="none" strokeLinecap="round" />
        )}
        {/* gota de sudor */}
        {cara === "nervioso" ? <path d={`M 70 ${-330 + ((t * 40) % 40)} q 8 14 0 20 q -8 -6 0 -20 Z`} fill="#93C5FD" /> : null}
      </g>
    </svg>
  );
};

/* ---------- Caja fuerte (gis) ---------- */
const Caja: React.FC<{ x: number; y: number; nivel: number; texto: string; color: string; t: number; golpe: number }> = ({ x, y, nivel, texto, color, t, golpe }) => (
  <div style={{ position: "absolute", left: x - 230, top: y, width: 460, height: 330, scale: String(1 + 0.06 * golpe), rotate: `${Math.sin(t * 40) * 3 * golpe}deg` }}>
    <svg width={460} height={330} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <rect x={10} y={10} width={440} height={300} rx={24} fill="rgba(255,255,255,0.06)" stroke={GIS} strokeWidth={6} />
      <clipPath id="cajaW5313">
        <rect x={16} y={16} width={428} height={288} rx={20} />
      </clipPath>
      <g clipPath="url(#cajaW5313)">
        <rect x={16} y={304 - 288 * Math.max(0, nivel)} width={428} height={288 * Math.max(0, nivel)} fill={nivel > 0.05 ? "rgba(134,239,172,0.35)" : "rgba(239,68,68,0.35)"} />
      </g>
      <circle cx={392} cy={160} r={30} fill="none" stroke={GIS} strokeWidth={5} />
      <line x1={392} y1={160} x2={392 + 22 * Math.cos(t * 1.5)} y2={160 + 22 * Math.sin(t * 1.5)} stroke={GIS} strokeWidth={5} />
      <rect x={40} y={316} width={50} height={14} fill={GIS} />
      <rect x={370} y={316} width={50} height={14} fill={GIS} />
    </svg>
    <div style={{ position: "absolute", left: 20, width: 340, top: 110, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: 96, color, textShadow: "0 0 3px rgba(255,255,255,0.4)" }}>{texto}</div>
    <div style={{ position: "absolute", left: 20, width: 340, top: 40, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: 44, color: GIS, opacity: 0.85 }}>CAJA</div>
  </div>
);

/* ---------- Horno viejo (gis) ---------- */
const Horno: React.FC<{ x: number; y: number; t: number; humo: number; desmayo: number; nuevo: number }> = ({ x, y, t, humo, desmayo, nuevo }) => (
  <svg width={260} height={300} viewBox="-130 -260 260 300" style={{ position: "absolute", left: x - 130, top: y - 260, overflow: "visible" }}>
    <g transform={`rotate(${desmayo * 80} 100 30)`}>
      <rect x={-100} y={-180} width={200} height={210} rx={18} fill="rgba(255,255,255,0.06)" stroke={GIS} strokeWidth={6} />
      <rect x={-75} y={-130} width={150} height={110} rx={10} fill="rgba(0,0,0,0.25)" stroke={GIS} strokeWidth={5} />
      {[-60, -20, 20, 60].map((cx) => <circle key={cx} cx={cx} cy={-155} r={8} fill={GIS} />)}
      {/* cara */}
      {desmayo > 0.3 ? (
        <g stroke={GIS} strokeWidth={5} strokeLinecap="round">
          <path d="M -40 -90 l 16 16 M -24 -90 l -16 16 M 24 -90 l 16 16 M 40 -90 l -16 16" />
        </g>
      ) : (
        <g fill={GIS}>
          <circle cx={-30} cy={-84} r={7} />
          <circle cx={30} cy={-84} r={7} />
        </g>
      )}
      <path d="M -24 -50 q 24 -14 48 0" stroke={GIS} strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
    {humo > 0
      ? [0, 1, 2].map((i) => {
          const f = (t * 0.8 + i / 3) % 1;
          return <circle key={i} cx={-30 + i * 30 + Math.sin(t * 3 + i) * 10} cy={-200 - f * 120} r={18 + f * 26} fill="rgba(203,213,225,0.35)" opacity={humo * (1 - f)} />;
        })
      : null}
    {nuevo > 0 ? (
      <g opacity={nuevo} transform={`translate(-210 0) scale(${0.6 + 0.4 * nuevo})`}>
        <rect x={-90} y={-170} width={180} height={200} rx={18} fill="rgba(253,230,138,0.25)" stroke={AMARILLO} strokeWidth={6} />
        <rect x={-65} y={-120} width={130} height={100} rx={10} fill="rgba(0,0,0,0.25)" stroke={AMARILLO} strokeWidth={5} />
        <text x={0} y={-185} textAnchor="middle" fontFamily="Caveat, cursive" fontWeight={700} fontSize={40} fill={AMARILLO}>NUEVO</text>
      </g>
    ) : null}
  </svg>
);

const CIFRAS = [
  { n: 1, v: -60000, txt: "INTERESES" },
  { n: 2, v: -80000, txt: "PRÉSTAMO" },
  { n: 3, v: -70000, txt: "HORNO NUEVO" },
  { n: 4, v: -12500, txt: "IMPUESTOS" },
];

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = usaPalabra(voz, inicios);
  const ini = (id: string) => inicios[id].escena / 30;

  const tDos = w("hook", "doscientos", 1.3);
  const tProm = ini("promesa");
  const tCerro = w("promesa", "cerró", 2.0);
  const tCuatro0 = w("promesa", "cuatro", 2.6);
  const tDef = ini("definicion");
  const tAntes = w("definicion", "antes", 1.6);
  const tNo = w("definicion", "no", 4.2);
  const tBucle = ini("bucle");
  const tCuanto = w("bucle", "cuánto", 0.8);
  const tCas = ini("cascada");
  const tU = [w("cascada", "uno", 0), w("cascada", "dos", 2.2), w("cascada", "tres", 4.4), 0];
  const tB2 = ini("bucle2");
  const tWow = ini("wow");
  const tImp = w("wow", "cuatro", 0);
  const tMenos = w("wow", "menos", 3.0);
  const tRem = ini("remate");
  const tCajaNo = w("remate", "caja", 1.8);
  const tCierre = ini("cierre");
  const tQue = w("cierre", "qué", 3.2, 1);
  tU[3] = tImp;

  // caja: 200.000 y baja con cada cifra
  let caja = 200000;
  let golpe = 0;
  CIFRAS.forEach((c, i) => {
    const k = interpolate(t, [tU[i] + 0.5, tU[i] + 1.1], [0, 1], clamp);
    caja += c.v * k;
    golpe += pulso(t, tU[i] + 1.1, 5);
  });
  const enCascada = t >= tCas;
  const llenas = CIFRAS.filter((_, i) => t >= tU[i] + 0.3 && enCascada).length;

  const fase = t < tProm ? "hook" : t < tCas ? "antes" : t < tCierre ? "cascada" : "cierre";
  const sac = [0.05, tProm + 0.2, tMenos + 0.4].reduce((a, g) => a + pulso(t, g, 10), 0);
  const dx = Math.sin(t * 90) * 7 * sac;

  const caraRog = t >= tMenos ? "triste" : t >= tB2 ? "nervioso" : t >= tCas + 2 ? "nervioso" : "feliz";
  const copa = t < tB2 ? 1 : interpolate(t, [tB2, tB2 + 0.5], [1, 0], clamp);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {/* pared del restaurante */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #3B2418 0%, #24150E 60%, #120A06 100%)" }} />
      {Array.from({ length: 12 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: (i % 4) * 280 - 20 + ((Math.floor(i / 4) % 2) * 140), top: 1300 + Math.floor(i / 4) * 70, width: 260, height: 60, borderRadius: 6, background: "#2A1810", opacity: 0.6 }} />
      ))}
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px 0` }}>
        <Pizarron x={60} y={215} w={960} h={1060} />

        {/* ===== Gancho: el brindis ===== */}
        {fase === "hook" || t < tProm + 0.4 ? (
          <div style={{ position: "absolute", inset: 0, opacity: interpolate(t, [tProm, tProm + 0.35], [1, 0], clamp) }}>
            <div style={{ position: "absolute", left: 100, width: 880, top: 255, background: GIS, color: "#14281F", borderRadius: 30, padding: "16px 24px", textAlign: "center", fontFamily: F.anton, fontSize: 64, lineHeight: 1.08, rotate: "-2deg", scale: String(1 + 0.06 * pulso(t, tDos)) }}>
              «¡1.000.000 $ DE VENTAS Y <span style={{ color: "#15803D" }}>200.000 $ DE EBITDA</span>!»
            </div>
            {/* ventana con el restaurante y el cartel */}
            <svg width={340} height={300} style={{ position: "absolute", left: 620, top: 520, overflow: "visible" }}>
              <rect x={0} y={0} width={320} height={280} rx={10} fill="rgba(15,23,42,0.5)" stroke={GIS} strokeWidth={6} />
              <line x1={160} y1={0} x2={160} y2={280} stroke={GIS} strokeWidth={4} />
              <path d="M 40 250 L 40 130 L 160 70 L 280 130 L 280 250 Z" fill="none" stroke={GIS} strokeWidth={4} />
              <rect x={70} y={150} width={180} height={50} rx={4} fill={ROJO_F} rotate="-4" />
              <text x={160} y={184} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={32} fill="#fff">SE TRASPASA</text>
            </svg>
            <Gis x={560} y={830} w={440} size={64} color={ROJO} k={entrada(t, 1.6, 0.3)} rot={-3}>…y en marzo cerró</Gis>
          </div>
        ) : null}

        {/* ===== Promesa, definición y bucle ===== */}
        {fase === "antes" ? (
          <div style={{ position: "absolute", inset: 0 }}>
            <Gis x={110} y={260} size={74} k={ventana(t, tProm + 0.1, tDef)} color={AMARILLO}>200.000… <span style={{ color: ROJO }}>y cerró</span></Gis>
            <Gis x={110} y={360} size={58} k={ventana(t, tCuatro0, tDef)}>LAS 4 CIFRAS QUE EL EBITDA NO CUENTA</Gis>
            {/* definición */}
            <Gis x={110} y={262} size={60} k={ventana(t, tDef + 0.1, tBucle)}>EBITDA = lo que gana <span style={{ color: AMARILLO }}>ANTES</span> de</Gis>
            <Gis x={110} y={340} size={56} k={ventana(t, tAntes, tBucle)}>intereses · impuestos · desgaste</Gis>
            {t >= tDef && t < tBucle ? (
              <div style={{ position: "absolute", left: 150, top: 430, fontFamily: F.caveat, fontWeight: 700, fontSize: 70, color: ROJO, rotate: "-4deg", opacity: entrada(t, tNo, 0.25) }}>≠ lo que te queda</div>
            ) : null}
            {/* lupa en la definición */}
            {t >= tDef && t < tBucle ? (
              <svg width={200} height={200} style={{ position: "absolute", left: 720 + Math.sin(t * 2) * 40, top: 500 + Math.cos(t * 2) * 20, overflow: "visible" }}>
                <circle cx={80} cy={80} r={60} fill="rgba(255,255,255,0.08)" stroke={GIS} strokeWidth={8} />
                <line x1={124} y1={124} x2={190} y2={190} stroke={GIS} strokeWidth={14} strokeLinecap="round" />
              </svg>
            ) : null}
            {/* la apuesta */}
            {t >= tBucle ? (
              <>
                <Gis x={90} y={258} w={900} size={66} color={AMARILLO} k={entrada(t, tBucle, 0.25)}>APUESTA: ¿CUÁNTO LE QUEDÓ?</Gis>
                {["100.000", "50.000", "0"].map((v, i) => (
                  <div key={v} style={{ position: "absolute", left: 110 + i * 290, top: 345, width: 260, padding: "4px 0", textAlign: "center", borderRadius: 24, border: `5px solid ${GIS}`, background: "rgba(20,40,31,0.9)", fontFamily: F.caveat, fontWeight: 700, fontSize: 62, color: GIS, scale: String(entrada(t, tCuanto + i * 0.15, 0.25) + 0.06 * Math.max(0, Math.sin(t * 6 - i * 2))) }}>¿{v}?</div>
                ))}
              </>
            ) : null}
          </div>
        ) : null}

        {/* ===== La caja fuerte (desde la promesa hasta el remate) ===== */}
        {t >= tProm + 0.3 && t < tCierre ? (
          <div style={{ position: "absolute", inset: 0, opacity: entrada(t, tProm + 0.3, 0.3) }}>
            <Caja x={t >= tCas ? 460 : 540} y={t >= tCas ? 300 : 480} nivel={caja / 200000} texto={`${miles(caja)} $`} color={caja < 0 ? ROJO : VERDE} t={t} golpe={golpe} />
          </div>
        ) : null}

        {/* ===== Las 4 casillas (progreso) ===== */}
        {t >= tCuatro0 && t < tCierre ? (
          <div style={{ position: "absolute", inset: 0 }}>
            {CIFRAS.map((c, i) => {
              const llena = enCascada && t >= tU[i] + 0.3;
              const caida = interpolate(t, [tU[i] + 0.3, tU[i] + 0.7], [-300, 0], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
              return (
                <div key={c.n} style={{ position: "absolute", left: 110 + i * 222, top: t >= tCas ? 680 : 830, width: 205, height: 170, borderRadius: 16, border: `5px dashed ${llena ? ROJO : GIS}`, scale: String(entrada(t, tCuatro0 + i * 0.12, 0.25)), background: "rgba(255,255,255,0.04)" }}>
                  <div style={{ position: "absolute", left: 10, top: 2, fontFamily: F.caveat, fontWeight: 700, fontSize: 40, color: AMARILLO }}>{c.n}</div>
                  {llena ? (
                    <div style={{ position: "absolute", inset: 0, translate: `0 ${caida}px`, textAlign: "center", paddingTop: 34 }}>
                      <div style={{ fontFamily: F.caveat, fontWeight: 700, fontSize: 60, color: ROJO, lineHeight: 1 }}>{miles(c.v)}</div>
                      <div style={{ fontFamily: F.caveat, fontWeight: 700, fontSize: 34, color: GIS }}>{c.txt}</div>
                    </div>
                  ) : i === 3 && t >= tB2 - 0.2 ? (
                    <div style={{ position: "absolute", inset: 0, textAlign: "center", fontFamily: F.anton, fontSize: 100, color: AMARILLO, rotate: `${Math.sin(t * 14) * 10}deg` }}>?</div>
                  ) : null}
                </div>
              );
            })}
            {enCascada ? (
              <div style={{ position: "absolute", right: 140, top: 248, fontFamily: F.caveat, fontWeight: 700, fontSize: 52, color: AMARILLO }}>{llenas} de 4</div>
            ) : null}
          </div>
        ) : null}

        {/* platos rotos que caen con cada cifra */}
        {enCascada && t < tCierre
          ? CIFRAS.map((c, i) => {
              const f = interpolate(t, [tU[i] + 0.9, tU[i] + 1.6], [0, 1], clamp);
              if (f <= 0 || f >= 1) return null;
              return (
                <svg key={c.n} width={120} height={40} style={{ position: "absolute", left: 200 + i * 222 + f * 40, top: 900 + f * 200, opacity: 1 - f, rotate: `${f * 200}deg`, overflow: "visible" }}>
                  <path d="M 0 20 Q 60 50 120 20 L 70 26 L 60 10 L 50 26 Z" fill={GIS} />
                </svg>
              );
            })
          : null}

        {/* ===== Horno (cascada) ===== */}
        {enCascada && t < tRem ? (
          <Horno x={790} y={1235} t={t} humo={t >= tU[2] - 0.6 ? 1 : 0.3} desmayo={interpolate(t, [tU[2] + 0.6, tU[2] + 1.0], [0, 1], clamp)} nuevo={entrada(t, tU[2] + 1.2, 0.4)} />
        ) : null}

        {/* ===== Final: SE TRASPASA y el rótulo ===== */}
        {t >= tMenos + 0.3 && t < tCierre ? (
          <div style={{ position: "absolute", left: 600, top: 470, padding: "6px 22px", background: ROJO_F, color: "#fff", fontFamily: F.anton, fontSize: 56, rotate: "-8deg", scale: String(entrada(t, tMenos + 0.3, 0.2)), boxShadow: "0 8px 20px rgba(0,0,0,0.4)" }}>SE TRASPASA</div>
        ) : null}
        {t >= tRem && t < tCierre ? (
          <div style={{ position: "absolute", left: 400, width: 580, top: 920, textAlign: "center", background: AMARILLO, color: "#1C1917", fontFamily: F.anton, fontSize: 64, lineHeight: 1.05, padding: "8px 0", borderRadius: 14, rotate: "-2deg", scale: String(entrada(t, tRem, 0.25)) }}>
            EL EBITDA NO<br />PAGA EL HORNO
          </div>
        ) : null}
        {t >= tRem && t < tCierre ? (
          <Gis x={420} y={1110} w={540} size={60} k={entrada(t, tRem + 0.3, 0.25)} rot={-2}>EBITDA ✓ · <span style={{ color: ROJO, opacity: entrada(t, tCajaNo, 0.2) }}>CAJA ✗</span></Gis>
        ) : null}

        {/* ===== Cierre ===== */}
        {fase === "cierre" ? (
          <div style={{ position: "absolute", inset: 0, opacity: entrada(t, tCierre, 0.3) }}>
            <Gis x={110} y={270} size={70}>Si solo te enseñan el EBITDA…</Gis>
            <Gis x={110} y={370} size={70} color={AMARILLO}>pregunta qué hay DEBAJO</Gis>
            <div style={{ position: "absolute", left: 110, width: 860, top: 520, textAlign: "center" }}>
              <span style={{ display: "inline-block", background: GIS, color: "#14281F", fontFamily: F.anton, fontSize: 64, padding: "8px 28px", borderRadius: 999, scale: String(entrada(t, tQue - 0.1, 0.3)) }}>¿QUÉ CIFRA TE HABRÍAN ENSEÑADO? 👇</span>
            </div>
            <div style={{ position: "absolute", left: 600, top: 700, width: 300, padding: "18px 0", textAlign: "center", background: AMARILLO, color: "#1C1917", borderRadius: 14, fontFamily: F.anton, fontSize: 54, lineHeight: 1.05, rotate: `${-6 + Math.sin(t * 2) * 2}deg`, translate: `${-260 * entrada(t, tCierre + 1.2, 0.8)}px ${200 * entrada(t, tCierre + 1.2, 0.8)}px`, scale: String(1 - 0.75 * entrada(t, tCierre + 1.2, 0.8)), opacity: 1 - interpolate(t, [tCierre + 1.8, tCierre + 2.1], [0, 1], clamp) }}>EBITDA<br />200.000 $ ✓</div>
            <div style={{ position: "absolute", left: 560, width: 400, top: 960, background: "rgba(17,24,39,0.85)", color: "#fff", fontFamily: F.roboto, fontWeight: 500, fontSize: 26, lineHeight: 1.3, padding: "10px 16px", borderRadius: 10 }}>
              <b style={{ color: AMARILLO }}>Ejemplo hipotético.</b> Contenido informativo, no es asesoramiento financiero.
            </div>
          </div>
        ) : null}

        {/* Ejemplo hipotético fijo mientras hay cifras */}
        {t >= tProm && t < tCierre ? (
          <div style={{ position: "absolute", left: fase === "antes" ? 110 : 420, top: 1205, fontFamily: F.roboto, fontWeight: 700, fontSize: 26, color: "#D1FAE5", opacity: 0.85 }}>Ejemplo hipotético</div>
        ) : null}

        {/* Don Rogelio: siempre en escena */}
        <Rogelio
          x={fase === "hook" ? 300 : fase === "antes" ? 860 : fase === "cierre" ? 300 : 230}
          y={1250}
          s={fase === "hook" || fase === "cierre" ? 1.25 : fase === "antes" ? 0.72 : 0.95}
          t={t}
          copa={copa}
          cara={caraRog}
          tarjeta={fase === "cierre" ? entrada(t, tCierre + 1.9, 0.3) : 0}
        />
        {t >= tB2 && t < tWow + 0.3 ? (
          <div style={{ position: "absolute", left: 360, top: 870, background: GIS, color: "#14281F", borderRadius: 26, padding: "10px 22px", fontFamily: F.anton, fontSize: 52, rotate: "2deg", scale: String(entrada(t, tB2, 0.25)) }}>¿Y TODAVÍA FALTA UNA?</div>
        ) : null}
      </div>

      {/* efectos */}
      <Sfx s="impacto" volumen={0.4} en={0.05} />
      <Sfx s="ding" volumen={0.35} en={tDos} />
      <Sfx s="impacto" volumen={0.4} en={tCerro} />
      <Sfx s="pop" volumen={0.35} en={tCuatro0} />
      <Sfx s="swoosh" volumen={0.3} en={tDef + 0.1} />
      <Sfx s="click" volumen={0.4} en={tCuanto} />
      {tU.map((u, i) => (
        <Sfx key={i} s="impacto" volumen={0.35} en={u + 1.1} />
      ))}
      <Sfx s="riser" volumen={0.3} en={tB2} />
      <Sfx s="impacto" volumen={0.5} en={tMenos + 0.3} />
      <Chispas en={tMenos + 0.4} x={460} y={460} color={ROJO_F} n={16} />
      <Sfx s="ding" volumen={0.4} en={tRem} />
      <Sfx s="click" volumen={0.4} en={tQue} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "promesa", "definicion", "bucle", "cascada", "bucle2", "wow", "remate", "cierre"].map((id) => ({ id, render: () => null }));

export const W5313: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje videoId={videoId} voz={voz} escenas={ESCENAS} extra={EXTRA_W5313} pista="quiet-courtyard.mp3" subtitulos="caja" subY={430} fondoFijo={({ inicios }) => <Escenario inicios={inicios} voz={voz} />} />
  ) : null;
