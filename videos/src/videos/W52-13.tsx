// W52-13 · EXPRÉS · «Pagaron 4.000 millones por unos cómics… y este fin de semana supimos quién ganó»
// (H84 + H75 + H73, RADAR #1: cifra a escala con HUD que corre). Estilo documental 2D (PersonaPlana, formas planas).
// Personajes genéricos: el Comprador (traje azul marino, corbata roja, maletín) y el Vendedor (bajito, bigote canoso,
// chaleco de tienda). Sin superhéroes, logos ni personajes de Marvel/Disney: cómics de colores lisos con rayos y estrellas.
// Cifras: Disney compra Marvel por ≈4.000 M$ (nota de prensa, 31 ago 2009); Avengers: Doomsday ≈975 M$ de estreno
// mundial (18–20 dic 2026, estimación Variety/Deadline); 975 / 4.000 = 24,4 % («casi un cuarto»). Taquilla bruta.
import React from "react";
import { Audio, interpolate, Sequence, staticFile } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, clamp, en, entrada, F, useSeg } from "../estilos";
import { DOC, PersonaPlana } from "../estilos/documental";

export const EXTRA_W5213: Record<string, number> = { vendido: 0.2, wow: 0.5, remate: 1.4 };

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
  <Sequence from={Math.round(s * 30)} layout="none" durationInFrames={60}>
    <Audio src={staticFile(src)} volume={volumen} />
  </Sequence>
);

/* ---------- Tienda de cómics (fondo) ---------- */
const Tienda: React.FC<{ vacia: number; t: number }> = ({ vacia, t }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <rect x={0} y={0} width={1080} height={SUELO - 40} fill="#2B1B4A" />
    {/* estanterías */}
    {[620, 820, 1020].map((y, r) => (
      <g key={r}>
        <rect x={40} y={y + 120} width={1000} height={16} rx={6} fill="#7C4A1E" />
        {Array.from({ length: 13 }, (_, i) => {
          const fuera = vacia > 0 && (i + r) % 2 === 0;
          const c = [DOC.coral, DOC.turquesa, DOC.ambar, "#A78BFA", VERDE][(i + r * 2) % 5];
          return (
            <g key={i} opacity={fuera ? 1 - vacia : 1}>
              <rect x={60 + i * 75} y={y} width={60} height={120} rx={4} fill={c} />
              <path d={`M${80 + i * 75} ${y + 30} l14 0 l-8 22 l12 0 l-20 34 l6 -24 l-10 0 Z`} fill="white" opacity={0.75} />
            </g>
          );
        })}
      </g>
    ))}
    {/* letrero sin marca */}
    <rect x={300} y={540} width={480} height={60} rx={12} fill="#111827" stroke={DOC.ambar} strokeWidth={4} />
    <text x={540} y={583} textAnchor="middle" fontFamily={F.anton} fontSize={40} fill={DOC.ambar} letterSpacing={6} opacity={0.6 + 0.4 * Math.abs(Math.sin(t * 3))}>CÓMICS · DESDE 1939</text>
    <rect x={0} y={SUELO - 40} width={1080} height={700} fill="#5B3A1E" />
    {Array.from({ length: 9 }, (_, i) => (
      <rect key={i} x={i * 130} y={SUELO - 40} width={4} height={700} fill="#3F2814" />
    ))}
  </svg>
);

/* ---------- Torre de cómics genéricos ---------- */
const Torre: React.FC<{ x: number; base: number; n: number }> = ({ x, base, n }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const c = [DOC.coral, DOC.turquesa, DOC.ambar, "#A78BFA", VERDE, "#60A5FA"][i % 6];
      return (
        <div key={i} style={{ position: "absolute", left: x - 110 + Math.sin(i * 1.7) * 10, top: base - (i + 1) * 34, width: 220, height: 32, borderRadius: 4, background: c, border: "3px solid #0B1026", display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}>
          <svg width={22} height={22} viewBox="0 0 22 22"><path d="M11 1 L14 8 L21 8 L15.5 12.5 L17.5 20 L11 15.5 L4.5 20 L6.5 12.5 L1 8 L8 8 Z" fill="white" /></svg>
          <svg width={16} height={24} viewBox="0 0 16 24"><path d="M9 0 L2 13 L8 13 L5 24 L14 9 L8 9 Z" fill="#FDE047" /></svg>
        </div>
      );
    })}
  </>
);

