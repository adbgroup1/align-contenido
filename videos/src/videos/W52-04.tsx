// W52-04 · «Compró oro para dormir tranquilo» · marcador que solo baja + calendario ENE→NOV (H62 + H64 + H65).
// Encargo E-9 · RADAR #7. Estilo banco (app de inversión inventada, sin marca y sin precio en $: solo la barra y
// porcentajes) arriba; abajo, el cuarto de don Tranquilino (señor bajito, bata azul, gorro de dormir con pompón).
// Narra Alain (voz clonada, eleven_v4); don Tranquilino dice el gancho.
// Datos (World Gold Council vía Nation Thailand, BeInCrypto, Euronews, dic 2026): −16,4 % de enero a noviembre de
// 2026, rumbo a su peor año desde 2013; casi −35 % desde el récord de enero. Sin «ya tocó fondo» ni «compra/vende».
import React from "react";
import { interpolate } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, clamp, en, entrada, F, useSeg } from "../estilos";
import { Alain, type PoseAlain } from "../estilos/alain";

export const EXTRA_W5204: Record<string, number> = { trece: 0.2, cierre: 1.1 };

const ORO = "#FBBF24";
const ORO2 = "#B45309";
const ROJO = "#EF4444";
const VERDE = "#22C55E";
const AZUL = "#2563EB";
const MESES = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV"];

const limpia = (s: string) => s.replace(/[¡¿«»…!?:.,]/g, "").toLowerCase();
const usaPalabra = (voz: Voz, inicios: Inicios) => (id: string, pre: string, def = 0) => {
  const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => limpia(x.t).startsWith(pre.toLowerCase()));
  return en(inicios, id, p?.inicio ?? def);
};
const ventana = (t: number, a: number, b: number, f = 0.3) => Math.min(entrada(t, a, f), interpolate(t, [b - 0.25, b], [1, 0], clamp));

/* ---------- Lingote ---------- */
const Lingote: React.FC<{ x: number; y: number; s?: number; rot?: number; gorro?: boolean; cara?: boolean; t?: number }> = ({ x, y, s = 1, rot = 0, gorro, cara, t = 0 }) => (
  <svg width={180} height={140} viewBox="-90 -100 180 140" style={{ position: "absolute", left: x - 90 * s, top: y - 100 * s, width: 180 * s, height: 140 * s, rotate: `${rot}deg`, overflow: "visible" }}>
    <path d="M-70 30 L-50 -20 L50 -20 L70 30 Z" fill={ORO} stroke={ORO2} strokeWidth={5} />
    <path d="M-50 -20 L50 -20 L40 -8 L-40 -8 Z" fill="#FDE68A" />
    {cara ? (
      <g>
        <path d="M-22 6 Q-14 12 -6 6" stroke="#7C2D12" strokeWidth={4} fill="none" />
        <path d="M6 6 Q14 12 22 6" stroke="#7C2D12" strokeWidth={4} fill="none" />
        <path d="M-8 18 Q0 24 8 18" stroke="#7C2D12" strokeWidth={4} fill="none" />
      </g>
    ) : null}
    {gorro ? (
      <g>
        <path d={`M-45 -18 Q-10 -70 40 -${60 + Math.sin(t * 2) * 4} L30 -18 Z`} fill={AZUL} />
        <circle cx={42} cy={-60 + Math.sin(t * 2) * 4} r={12} fill="white" />
        <rect x={-50} y={-26} width={86} height={14} rx={7} fill="white" />
      </g>
    ) : null}
  </svg>
);

