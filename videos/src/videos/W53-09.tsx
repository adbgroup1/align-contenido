// W53-09 · «Pierde dinero y vale 852.000 millones: ¿cuánto pagarías por mi limonada?» · subasta con elección · narra Alain
// (H95 1 de 3 + H62 + H65). Encargo E-38, casilla P/S. Estilo pizarrón (variante de `libreta`, como W52-08, que despegó).
// Una sola metáfora: el puesto de limonada (que crece a rascacielos y vuelve). PROGRESO: «× ?» → «× 65».
// Cifras reales, con fecha y fuente:
//   Ventas 2025: 13.070 M$; pérdida OPERATIVA 2025: 20.920 M$ (documentos filtrados verificados por el FT; Quartz, TechSpot,
//   RTTNews, 16–18 jun 2026). No se usa la pérdida neta (~38.500 M$), que incluye un cargo contable.
//   Valoración: 852.000 M$ tras la ronda cerrada el 31 mar 2026 (Bloomberg). 852.000 / 13.070 = 65,2.
// La empresa solo sale en el rótulo de la fuente: sin logotipo, producto ni caras. Ni «cara» ni «barata»: solo hechos.
// La voz dice «pe-ese»; el bocadillo lo escribe «P/S».
import React from "react";
import { interpolate } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz, type Palabra } from "../kit";
import { Aviso, clamp, en, entrada, F, GIS, Pizarron, useSeg } from "../estilos";
import { Alain, type PoseAlain } from "../estilos/alain";

export const EXTRA_W5309: Record<string, number> = { hook: 0.3, quien: 0.3, ps: 0.4, giro: 0.3, cierre: 1.6 };

const AMARILLO = "#FDE68A";
const ROJO = "#FCA5A5";
const ROJO_F = "#EF4444";
const VERDE = "#86EFAC";
const LIMON = "#FDE047";
const CREMA = "#FFF1F2";

const limpia = (s: string) => s.replace(/[¡¿«»…!?:;.,]/g, "").toLowerCase();
const ventana = (t: number, a: number, b: number, f = 0.3) => Math.min(entrada(t, a, f), interpolate(t, [b - 0.25, b], [1, 0], clamp));
const pulso = (t: number, g: number, k = 6) => (t >= g ? Math.exp(-(t - g) * k) : 0);

/* ---------- Texto de gis ---------- */
const Gis: React.FC<{ x: number; y: number; size?: number; color?: string; k?: number; w?: number; rot?: number; align?: "center" | "left"; children: React.ReactNode }> = ({ x, y, size = 80, color = GIS, k = 1, w = 860, rot = -2, align = "center", children }) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: align, fontFamily: F.caveat, fontWeight: 700, fontSize: size, lineHeight: 1.02, color, rotate: `${rot}deg`, opacity: Math.min(1, k), scale: String(0.7 + 0.3 * Math.min(1, k)), transformOrigin: align === "left" ? "0 50%" : "50% 50%", textShadow: "0 0 2px rgba(255,255,255,0.35)" }}>
      {children}
    </div>
  );

