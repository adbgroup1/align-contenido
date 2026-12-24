// W52-15 · EXPRÉS · «El jitomate subió 58 % en una quincena (y llegó a la cena de Nochebuena)»
// (H17 noticia de México con cifra + H64 progreso visible con HUD + H61 actualidad; RADAR #1). Estilo documental 2D
// con objetos con cara (la Mamá y el Jitomate de la casa, como W50-08) y HUD de 3 filas arriba todo el vídeo.
// Datos: INEGI, INPC 1.ª quincena de diciembre 2026: jitomate +58,20 % en la quincena (quincenal, no anual);
// inflación anual 4,68 % (noviembre 3,88 %). Quincena de 10,000 pesos: ejemplo hipotético; 10,000 × 1,582 = 15,820.
import React from "react";
import { Audio, interpolate, Sequence, staticFile } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, Cara, clamp, en, entrada, F, Gesto, MamaMexicana, useSeg } from "../estilos";
import { DOC } from "../estilos/documental";

export const EXTRA_W5215: Record<string, number> = { hook: 0.2, cabecera: 0.2, quincena: 0.3, wow: 0.6, remate: 1.6 };

const MESA = 1330; // superficie de la mesa
const ROJO = "#DC2626";
const VERDE = "#4ADE80";
const GRIS = "#94A3B8";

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

/* ---------- El Jitomate VIP: lentes oscuros y abrigo de peluche ---------- */
const JitomateVIP: React.FC<{ x: number; y: number; escala?: number; gesto?: Gesto; habla?: boolean; abrigo?: boolean }> = ({ x, y, escala = 1, gesto = "malvada", habla = false, abrigo = true }) => {
  const w = 260;
  return (
    <div style={{ position: "absolute", left: x - (w * escala) / 2, top: y - w * escala, width: w * escala, height: w * escala }}>
      <svg width={w * escala} height={w * escala} viewBox="0 0 260 260" style={{ overflow: "visible", filter: "drop-shadow(0 14px 18px rgba(0,0,0,0.4))" }}>
        <ellipse cx={130} cy={150} rx={110} ry={98} fill={ROJO} stroke="#450A0A" strokeWidth={7} />
        <ellipse cx={86} cy={112} rx={26} ry={14} fill="#fff" opacity={0.3} transform="rotate(-30 86 112)" />
        <path d="M130 58 L106 30 L124 52 L90 50 L122 66 L104 86 L130 70 L156 86 L138 66 L170 50 L136 52 L154 30 Z" fill="#16A34A" stroke="#14532D" strokeWidth={5} strokeLinejoin="round" />
        {abrigo ? (
          <g>
            {/* abrigo de peluche: estola esponjosa alrededor de la base */}
            {Array.from({ length: 11 }, (_, i) => (
              <circle key={i} cx={34 + i * 19} cy={216 + Math.sin(i * 1.3) * 6} r={22} fill="#F5E6FF" stroke="#C4B5FD" strokeWidth={3} />
            ))}
          </g>
        ) : null}
      </svg>
      <svg width={w * escala} height={w * escala} viewBox="0 0 260 260" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <Cara x={130} y={160} escala={0.75} gesto={gesto} habla={habla} semilla={5} />
        <g>
          <path d="M60 128 H200" stroke="#111" strokeWidth={8} />
          <rect x={56} y={118} width={64} height={40} rx={14} fill="#0F172A" />
          <rect x={140} y={118} width={64} height={40} rx={14} fill="#0F172A" />
          <path d="M68 128 L88 128" stroke="#fff" strokeWidth={4} opacity={0.5} strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

/* ---------- Invitado genérico con lentes (otros precios) ---------- */
const Invitado: React.FC<{ x: number; y: number; color: string; borde: string; forma: "chile" | "redondo" | "alto"; t: number }> = ({ x, y, color, borde, forma, t }) => {
  const bote = Math.abs(Math.sin(t * 9)) * 10;
  return (
    <svg width={160} height={200} viewBox="0 0 160 200" style={{ position: "absolute", left: x - 80, top: y - 200 - bote, overflow: "visible", filter: "drop-shadow(0 10px 12px rgba(0,0,0,0.35))" }}>
      {forma === "chile" ? <path d="M60 20 Q20 60 40 140 Q55 195 90 196 Q120 190 110 120 Q104 60 100 20 Z" fill={color} stroke={borde} strokeWidth={6} /> : null}
      {forma === "redondo" ? <circle cx={80} cy={120} r={76} fill={color} stroke={borde} strokeWidth={6} /> : null}
      {forma === "alto" ? <ellipse cx={80} cy={110} rx={58} ry={88} fill={color} stroke={borde} strokeWidth={6} /> : null}
      <path d="M80 30 L80 4" stroke="#14532D" strokeWidth={8} strokeLinecap="round" />
      <path d="M36 92 H124" stroke="#111" strokeWidth={6} />
      <rect x={32} y={84} width={42} height={28} rx={10} fill="#0F172A" />
      <rect x={86} y={84} width={42} height={28} rx={10} fill="#0F172A" />
      <path d="M62 140 Q80 152 98 140" stroke="#111" strokeWidth={6} fill="none" strokeLinecap="round" />
    </svg>
  );
};

/* ---------- Limusina diminuta ---------- */
const Limusina: React.FC<{ x: number; puerta: number; t: number; mov: boolean }> = ({ x, puerta, t, mov }) => (
  <svg width={520} height={170} viewBox="0 0 520 170" style={{ position: "absolute", left: x - 260, top: MESA - 160, overflow: "visible", filter: "drop-shadow(0 10px 12px rgba(0,0,0,0.45))" }}>
    <path d="M10 70 Q20 40 70 38 L430 38 Q480 40 500 70 L510 120 L0 120 Z" fill="#111827" stroke="#334155" strokeWidth={5} />
    <rect x={80} y={50} width={340} height={34} rx={8} fill="#1E293B" />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={92 + i * 82} y={54} width={70} height={26} rx={5} fill="#475569" />
    ))}
    {/* puerta que se abre */}
    <g transform={`rotate(${-70 * puerta} 250 50)`}>
      <rect x={250} y={50} width={70} height={70} rx={6} fill="#1F2937" stroke="#64748B" strokeWidth={4} />
    </g>
    <rect x={0} y={100} width={510} height={12} fill="#CBD5E1" />
    {[90, 420].map((cx) => (
      <g key={cx} transform={`translate(${cx} 130) rotate(${mov ? t * 400 : 0})`}>
        <circle r={30} fill="#0B0F19" />
        <circle r={12} fill="#9CA3AF" />
        <rect x={-3} y={-26} width={6} height={52} fill="#9CA3AF" />
      </g>
    ))}
  </svg>
);