/* ---------- Carretilla de billetes ---------- */
const Carretilla: React.FC<{ x: number; y: number; n: number; t: number }> = ({ x, y, n, t }) => (
  <div style={{ position: "absolute", left: x - 170, top: y - 260, width: 340, height: 260 }}>
    {Array.from({ length: n }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: 40 + ((i * 37) % 120), top: 110 - Math.floor(i / 4) * 22, width: 150, height: 24, borderRadius: 4, background: `linear-gradient(180deg, ${VERDE}, #15803D)`, border: "2px solid #0B3B1E", rotate: `${((i * 13) % 14) - 7}deg` }} />
    ))}
    <svg width={340} height={260} viewBox="0 0 340 260" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <path d="M20 120 L300 120 L270 200 L50 200 Z" fill="#64748B" stroke="#334155" strokeWidth={6} />
      <line x1={300} y1={120} x2={350} y2={90} stroke="#334155" strokeWidth={10} strokeLinecap="round" />
      <g transform={`translate(160 225) rotate(${t * 240})`}>
        <circle r={32} fill="#1F2937" />
        <circle r={12} fill="#9CA3AF" />
        <rect x={-3} y={-30} width={6} height={60} fill="#9CA3AF" />
      </g>
    </svg>
  </div>
);

/* ---------- Camión genérico ---------- */
const Camion: React.FC<{ x: number }> = ({ x }) => (
  <svg width={560} height={300} viewBox="0 0 560 300" style={{ position: "absolute", left: x - 280, top: SUELO - 330, overflow: "visible" }}>
    <rect x={0} y={20} width={380} height={220} rx={12} fill="#E5E7EB" stroke="#475569" strokeWidth={6} />
    <path d="M380 90 L480 90 L540 160 L540 240 L380 240 Z" fill={DOC.turquesa} stroke="#475569" strokeWidth={6} />
    <rect x={400} y={105} width={70} height={55} rx={6} fill="#BFDBFE" />
    <text x={190} y={150} textAnchor="middle" fontFamily={F.anton} fontSize={56} fill="#0B1026">MUDANZAS</text>
    {[90, 290, 460].map((cx) => (
      <circle key={cx} cx={cx} cy={250} r={36} fill="#1F2937" stroke="#9CA3AF" strokeWidth={8} />
    ))}
  </svg>
);

/* ---------- Claqueta genérica ---------- */
const Claqueta: React.FC<{ x: number; y: number; golpe: number }> = ({ x, y, golpe }) => (
  <svg width={300} height={260} viewBox="0 0 300 260" style={{ position: "absolute", left: x - 150, top: y - 260, overflow: "visible" }}>
    <rect x={10} y={90} width={280} height={160} rx={10} fill="#111827" />
    <g transform={`rotate(${-25 * (1 - golpe)} 10 90)`}>
      <rect x={10} y={40} width={280} height={50} rx={6} fill="#111827" />
      {Array.from({ length: 5 }, (_, i) => (
        <path key={i} d={`M${30 + i * 56} 40 L${60 + i * 56} 40 L${42 + i * 56} 90 L${12 + i * 56} 90 Z`} fill="white" />
      ))}
    </g>
    <text x={150} y={190} textAnchor="middle" fontFamily={F.anton} fontSize={52} fill="white">ESTRENO</text>
  </svg>
);