/* ---------- Puesto de limonada (gis) ---------- */
const Puesto: React.FC<{ x: number; y: number; s?: number; t: number; op?: number }> = ({ x, y, s = 1, t, op = 1 }) => (
  <svg width={420} height={420} viewBox="-210 -400 420 420" style={{ position: "absolute", left: x - 210, top: y - 400, overflow: "visible", scale: String(s), transformOrigin: "210px 400px", opacity: op }}>
    {/* toldo a rayas, torcido */}
    <g transform="rotate(-3)">
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={`M ${-180 + i * 60} -300 L ${-120 + i * 60} -300 L ${-120 + i * 60} -250 Q ${-150 + i * 60} -225 ${-180 + i * 60} -250 Z`} fill={i % 2 ? "rgba(255,255,255,0.12)" : "rgba(253,224,71,0.55)"} stroke={GIS} strokeWidth={4} />
      ))}
    </g>
    {/* palos */}
    <line x1={-170} y1={-250} x2={-170} y2={0} stroke={GIS} strokeWidth={6} />
    <line x1={168} y1={-262} x2={172} y2={0} stroke={GIS} strokeWidth={6} />
    {/* mostrador con una tabla suelta */}
    <rect x={-185} y={-130} width={370} height={130} fill="rgba(255,255,255,0.08)" stroke={GIS} strokeWidth={5} />
    <line x1={-60} y1={-130} x2={-40} y2={0} stroke={GIS} strokeWidth={3} opacity={0.6} />
    <rect x={-150} y={-112} width={240} height={56} rx={6} fill="rgba(253,224,71,0.25)" stroke={GIS} strokeWidth={3} rotate={`${Math.sin(t * 3) * 3}`} />
    <text x={-30} y={-73} textAnchor="middle" fontFamily={F.caveat} fontWeight={700} fontSize={40} fill={GIS}>LIMONADA</text>
    {/* jarra y vasos */}
    <path d="M 80 -130 L 80 -200 Q 110 -215 140 -200 L 140 -130 Z" fill="rgba(253,224,71,0.6)" stroke={GIS} strokeWidth={4} />
    <rect x={-120} y={-165} width={28} height={35} fill="rgba(253,224,71,0.6)" stroke={GIS} strokeWidth={3} />
    <rect x={-80} y={-165} width={28} height={35} fill="rgba(253,224,71,0.6)" stroke={GIS} strokeWidth={3} />
    {/* mosca */}
    <circle cx={20 + 40 * Math.sin(t * 2.3)} cy={-200 + 20 * Math.cos(t * 3.1)} r={5} fill={GIS} />
  </svg>
);

/* ---------- Rascacielos con una lámpara (sin logotipo) ---------- */
const Torre: React.FC<{ x: number; base: number; alto: number; t: number; op?: number }> = ({ x, base, alto, t, op = 1 }) => {
  const filas = Math.max(0, Math.floor((alto - 60) / 48));
  return (
    <svg width={340} height={900} viewBox={`-170 -880 340 900`} style={{ position: "absolute", left: x - 170, top: base - 880, overflow: "visible", opacity: op }}>
      <rect x={-110} y={-alto} width={220} height={alto} fill="rgba(255,255,255,0.08)" stroke={GIS} strokeWidth={5} />
      {Array.from({ length: filas }, (_, f) =>
        [0, 1, 2].map((c) => (
          <rect key={`${f}-${c}`} x={-85 + c * 62} y={-alto + 30 + f * 48} width={40} height={28} fill={(f * 3 + c + Math.floor(t * 2)) % 5 === 0 ? "rgba(253,224,71,0.7)" : "rgba(255,255,255,0.12)"} stroke={GIS} strokeWidth={2} />
        )),
      )}
      {/* lámpara encendida arriba */}
      {alto > 200 ? (
        <g transform={`translate(0 ${-alto - 50})`}>
          <circle r={40 + 6 * Math.sin(t * 5)} fill="rgba(253,224,71,0.25)" />
          <path d="M -22 10 Q -30 -30 0 -36 Q 30 -30 22 10 Z" fill={LIMON} stroke={GIS} strokeWidth={4} />
          <rect x={-14} y={10} width={28} height={14} fill={GIS} />
        </g>
      ) : null}
    </svg>
  );
};