/* ---------- Don Tranquilino acostado (cabeza a la izquierda) ---------- */
type Ojos = "cerrados" | "uno" | "abiertos" | "ojeras";
const Tranquilino: React.FC<{ x: number; y: number; t: number; ojos: Ojos; abraza: "oro" | "almohada" | "nada" }> = ({ x, y, t, ojos, abraza }) => {
  const resp = Math.sin(t * 2.2) * 4;
  const ojo = (cx: number, abierto: boolean) =>
    abierto ? (
      <g>
        <circle cx={cx} cy={-4} r={13} fill="white" />
        <circle cx={cx + 2} cy={-3} r={6} fill="#1a1a1a" />
      </g>
    ) : (
      <path d={`M${cx - 12} -4 Q${cx} 6 ${cx + 12} -4`} stroke="#1a1a1a" strokeWidth={5} fill="none" strokeLinecap="round" />
    );
  return (
    <svg width={560} height={300} viewBox="-120 -150 560 300" style={{ position: "absolute", left: x - 120, top: y - 150, overflow: "visible" }}>
      {/* cuerpo con bata (bajo la manta) */}
      <ellipse cx={170} cy={30 + resp * 0.5} rx={170} ry={60 + resp} fill="#1D4ED8" />
      {/* cabeza */}
      <circle cx={0} cy={0} r={62} fill="#E0A877" />
      {ojo(-20, ojos === "abiertos" || ojos === "ojeras")}
      {ojo(22, ojos !== "cerrados")}
      {ojos === "ojeras" ? (
        <g fill="#6D28D9" opacity={0.55}>
          <ellipse cx={-20} cy={22} rx={16} ry={20} />
          <ellipse cx={22} cy={22} rx={16} ry={20} />
          <rect x={-30} y={30} width={18} height={70} rx={9} />
          <rect x={12} y={30} width={18} height={60} rx={9} />
        </g>
      ) : null}
      {/* bigote blanco */}
      <path d="M-26 22 Q0 10 26 22 Q14 34 0 28 Q-14 34 -26 22 Z" fill="#F8FAFC" />
      {/* gorro de dormir */}
      <path d={`M-58 -22 Q-30 -88 40 -60 Q80 -50 ${-110 + Math.sin(t * 2) * 6} -${70 - Math.sin(t * 2) * 4} Q-90 -40 -58 -22 Z`} fill={AZUL} />
      <circle cx={-110 + Math.sin(t * 2) * 6} cy={-70 + Math.sin(t * 2) * 4} r={18} fill="white" />
      <rect x={-64} y={-34} width={118} height={20} rx={10} fill="white" transform="rotate(-8)" />
      {/* brazos */}
      {abraza !== "nada" ? <path d="M70 0 Q120 -50 170 -10" stroke="#1E40AF" strokeWidth={30} fill="none" strokeLinecap="round" /> : null}
    </svg>
  );
};

/* ---------- Oveja (o lingote que salta) ---------- */
const Oveja: React.FC<{ x: number; y: number; lingote: boolean; t: number }> = ({ x, y, lingote, t }) =>
  lingote ? (
    <Lingote x={x} y={y + 20} s={0.55} t={t} />
  ) : (
    <svg width={120} height={90} viewBox="-60 -50 120 90" style={{ position: "absolute", left: x - 60, top: y - 50, overflow: "visible" }}>
      {[-24, 0, 24, -12, 12].map((dx, i) => (
        <circle key={i} cx={dx} cy={i < 3 ? -6 : -22} r={20} fill="white" />
      ))}
      <ellipse cx={38} cy={-10} rx={14} ry={11} fill="#334155" />
      <rect x={-22} y={8} width={8} height={26} fill="#334155" />
      <rect x={14} y={8} width={8} height={26} fill="#334155" />
    </svg>
  );

const Cuarto: React.FC<{ t: number; noche: number }> = ({ t, noche }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="pared" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1E1B4B" />
        <stop offset="1" stopColor="#312E81" />
      </linearGradient>
    </defs>
    <rect x={0} y={700} width={1080} height={700} fill="url(#pared)" />
    {/* ventana con luna */}
    <rect x={90} y={760} width={220} height={190} rx={14} fill="#0B1026" stroke="#A5B4FC" strokeWidth={8} />
    <circle cx={240} cy={820} r={34} fill="#FEF3C7" />
    <circle cx={226} cy={812} r={30} fill="#0B1026" />
    {Array.from({ length: 6 }, (_, i) => (
      <circle key={i} cx={120 + i * 32} cy={880 + (i % 2) * 30} r={3} fill="white" opacity={0.4 + 0.4 * Math.sin(t * 3 + i)} />
    ))}
    <rect x={195} y={760} width={8} height={190} fill="#A5B4FC" />
    {/* suelo */}
    <rect x={0} y={1330} width={1080} height={90} fill="#1F1A3A" />
    {/* lámpara de noche */}
    <rect x={0} y={700} width={1080} height={700} fill="#000" opacity={0.25 * noche} />
  </svg>
);

