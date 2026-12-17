// W52-01 · «Ya recaudó cientos de millones… y todavía pierde dinero» · cómo gana dinero de verdad el cine
// (H73, RADAR #1, + H61). Encargo E-22. Estilo documental 2D (PersonaPlana, formas planas) con marcador de taquilla
// arriba y PROGRESO en chapas 1/3 · 2/3 · 🔒3/3. Productor (gorra + megáfono) y Dora (dueña del cine, delantal de
// rayas, sin voz). Sin nombre, logotipo ni imágenes de la película, del estudio ni de cadenas de cines.
// Cifras (estimaciones de prensa): ≈400 M $ producción + ≈300 M $ publicidad [Espinof, dic 2026]; ≈1.500 M $ para
// recuperar [Bloomberg Línea; otras estimaciones 1.100–2.000 M]; reparto del boleto ≈50/50 [Donporque]; 700 × 0,5 = 350.
import React from "react";
import { Audio, interpolate, Sequence, staticFile } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, clamp, en, entrada, F, useSeg } from "../estilos";
import { DOC, PersonaPlana } from "../estilos/documental";

export const EXTRA_W5201: Record<string, number> = { dos: 0.3, tres: 0.4, cierre: 1.4 };

const SUELO = 1370;
const ROJO = "#EF4444";
const VERDE = "#4ADE80";
const XP = 215; // productor
const XD = 875; // Dora

const limpia = (s: string) => s.replace(/[¡¿«»…!?:.,]/g, "").toLowerCase();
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

/* ---------- Ciudad de noche (detrás del cine) ---------- */
const EDIF = [
  [0, 380], [120, 520], [240, 300], [800, 460], [920, 560], [1010, 340],
] as const;
const Ciudad: React.FC<{ t: number }> = ({ t }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    {Array.from({ length: 40 }, (_, i) => (
      <circle key={i} cx={(i * 211) % 1080} cy={560 + ((i * 97) % 300)} r={2 + (i % 3)} fill="white" opacity={0.25 + 0.25 * Math.sin(t * 2 + i)} />
    ))}
    {EDIF.map(([x, h], i) => (
      <g key={i}>
        <rect x={x} y={SUELO - 40 - h} width={110} height={h} rx={8} fill={i % 2 ? DOC.indigo : "#2A3590"} />
        {Array.from({ length: Math.floor(h / 70) }, (_, r) => (
          <rect key={r} x={x + 30} y={SUELO - h - 10 + r * 70} width={50} height={30} rx={5} fill={(r + i) % 3 === 0 ? DOC.ambar : "#5C6BC0"} opacity={(r + i) % 3 === 0 ? 0.85 : 0.45} />
        ))}
      </g>
    ))}
    <rect x={0} y={SUELO - 40} width={1080} height={700} fill="#141B45" />
    <rect x={0} y={SUELO - 40} width={1080} height={10} fill={DOC.turquesaOsc} opacity={0.6} />
  </svg>
);

/* ---------- El cine (genérico) ---------- */
const Cine: React.FC<{ t: number; puerta: number }> = ({ t, puerta }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="cineG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7C2D12" />
        <stop offset="1" stopColor="#5B1F0C" />
      </linearGradient>
    </defs>
    <rect x={345} y={760} width={390} height={570} rx={14} fill="url(#cineG)" />
    <rect x={345} y={760} width={390} height={6} fill={DOC.rim} />
    {/* marquesina */}
    <rect x={320} y={800} width={440} height={130} rx={16} fill="#111827" stroke={DOC.ambar} strokeWidth={6} />
    {Array.from({ length: 20 }, (_, i) => {
      const x = 334 + (i % 10) * 46;
      const y = i < 10 ? 812 : 918;
      return <circle key={i} cx={x + 6} cy={y} r={6} fill={DOC.ambar} opacity={(Math.floor(t * 6) + i) % 2 ? 1 : 0.3} />;
    })}
    <text x={540} y={892} textAnchor="middle" fontFamily={F.anton} fontSize={78} fill={DOC.crema} letterSpacing={10}>CINE</text>
    {/* ventanas */}
    <rect x={385} y={970} width={90} height={90} rx={10} fill="#FDE68A" opacity={0.75} />
    <rect x={605} y={970} width={90} height={90} rx={10} fill="#FDE68A" opacity={0.75} />
    {/* puerta */}
    <rect x={470} y={1110} width={140} height={220} rx={8} fill="#0B1026" />
    <rect x={470} y={1110} width={70 * (1 - puerta)} height={220} rx={6} fill="#B45309" />
    <rect x={610 - 70 * (1 - puerta)} y={1110} width={70 * (1 - puerta)} height={220} rx={6} fill="#B45309" />
    {puerta > 0.3 ? <rect x={480} y={1120} width={120} height={200} fill="#FDE68A" opacity={0.25 * puerta} /> : null}
    {/* alfombra */}
    <path d={`M470 1330 L610 1330 L660 1372 L420 1372 Z`} fill={ROJO} />
  </svg>
);