/* ---------- Vaso de limonada (con cara, manos, gafas) ---------- */
const Vaso: React.FC<{ x: number; y: number; s?: number; cara?: boolean; encoge?: number; gafas?: boolean; rot?: number }> = ({ x, y, s = 1, cara, encoge = 0, gafas, rot = 0 }) => (
  <svg width={160} height={200} viewBox="-80 -120 160 200" style={{ position: "absolute", left: x - 80 * s, top: y - 120 * s, width: 160 * s, height: 200 * s, overflow: "visible", rotate: `${rot}deg` }}>
    {encoge > 0 ? (
      <g stroke={GIS} strokeWidth={6} fill="none" strokeLinecap="round">
        <path d={`M -44 0 L -70 ${-10 - 20 * encoge} L -80 ${-30 - 30 * encoge}`} />
        <path d={`M 44 0 L 70 ${-10 - 20 * encoge} L 80 ${-30 - 30 * encoge}`} />
      </g>
    ) : null}
    <path d="M -46 -70 L 46 -70 L 36 60 L -36 60 Z" fill="rgba(253,224,71,0.65)" stroke={GIS} strokeWidth={5} />
    <line x1={20} y1={-70} x2={40} y2={-112} stroke={GIS} strokeWidth={6} />
    <circle cx={-28} cy={-72} r={16} fill={VERDE} stroke={GIS} strokeWidth={3} />
    {cara ? (
      <g>
        {gafas ? (
          <g fill="#111">
            <rect x={-36} y={-30} width={30} height={20} rx={6} />
            <rect x={4} y={-30} width={30} height={20} rx={6} />
            <line x1={-6} y1={-22} x2={4} y2={-22} stroke="#111" strokeWidth={4} />
          </g>
        ) : (
          <g fill="#14321F">
            <circle cx={-16} cy={-20} r={6} />
            <circle cx={16} cy={-20} r={6} />
          </g>
        )}
        <path d={encoge > 0 ? "M -14 10 Q 0 4 14 10" : "M -14 6 Q 0 18 14 6"} stroke="#14321F" strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    ) : null}
  </svg>
);

/* ---------- Bolsa de dinero ---------- */
const Bolsa: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <svg width={120} height={120} viewBox="-60 -60 120 120" style={{ position: "absolute", left: x - 60 * s, top: y - 60 * s, width: 120 * s, height: 120 * s, overflow: "visible", rotate: `${rot}deg` }}>
    <path d="M -20 -40 L 20 -40 L 10 -22 Q 50 -5 44 30 Q 40 52 0 52 Q -40 52 -44 30 Q -50 -5 -10 -22 Z" fill="rgba(134,239,172,0.55)" stroke={GIS} strokeWidth={4} />
    <text x={0} y={30} textAnchor="middle" fontFamily={F.caveat} fontWeight={700} fontSize={44} fill={GIS}>$</text>
  </svg>
);

/* ---------- Botones de precio ---------- */
const PRECIOS = ["2.000 $", "10.000 $", "65.000 $"];
const Botones: React.FC<{ t: number; y: number; k: number; brillo: number[]; apaga?: number; elegido?: number }> = ({ t, y, k, brillo, apaga = 0, elegido = 0 }) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, k) }}>
      {PRECIOS.map((p, i) => {
        const gana = i === 2;
        const dim = gana ? 1 : 1 - 0.6 * apaga;
        const activo = gana && elegido > 0;
        return (
          <div key={p} style={{ position: "absolute", left: 30 + i * 298, top: y, width: 270, height: 150, borderRadius: 26, border: `7px solid ${activo ? AMARILLO : GIS}`, background: activo ? "rgba(253,230,138,0.9)" : "rgba(255,255,255,0.06)", color: activo ? "#14321F" : GIS, fontFamily: F.caveat, fontWeight: 700, fontSize: 70, lineHeight: "136px", whiteSpace: "nowrap", textAlign: "center", opacity: dim, rotate: `${[-3, 2, -1][i]}deg`, scale: String(Math.min(1, k) * (1 + 0.1 * brillo[i])), boxShadow: activo ? "0 0 40px rgba(253,230,138,0.6)" : undefined }}>
            {p}
          </div>
        );
      })}
    </div>
  );