const Cama: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 40, top: 1110, width: 40, height: 260, borderRadius: 12, background: "#7C2D12" }} />
    <div style={{ position: "absolute", left: 60, top: 1230, width: 600, height: 90, borderRadius: 16, background: "#92400E" }} />
    <div style={{ position: "absolute", left: 640, top: 1200, width: 34, height: 170, borderRadius: 12, background: "#7C2D12" }} />
    <div style={{ position: "absolute", left: 70, top: 1170, width: 580, height: 70, borderRadius: 20, background: "#E0E7FF" }} />
  </>
);

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = usaPalabra(voz, inicios);
  const ini = (id: string) => inicios[id].escena / 30;

  const tDormir = w("hook", "dormir", 3.5);
  const tProm = ini("promesa");
  const tFeb = ini("feb");
  const tOvejitas = w("feb", "ovejitas", 2.4);
  const tMar = ini("mar");
  const tPeor = w("mar", "peor", 3.0);
  const tWow = ini("wow");
  const tPerder = w("wow", "perder", 2.4);
  const tTreinta = w("wow", "treinta", 3.0);
  const tCuando = ini("cuando");
  const tTrece = ini("trece");
  const tMenos = w("trece", "menos", 2.2);
  const tPeorA = w("trece", "peor", 4.0);
  const tUnico = w("trece", "único", 6.4);
  const tOro2 = w("trece", "oro", 8.6);
  const tCierre = ini("cierre");
  const tNingun = w("cierre", "ningún", 2.5);

  // ---- Alain: escena, pose y boca ----
  const ids = voz.escenas.map((e) => e.id);
  const actual = [...ids].reverse().find((id) => t >= inicios[id].escena / 30) ?? ids[0];
  const ev = voz.escenas.find((e) => e.id === actual)!;
  const v0 = en(inicios, actual, 0);
  const palabrasAbs = ev.palabras.map((p) => ({ ...p, inicio: p.inicio + v0, fin: p.fin + v0 }));
  let pose: PoseAlain = "habla";
  if (actual === "mar") pose = "piensa";
  else if (actual === "wow" && t >= tTreinta) pose = "sorpresa";
  else if (actual === "wow" && t >= tPerder - 0.3) pose = "senala";
  else if (actual === "cuando") pose = "piensa";
  else if (actual === "trece" && t >= tOro2 - 0.2) pose = "carcajada";
  else if (actual === "trece" && t < tMenos) pose = "senala";
  else if (actual === "cierre" && t >= tNingun) pose = "encoge";
  const kAlain = t >= tProm - 0.1 ? 1 : 0;
  const alainBote = t >= tProm - 0.1 ? interpolate(t, [tProm - 0.1, tProm + 0.35], [500, 0], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 }) : 500;

  // ---- calendario (progreso) ----
  let mes = 0;
  if (t >= tFeb) mes = 1;
  if (t >= tMar) mes = 2;
  if (t >= tWow) mes = 2 + Math.floor(interpolate(t, [tWow + 0.6, tTreinta], [0, 6.99], clamp));
  if (t >= tCuando) mes = 9;
  if (t >= tTrece) mes = 10;
  const kCal = entrada(t, tProm + 0.3, 0.35);
  const golpeMes = (() => {
    const cambios = [tFeb, tMar, tTrece];
    const u = cambios.filter((c) => t >= c).pop();
    return u ? Math.exp(-(t - u) * 7) : 0;
  })();

  // ---- app: barra de valor (desde el récord) ----
  const valor = t < tFeb ? 1 : t < tMar ? interpolate(t, [tFeb + 0.6, tFeb + 1.4], [1, 0.94], clamp) : t < tWow ? interpolate(t, [tMar + 0.4, tPeor], [0.94, 0.86], clamp) : interpolate(t, [tWow + 0.6, tTreinta + 0.4], [0.86, 0.65], clamp);
  const colorApp = valor > 0.97 ? VERDE : ROJO;
  const caidas = [tFeb + 0.6, tMar + 0.4, tPerder];
  const golpeApp = caidas.reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 8) : 0), 0);
  // línea de la gráfica: puntos
  const puntos = MESES.slice(0, mes + 1).map((_, i) => {
    const v = [1, 0.94, 0.86, 0.82, 0.78, 0.74, 0.72, 0.69, 0.67, 0.65, 0.66][i];
    return [40 + i * 58, 20 + (1 - v) * 260] as const;
  });

  // ---- textos grandes ----
  const kTitulo = t < tProm + 0.2 ? 1 : 0;
  const kFeb = ventana(t, tFeb + 0.5, tMar, 0.3);
  const kMar = ventana(t, tMar + 0.4, tWow, 0.3);
  const kWowTxt = ventana(t, tTreinta, tCuando, 0.35);
  const kCuando = ventana(t, tCuando + 0.2, tTrece, 0.3);
  const anioCal = t >= tCuando ? Math.round(interpolate(t, [tCuando + 0.6, tTrece], [2026, 2013], clamp)) : 2026;
  const k2013 = ventana(t, tTrece, tCierre, 0.25);
  const kDato = ventana(t, tMenos, tCierre, 0.3);
  const kRefugio = entrada(t, tCierre + 0.2, 0.35);

  // ---- Tranquilino ----
  const ojos: Ojos = t < tDormir ? "abiertos" : t < tFeb ? "cerrados" : t < tMar ? "cerrados" : t < tWow ? "uno" : t < tTrece ? "uno" : t < tCierre ? "ojeras" : "cerrados";
  const abraza = t >= tCierre ? "almohada" : "oro";
  const kOvejas = ventana(t, tFeb + 0.3, tWow, 0.3);
  const ovejasSon = t >= tMar;
  const zzz = t >= tDormir && t < tWow ? 1 : t >= tCierre + 0.4 ? 1 : 0;

  const sac = [tPerder, tTrece, tOro2].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 9 * sac;
  const dy = Math.cos(t * 77) * 7 * sac;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "linear-gradient(180deg,#0F172A,#1E1B4B)" }}>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        <Cuarto t={t} noche={t >= tWow && t < tCierre ? 1 : 0} />
        <Cama />
        {/* almohada */}
        <div style={{ position: "absolute", left: 80, top: 1100, width: 190, height: 90, borderRadius: 40, background: "white" }} />
        {/* lingote bajo la almohada en el wow */}
        {t >= tPerder && t < tCierre ? <Lingote x={175} y={1150} s={0.6} /> : null}
        <Tranquilino x={170} y={1130} t={t} ojos={ojos} abraza={abraza} />
        {/* lo que abraza */}
        {abraza === "oro" && !(t >= tPerder && t < tTrece) ? <Lingote x={330} y={1125} s={0.95} rot={-8} /> : null}
        {abraza === "oro" && t >= tTrece ? null : null}
        {abraza === "almohada" ? <div style={{ position: "absolute", left: 270, top: 1060, width: 150, height: 110, borderRadius: 40, background: "#FDF2F8", rotate: "-10deg" }} /> : null}
        {/* manta */}
        <div style={{ position: "absolute", left: 300, top: 1155, width: 350, height: 90, borderRadius: "30px 30px 12px 12px", background: "repeating-linear-gradient(45deg,#4338CA 0 26px,#6366F1 26px 52px)" }} />
        {/* mesita con el lingote de gorro en el cierre */}
        <div style={{ position: "absolute", left: 690, top: 1160, width: 0, height: 0 }} />
        {kRefugio > 0 ? (
          <div style={{ opacity: Math.min(1, kRefugio) }}>
            <div style={{ position: "absolute", left: 60, top: 1000, width: 0 }} />
            <Lingote x={560} y={1030} s={1.0 * kRefugio} gorro cara t={t} />
          </div>
        ) : null}

        {/* ovejas (o lingotes) saltando la valla en un globo de sueño */}
        {kOvejas > 0 ? (
          <div style={{ position: "absolute", left: 330, top: 760, width: 340, height: 230, opacity: Math.min(1, kOvejas), scale: String(Math.min(1, kOvejas)) }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: 120, background: "rgba(224,231,255,0.18)", border: "4px solid rgba(224,231,255,0.5)" }} />
            <div style={{ position: "absolute", left: -40, top: 230, width: 22, height: 22, borderRadius: 11, background: "rgba(224,231,255,0.4)" }} />
            <svg width={340} height={230} style={{ position: "absolute", inset: 0 }}>
              <rect x={160} y={140} width={10} height={60} fill="#A16207" />
              <rect x={130} y={150} width={70} height={8} fill="#A16207" />
              <rect x={130} y={175} width={70} height={8} fill="#A16207" />
            </svg>
            {[0, 1].map((i) => {
              const ciclo = ((t - tFeb) * 0.9 + i * 0.5) % 1;
              const ox = 30 + ciclo * 280;
              if (ovejasSon) {
                // los lingotes no logran saltar: rebotan contra la valla y caen
                const cx = Math.min(ox, 120);
                const caida = ox > 120 ? (ox - 120) * 0.6 : 0;
                return <Oveja key={i} x={cx} y={170 + caida * 0.3} lingote t={t} />;
              }
              const oy = 170 - Math.max(0, Math.sin(((ox - 80) / 180) * Math.PI)) * 110 * (ox > 80 && ox < 260 ? 1 : 0);
              return <Oveja key={i} x={ox} y={oy} lingote={false} t={t} />;
            })}
          </div>
        ) : null}

        {zzz > 0 ? (
          <div style={{ position: "absolute", left: 120, top: 960, fontFamily: F.anton, fontSize: 60, color: "#C7D2FE" }}>
            {["Z", "z", "z"].map((z, i) => (
              <span key={i} style={{ position: "absolute", left: i * 40, top: -((t * 40 + i * 30) % 90), opacity: 0.4 + 0.6 * ((i + t) % 1) }}>{z}</span>
            ))}
          </div>
        ) : null}
      </div>

      {/* ===== App de inversión inventada ===== */}
      <div style={{ position: "absolute", top: 220, left: 90, right: 120, height: 330, borderRadius: 34, background: "linear-gradient(170deg,#0F3D3E,#111827)", border: `5px solid ${colorApp}`, boxShadow: `0 0 ${16 + 30 * Math.min(1, golpeApp)}px ${colorApp}88`, overflow: "hidden", translate: `${Math.sin(t * 70) * 8 * Math.min(1, golpeApp)}px 0px` }}>
        <div style={{ position: "absolute", left: 30, top: 20, fontFamily: F.roboto, fontWeight: 700, fontSize: 32, color: "rgba(255,255,255,0.75)" }}>Mi inversión · ORO</div>
        <div style={{ position: "absolute", right: 30, top: 16, fontFamily: F.anton, fontSize: 44, color: colorApp }}>{t < tFeb ? "RÉCORD ▲" : t < tMar ? "FEB ▼" : t < tWow ? "MAR ▼▼" : t < tTrece ? `${MESES[mes]} ▼` : "NOV ▼"}</div>
        <div style={{ position: "absolute", left: 30, top: 70, fontFamily: F.anton, fontSize: 96, color: "white", lineHeight: 1 }}>{t < tProm ? "ENERO 2026" : t < tTrece ? (t >= tTreinta ? "≈ −35 %" : "DESDE EL RÉCORD") : "−16,4 %"}</div>
        {/* barra */}
        <div style={{ position: "absolute", left: 30, right: 30, top: 200, height: 46, borderRadius: 23, background: "rgba(255,255,255,0.12)", overflow: "hidden" }}>
          <div style={{ width: `${(t >= tTrece ? 0.65 : valor) * 100}%`, height: "100%", background: `linear-gradient(90deg, ${ORO2}, ${ORO})` }} />
        </div>
        <div style={{ position: "absolute", left: 30, right: 30, top: 258, fontFamily: F.roboto, fontWeight: 500, fontSize: 30, color: "rgba(255,255,255,0.8)" }}>
          {t < tTrece ? "valor desde el récord de enero" : "ene–nov 2026 · peor año desde 2013"}
        </div>
        {/* mini gráfica */}
        {mes > 0 && t < tTrece ? (
          <svg width={680} height={300} style={{ position: "absolute", right: -40, top: 40, opacity: 0.35 }}>
            <polyline points={puntos.map(([x, y]) => `${x},${y}`).join(" ")} stroke={ROJO} strokeWidth={8} fill="none" strokeLinejoin="round" />
          </svg>
        ) : null}
      </div>

      {/* calendario ENE → NOV */}
      {kCal > 0 ? (
        <div style={{ position: "absolute", top: 570, left: 60, right: 90, display: "flex", justifyContent: "space-between", opacity: Math.min(1, kCal) }}>
          {MESES.map((m, i) => (
            <div key={m} style={{ width: 76, height: 58, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.anton, fontSize: 30, color: i === mes ? "#0B1026" : i < mes ? "#FCA5A5" : "rgba(255,255,255,0.5)", background: i === mes ? ORO : i < mes ? "rgba(239,68,68,0.25)" : "rgba(255,255,255,0.08)", border: i === mes ? "3px solid white" : "3px solid transparent", scale: String(i === mes ? 1.15 + 0.2 * golpeMes : 1) }}>
              {m}
            </div>
          ))}
        </div>
      ) : null}

      {/* rótulos */}
      {kTitulo > 0 ? (
        <div style={{ position: "absolute", top: 650, left: 90, right: 120, textAlign: "center", fontFamily: F.anton, fontSize: 64, color: ORO, textShadow: "0 4px 18px rgba(0,0,0,0.8)" }}>
          «LO MÁS SEGURO DEL MUNDO»
        </div>
      ) : null}
      {kMar > 0 ? (
        <div style={{ position: "absolute", top: 680, left: 280, width: 460, textAlign: "center", scale: String(kMar), fontFamily: F.anton, fontSize: 48, color: "white", whiteSpace: "nowrap" }}>
          <span style={{ background: ROJO, padding: "4px 18px", borderRadius: 14 }}>LO PEOR… AÚN NO</span>
        </div>
      ) : null}
      {kFeb > 0 ? (
        <div style={{ position: "absolute", top: 680, left: 280, width: 460, textAlign: "center", scale: String(kFeb), fontFamily: F.anton, fontSize: 48, color: "#0B1026", whiteSpace: "nowrap" }}>
          <span style={{ background: "white", padding: "4px 18px", borderRadius: 14 }}>1, 2, 3 OVEJITAS…</span>
        </div>
      ) : null}
      {kWowTxt > 0 ? (
        <div style={{ position: "absolute", top: 650, left: 60, right: 380, textAlign: "center", scale: String(kWowTxt) }}>
          <div style={{ display: "inline-block", background: "white", color: "#0B1026", fontFamily: F.anton, fontSize: 70, padding: "6px 24px", borderRadius: 22, border: `7px solid ${ROJO}`, rotate: "-3deg" }}>≈ −35 %</div>
          <div style={{ marginTop: 10, fontFamily: F.roboto, fontWeight: 700, fontSize: 28, color: "white" }}>
            <span style={{ background: "rgba(11,16,38,0.85)", padding: "4px 12px", borderRadius: 8 }}>Datos pasados: no garantizan nada</span>
          </div>
        </div>
      ) : null}
      {kCuando > 0 ? (
        <div style={{ position: "absolute", top: 660, left: 140, width: 360, textAlign: "center", scale: String(kCuando) }}>
          <div style={{ display: "inline-block", width: 260, borderRadius: 18, overflow: "hidden", border: "5px solid white", background: "white", rotate: `${Math.sin(t * 20) * 4}deg` }}>
            <div style={{ background: ROJO, color: "white", fontFamily: F.anton, fontSize: 40, padding: "4px 0" }}>¿CUÁNDO?</div>
            <div style={{ fontFamily: F.anton, fontSize: 92, color: "#0B1026", lineHeight: 1.15 }}>{anioCal}</div>
          </div>
        </div>
      ) : null}
      {k2013 > 0 ? (
        <div style={{ position: "absolute", top: 640, left: 60, right: 380, textAlign: "center", scale: String(0.5 + 0.5 * Math.min(1, k2013) + 0.6 * Math.exp(-(t - tTrece) * 9)) }}>
          <div style={{ display: "inline-block", background: ROJO, color: "white", fontFamily: F.anton, fontSize: 110, padding: "0 26px", borderRadius: 22, rotate: "-4deg", boxShadow: "0 14px 30px rgba(0,0,0,0.5)" }}>2013</div>
          {kDato > 0 ? (
            <div style={{ marginTop: 14, fontFamily: F.anton, fontSize: 40, color: "white", opacity: Math.min(1, kDato) }}>
              <span style={{ background: "rgba(11,16,38,0.88)", padding: "4px 14px", borderRadius: 12, border: `3px solid ${ORO}` }}>{t >= tPeorA ? "PEOR AÑO DESDE 2013" : "ENE–NOV 2026: −16,4 %"}</span>
            </div>
          ) : null}
        </div>
      ) : null}
      {kRefugio > 0 ? (
        <div style={{ position: "absolute", top: 660, left: 60, right: 380, textAlign: "center", scale: String(kRefugio) }}>
          <span style={{ display: "inline-block", background: "white", color: "#0B1026", fontFamily: F.anton, fontSize: 64, padding: "6px 22px", borderRadius: 20, border: `6px solid ${ORO}` }}>REFUGIO ≠ NO BAJA</span>
        </div>
      ) : null}

      {/* Alain */}
      {kAlain > 0 ? (
        <div style={{ position: "absolute", inset: 0, translate: `0px ${alainBote}px` }}>
          <Alain pose={pose} palabras={pose === "habla" ? palabrasAbs : undefined} alto={600} x={650} bottom={500} entrada={false} espejo={pose === "senala"} />
        </div>
      ) : null}

      {t >= tCierre + 0.3 ? <Aviso y={1262} caja texto="Esto no es una recomendación de inversión. Contenido informativo, no es asesoramiento financiero." /> : null}

      {/* efectos */}
      <Sfx s="ding" volumen={0.3} en={0.1} />
      <Sfx s="pop" volumen={0.35} en={tProm + 0.1} />
      <Sfx s="swoosh" volumen={0.3} en={tFeb} />
      <Sfx s="pop" volumen={0.3} en={tOvejitas} />
      <Sfx s="swoosh" volumen={0.3} en={tMar} />
      <Sfx s="riser" volumen={0.3} en={tWow} />
      <Sfx s="impacto" volumen={0.45} en={tPerder} />
      <Sfx s="ding" volumen={0.35} en={tTreinta} />
      <Sfx s="riser" volumen={0.25} en={tCuando + 0.4} />
      <Sfx s="impacto" volumen={0.5} en={tTrece} />
      <Chispas en={tTrece} x={360} y={720} color={ROJO} n={24} />
      <Sfx s="pop" volumen={0.35} en={tMenos} />
      <Sfx s="pop" volumen={0.3} en={tUnico} />
      <Sfx s="impacto" volumen={0.35} en={tOro2} />
      <Sfx s="pop" volumen={0.4} en={tCierre + 0.2} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "promesa", "feb", "mar", "wow", "cuando", "trece", "cierre"].map((id) => ({ id, render: () => null }));

export const W5204: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5204}
      pista="quiet-courtyard.mp3"
      nivelMusica={0.85}
      subtitulos="caja"
      subY={440}
      fondoFijo={({ inicios }) => <Escenario inicios={inicios} voz={voz} />}
    />
  ) : null;