/* ---------- Carteles de anuncio ---------- */
const CARTELES = Array.from({ length: 16 }, (_, i) => ({
  x: 30 + ((i * 263) % 960),
  y: 560 + ((i * 151) % 720),
  r: ((i * 37) % 24) - 12,
  c: [DOC.coral, DOC.turquesa, DOC.ambar, "#A78BFA"][i % 4],
  d: (i % 8) * 0.09,
}));
const Carteles: React.FC<{ t: number; desde: number; hasta: number }> = ({ t, desde, hasta }) => (
  <>
    {CARTELES.map((c, i) => {
      const k = entrada(t, desde + c.d, 0.35);
      const fuera = interpolate(t, [hasta - 0.3, hasta], [1, 0], clamp);
      if (k <= 0.01 || fuera <= 0) return null;
      return (
        <div key={i} style={{ position: "absolute", left: c.x, top: c.y, width: 170, height: 230, borderRadius: 10, background: c.c, border: "6px solid white", rotate: `${c.r}deg`, scale: String(k), opacity: fuera, boxShadow: "0 10px 20px rgba(0,0,0,0.35)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
          <svg width={90} height={90} viewBox="0 0 90 90">
            <circle cx={45} cy={45} r={40} fill="rgba(11,16,38,0.25)" />
            <path d="M35 25 L68 45 L35 65 Z" fill="white" />
          </svg>
          <div style={{ fontFamily: F.anton, fontSize: 34, color: "#0B1026" }}>¡ESTRENO!</div>
        </div>
      );
    })}
  </>
);

/* ---------- Boleto ---------- */
const MedioBoleto: React.FC<{ x: number; y: number; s: number; rot: number; lado: "i" | "d" }> = ({ x, y, s, rot, lado }) => (
  <div style={{ position: "absolute", left: x - 150 * s, top: y - 140 * s, width: 300 * s, height: 280 * s, rotate: `${rot}deg` }}>
    <svg width={300 * s} height={280 * s} viewBox="0 0 300 280" style={{ overflow: "visible" }}>
      <path
        d={lado === "i" ? "M0 20 Q0 0 20 0 L300 0 L285 30 L300 60 L285 90 L300 120 L285 150 L300 180 L285 210 L300 240 L285 280 L20 280 Q0 280 0 260 Z" : "M0 0 L280 0 Q300 0 300 20 L300 260 Q300 280 280 280 L0 280 L15 240 L0 210 L15 180 L0 150 L15 120 L0 90 L15 60 L0 30 Z"}
        fill={DOC.ambar}
        stroke="#92400E"
        strokeWidth={6}
      />
      <text x={150} y={130} textAnchor="middle" fontFamily={F.anton} fontSize={70} fill="#7C2D12">{lado === "i" ? "BOLE" : "TO"}</text>
      <text x={150} y={200} textAnchor="middle" fontFamily={F.anton} fontSize={44} fill="#92400E">{lado === "i" ? "½" : "½"}</text>
    </svg>
  </div>
);

/* ---------- Montón de billetes ---------- */
const Monton: React.FC<{ x: number; base: number; n: number; color?: string }> = ({ x, base, n, color = VERDE }) => (
  <>
    {Array.from({ length: Math.ceil(n) }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: x - 85 + Math.sin(i * 2.3) * 7, top: base - (i + 1) * 22, width: 170, height: 20, borderRadius: 4, background: `linear-gradient(180deg, ${color}, #15803D)`, border: "2px solid #0B3B1E", opacity: Math.min(1, n - i) }} />
    ))}
  </>
);