/* ---------- Bocadillo de Alain = subtítulo (de W52-02/W52-08) ---------- */
const escribe = (s: string) => s.replace(/pe-ese/gi, "P/S");
const Bocadillo: React.FC<{ t: number; palabras: Palabra[]; desde: number; hasta: number }> = ({ t, palabras, desde, hasta }) => {
  const k = entrada(t, desde, 0.22) * interpolate(t, [hasta - 0.12, hasta], [1, 0], clamp);
  if (k <= 0) return null;
  const tl = t - desde;
  const sig = palabras.findIndex((p) => p.inicio > tl);
  const pag = sig === -1 ? palabras.length - 1 : Math.max(0, sig - 1);
  const ini = Math.floor(pag / 8) * 8;
  const trozo = palabras.slice(ini, ini + 8);
  return (
    <div style={{ position: "absolute", top: 1170, left: 70, width: 560, padding: "22px 28px", borderRadius: 32, background: "white", color: "#0F172A", fontFamily: F.inter, fontSize: 46, fontWeight: 800, lineHeight: 1.16, boxShadow: "0 20px 50px rgba(0,0,0,0.45)", opacity: Math.min(1, k), scale: String(0.85 + 0.15 * Math.min(1, k)), transformOrigin: "100% 50%" }}>
      <div style={{ position: "absolute", right: -28, top: 50, width: 0, height: 0, borderTop: "20px solid transparent", borderBottom: "20px solid transparent", borderLeft: "30px solid white" }} />
      {trozo.map((p, i) => {
        const visible = tl >= p.inicio - 0.05;
        const suena = tl >= p.inicio && tl < p.fin + 0.05;
        return (
          <span key={i} style={{ opacity: visible ? 1 : 0.12, color: suena ? "#B45309" : undefined }}>
            {escribe(p.t)}{" "}
          </span>
        );
      })}
    </div>
  );
};