/* ---------- Pavo resignado ---------- */
const Pavo: React.FC<{ x: number; sudor: number }> = ({ x, sudor }) => (
  <svg width={260} height={190} viewBox="0 0 260 190" style={{ position: "absolute", left: x - 130, top: MESA - 170, overflow: "visible" }}>
    <ellipse cx={130} cy={170} rx={128} ry={20} fill="#E5E7EB" stroke="#94A3B8" strokeWidth={4} />
    <ellipse cx={130} cy={110} rx={96} ry={62} fill="#B45309" stroke="#78350F" strokeWidth={6} />
    <ellipse cx={100} cy={84} rx={30} ry={14} fill="#F59E0B" opacity={0.5} />
    {[-1, 1].map((s) => (
      <g key={s}>
        <path d={`M${130 + s * 70} 90 L${130 + s * 120} 50`} stroke="#92400E" strokeWidth={26} strokeLinecap="round" />
        <circle cx={130 + s * 124} cy={46} r={14} fill="#FFF7ED" stroke="#78350F" strokeWidth={4} />
      </g>
    ))}
    {/* ojitos resignados */}
    <path d="M100 118 Q110 112 120 118 M140 118 Q150 112 160 118" stroke="#3F1D06" strokeWidth={5} fill="none" strokeLinecap="round" />
    {sudor > 0 ? <path d="M200 70 C200 70 214 92 214 100 A14 14 0 0 1 186 100 C186 92 200 70 200 70 Z" fill="#60A5FA" opacity={sudor} transform={`translate(0 ${sudor * 20})`} /> : null}
  </svg>
);

/* ---------- Olla de bacalao ---------- */
const Olla: React.FC<{ x: number; t: number }> = ({ x, t }) => (
  <svg width={220} height={180} viewBox="0 0 220 180" style={{ position: "absolute", left: x - 110, top: MESA - 170, overflow: "visible" }}>
    {[0, 1, 2].map((i) => {
      const p = (t * 0.7 + i / 3) % 1;
      return <path key={i} d={`M${70 + i * 40} ${40 - p * 60} q-14 -16 0 -32`} stroke="#E2E8F0" strokeWidth={6} fill="none" opacity={0.6 * (1 - p)} strokeLinecap="round" />;
    })}
    <rect x={20} y={50} width={180} height={120} rx={18} fill="#475569" stroke="#1E293B" strokeWidth={6} />
    <rect x={10} y={40} width={200} height={22} rx={10} fill="#64748B" stroke="#1E293B" strokeWidth={5} />
    <rect x={0} y={80} width={22} height={14} rx={6} fill="#1E293B" />
    <rect x={198} y={80} width={22} height={14} rx={6} fill="#1E293B" />
  </svg>
);