/* ---------- Palomitas ---------- */
const Cubeta: React.FC<{ x: number; y: number; s: number; lleno: number; t: number }> = ({ x, y, s, lleno, t }) => (
  <svg width={260 * s} height={360 * s} viewBox="0 0 260 360" style={{ position: "absolute", left: x - 130 * s, top: y - 360 * s, overflow: "visible" }}>
    {Array.from({ length: Math.round(28 * lleno) }, (_, i) => {
      const cx = 40 + ((i * 53) % 180);
      const cy = 150 - Math.floor(i / 6) * 26 - (lleno * 40) + Math.sin(t * 5 + i) * 2;
      return <circle key={i} cx={cx} cy={cy} r={22} fill="#FFF7D6" stroke="#E9C46A" strokeWidth={3} />;
    })}
    <path d="M20 140 L240 140 L215 360 L45 360 Z" fill="white" />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M${40 + i * 52} 140 L${62 + i * 52} 140 L${66 + i * 44} 360 L${50 + i * 44} 360 Z`} fill={ROJO} />
    ))}
  </svg>
);

/* ---------- Caja registradora ---------- */
const Registradora: React.FC<{ x: number; y: number; golpe: number }> = ({ x, y, golpe }) => (
  <svg width={210} height={190} viewBox="0 0 210 190" style={{ position: "absolute", left: x - 105, top: y - 190 - golpe * 8, overflow: "visible" }}>
    <rect x={20} y={70} width={170} height={110} rx={14} fill="#475569" />
    <rect x={10} y={160} width={190} height={30} rx={8} fill="#334155" />
    <rect x={45} y={20} width={120} height={60} rx={8} fill="#1F2937" />
    <text x={105} y={62} textAnchor="middle" fontFamily={F.anton} fontSize={34} fill={VERDE}>$$$</text>
    {Array.from({ length: 6 }, (_, i) => (
      <rect key={i} x={40 + (i % 3) * 45} y={92 + Math.floor(i / 3) * 32} width={34} height={22} rx={5} fill="#CBD5E1" />
    ))}
  </svg>
);

/* ---------- Chapas de progreso ---------- */
const Chapa: React.FC<{ x: number; y: number; n: number; activa: boolean; hecha: boolean; candado: number; tiembla: number; t: number; k: number }> = ({ x, y, n, activa, hecha, candado, tiembla, t, k }) => {
  if (k <= 0.01) return null;
  const dx = Math.sin(t * 70) * 7 * tiembla;
  const color = activa ? DOC.ambar : hecha ? VERDE : "#64748B";
  return (
    <div style={{ position: "absolute", left: x - 70 + dx, top: y, width: 140, height: 96, scale: String(k * (activa ? 1.12 : 1)) }}>
      <div style={{ width: 140, height: 96, borderRadius: 48, background: "#0B1220", border: `6px solid ${color}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.anton, fontSize: 52, color, boxShadow: activa ? `0 0 24px ${color}` : "none" }}>
        {candado > 0.5 ? (
          <svg width={64} height={70} viewBox="0 0 64 70">
            <path d="M16 32 V22 a16 16 0 0 1 32 0 V32" stroke={DOC.ambar} strokeWidth={8} fill="none" />
            <rect x={6} y={30} width={52} height={38} rx={8} fill={DOC.ambar} />
            <circle cx={32} cy={47} r={6} fill="#0B1220" />
          </svg>
        ) : (
          `${n}/3`
        )}
      </div>
    </div>
  );
};

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = usaPalabra(voz, inicios);
  const ini = (id: string) => inicios[id].escena / 30;

  const tPerder = w("hook", "perder", 4.8);
  const tProm = ini("promesa");
  const tTercero = w("promesa", "tercero", 2.0);
  const tUno = ini("uno");
  const tMitad = w("uno", "mitad", 1.2);
  const tCine1 = w("uno", "cine", 2.6);
  const tSiete = w("uno", "setecientos", 4.0);
  const tTres50 = w("uno", "trescientos", 6.0);
  const tPeor = ini("peor");
  const tDos = ini("dos");
  const tCuatro = w("dos", "cuatrocientos", 2.5);
  const tContarte = w("dos", "contarte", 4.0);
  const tOtros = w("dos", "otros", 5.2);
  const tBucle = ini("bucle");
  const tTercer = w("bucle", "tercer", 3.0);
  const tTres = ini("tres");
  const tPalom = w("tres", "palomitas", 2.0);
  const tDulce = w("tres", "dulcería", 4.0);
  const tBoleto = w("tres", "boleto", 6.0);
  const tCierre = ini("cierre");
  const tComenta = w("cierre", "comenta", 1.4);

  // ---- marcador de taquilla ----
  const barra = t < tUno ? interpolate(t, [0.1, 2.2], [0, 0.46], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 }) : t < tDos ? interpolate(t, [tSiete, tSiete + 0.8], [0, 0.466], clamp) : t < tTres ? 0.466 : 0.466;
  const rojo = t >= tPerder - 0.6;
  type H = { linea: string; cifra: string; nota?: string; color: string };
  let hud: H;
  if (t < tProm) hud = { linea: "PARA NO PERDER:", cifra: "1.500.000.000 $", nota: "según estimaciones", color: rojo ? ROJO : VERDE };
  else if (t < tUno) hud = { linea: "LA PELÍCULA MÁS CARA DEL AÑO", cifra: "COSTÓ ≈700 M $", nota: "según estimaciones de prensa", color: DOC.ambar };
  else if (t < tTres50) hud = { linea: "1/3 · SI RECAUDA 700 M $…", cifra: t >= tSiete ? "TAQUILLA: 700 M $" : "TAQUILLA", nota: "ejemplo", color: VERDE };
  else if (t < tDos) hud = { linea: "1/3 · AL ESTUDIO LE LLEGAN", cifra: "≈350 M $", nota: "reparto ≈50/50: referencia, no regla", color: DOC.ambar };
  else if (t < tBucle) hud = { linea: "2/3 · PELÍCULA + ANUNCIOS", cifra: t >= tOtros ? "≈400 M + ≈300 M $" : "≈400 M $", nota: "estimaciones de prensa", color: ROJO };
  else if (t < tTres) hud = { linea: "PARA EMPATAR NECESITA", cifra: "≈1.500 M $", nota: "otras estimaciones: 1.100–2.000 M $", color: ROJO };
  else if (t < tCierre) hud = { linea: "3/3 · EL NEGOCIO ES", cifra: "EL INTERMEDIO", color: VERDE };
  else hud = { linea: "¿CUÁL NO SABÍAS?", cifra: "¿1, 2 O 3?", color: DOC.ambar };
  const cambios = [tProm, tUno, tTres50, tDos, tBucle, tTres, tCierre, tPerder - 0.6];
  const ultimo = cambios.filter((c) => t >= c).sort((a, b) => b - a)[0] ?? -9;
  const golpe = Math.exp(-(t - ultimo) * 8);
  const kSello = entrada(t, tPerder - 0.5, 0.3) * (t < tProm ? 1 : interpolate(t, [tProm, tProm + 0.3], [1, 0], clamp));

  // ---- chapas ----
  const kChapas = entrada(t, tProm + 0.3, 0.35);
  const activa = t >= tCierre ? 0 : t >= tTres ? 3 : t >= tDos ? 2 : t >= tUno ? 1 : 0;
  const candado = t < tTres ? 1 : 0;
  const tiembla2 = t >= tPeor && t < tDos ? 1 : 0;
  const tiembla3 = (t >= tTercero && t < tTercero + 0.8 ? 1 : 0) + (t >= tTercer && t < tTres ? 1 : 0);

  // ---- productor ----
  const rasca = t < tProm ? 150 + Math.sin(t * 14) * 12 : 10;
  const asoma = t >= tPeor && t < tDos ? interpolate(t, [tPeor, tPeor + 0.4], [0, 1], clamp) : 0;
  const prodX = XP + asoma * 60 + (t >= tTres && t < tCierre ? interpolate(t, [tDulce - 0.4, tDulce + 0.4], [0, 190], clamp) : 0);
  const prodBoca = t < tProm ? "preocupado" : asoma > 0 ? "o" : t >= tOtros && t < tBucle ? "preocupado" : t >= tCierre ? "plana" : "sonrisa";
  const prodOjos = asoma > 0 ? "sorpresa" : t >= tCierre ? "abajo" : "abiertos";
  const medioEnMano = t >= tCine1 + 0.5 && t < tDos;

  // ---- uno: boleto ----
  const kBoleto = ventana(t, tUno + 0.2, tPeor + 0.1, 0.35);
  const rompe = interpolate(t, [tMitad, tMitad + 0.3], [0, 1], clamp);
  const vuela = interpolate(t, [tCine1 - 0.1, tCine1 + 0.5], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  const iX = interpolate(vuela, [0, 1], [540 - 150 * 0.95 - rompe * 30, XP + 90]);
  const iY = interpolate(vuela, [0, 1], [960, 1150]);
  const dX = interpolate(vuela, [0, 1], [540 + 150 * 0.95 + rompe * 30, XD - 30]);
  const dY = interpolate(vuela, [0, 1], [960, 1170]);
  const sB = interpolate(vuela, [0, 1], [0.95, 0.32]);
  const kMitadRot = ventana(t, tCine1 + 0.4, tPeor, 0.3);

  // ---- dos: billetes y carteles ----
  const kMontones = ventana(t, tDos + 0.3, tBucle + 0.2, 0.3);
  const n1 = interpolate(t, [tCuatro - 0.3, tCuatro + 0.8], [0, 12], clamp);
  const n2 = interpolate(t, [tContarte - 0.2, tOtros + 0.6], [0, 9], clamp);
  const convierte = interpolate(t, [tOtros + 0.4, tOtros + 0.9], [1, 0], clamp);

  // ---- bucle: zoom a la puerta ----
  const zoom = t >= tBucle && t < tTres + 0.6 ? interpolate(t, [tTercer - 0.3, tTercer + 1.0, tTres, tTres + 0.6], [1, 1.35, 1.35, 1], clamp) : 1;
  const puerta = interpolate(t, [tTres, tTres + 0.5], [0, 1], clamp);

  // ---- tres: palomitas y caja ----
  const kCubeta = entrada(t, tTres + 0.4, 0.35) * (t < tCierre ? 1 : 0);
  const lleno = interpolate(t, [tTres + 0.4, tPalom + 1.0], [0.1, 1], clamp);
  const cobros = [tPalom, tPalom + 0.7, tDulce, tDulce + 0.7, tBoleto];
  const golpeCaja = cobros.reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 12) : 0), 0);
  const kCobra = ventana(t, tDulce + 0.4, tCierre, 0.3);
  const brazoDora = t >= tDulce + 0.3 && t < tCierre ? 95 : t >= tTres ? 40 + Math.sin(t * 8) * 10 : 10;

  // ---- cierre ----
  const kButaca = entrada(t, tCierre + 0.1, 0.35);
  const ticketLargo = interpolate(t, [tCierre + 0.5, tCierre + 2.6], [0, 330], clamp);
  const kPregunta = entrada(t, tComenta, 0.35);

  const sac = [tPerder - 0.6, tMitad, tOtros, tTres].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 9 * sac;
  const dy = Math.cos(t * 77) * 7 * sac;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: `linear-gradient(180deg, ${DOC.noche} 0%, #141B45 70%)` }}>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px`, transformOrigin: "540px 1220px", scale: String(zoom) }}>
        <Ciudad t={t} />
        <Cine t={t} puerta={puerta} />
        <Carteles t={t} desde={tOtros} hasta={tBucle + 0.4} />

        {/* montones de billetes (dos) */}
        {kMontones > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kMontones) }}>
            <Monton x={420} base={1330} n={n1} />
            <div style={{ opacity: convierte }}>
              <Monton x={665} base={1330} n={n2} color="#FCD34D" />
            </div>
            <div style={{ position: "absolute", left: 300, width: 240, top: 1330 - 12 * 22 - 70, textAlign: "center", fontFamily: F.anton, fontSize: 40, color: "white", opacity: entrada(t, tCuatro, 0.3) }}>
              <span style={{ background: "rgba(11,16,38,0.88)", border: `4px solid ${VERDE}`, borderRadius: 14, padding: "4px 12px" }}>400 M PELÍCULA</span>
            </div>
            <div style={{ position: "absolute", left: 545, width: 240, top: 1330 - 12 * 22 - 70, textAlign: "center", fontFamily: F.anton, fontSize: 40, color: "white", opacity: entrada(t, tOtros, 0.3) }}>
              <span style={{ background: "rgba(11,16,38,0.88)", border: `4px solid #FCD34D`, borderRadius: 14, padding: "4px 12px" }}>300 M ANUNCIOS</span>
            </div>
          </div>
        ) : null}

        {/* Dora (dueña del cine) */}
        <div style={{ opacity: entrada(t, tUno + 0.1, 0.35) }}>
          <PersonaPlana x={XD} y={SUELO - 40} escala={1.0} cuerpo={DOC.turquesa} cuerpo2={DOC.turquesaOsc} brazoDer={brazoDora} ojos={t >= tTres && t < tCierre ? "guino" : "abiertos"} boca={t >= tCine1 ? "picara" : "sonrisa"} espejo semilla={2} />
          {/* delantal de rayas con bolsillo */}
          <div style={{ position: "absolute", left: XD - 56, top: SUELO - 40 - 230, width: 112, height: 190, borderRadius: "14px 14px 40px 40px", background: "repeating-linear-gradient(90deg, #FFF3E0 0 16px, #FF6B6B 16px 30px)", border: "3px solid #D94E4E" }}>
            <div style={{ position: "absolute", left: 22, top: 95, width: 68, height: 50, borderRadius: "6px 6px 18px 18px", background: "#FFF3E0", border: "3px solid #D94E4E" }} />
          </div>
          {/* moño de pelo */}
          <div style={{ position: "absolute", left: XD - 30, top: SUELO - 40 - 452, width: 60, height: 50, borderRadius: 30, background: "#3B2416" }} />
        </div>
        {/* medio boleto en el bolsillo de Dora */}
        {t >= tCine1 + 0.5 && t < tDos ? <MedioBoleto x={XD - 20} y={SUELO - 40 - 120} s={0.28} rot={8} lado="d" /> : null}

        {/* caja registradora y palomitas (tres) */}
        {t >= tTres && t < tCierre ? <Registradora x={XD - 190} y={SUELO - 40} golpe={golpeCaja} /> : null}
        {kCubeta > 0 ? (
          <div style={{ scale: String(kCubeta), transformOrigin: `${XD}px ${SUELO}px` }}>
            <Cubeta x={XD + 10} y={SUELO - 300} s={0.85} lleno={lleno} t={t} />
          </div>
        ) : null}

        {/* productor */}
        {t < tCierre ? (
          <>
            <PersonaPlana x={prodX} y={SUELO - 40} escala={1.0} cuerpo={DOC.coral} cuerpo2={DOC.coralOsc} brazoIzq={t < tProm ? 25 : 10} brazoDer={medioEnMano ? 70 : rasca} ojos={prodOjos} boca={prodBoca} semilla={1}>
              {!medioEnMano && t >= tProm ? (
                <g>
                  {/* megáfono */}
                  <path d="M-10 -8 L40 -30 L40 30 L-10 8 Z" fill="#F8FAFC" stroke="#475569" strokeWidth={4} />
                  <rect x={-22} y={-10} width={16} height={20} rx={4} fill="#475569" />
                </g>
              ) : null}
            </PersonaPlana>
            {/* gorra */}
            <svg width={200} height={440} viewBox="0 0 200 440" style={{ position: "absolute", left: prodX - 100, top: SUELO - 40 - 440, overflow: "visible" }}>
              <path d="M34 92 Q100 10 166 92 Z" fill={DOC.ambar} />
              <rect x={150} y={78} width={60} height={18} rx={9} fill={DOC.ambarOsc} />
            </svg>
            {medioEnMano ? <MedioBoleto x={prodX + 120} y={SUELO - 40 - 120} s={0.28} rot={-12} lado="i" /> : null}
          </>
        ) : null}

        {/* boleto gigante (uno) */}
        {kBoleto > 0 && t < tCine1 + 0.5 ? (
          <div style={{ opacity: Math.min(1, kBoleto) }}>
            <MedioBoleto x={iX} y={iY} s={sB} rot={-rompe * 10 - vuela * 20} lado="i" />
            <MedioBoleto x={dX} y={dY} s={sB} rot={rompe * 10 + vuela * 25} lado="d" />
          </div>
        ) : null}
        {kMitadRot > 0 ? (
          <div style={{ position: "absolute", left: 170, right: 170, top: 680, textAlign: "center", scale: String(kMitadRot) }}>
            <span style={{ display: "inline-block", background: "white", color: "#0B1026", fontFamily: F.anton, fontSize: 64, padding: "6px 24px", borderRadius: 20, border: `6px solid ${DOC.ambar}`, rotate: "-2deg" }}>½ BOLETO = EL CINE</span>
          </div>
        ) : null}

        {/* el productor intenta entrar y Dora le cobra */}
        {kCobra > 0 ? (
          <div style={{ position: "absolute", left: 500, top: 690, width: 420, textAlign: "center", scale: String(kCobra) }}>
            <div style={{ display: "inline-block", background: "white", color: "#0B1026", fontFamily: F.anton, fontSize: 52, padding: "10px 22px", borderRadius: 26, border: "5px solid #0B1026" }}>PALOMITAS: $$$</div>
          </div>
        ) : null}

        {/* cierre: el productor en la butaca */}
        {kButaca > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kButaca) }}>
            <PersonaPlana x={540} y={SUELO - 70} escala={1.05} cuerpo={DOC.coral} cuerpo2={DOC.coralOsc} brazoDer={60} brazoIzq={30} ojos="abajo" boca="preocupado" semilla={1} />
            <svg width={200} height={440} viewBox="0 0 200 440" style={{ position: "absolute", left: 540 - 105, top: SUELO - 70 - 462, width: 210, height: 462, overflow: "visible" }}>
              <path d="M34 92 Q100 10 166 92 Z" fill={DOC.ambar} />
              <rect x={150} y={78} width={60} height={18} rx={9} fill={DOC.ambarOsc} />
            </svg>
            {/* butaca */}
            <div style={{ position: "absolute", left: 540 - 190, top: SUELO - 300, width: 380, height: 270, borderRadius: "40px 40px 18px 18px", background: "linear-gradient(180deg,#B91C1C,#7F1D1D)", boxShadow: `inset 0 3px 0 ${DOC.rim}` }} />
            <div style={{ position: "absolute", left: 540 - 230, top: SUELO - 200, width: 70, height: 170, borderRadius: 20, background: "#7F1D1D" }} />
            <div style={{ position: "absolute", left: 540 + 160, top: SUELO - 200, width: 70, height: 170, borderRadius: 20, background: "#7F1D1D" }} />
            <Cubeta x={430} y={SUELO - 170} s={0.55} lleno={1} t={t} />
            {/* ticket de la dulcería que cae hasta el suelo */}
            <div style={{ position: "absolute", left: 610, top: SUELO - 330, width: 110, height: 40 + ticketLargo, background: "white", borderRadius: 6, boxShadow: "0 6px 14px rgba(0,0,0,0.4)", backgroundImage: "repeating-linear-gradient(180deg, transparent 0 22px, #CBD5E1 22px 26px)", overflow: "hidden" }}>
              <div style={{ fontFamily: F.anton, fontSize: 24, color: "#0B1026", textAlign: "center", paddingTop: 6 }}>DULCERÍA</div>
            </div>
          </div>
        ) : null}
      </div>

      {/* ===== Marcador de taquilla (HUD) ===== */}
      <div style={{ position: "absolute", top: 225, left: 90, right: 120, height: 250 }}>
        <div style={{ position: "absolute", inset: 0, background: "#0B1220", border: `7px solid ${hud.color}`, borderRadius: 30, scale: String(1 + 0.05 * golpe), boxShadow: `0 0 ${18 + 36 * golpe}px ${hud.color}88, 0 14px 30px rgba(0,0,0,0.4)` }}>
          <div style={{ position: "absolute", left: 26, right: 26, top: 14, fontFamily: F.anton, fontSize: hud.linea.length > 24 ? 46 : 56, color: hud.color, lineHeight: 1.05, textAlign: "center" }}>{hud.linea}</div>
          <div style={{ position: "absolute", left: 20, right: 20, top: 78, fontFamily: F.inter, fontWeight: 900, fontSize: hud.cifra.length > 16 ? 70 : 86, color: "#F8FAFC", lineHeight: 1.1, textAlign: "center", fontVariantNumeric: "tabular-nums" }}>{hud.cifra}</div>
          {t < tDos ? (
            <div style={{ position: "absolute", left: 30, right: 30, top: 196, height: 22, borderRadius: 11, background: "rgba(255,255,255,0.12)", overflow: "hidden" }}>
              <div style={{ width: `${barra * 100}%`, height: "100%", background: rojo && t < tProm ? ROJO : VERDE }} />
              <div style={{ position: "absolute", right: 0, top: 0, width: 6, height: "100%", background: "white" }} />
            </div>
          ) : null}
        </div>
        {kSello > 0 ? (
          <div style={{ position: "absolute", right: -10, top: 150, rotate: "-10deg", scale: String(0.6 + 0.4 * kSello), opacity: Math.min(1, kSello), fontFamily: F.anton, fontSize: 58, color: ROJO, border: `7px solid ${ROJO}`, borderRadius: 14, padding: "0 16px", background: "rgba(11,16,38,0.92)" }}>AÚN PIERDE</div>
        ) : null}
      </div>
      {hud.nota ? (
        <div style={{ position: "absolute", top: 486, left: 90, right: 120, textAlign: "center", fontFamily: F.inter, fontWeight: 700, fontSize: 28, color: "rgba(248,250,252,0.92)" }}>
          <span style={{ background: "rgba(11,16,38,0.8)", padding: "4px 14px", borderRadius: 10 }}>{hud.nota}</span>
        </div>
      ) : null}

      {/* chapas de progreso */}
      {[1, 2, 3].map((n) => (
        <Chapa key={n} x={540 + (n - 2) * 175} y={540} n={n} activa={activa === n} hecha={activa > n || t >= tCierre} candado={n === 3 ? candado : 0} tiembla={n === 2 ? tiembla2 : n === 3 ? Math.min(1, tiembla3) : 0} t={t} k={kChapas} />
      ))}

      {kPregunta > 0 ? (
        <div style={{ position: "absolute", left: 50, width: 400, top: 700, textAlign: "center", scale: String(kPregunta) }}>
          <span style={{ display: "inline-block", background: "white", color: "#0B1026", fontFamily: F.anton, fontSize: 84, padding: "4px 34px", borderRadius: 28, border: "8px solid #0B1026", rotate: "-3deg" }}>¿1, 2 O 3?</span>
        </div>
      ) : null}
      {t >= tCierre + 0.3 ? <Aviso y={1262} caja texto="Cifras estimadas por prensa. Contenido informativo, no es asesoramiento financiero." /> : null}

      {/* efectos */}
      <Sfx s="riser" volumen={0.25} en={0.1} />
      <Sfx s="impacto" volumen={0.5} en={tPerder - 0.5} />
      <SfxArchivo src="sfx/sello.mp3" en={tPerder - 0.45} volumen={0.45} />
      <Sfx s="pop" volumen={0.4} en={tProm + 0.3} />
      <Sfx s="swoosh" volumen={0.3} en={tUno + 0.2} />
      <SfxArchivo src="sfx/papel.mp3" en={tMitad} volumen={0.6} />
      <Sfx s="ding" volumen={0.35} en={tTres50} />
      <Sfx s="pop" volumen={0.35} en={tPeor + 0.1} />
      <Sfx s="tick" volumen={0.2} en={tCuatro} />
      <Sfx s="impacto" volumen={0.4} en={tOtros} />
      <Chispas en={tOtros} x={665} y={1100} color="#FCD34D" n={20} />
      <Sfx s="riser" volumen={0.3} en={tTercer - 0.3} />
      <Sfx s="click" volumen={0.45} en={tTres} />
      {cobros.map((c, i) => (
        <SfxArchivo key={i} src="sfx/caja-registradora.mp3" en={c} volumen={0.32} />
      ))}
      <Chispas en={tPalom} x={XD} y={1000} color={DOC.ambar} n={22} />
      <Sfx s="pop" volumen={0.4} en={tCierre + 0.1} />
      <Sfx s="impacto" volumen={0.35} en={tComenta} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "promesa", "uno", "peor", "dos", "bucle", "tres", "cierre"].map((id) => ({ id, render: () => null }));

export const W5201: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5201}
      pista="long-day.mp3"
      nivelMusica={0.9}
      subtitulos="caja"
      subY={440}
      fondoFijo={({ inicios }) => <Escenario inicios={inicios} voz={voz} />}
    />
  ) : null;