const IDS = ["hook", "promesa", "quien", "empresa", "valor", "ps", "giro", "cierre"];

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = (id: string, pre: string, def = 0, n = 0) => {
    const ps = voz.escenas.find((e) => e.id === id)?.palabras.filter((x) => limpia(x.t).startsWith(pre.toLowerCase())) ?? [];
    return en(inicios, id, ps[n]?.inicio ?? def);
  };
  const ini = (id: string) => inicios[id].escena / 30;

  const tMil = w("hook", "mil", 0.48);
  const tPierde = w("hook", "pierde", 1.84);
  const tCuanto = w("hook", "cuánto", 3.04);
  const tProm = ini("promesa");
  const tSesenta = w("promesa", "sesenta", 0.64);
  const tAlguien = w("promesa", "alguien", 3.36);
  const tQuien = ini("quien");
  const tEmp = ini("empresa");
  const tTrece = w("empresa", "trece", 2.48);
  const tPerdio = w("empresa", "perdió", 4.48);
  const tValor = ini("valor");
  const tOcho = w("valor", "ochocientos", 0.8);
  const tVeces = w("valor", "cuántas", 3.47);
  const tPs = ini("ps");
  const tPsW = w("ps", "pe-ese", 1.84);
  const tAnios = w("ps", "sesenta", 4.2, 1);
  const tSin = w("ps", "sin", 6.56);
  const tGiro = ini("giro");
  const tDice = w("giro", "dice", 2.8, 1);
  const tCierre = ini("cierre");
  const tLimonada = w("cierre", "limonada", 1.76);

  // escena actual (para el bocadillo y la boca)
  const actual = [...IDS].reverse().find((id) => t >= inicios[id].escena / 30) ?? IDS[0];
  const ev = voz.escenas.find((e) => e.id === actual)!;
  const v0 = en(inicios, actual, 0);
  const sigId = IDS[IDS.indexOf(actual) + 1];
  const finEscena = sigId ? inicios[sigId].escena / 30 : 999;
  const palabrasAbs = ev.palabras.map((p) => ({ ...p, inicio: p.inicio + v0, fin: p.fin + v0 }));

  // Alain
  let pose: PoseAlain = "presenta";
  if (t >= tCuanto) pose = "habla";
  if (t >= tProm) pose = "senala";
  if (t >= tProm + 1.2) pose = "habla";
  if (t >= tQuien) pose = "piensa";
  if (t >= tEmp) pose = "habla";
  if (t >= tPerdio) pose = "sorpresa";
  if (t >= tValor) pose = "movil";
  if (t >= tPs) pose = "idea";
  if (t >= tPs + 1.2) pose = "habla";
  if (t >= tGiro) pose = "habla";
  if (t >= tCierre) pose = "habla";
  if (t >= tLimonada + 0.5) pose = "pulgar";

  // puesto → torre → puesto
  const crece = interpolate(t, [tEmp + 0.3, tTrece], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const dosFuturos = t >= tGiro ? (Math.floor((t - tGiro) / 1.1) % 2 === 0 ? 1 : 0) : 1;
  const altoTorre = interpolate(crece, [0, 1], [120, 600]) * (t >= tGiro ? (dosFuturos ? 1 : 0.2) : 1);
  const kBot = Math.max(ventana(t, -1, tQuien + 0.05, 0.3), t >= tCierre ? entrada(t, tCierre + 0.1, 0.3) : 0);
  const giraX = t >= tVeces && t < tPs;
  const veces = giraX ? Math.floor((t * 17) % 99) + 1 : 65;

  const sac = [0.02, tPierde, tAlguien, tPerdio, tPs, tSin].reduce((a, g) => a + pulso(t, g, 10), 0);
  const dx = Math.sin(t * 90) * 10 * sac;
  const dy = Math.cos(t * 77) * 8 * sac;

  const BX = 250; // eje de los dibujos (dentro del pizarrón)
  const BASE = 600;

  return (
    <>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        <Pizarron x={60} y={220} w={960} h={900}>
          {/* ===== gancho y promesa: se vende ===== */}
          {t < tQuien + 0.3 ? (
            <div style={{ position: "absolute", inset: 0, opacity: interpolate(t, [tQuien, tQuien + 0.3], [1, 0], clamp) }}>
              <Gis x={470} y={14} w={440} size={92} color={AMARILLO} rot={3} align="left">SE VENDE</Gis>
              <Puesto x={BX} y={440} s={0.95} t={t} />
              <Gis x={480} y={150} w={420} size={62} align="left" k={entrada(t, tMil - 0.1, 0.25)}>Vende 1.000 $/año</Gis>
              <Gis x={480} y={240} w={420} size={70} align="left" color={ROJO} k={entrada(t, tPierde - 0.1, 0.25)}>y pierde dinero</Gis>
              {t >= tAlguien - 0.1 ? (
                <div style={{ position: "absolute", left: 480, top: 360, padding: "4px 20px", border: `6px solid ${AMARILLO}`, borderRadius: 14, fontFamily: F.caveat, fontWeight: 700, fontSize: 58, color: AMARILLO, rotate: "-8deg", scale: String(entrada(t, tAlguien - 0.1, 0.2)) }}>¡ALGUIEN LO PAGÓ!</div>
              ) : null}
            </div>
          ) : null}
          <Botones t={t} y={600} k={kBot} brillo={[pulso(t, tCuanto, 3), pulso(t, tCuanto + 0.15, 3), pulso(t, tCuanto + 0.3, 3) + pulso(t, tSesenta, 3)]} apaga={t >= tSesenta && t < tCierre ? 1 : 0} elegido={t >= tSesenta && t < tCierre ? 1 : 0} />
          {t >= tCuanto - 0.1 && t < tProm ? <Gis x={30} y={470} size={72} k={entrada(t, tCuanto - 0.1, 0.25)}>¿Cuánto me das?</Gis> : null}

          {/* ===== ¿quién? ===== */}
          {t >= tQuien && t < tEmp + 0.3 ? (
            <div style={{ position: "absolute", inset: 0, opacity: Math.min(entrada(t, tQuien, 0.25), interpolate(t, [tEmp, tEmp + 0.3], [1, 0], clamp)) }}>
              <Gis x={30} y={120} size={150}>¿QUIÉN?</Gis>
              <Vaso x={460} y={560} s={1.8} cara encoge={entrada(t, tQuien + 0.3, 0.3)} rot={Math.sin(t * 6) * 4} />
              <Gis x={30} y={720} size={60} color={AMARILLO}>¿quién pagaría eso?</Gis>
            </div>
          ) : null}

          {/* ===== la empresa: el puesto crece ===== */}
          {t >= tEmp && t < tPs + 0.3 ? (
            <div style={{ position: "absolute", inset: 0, opacity: Math.min(entrada(t, tEmp, 0.3), interpolate(t, [tPs, tPs + 0.3], [1, 0], clamp)) }}>
              <Puesto x={BX} y={BASE + 160} s={0.8} t={t} op={1 - crece} />
              <Torre x={BX} base={BASE + 160} alto={altoTorre} t={t} op={Math.min(1, crece * 3)} />
              {/* charco rojo: pierde más de lo que vende */}
              {t >= tPerdio ? <div style={{ position: "absolute", left: BX - 70 - 140 * entrada(t, tPerdio, 0.5), top: BASE + 140, width: 140 + 280 * entrada(t, tPerdio, 0.5), height: 40, borderRadius: "50%", background: "rgba(239,68,68,0.6)" }} /> : null}
              {/* bolsas que caen */}
              {t >= tValor
                ? [0, 1, 2, 3, 4].map((i) => {
                    const c = tOcho - 0.3 + i * 0.18;
                    const k = interpolate(t, [c, c + 0.45], [0, 1], { ...clamp, easing: (x) => x * x });
                    return k > 0 ? <Bolsa key={i} x={BX - 100 + i * 50} y={-60 + k * (BASE + 160 - altoTorre - 20 + 60 - (i % 2) * 40)} s={0.8} rot={(i - 2) * 12} /> : null;
                  })
                : null}
              {/* cifras a la derecha */}
              {t < tValor + 0.2 ? (
                <div style={{ position: "absolute", inset: 0, opacity: interpolate(t, [tValor, tValor + 0.2], [1, 0], clamp) }}>
                  <Gis x={470} y={90} w={440} size={52} align="left" k={entrada(t, tTrece - 0.1, 0.25)}>VENTAS 2025</Gis>
                  <Gis x={470} y={150} w={440} size={96} align="left" k={entrada(t, tTrece - 0.1, 0.25)}>13.070 M$</Gis>
                  <Gis x={470} y={300} w={440} size={52} align="left" color={ROJO} k={entrada(t, tPerdio - 0.1, 0.25)}>PÉRDIDA OPERATIVA</Gis>
                  <Gis x={470} y={360} w={440} size={96} align="left" color={ROJO} k={entrada(t, tPerdio - 0.1, 0.25)}>−20.920 M$</Gis>
                </div>
              ) : (
                <div style={{ position: "absolute", inset: 0 }}>
                  <Gis x={470} y={90} w={440} size={52} align="left" color={VERDE} k={entrada(t, tOcho - 0.1, 0.25)}>LA VALORARON EN</Gis>
                  <Gis x={470} y={150} w={440} size={96} align="left" color={VERDE} k={entrada(t, tOcho - 0.1, 0.25)}>852.000 M$</Gis>
                  <Gis x={470} y={260} w={440} size={44} align="left" k={entrada(t, tOcho + 0.3, 0.25)}>(31 mar 2026)</Gis>
                  {t >= tVeces - 0.1 ? <Gis x={470} y={360} w={440} size={150} align="left" color={AMARILLO} k={entrada(t, tVeces - 0.1, 0.2)}>× {giraX ? veces : "?"}</Gis> : null}
                </div>
              )}
              <div style={{ position: "absolute", left: 30, right: 30, top: 800, fontFamily: F.inter, fontWeight: 700, fontSize: 22, color: GIS, opacity: 0.75 }}>
                OpenAI · documentos filtrados verificados por el FT (jun 2026) · valoración: Bloomberg, 31 mar 2026
              </div>
            </div>
          ) : null}

          {/* ===== × 65: el P/S ===== */}
          {t >= tPs && t < tGiro + 0.3 ? (
            <div style={{ position: "absolute", inset: 0, opacity: Math.min(entrada(t, tPs, 0.25), interpolate(t, [tGiro, tGiro + 0.3], [1, 0], clamp)) }}>
              <Gis x={30} y={20} size={170} color={AMARILLO} k={entrada(t, tPs, 0.2)}>× 65</Gis>
              <Gis x={30} y={210} size={60} k={entrada(t, tPsW - 0.1, 0.25)}>P/S = PRECIO ÷ VENTAS</Gis>
              {/* 65 vasos: 13 × 5 */}
              {Array.from({ length: 65 }, (_, i) => {
                const c = tAnios - 0.2 + i * 0.022;
                const k = entrada(t, c, 0.2);
                if (k <= 0.01 || i === 64) return null;
                return <Vaso key={i} x={70 + (i % 13) * 64} y={360 + Math.floor(i / 13) * 78} s={0.36 * Math.min(1, k)} />;
              })}
              {t >= tAnios + 1.3 ? (
                <>
                  <Vaso x={790} y={690} s={0.9 * entrada(t, tAnios + 1.3, 0.25)} cara gafas rot={Math.sin(t * 4) * 6} />
                  <div style={{ position: "absolute", left: 540, top: 600, padding: "2px 14px", background: CREMA, color: "#1C3A2E", borderRadius: 12, fontFamily: F.caveat, fontWeight: 700, fontSize: 46, rotate: "-6deg", scale: String(entrada(t, tAnios + 1.5, 0.25)) }}>EL FUTURO →</div>
                </>
              ) : null}
              {t >= tSin - 0.1 ? (
                <div style={{ position: "absolute", left: 40, top: 650, padding: "4px 20px", border: `6px solid ${ROJO_F}`, borderRadius: 14, fontFamily: F.caveat, fontWeight: 700, fontSize: 66, color: ROJO, rotate: "-6deg", scale: String(entrada(t, tSin - 0.1, 0.2)), background: "rgba(28,58,46,0.85)" }}>SIN GANANCIAS</div>
              ) : null}
              <Gis x={30} y={810} size={40} rot={0}>65 años de ventas</Gis>
            </div>
          ) : null}

          {/* ===== giro: dos futuros ===== */}
          {t >= tGiro && t < tCierre + 0.3 ? (
            <div style={{ position: "absolute", inset: 0, opacity: Math.min(entrada(t, tGiro, 0.25), interpolate(t, [tCierre, tCierre + 0.3], [1, 0], clamp)) }}>
              <Gis x={30} y={20} size={74}>P/S alto ≠ «está cara»</Gis>
              {dosFuturos ? <Torre x={BX} base={BASE + 160} alto={600} t={t} /> : <Puesto x={BX} y={BASE + 160} s={0.8} t={t} />}
              <Gis x={470} y={300} w={440} size={66} align="left" color={dosFuturos ? VERDE : ROJO} k={1}>{dosFuturos ? "¿gigante?" : "¿o puesto?"}</Gis>
              <Gis x={470} y={430} w={440} size={54} align="left" color={AMARILLO} k={entrada(t, tDice - 0.1, 0.25)}>El precio ya cuenta con el futuro</Gis>
              <div style={{ position: "absolute", left: 470, width: 420, top: 690, fontFamily: F.inter, fontWeight: 800, fontSize: 26, color: GIS, background: "rgba(0,0,0,0.25)", padding: "8px 14px", borderRadius: 10 }}>Esto no es una recomendación de inversión.</div>
            </div>
          ) : null}

          {/* ===== cierre ===== */}
          {t >= tCierre ? (
            <>
              <Gis x={30} y={60} size={96} k={entrada(t, tCierre, 0.3)}>¿Cuánto habrías dado?</Gis>
              <Puesto x={BX + 200} y={560} s={0.75} t={t} op={entrada(t, tCierre + 0.2, 0.3)} />
            </>
          ) : null}
        </Pizarron>
      </div>

      <Alain pose={pose} palabras={pose === "habla" ? palabrasAbs : undefined} alto={720} x={560} entrada={false} />
      <Bocadillo t={t} palabras={ev.palabras} desde={v0} hasta={finEscena} />
      {t >= tLimonada ? <Aviso y={1130} texto="Esto no es una recomendación de inversión. Contenido informativo, no es asesoramiento financiero." /> : null}

      {/* efectos */}
      <Sfx s="impacto" en={0.05} volumen={0.4} />
      <Sfx s="pop" en={tMil} volumen={0.35} />
      <Sfx s="impacto" en={tPierde} volumen={0.4} />
      <Sfx s="pop" en={tCuanto} volumen={0.3} />
      <Sfx s="pop" en={tCuanto + 0.15} volumen={0.3} />
      <Sfx s="pop" en={tCuanto + 0.3} volumen={0.3} />
      <Sfx s="click" en={tSesenta} volumen={0.45} />
      <Sfx s="impacto" en={tAlguien} volumen={0.45} />
      <Sfx s="swoosh" en={tQuien} volumen={0.3} />
      <Sfx s="riser" en={tEmp + 0.2} volumen={0.3} />
      <Sfx s="ding" en={tTrece} volumen={0.35} />
      <Sfx s="impacto" en={tPerdio} volumen={0.45} />
      <Sfx s="pop" en={tOcho} volumen={0.35} />
      <Sfx s="tick" en={tVeces + 0.2} volumen={0.2} />
      <Sfx s="tick" en={tVeces + 0.5} volumen={0.2} />
      <Sfx s="tick" en={tVeces + 0.8} volumen={0.2} />
      <Sfx s="ding" en={tPs} volumen={0.45} />
      <Chispas en={tPs} x={300} y={360} color={AMARILLO} n={24} />
      <Sfx s="swoosh" en={tAnios} volumen={0.3} />
      <Sfx s="impacto" en={tSin} volumen={0.4} />
      <Sfx s="whoosh" en={tGiro} volumen={0.35} />
      <Sfx s="click" en={tCierre + 0.1} volumen={0.4} />
    </>
  );
};

const ESCENAS: DefEscena[] = IDS.map((id) => ({ id, render: () => null }));

const FondoAula: React.FC = () => {
  const t = useSeg();
  return (
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 70% at 50% 30%, #2A3340 0%, #1A2029 60%, #0D1117 100%)" }}>
      {Array.from({ length: 24 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: (i * 211) % 1080, top: 180 + ((i * 337) % 1500), width: 6, height: 6, borderRadius: 3, background: "#E2E8F0", opacity: 0.08 + 0.08 * Math.sin(t * 1.3 + i) }} />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1160, bottom: 0, background: "linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.5))" }} />
    </div>
  );
};

export const W5309: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje videoId={videoId} voz={voz} escenas={ESCENAS} extra={EXTRA_W5309} pista="sunlight.mp3" nivelMusica={0.8} subtitulos="ninguno" fondoFijo={() => <FondoAula />} capa={({ inicios }) => <Escenario inicios={inicios} voz={voz} />} />
  ) : null;