/* ---------- Chapas de días ---------- */
const DIAS = ["VIE", "SÁB", "DOM"];
const ChapaDia: React.FC<{ x: number; y: number; d: string; on: number; k: number }> = ({ x, y, d, on, k }) => {
  if (k <= 0.01) return null;
  const color = on > 0.5 ? DOC.ambar : "#64748B";
  return (
    <div style={{ position: "absolute", left: x - 85, top: y, width: 170, height: 92, scale: String(k * (1 + 0.15 * Math.max(0, 1 - Math.abs(on - 0.6) * 3))) }}>
      <div style={{ width: 170, height: 92, borderRadius: 46, background: "#0B1220", border: `6px solid ${color}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.anton, fontSize: 50, color, boxShadow: on > 0.5 ? `0 0 22px ${color}` : "none" }}>{d}</div>
    </div>
  );
};

const fmtM = (n: number) => `${Math.round(n).toLocaleString("es-MX").replace(/,/g, ".")} M$`;

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = usaPalabra(voz, inicios);
  const ini = (id: string) => inicios[id].escena / 30;

  const tCuatro = w("hook", "cuatro", 1.4);
  const tComics = w("hook", "cómics", 4.0);
  const tProm = ini("promesa");
  const tLocura = w("promesa", "locura", 1.8);
  const tVend = ini("vendido");
  const tVendido = w("vendido", "vendido", 3.0);
  const tMarvel = ini("marvel");
  const tDisney = w("marvel", "disney", 2.4);
  const tTres = ini("tres");
  const tDias = w("tres", "tres", 1.8);
  const tWow = ini("wow");
  const tNueve = w("wow", "novecientos", 2.0);
  const tMundo = w("wow", "mundo", 4.5);
  const tCuarto = w("wow", "cuarto", 5.6);
  const tFin = w("wow", "fin", 7.6);
  const tRem = ini("remate");
  const tPoster = w("remate", "póster", 1.6);

  // ---- fases ----
  const enCine = t >= tTres && t < tRem;
  const fondoCine = interpolate(t, [tTres - 0.2, tTres + 0.3], [0, 1], clamp) * (t < tRem ? 1 : 0);

  // ---- HUD ----
  type H = { linea: string; cifra: string; nota?: string; color: string };
  let hud: H;
  const pagado = 4000;
  const taquilla = interpolate(t, [tNueve - 0.3, tMundo + 0.2], [0, 975], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  if (t < tProm) hud = { linea: "2009 · PAGADO", cifra: fmtM(pagado), color: VERDE };
  else if (t < tVend) hud = { linea: "¿LOCURA O NEGOCIO?", cifra: "18 · 19 · 20 DIC", color: DOC.ambar };
  else if (t < tMarvel) hud = { linea: "¡VENDIDO!", cifra: "4.000 M$", color: VERDE };
  else if (t < tTres) hud = { linea: "2009", cifra: "MARVEL → DISNEY", color: DOC.ambar };
  else if (t < tWow) hud = { linea: "1 PELÍCULA · 3 DÍAS", cifra: "0 M$", color: DOC.coral };
  else if (t < tRem) hud = { linea: "AVENGERS: DOOMSDAY · 3 DÍAS", cifra: fmtM(taquilla), nota: "taquilla bruta; los cines se quedan una parte", color: VERDE };
  else hud = { linea: "1 FIN DE SEMANA = 24 %", cifra: "975 / 4.000 M$", color: DOC.ambar };
  const cambios = [tProm, tVend, tMarvel, tTres, tWow, tRem, tCuatro + 1.1];
  const ultimo = cambios.filter((c) => t >= c).sort((a, b) => b - a)[0] ?? -9;
  const golpe = Math.exp(-(t - ultimo) * 8);
  const kPorComics = interpolate(t, [tProm - 0.05, tProm + 0.2], [1, 0], clamp) * (1 + (t >= tComics ? 0.15 * Math.exp(-(t - tComics) * 6) : 0));

  // barra 975 / 4.000
  const kBarra = entrada(t, tMundo - 0.2, 0.35);
  const barra = interpolate(t, [tMundo, tCuarto + 0.4], [0, 975 / 4000], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const zoomNum = t >= tWow && t < tRem ? 1 + 0.08 * interpolate(t, [tFin - 0.3, tFin + 0.4], [0, 1], clamp) : 1;

  // ---- tienda: comprador, carretilla, torre ----
  const kTienda = t < tTres ? 1 : 0;
  const compX = t < tVend ? interpolate(t, [0, 2.4], [150, 260], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 }) : 260;
  const kSello = ventana(t, tLocura - 0.1, tVend + 0.1, 0.25);
  const kJaja = ventana(t, tVend, tVend + 1.8, 0.25);
  const kVendido = ventana(t, tVendido - 0.1, tMarvel + 0.1, 0.25);
  const apreton = t >= tVendido - 0.2 && t < tMarvel;
  const camionX = interpolate(t, [tMarvel + 0.2, tMarvel + 1.0, tDisney + 0.3, tTres], [1500, 780, 780, 1700], clamp);
  const torreX = t < tDisney + 0.3 ? 780 : camionX;
  const vendX = 900;
  const fajo = t >= tVendido; // el vendedor ya tiene el dinero
  const nCarretilla = fajo ? 0 : 14;
  const kChapasMD = ventana(t, tMarvel + 0.3, tTres, 0.3);

  // ---- cine: claqueta y chapas de días ----
  const kClaq = ventana(t, tTres + 0.1, tWow + 0.3, 0.3);
  const golpeClaq = interpolate(t, [tTres + 0.4, tTres + 0.6], [0, 1], clamp);
  const kDias = entrada(t, tTres + 0.3, 0.3) * (enCine ? 1 : 0);
  const onDia = (i: number) => interpolate(t, [tDias - 0.2 + i * 0.35, tDias + i * 0.35], [0, 1], clamp);
  const lluvia = t >= tNueve - 0.3 && t < tRem;

  // ---- remate ----
  const kRem = entrada(t, tRem, 0.3);
  const lagrima = interpolate(t, [tPoster - 0.2, tPoster + 1.2], [0, 1], clamp);

  const sac = [tCuatro + 1.1, tLocura, tVendido, tFin].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 9 * sac;
  const dy = Math.cos(t * 77) * 7 * sac;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#2B1B4A" }}>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        <Tienda vacia={t >= tRem ? 1 : 0} t={t} />
        {t >= tRem ? <div style={{ position: "absolute", inset: 0, background: "rgba(11,16,38,0.45)" }} /> : null}

        {kTienda ? (
          <>
            {/* torre de cómics (y luego en el camión) */}
            {t < tTres ? <Camion x={camionX} /> : null}
            <Torre x={torreX} base={t < tDisney + 0.3 ? SUELO - 40 : SUELO - 310} n={t < tDisney + 0.3 ? 11 : 7} />

            {/* vendedor */}
            {t >= tVend - 0.4 && t < tMarvel + 0.6 ? (
              <div style={{ opacity: entrada(t, tVend - 0.4, 0.3) * interpolate(t, [tMarvel + 0.2, tMarvel + 0.6], [1, 0], clamp) }}>
                <PersonaPlana x={vendX - 160} y={SUELO - 40} escala={1.05} cuerpo={DOC.turquesa} cuerpo2={DOC.turquesaOsc} bigote lentes ojos={t < tVendido ? "guino" : "cerrados"} boca={t < tVendido ? "picara" : "sonrisa"} brazoDer={apreton ? 80 : 20} brazoIzq={fajo ? 60 : 15} espejo semilla={3} />
                {/* pelo canoso */}
                <div style={{ position: "absolute", left: vendX - 160 - 85, top: SUELO - 40 - 440 * 1.05 + 26, width: 170, height: 40, borderRadius: "40px 40px 10px 10px", background: "#E5E7EB" }} />
                {fajo ? <div style={{ position: "absolute", left: vendX - 160 + 40, top: SUELO - 40 - 190, width: 70, height: 40, borderRadius: 4, background: `linear-gradient(180deg, ${VERDE}, #15803D)`, border: "2px solid #0B3B1E" }} /> : null}
              </div>
            ) : null}

            {/* carretilla */}
            {!fajo ? <Carretilla x={compX + 250} y={SUELO - 30} n={nCarretilla} t={t < tProm ? t : 0} /> : null}
            {kSello > 0 ? (
              <div style={{ position: "absolute", left: compX + 90, top: SUELO - 420, rotate: "-12deg", scale: String(1.8 - 0.8 * kSello), opacity: Math.min(1, kSello), fontFamily: F.anton, fontSize: 70, color: ROJO, border: `8px solid ${ROJO}`, borderRadius: 16, padding: "0 18px", background: "rgba(255,255,255,0.9)" }}>¿LOCURA?</div>
            ) : null}

            {/* comprador: traje azul marino, corbata roja, maletín */}
            {t < tTres ? (
              <div style={{ opacity: interpolate(t, [tMarvel + 0.2, tMarvel + 0.6], [1, 0], clamp) }}>
                <PersonaPlana x={compX} y={SUELO - 40} escala={1.25} cuerpo={NAVY} cuerpo2={NAVY2} ojos={t < tProm ? "abiertos" : t < tVend ? "abajo" : "abiertos"} boca={t < tProm ? "sonrisa" : t < tVend ? "preocupado" : "sonrisa"} brazoDer={apreton ? 75 : 30} brazoIzq={20} semilla={1}>
                  {!apreton ? (
                    <g>
                      <rect x={-34} y={0} width={68} height={50} rx={8} fill="#7C2D12" stroke="#451A03" strokeWidth={4} />
                      <rect x={-12} y={-10} width={24} height={12} rx={4} fill="none" stroke="#451A03" strokeWidth={4} />
                    </g>
                  ) : null}
                </PersonaPlana>
                <svg width={50} height={137} viewBox="0 0 40 110" style={{ position: "absolute", left: compX - 25, top: SUELO - 40 - 338 }}>
                  <path d="M12 0 L28 0 L24 14 L32 86 L20 104 L8 86 L16 14 Z" fill={ROJO} stroke="#991B1B" strokeWidth={3} />
                </svg>
              </div>
            ) : null}

            {kJaja > 0 ? (
              <div style={{ position: "absolute", left: 640, top: 830 - 60 * kJaja, opacity: Math.min(1, kJaja), fontFamily: F.anton, fontSize: 64, color: DOC.ambar, rotate: "8deg", textShadow: "0 4px 0 #0B1026" }}>JA JA</div>
            ) : null}
            {kVendido > 0 ? (
              <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", scale: String(kVendido) }}>
                <span style={{ display: "inline-block", background: "white", color: "#0B1026", fontFamily: F.anton, fontSize: 88, padding: "4px 34px", borderRadius: 26, border: `8px solid ${VERDE}`, rotate: "-3deg" }}>¡VENDIDO!</span>
              </div>
            ) : null}
            {kChapasMD > 0 ? (
              <div style={{ position: "absolute", left: 0, right: 0, top: 700, display: "flex", justifyContent: "center", alignItems: "center", gap: 24, scale: String(kChapasMD) }}>
                <span style={{ background: ROJO, color: "white", fontFamily: F.anton, fontSize: 70, padding: "6px 28px", borderRadius: 20, border: "6px solid white" }}>MARVEL</span>
                <span style={{ fontFamily: F.anton, fontSize: 80, color: "white", opacity: entrada(t, tDisney - 0.3, 0.3) }}>→</span>
                <span style={{ background: "#2563EB", color: "white", fontFamily: F.anton, fontSize: 70, padding: "6px 28px", borderRadius: 20, border: "6px solid white", opacity: entrada(t, tDisney - 0.1, 0.3), scale: String(0.6 + 0.4 * entrada(t, tDisney - 0.1, 0.3)) }}>DISNEY</span>
              </div>
            ) : null}
          </>
        ) : null}

        {/* ===== Cine (tres + wow) ===== */}
        {fondoCine > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: fondoCine, background: `radial-gradient(ellipse at 50% 60%, #1E2A78 0%, ${DOC.noche} 70%)` }}>
            {/* pantalla de cine */}
            <div style={{ position: "absolute", left: 90, right: 90, top: 760, height: 420, borderRadius: 20, background: "linear-gradient(180deg,#F8FAFC,#CBD5E1)", boxShadow: "0 0 80px rgba(248,250,252,0.35)" }} />
            <div style={{ position: "absolute", left: 40, right: 40, top: 720, height: 40, borderRadius: 10, background: "#7F1D1D" }} />
            {/* butacas */}
            {Array.from({ length: 7 }, (_, i) => (
              <div key={i} style={{ position: "absolute", left: 30 + i * 150, top: SUELO - 60, width: 130, height: 170, borderRadius: "30px 30px 10px 10px", background: "linear-gradient(180deg,#B91C1C,#7F1D1D)" }} />
            ))}
            {kClaq > 0 ? (
              <div style={{ opacity: Math.min(1, kClaq), scale: String(kClaq), transformOrigin: "540px 1100px" }}>
                <Claqueta x={540} y={1140} golpe={golpeClaq} />
              </div>
            ) : null}
            {/* lluvia de billetes en la pantalla */}
            {lluvia
              ? Array.from({ length: 16 }, (_, i) => {
                  const t0 = tNueve - 0.3 + (i % 13) * 0.18;
                  const y = 760 + ((t - t0) * 420) % 440;
                  if (t < t0) return null;
                  return <div key={i} style={{ position: "absolute", left: 120 + ((i * 131) % 820), top: y, width: 70, height: 34, borderRadius: 4, background: `linear-gradient(180deg, ${VERDE}, #15803D)`, border: "2px solid #0B3B1E", rotate: `${Math.sin(t * 4 + i) * 25}deg` }} />;
                })
              : null}
            {/* número gigante en la pantalla */}
            {t >= tWow ? (
              <div style={{ position: "absolute", left: 90, right: 90, top: 860, textAlign: "center", fontFamily: F.inter, fontWeight: 900, fontSize: 150, color: "#0B1026", scale: String(zoomNum), fontVariantNumeric: "tabular-nums", textShadow: "0 6px 0 rgba(255,255,255,0.8)" }}>{fmtM(taquilla)}</div>
            ) : null}
            {/* barra 975 / 4.000 */}
            {kBarra > 0 && t < tRem ? (
              <div style={{ position: "absolute", left: 120, right: 140, top: 1060, opacity: Math.min(1, kBarra) }}>
                <div style={{ position: "relative", height: 56, borderRadius: 28, background: "#0B1026", border: "5px solid #0B1026", overflow: "hidden" }}>
                  <div style={{ width: `${barra * 100}%`, height: "100%", background: `linear-gradient(90deg, ${VERDE}, #22C55E)` }} />
                  {[0.25, 0.5, 0.75].map((q) => (
                    <div key={q} style={{ position: "absolute", left: `${q * 100}%`, top: 0, width: 4, height: "100%", background: "rgba(255,255,255,0.35)" }} />
                  ))}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: F.anton, fontSize: 34, color: "#0B1026", marginTop: 6 }}>
                  <span>{Math.round(barra * 100)} %</span>
                  <span>4.000 M$ = TODO MARVEL</span>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* ===== Remate: el vendedor solo, abraza el póster ===== */}
        {kRem > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kRem) }}>
            <PersonaPlana x={540} y={SUELO - 40} escala={1.0} cuerpo={DOC.turquesa} cuerpo2={DOC.turquesaOsc} bigote lentes ojos="cerrados" boca="preocupado" brazoDer={70} brazoIzq={70} semilla={3} />
            <div style={{ position: "absolute", left: 540 - 85, top: SUELO - 40 - 440 + 26, width: 170, height: 48, borderRadius: "48px 48px 10px 10px", background: "#E5E7EB" }} />
            {/* póster enrollado */}
            <div style={{ position: "absolute", left: 540 - 140, top: SUELO - 40 - 250, width: 280, height: 56, borderRadius: 28, background: "linear-gradient(180deg,#FDE68A,#F59E0B)", border: "4px solid #92400E", rotate: "-18deg" }} />
            {/* lágrima */}
            {lagrima > 0 ? (
              <svg width={40} height={60} viewBox="0 0 40 60" style={{ position: "absolute", left: 540 + 26, top: SUELO - 40 - 440 + 140 + lagrima * 90, opacity: 1 - Math.max(0, lagrima - 0.85) * 6 }}>
                <path d="M20 0 C20 0 38 30 38 40 A18 18 0 0 1 2 40 C2 30 20 0 20 0 Z" fill="#60A5FA" stroke="#1D4ED8" strokeWidth={3} />
              </svg>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* ===== HUD ===== */}
      <div style={{ position: "absolute", top: 225, left: 90, right: 120, height: 230 }}>
        <div style={{ position: "absolute", inset: 0, background: "#0B1220", border: `7px solid ${hud.color}`, borderRadius: 30, scale: String(1 + 0.05 * golpe), boxShadow: `0 0 ${18 + 36 * golpe}px ${hud.color}88, 0 14px 30px rgba(0,0,0,0.4)` }}>
          <div style={{ position: "absolute", left: 26, right: 26, top: 14, fontFamily: F.anton, fontSize: hud.linea.length > 22 ? 46 : 58, color: hud.color, lineHeight: 1.05, textAlign: "center" }}>{hud.linea}</div>
          <div style={{ position: "absolute", left: 20, right: 20, top: 84, fontFamily: F.inter, fontWeight: 900, fontSize: hud.cifra.length > 14 ? 78 : 104, color: "#F8FAFC", lineHeight: 1.1, textAlign: "center", fontVariantNumeric: "tabular-nums" }}>{hud.cifra}</div>
        </div>
        {kPorComics > 0 ? (
          <div style={{ position: "absolute", right: -10, top: 175, rotate: "-8deg", scale: String(0.6 + 0.4 * kPorComics), opacity: Math.min(1, kPorComics), fontFamily: F.anton, fontSize: 60, color: "#0B1026", borderRadius: 14, padding: "0 18px", background: DOC.ambar, border: "5px solid #0B1026" }}>¿por CÓMICS?</div>
        ) : null}
      </div>
      {hud.nota ? (
        <div style={{ position: "absolute", top: 470, left: 90, right: 120, textAlign: "center", fontFamily: F.inter, fontWeight: 700, fontSize: 28, color: "rgba(248,250,252,0.92)" }}>
          <span style={{ background: "rgba(11,16,38,0.8)", padding: "4px 14px", borderRadius: 10 }}>{hud.nota} · estimación</span>
        </div>
      ) : null}

      {/* chapas VIE · SÁB · DOM (progreso 1/3 → 3/3) */}
      {DIAS.map((d, i) => (
        <ChapaDia key={d} x={540 + (i - 1) * 200} y={540} d={d} on={t >= tWow ? 1 : onDia(i)} k={kDias} />
      ))}

      {t >= tRem + 0.2 ? <Aviso y={1262} caja texto="Cifras de estreno estimadas. Lo pasado no garantiza nada. Contenido informativo, no es asesoramiento financiero." /> : null}

      {/* efectos */}
      <Sfx s="whoosh" volumen={0.3} en={0.05} />
      {[0, 0.3, 0.6, 0.9].map((d) => (
        <SfxArchivo key={d} src="sfx/caja-registradora.mp3" en={tCuatro - 0.2 + d} volumen={0.22} />
      ))}
      <Sfx s="pop" volumen={0.4} en={tComics - 0.1} />
      <SfxArchivo src="sfx/sello.mp3" en={tLocura - 0.05} volumen={0.5} />
      <Sfx s="impacto" volumen={0.45} en={tLocura} />
      <Sfx s="pop" volumen={0.35} en={tVend} />
      <Sfx s="ding" volumen={0.4} en={tVendido} />
      <Chispas en={tVendido} x={540} y={760} color={VERDE} n={18} />
      <Sfx s="swoosh" volumen={0.35} en={tMarvel + 0.2} />
      <Sfx s="click" volumen={0.4} en={tDisney} />
      <Sfx s="whoosh" volumen={0.35} en={tTres - 0.1} />
      <Sfx s="click" volumen={0.5} en={tTres + 0.5} />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} s="tick" volumen={0.35} en={tDias + i * 0.35} />
      ))}
      <Sfx s="riser" volumen={0.3} en={tNueve - 0.8} />
      {Array.from({ length: 8 }, (_, i) => (
        <SfxArchivo key={i} src="sfx/caja-registradora.mp3" en={tNueve - 0.3 + i * 0.32} volumen={0.2} />
      ))}
      <Chispas en={tMundo} x={540} y={940} color={DOC.ambar} n={24} />
      <Sfx s="impacto" volumen={0.5} en={tFin} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "promesa", "vendido", "marvel", "tres", "wow", "remate"].map((id) => ({ id, render: () => null }));

export const W5213: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5213}
      pista="long-day.mp3"
      nivelMusica={0.9}
      subtitulos="caja"
      subY={440}
      fondoFijo={({ inicios }) => <Escenario inicios={inicios} voz={voz} />}
    />
  ) : null;