/* ---------- Báscula con cojín de terciopelo ---------- */
const Bascula: React.FC<{ x: number; aguja: number }> = ({ x, aguja }) => (
  <svg width={300} height={200} viewBox="0 0 300 200" style={{ position: "absolute", left: x - 150, top: MESA - 200, overflow: "visible" }}>
    <rect x={40} y={110} width={220} height={90} rx={14} fill="#E2E8F0" stroke="#334155" strokeWidth={6} />
    <circle cx={150} cy={156} r={34} fill="white" stroke="#334155" strokeWidth={5} />
    <line x1={150} y1={156} x2={150 + Math.sin(aguja) * 28} y2={156 - Math.cos(aguja) * 28} stroke={ROJO} strokeWidth={5} strokeLinecap="round" />
    <rect x={20} y={92} width={260} height={18} rx={6} fill="#94A3B8" stroke="#334155" strokeWidth={5} />
    {/* cojín */}
    <path d="M30 92 Q30 50 80 56 L220 56 Q270 50 270 92 Z" fill="#7E22CE" stroke="#4C1D95" strokeWidth={5} />
    {[50, 250].map((cx) => (
      <circle key={cx} cx={cx} cy={92} r={10} fill="#FBBF24" />
    ))}
  </svg>
);

/* ---------- Baumanómetro ---------- */
const Baumanometro: React.FC<{ x: number; y: number; nivel: number; t: number }> = ({ x, y, nivel, t }) => {
  const a = -2.2 + nivel * 4.0 + Math.sin(t * 30) * 0.04 * nivel;
  const rojo = nivel > 0.75 && Math.floor(t * 6) % 2 === 0;
  return (
    <svg width={220} height={220} viewBox="0 0 220 220" style={{ position: "absolute", left: x - 110, top: y - 110, overflow: "visible", filter: "drop-shadow(0 10px 14px rgba(0,0,0,0.4))" }}>
      <circle cx={110} cy={110} r={96} fill="white" stroke={rojo ? ROJO : "#1E293B"} strokeWidth={10} />
      {Array.from({ length: 9 }, (_, i) => {
        const b = -2.2 + (i / 8) * 4.0;
        return <line key={i} x1={110 + Math.sin(b) * 70} y1={110 - Math.cos(b) * 70} x2={110 + Math.sin(b) * 84} y2={110 - Math.cos(b) * 84} stroke={i > 6 ? ROJO : "#334155"} strokeWidth={6} />;
      })}
      <line x1={110} y1={110} x2={110 + Math.sin(a) * 74} y2={110 - Math.cos(a) * 74} stroke={ROJO} strokeWidth={8} strokeLinecap="round" />
      <circle cx={110} cy={110} r={12} fill="#1E293B" />
      <text x={110} y={168} textAnchor="middle" fontFamily={F.anton} fontSize={28} fill="#1E293B">PRESIÓN</text>
    </svg>
  );
};

/* ---------- Comedor de Nochebuena (fondo) ---------- */
const Comedor: React.FC<{ t: number; gris: number }> = ({ t, gris }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, filter: gris > 0 ? `grayscale(${gris})` : undefined }}>
    <defs>
      <linearGradient id="pared15" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#14532D" />
        <stop offset="1" stopColor="#0B3B20" />
      </linearGradient>
      <linearGradient id="mantel15" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFF3E0" />
        <stop offset="1" stopColor="#E7D8C0" />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#pared15)" />
    {/* guirnalda de luces */}
    <path d="M0 520 Q270 600 540 520 Q810 600 1080 520" stroke="#166534" strokeWidth={14} fill="none" />
    {Array.from({ length: 12 }, (_, i) => {
      const x = 45 + i * 90;
      const y = 520 + Math.sin((x / 1080) * Math.PI * 2 - Math.PI / 2) * -40 + 40;
      const on = (Math.floor(t * 3) + i) % 3 !== 0;
      const c = [DOC.ambar, ROJO, "#60A5FA"][i % 3];
      return <circle key={i} cx={x} cy={y} r={12} fill={c} opacity={on ? 1 : 0.35} />;
    })}
    {/* ventana con nieve-luna */}
    <rect x={700} y={640} width={260} height={300} rx={14} fill="#0B1026" stroke="#78350F" strokeWidth={14} />
    <circle cx={880} cy={720} r={36} fill="#FFF3E0" opacity={0.85} />
    <line x1={830} y1={640} x2={830} y2={940} stroke="#78350F" strokeWidth={10} />
    {/* mesa */}
    <rect x={0} y={MESA} width={1080} height={22} fill="url(#mantel15)" />
    <path d={`M0 ${MESA + 22} L1080 ${MESA + 22} L1080 1920 L0 1920 Z`} fill="url(#mantel15)" />
    {Array.from({ length: 10 }, (_, i) => (
      <path key={i} d={`M${i * 120} ${MESA + 22} Q${i * 120 + 60} ${MESA + 60} ${i * 120 + 120} ${MESA + 22}`} stroke="#D6C3A5" strokeWidth={4} fill="none" />
    ))}
    {/* alfombra roja sobre el mantel */}
    <path d={`M330 ${MESA} L750 ${MESA} L800 1920 L280 1920 Z`} fill="#B91C1C" />
    <path d={`M350 ${MESA} L730 ${MESA}`} stroke="#FBBF24" strokeWidth={6} />
  </svg>
);

const pesos = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = usaPalabra(voz, inicios);
  const ini = (id: string) => inicios[id].escena / 30;

  const tCincuenta = w("hook", "cincuenta", 2.6);
  const tProm = ini("promesa");
  const tCobrarias = w("promesa", "cobrarías", 2.6);
  const tBac = ini("bacalao");
  const tCab = ini("cabecera");
  const tCabecera = w("cabecera", "cabecera", 1.4);
  const tInf = ini("inflacion");
  const tCuatro = w("inflacion", "cuatro", 3.0);
  const tQui = ini("quincena");
  const tWow = ini("wow");
  const tQuince = w("wow", "quince", 0.6);
  const tSpoiler = w("wow", "spoiler", 4.2);
  const tNoSubio = w("wow", "subió", 5.2);
  const tLec = ini("leccion");
  const tPresion = w("leccion", "presión", 1.6);
  const tCorren = w("leccion", "corren", 3.6);
  const tRem = ini("remate");

  // ---------- HUD de 3 filas ----------
  const kFila2 = entrada(t, tProm + 0.1, 0.3);
  const kFila3 = entrada(t, tCuatro - 0.3, 0.3);
  const conteo = interpolate(t, [tQui + 0.2, tQuince + 1.0], [10000, 15820], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  const apagado = t >= tNoSubio - 0.1;
  let quincenaTxt = "¿?";
  let quincenaColor = DOC.ambar;
  if (t >= tQui && !apagado) {
    quincenaTxt = pesos(conteo);
    quincenaColor = t >= tQuince + 1.0 ? VERDE : "#F8FAFC";
  } else if (apagado) {
    quincenaTxt = "$10,000";
    quincenaColor = GRIS;
  }
  const parpadeo = t < tQui ? (Math.floor(t * 3) % 2 === 0 ? 1 : 0.35) : 1;
  const inflAnim = interpolate(t, [tInf + 0.6, tCuatro + 0.6], [3.88, 4.68], clamp);
  const golpeHud = [tCincuenta, tProm + 0.1, tCuatro, tQuince + 1.0, tNoSubio].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 8) : 0), 0);

  // ---------- Jitomate: limusina → báscula → cabecera → limusina ----------
  const limoX = t < tRem ? interpolate(t, [0, 1.6], [180, 540], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 }) : interpolate(t, [tRem + 0.9, tRem + 2.4], [540, 1500], { ...clamp, easing: (x) => x * x });
  const kLimo = t < tBac ? 1 : t >= tRem - 0.1 ? entrada(t, tRem - 0.1, 0.3) : interpolate(t, [tBac, tBac + 0.3], [1, 0], clamp);
  const puerta = t < tRem ? interpolate(t, [1.5, 1.9], [0, 1], clamp) : interpolate(t, [tRem + 0.4, tRem + 0.8], [1, 0], clamp);
  const salto = interpolate(t, [1.8, 2.4], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  let jx = 540;
  let jy = MESA - 60 + (1 - salto) * 60;
  let jEsc = 0.25 + 0.95 * salto;
  let jVis = t >= 1.8 ? 1 : 0;
  if (t >= tBac && t < tCab) {
    jx = 790;
    jy = MESA - 150;
    jEsc = 1.0;
  } else if (t >= tCab && t < tRem) {
    const k = interpolate(t, [tCab, tCab + 0.6], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
    jx = interpolate(k, [0, 1], [790, 540]);
    jy = interpolate(k, [0, 1], [MESA - 150, MESA - 200]) - Math.sin(k * Math.PI) * 140;
    jEsc = 1.15;
  } else if (t >= tRem) {
    jx = 540;
    jy = MESA - 60;
    jEsc = interpolate(t, [tRem, tRem + 0.6], [1.15, 0.25], clamp);
    jVis = t < tRem + 0.6 ? 1 : 0;
  }
  const jHabla = (t >= tCab && t < tInf) || (t >= tRem && t < tRem + 2.2);
  const jGesto: Gesto = t >= tWow && t < tRem ? "malvada" : t >= tCab ? "malvada" : "coqueta";

  // flashes de fotógrafos (hook)
  const flashes = [0.15, 0.55, 0.9, 1.3, 2.1, 2.6, 3.3];
  const flash = flashes.reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 14) : 0), 0);

  // ---------- Mamá ----------
  const kMama = t >= tBac ? entrada(t, tBac - 0.2, 0.3) : 0;
  const mamaX = t < tLec ? 250 : 270;
  const mamaHabla = (t >= tBac && t < tCab) || (t >= tLec && t < tRem);
  const congelada = t >= tNoSubio - 0.1 && t < tLec;
  const mamaGesto: Gesto = t < tCab ? "enojo" : t < tQuince ? "sorpresa" : t < tNoSubio - 0.1 ? "feliz" : t < tLec ? "sorpresa" : t < tRem ? "triste" : "enojo";
  const gris = congelada ? 1 : 0;

  // ---------- pavo y cabecera ----------
  const kPavo = t >= tBac && t < tInf + 0.5 ? 1 : 0;
  const pavoX = interpolate(t, [tCab + 0.3, tCab + 1.4], [540, 880], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  const kSilla = t >= tCab && t < tRem ? entrada(t, tCab, 0.3) : 0;

  // ---------- invitados (inflación) ----------
  const invitados = [
    { forma: "chile" as const, color: "#16A34A", borde: "#14532D" },
    { forma: "redondo" as const, color: "#FDE68A", borde: "#A16207" },
    { forma: "alto" as const, color: "#F97316", borde: "#9A3412" },
  ];
  const kInv = t >= tInf && t < tQui + 0.3 ? 1 : 0;

  // ---------- rótulos centrales ----------
  const kHook = t < tProm + 0.2 ? 1 * interpolate(t, [tProm, tProm + 0.2], [1, 0], clamp) : 0;
  const kSueldo = ventana(t, tCobrarias - 0.3, tBac + 0.1, 0.3);
  const kInfl = ventana(t, tInf + 0.2, tQui + 0.1, 0.3);
  const kNum = t >= tQui && t < tLec ? entrada(t, tQui, 0.3) : 0;
  const kLeccion = ventana(t, tCorren - 0.3, tRem + 0.1, 0.3);
  const kCTA = entrada(t, tRem + 0.3, 0.35);
  const kHipo = t >= tQui && t < tLec ? 1 : 0;

  const sac = [tCincuenta, tCabecera, tQuince + 1.0, tNoSubio].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 9 * sac;
  const dy = Math.cos(t * 77) * 7 * sac;
  const zoomNum = t >= tQuince && t < tNoSubio ? 1 + 0.12 * entrada(t, tQuince + 0.9, 0.2) : 1;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#0B3B20" }}>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        <Comedor t={t} gris={gris} />

        {/* silla de cabecera dorada */}
        {kSilla > 0 ? (
          <svg width={300} height={420} viewBox="0 0 300 420" style={{ position: "absolute", left: 540 - 150, top: MESA - 420, opacity: kSilla, scale: String(0.7 + 0.3 * kSilla), transformOrigin: "150px 420px" }}>
            <path d="M40 420 L40 60 Q150 -20 260 60 L260 420 Z" fill="#B45309" stroke="#78350F" strokeWidth={8} />
            <path d="M70 400 L70 80 Q150 20 230 80 L230 400 Z" fill="#7E22CE" />
            <path d="M120 30 L135 0 L150 30 L165 0 L180 30" stroke="#FBBF24" strokeWidth={8} fill="none" />
          </svg>
        ) : null}

        {/* invitados con lentes, en fila */}
        {kInv
          ? invitados.map((g, i) => {
              const destino = [700, 840, 980][i];
              const xx = interpolate(t, [tInf + 0.2 + i * 0.35, tInf + 1.4 + i * 0.35], [1250 + i * 120, destino], { ...clamp, easing: (z) => 1 - (1 - z) ** 2 });
              return <Invitado key={i} x={xx} y={MESA} t={t < tInf + 1.4 + i * 0.35 ? t : 0} {...g} />;
            })
          : null}

        {/* pavo */}
        {kPavo ? <Pavo x={pavoX} sudor={interpolate(t, [tCab + 1.0, tCab + 1.8], [0, 1], clamp)} /> : null}

        {/* báscula (bacalao) */}
        {t >= tBac && t < tCab + 0.3 ? (
          <div style={{ opacity: entrada(t, tBac, 0.25) * interpolate(t, [tCab, tCab + 0.3], [1, 0], clamp) }}>
            <Bascula x={790} aguja={interpolate(t, [tBac + 0.2, tBac + 1.0], [-1.2, 2.4], clamp) + Math.sin(t * 20) * 0.05} />
          </div>
        ) : null}

        {/* Jitomate VIP */}
        {jVis ? (
          <JitomateVIP x={jx} y={jy} escala={jEsc} gesto={jGesto} habla={jHabla} />
        ) : null}

        {/* limusina */}
        {kLimo > 0 && t < tRem + 2.4 ? (
          <div style={{ opacity: Math.min(1, kLimo) }}>
            <Limusina x={limoX} puerta={puerta} t={t} mov={t < 1.6 || t > tRem + 0.9} />
          </div>
        ) : null}

        {/* Mamá */}
        {kMama > 0 ? (
          <div style={{ opacity: Math.min(1, kMama), filter: congelada ? "grayscale(1)" : undefined }}>
            {t < tLec ? <Olla x={mamaX + 210} t={t} /> : null}
            <MamaMexicana x={mamaX} y={MESA - 225} escala={1.25} gesto={mamaGesto} habla={mamaHabla && !congelada} />
            {/* cuchara de palo */}
            <svg width={60} height={260} viewBox="0 0 60 260" style={{ position: "absolute", left: mamaX + 120, top: MESA - 430, rotate: `${t >= tRem + 0.6 && t < tRem + 1.2 ? -60 : 20 + Math.sin(t * (mamaHabla ? 8 : 2)) * 6}deg`, transformOrigin: "30px 240px" }}>
              <ellipse cx={30} cy={40} rx={26} ry={38} fill="#D97706" stroke="#78350F" strokeWidth={5} />
              <rect x={24} y={70} width={12} height={185} rx={6} fill="#D97706" stroke="#78350F" strokeWidth={4} />
            </svg>
            {congelada ? (
              <div style={{ position: "absolute", left: mamaX - 150, top: MESA - 110, fontFamily: F.anton, fontSize: 54, color: "#BAE6FD", rotate: "-6deg", textShadow: "0 4px 0 #0B1026" }}>*congelada*</div>
            ) : null}
            {t >= tLec && t < tRem ? <Baumanometro x={850} y={MESA - 140} nivel={interpolate(t, [tPresion - 0.6, tPresion + 0.6], [0.15, 1], clamp)} t={t} /> : null}
          </div>
        ) : null}

        {/* flashes */}
        {flash > 0.02 ? <div style={{ position: "absolute", inset: 0, background: "white", opacity: Math.min(0.55, flash * 0.55) }} /> : null}
        {t < 3.6
          ? flashes.map((g, i) =>
              t >= g && t < g + 0.25 ? (
                <svg key={i} width={120} height={120} viewBox="-60 -60 120 120" style={{ position: "absolute", left: [140, 860, 260, 780, 120, 900, 520][i] - 60, top: [900, 820, 1020, 980, 760, 1060, 820][i] - 60 }}>
                  <path d="M0 -56 L12 -12 L56 0 L12 12 L0 56 L-12 12 L-56 0 L-12 -12 Z" fill="white" />
                </svg>
              ) : null,
            )
          : null}
      </div>

      {/* ===== Rótulos centrales ===== */}
      {kHook > 0 ? (
        <div style={{ position: "absolute", left: 90, right: 120, top: 560, textAlign: "center", opacity: kHook }}>
          <div style={{ fontFamily: F.anton, fontSize: 200, lineHeight: 1, color: "#FDE047", textShadow: "0 8px 0 #7F1D1D, 0 0 40px rgba(220,38,38,0.8)", scale: String(1 + 0.2 * (t >= tCincuenta ? Math.exp(-(t - tCincuenta) * 6) : 0)) }}>+58 %</div>
          <div style={{ fontFamily: F.anton, fontSize: 58, color: "white", marginTop: 8, textShadow: "0 4px 0 #0B1026" }}>EN UNA QUINCENA</div>
        </div>
      ) : null}
      {kSueldo > 0 ? (
        <div style={{ position: "absolute", left: 90, right: 120, top: 600, textAlign: "center", scale: String(kSueldo) }}>
          <span style={{ display: "inline-block", background: DOC.ambar, color: "#0B1026", fontFamily: F.anton, fontSize: 66, lineHeight: 1.1, padding: "10px 28px", borderRadius: 22, border: "6px solid #0B1026", rotate: "-2deg" }}>¿Y SI TU SUELDO HICIERA LO MISMO?</span>
        </div>
      ) : null}
      {kInfl > 0 ? (
        <div style={{ position: "absolute", left: 90, right: 120, top: 580, textAlign: "center", opacity: Math.min(1, kInfl), scale: String(0.8 + 0.2 * kInfl) }}>
          <div style={{ display: "inline-block", background: "#0B1220", border: `6px solid ${ROJO}`, borderRadius: 24, padding: "12px 30px" }}>
            <div style={{ fontFamily: F.anton, fontSize: 44, color: "#FCA5A5" }}>INFLACIÓN ANUAL · MÉXICO</div>
            <div style={{ fontFamily: F.inter, fontWeight: 900, fontSize: 96, color: "white", fontVariantNumeric: "tabular-nums" }}>
              <span style={{ color: GRIS, fontSize: 60 }}>3,88 % → </span>
              {inflAnim.toFixed(2).replace(".", ",")} %
            </div>
            <div style={{ fontFamily: F.inter, fontWeight: 700, fontSize: 28, color: "rgba(248,250,252,0.8)" }}>noviembre → 1.ª quincena de diciembre · INEGI</div>
          </div>
        </div>
      ) : null}
      {kNum > 0 ? (
        <div style={{ position: "absolute", left: 90, right: 120, top: 600, textAlign: "center", opacity: Math.min(1, kNum) }}>
          <div style={{ fontFamily: F.anton, fontSize: 48, color: "white", textShadow: "0 4px 0 #0B1026" }}>TU QUINCENA</div>
          <div style={{ fontFamily: F.inter, fontWeight: 900, fontSize: 170, lineHeight: 1.05, color: apagado ? GRIS : t >= tQuince + 1.0 ? VERDE : "white", fontVariantNumeric: "tabular-nums", textShadow: "0 8px 0 #0B1026", scale: String(zoomNum), textDecoration: apagado ? "none" : undefined }}>
            {apagado ? "$10,000" : pesos(conteo)}
          </div>
          {t >= tSpoiler - 0.1 ? (
            <div style={{ display: "inline-block", marginTop: 6, background: ROJO, color: "white", fontFamily: F.anton, fontSize: 60, padding: "4px 26px", borderRadius: 18, rotate: "-4deg", scale: String(entrada(t, tSpoiler - 0.1, 0.2)) }}>SPOILER: NO SUBIÓ</div>
          ) : null}
        </div>
      ) : null}
      {kLeccion > 0 ? (
        <div style={{ position: "absolute", left: 90, right: 120, top: 600, textAlign: "center", scale: String(kLeccion) }}>
          <span style={{ display: "inline-block", background: "white", color: "#0B1026", fontFamily: F.anton, fontSize: 70, lineHeight: 1.1, padding: "12px 28px", borderRadius: 22, border: `7px solid ${ROJO}` }}>
            GANAS LO MISMO,
            <br />
            TE ALCANZA PARA MENOS
          </span>
        </div>
      ) : null}
      {kCTA > 0 ? (
        <div style={{ position: "absolute", left: 90, right: 120, top: 580, textAlign: "center", opacity: Math.min(1, kCTA), scale: String(0.85 + 0.15 * kCTA) }}>
          <span style={{ display: "inline-block", background: DOC.ambar, color: "#0B1026", fontFamily: F.anton, fontSize: 70, lineHeight: 1.1, padding: "14px 30px", borderRadius: 24, border: "7px solid #0B1026" }}>
            ¿TU CENA LLEVÓ JITOMATE
            <br />O FUE DE LUJO?
          </span>
          <div style={{ fontFamily: F.anton, fontSize: 90, color: "white", marginTop: 4, translate: `0 ${Math.abs(Math.sin(t * 5)) * 14}px` }}>↓</div>
        </div>
      ) : null}
      {kHipo ? (
        <div style={{ position: "absolute", left: 90, right: 120, top: 520, textAlign: "center", fontFamily: F.inter, fontWeight: 800, fontSize: 32, color: "#0B1026" }}>
          <span style={{ background: "#FDE68A", padding: "4px 16px", borderRadius: 10 }}>Ejemplo hipotético</span>
        </div>
      ) : null}

      {/* ===== HUD ===== */}
      <div style={{ position: "absolute", top: 225, left: 90, right: 120, height: 270 * 1 }}>
        <div style={{ position: "absolute", inset: 0, background: "#0B1220", border: `7px solid ${ROJO}`, borderRadius: 28, scale: String(1 + 0.04 * Math.min(1, golpeHud)), boxShadow: `0 0 ${16 + 30 * Math.min(1, golpeHud)}px ${ROJO}88, 0 14px 30px rgba(0,0,0,0.45)`, padding: "14px 26px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 6 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontFamily: F.anton, fontSize: 56, color: "#FCA5A5" }}>
            <span>JITOMATE</span>
            <span style={{ color: "#FDE047", fontSize: 64 }}>+58 % <span style={{ fontSize: 30, color: "#FCA5A5" }}>EN 1 QUINCENA</span></span>
          </div>
          <div style={{ opacity: kFila2, display: "flex", justifyContent: "space-between", alignItems: "baseline", fontFamily: F.anton, fontSize: 52, color: "#E2E8F0" }}>
            <span>TU QUINCENA</span>
            <span style={{ fontFamily: F.inter, fontWeight: 900, fontSize: 58, color: quincenaColor, opacity: parpadeo, fontVariantNumeric: "tabular-nums" }}>{quincenaTxt}</span>
          </div>
          <div style={{ opacity: kFila3, display: "flex", justifyContent: "space-between", alignItems: "baseline", fontFamily: F.anton, fontSize: 48, color: "#E2E8F0" }}>
            <span>INFLACIÓN ANUAL</span>
            <span style={{ fontFamily: F.inter, fontWeight: 900, fontSize: 54, color: "#FCA5A5" }}>4,68 %</span>
          </div>
        </div>
      </div>

      {t >= tRem + 0.2 ? <Aviso y={1262} caja texto="Dato: INEGI, 1.ª quincena de diciembre 2026. Ejemplo hipotético. Contenido informativo, no es asesoramiento financiero." /> : null}

      {/* efectos */}
      <Sfx s="whoosh" volumen={0.3} en={0.05} />
      {flashes.slice(0, 5).map((g) => (
        <Sfx key={g} s="click" volumen={0.35} en={g} />
      ))}
      <Sfx s="impacto" volumen={0.45} en={tCincuenta} />
      <Sfx s="pop" volumen={0.35} en={tProm + 0.1} />
      <Sfx s="tick" volumen={0.3} en={tCobrarias} />
      <Sfx s="swoosh" volumen={0.35} en={tBac - 0.1} />
      <Sfx s="ding" volumen={0.35} en={tBac + 0.9} />
      <Sfx s="swoosh" volumen={0.35} en={tCab + 0.1} />
      <Sfx s="pop" volumen={0.4} en={tCabecera} />
      {[0, 1, 2].map((i) => (
        <SfxArchivo key={i} src="sfx/paso.wav" en={tInf + 0.4 + i * 0.35} volumen={0.3} />
      ))}
      <SfxArchivo src="sfx/sello.mp3" en={tCuatro + 1.5} volumen={0.4} />
      <Sfx s="riser" volumen={0.3} en={tQui} />
      {Array.from({ length: 10 }, (_, i) => (
        <Sfx key={`r${i}`} s="tick" volumen={0.3} en={tQui + 0.2 + i * 0.22} />
      ))}
      <SfxArchivo src="sfx/caja-registradora.mp3" en={tQuince + 0.9} volumen={0.4} />
      <Chispas en={tQuince + 1.0} x={540} y={720} color={VERDE} n={26} />
      <Chispas en={tQuince + 1.0} x={540} y={720} color={DOC.ambar} n={18} />
      <SfxArchivo src="sfx/zumbido.wav" en={tNoSubio - 0.1} volumen={0.45} />
      <Sfx s="impacto" volumen={0.4} en={tNoSubio} />
      {[0, 0.4, 0.8].map((d) => (
        <Sfx key={d} s="tick" volumen={0.4} en={tPresion + d} />
      ))}
      <Sfx s="whoosh" volumen={0.35} en={tRem + 0.9} />
      <Sfx s="pop" volumen={0.35} en={tRem + 0.3} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "promesa", "bacalao", "cabecera", "inflacion", "quincena", "wow", "leccion", "remate"].map((id) => ({ id, render: () => null }));

export const W5215: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5215}
      pista="tech-synthpop.mp3"
      nivelMusica={0.9}
      subtitulos="caja"
      subY={440}
      fondoFijo={({ inicios }) => <Escenario inicios={inicios} voz={voz} />}
    />
  ) : null;
