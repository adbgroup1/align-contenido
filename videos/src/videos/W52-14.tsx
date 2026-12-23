// W52-14 · EXPRÉS · «Esta canción se grabó en 1994… y esta semana volvió a cobrar» (H84 var. + H61, RADAR #1:
// cifra a escala con HUD que corre). Estilo documental 2D (PersonaPlana, formas planas), como W52-13 (DESPEGA).
// Ni un segundo de la canción ni su melodía; ni imagen, voz o portada de la artista: casete genérico sin título y
// silueta genérica «la Cantante» (micrófono y gorro). Cifras como estimaciones de prensa (Forbes/The Economist
// ≈2,5–3 M$/año; ≈100 M$ acumulados): se dice «deja», no «gana ella».
import React from "react";
import { Audio, interpolate, Sequence, staticFile } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, clamp, en, entrada, F, useSeg } from "../estilos";
import { DOC, PersonaPlana } from "../estilos/documental";

export const EXTRA_W5214: Record<string, number> = { sueldo: 0.2, wow: 0.5, leccion: 0.3, remate: 1.4 };

const SUELO = 1370;
const ROJO = "#EF4444";
const VERDE = "#4ADE80";
const PINO = "#166534";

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

/* ---------- Gorro navideño (genérico) ---------- */
const Gorro: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <svg width={160 * s} height={130 * s} viewBox="0 0 160 130" style={{ position: "absolute", left: x - 80 * s, top: y - 110 * s, rotate: `${rot}deg`, overflow: "visible" }}>
    <path d="M20 100 Q60 -10 140 30 L120 100 Z" fill={ROJO} stroke="#991B1B" strokeWidth={4} />
    <circle cx={142} cy={32} r={16} fill="white" />
    <rect x={8} y={92} width={130} height={30} rx={15} fill="white" />
  </svg>
);

/* ---------- Casete genérico (sin título ni portada) ---------- */
const Casete: React.FC<{ x: number; y: number; s?: number; rot?: number; t: number; gira?: boolean; lentes?: boolean; gorro?: boolean }> = ({ x, y, s = 1, rot = 0, t, gira = false, lentes = false, gorro = true }) => {
  const a = gira ? t * 200 : 0;
  return (
    <div style={{ position: "absolute", left: x - 150 * s, top: y - 95 * s, width: 300 * s, height: 190 * s, rotate: `${rot}deg` }}>
      <svg width={300 * s} height={190 * s} viewBox="0 0 300 190" style={{ overflow: "visible" }}>
        <rect x={0} y={0} width={300} height={190} rx={18} fill="#374151" stroke="#111827" strokeWidth={6} />
        <rect x={24} y={20} width={252} height={70} rx={8} fill={DOC.crema} />
        <rect x={40} y={36} width={150} height={10} rx={5} fill="#D1D5DB" />
        <rect x={40} y={58} width={100} height={10} rx={5} fill="#D1D5DB" />
        <rect x={70} y={104} width={160} height={56} rx={28} fill="#111827" />
        {[110, 190].map((cx) => (
          <g key={cx} transform={`rotate(${a} ${cx} 132)`}>
            <circle cx={cx} cy={132} r={22} fill="white" />
            {[0, 60, 120, 180, 240, 300].map((g) => (
              <rect key={g} x={cx - 3} y={114} width={6} height={10} fill="#111827" transform={`rotate(${g} ${cx} 132)`} />
            ))}
          </g>
        ))}
        {lentes ? (
          <g>
            <rect x={36} y={22} width={100} height={52} rx={20} fill="#0B1026" />
            <rect x={164} y={22} width={100} height={52} rx={20} fill="#0B1026" />
            <rect x={130} y={38} width={40} height={10} fill="#0B1026" />
            <path d="M52 34 L80 34" stroke="white" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
          </g>
        ) : null}
      </svg>
      {gorro ? <Gorro x={70 * s} y={14 * s} s={0.8 * s} rot={-18} /> : null}
    </div>
  );
};

/* ---------- Caja registradora ---------- */
const Registradora: React.FC<{ x: number; y: number; abre: number }> = ({ x, y, abre }) => (
  <svg width={300} height={260} viewBox="0 0 300 260" style={{ position: "absolute", left: x - 150, top: y - 260, overflow: "visible" }}>
    <rect x={40} y={20} width={220} height={120} rx={14} fill={DOC.ambar} stroke={DOC.ambarOsc} strokeWidth={6} />
    <rect x={70} y={40} width={160} height={50} rx={8} fill="#0B1026" />
    <text x={150} y={78} textAnchor="middle" fontFamily={F.anton} fontSize={38} fill={VERDE}>{abre > 0.5 ? "+ $" : "$ 0"}</text>
    <rect x={20} y={140} width={260} height={90} rx={12} fill={DOC.ambarOsc} />
    <rect x={20 + 0} y={200 + 40 * abre} width={260} height={40} rx={8} fill="#92400E" />
  </svg>
);

/* ---------- Árbol de Navidad ---------- */
const Arbol: React.FC<{ x: number; t: number; s?: number }> = ({ x, t, s = 1 }) => (
  <svg width={300 * s} height={460 * s} viewBox="0 0 300 460" style={{ position: "absolute", left: x - 150 * s, top: SUELO - 40 - 460 * s }}>
    <rect x={130} y={400} width={40} height={60} fill="#7C4A1E" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M150 ${30 + i * 110} L${40 - i * 10} ${180 + i * 110} L${260 + i * 10} ${180 + i * 110} Z`} fill={PINO} stroke="#14532D" strokeWidth={4} />
    ))}
    <path d="M150 0 L160 24 L186 24 L165 40 L173 66 L150 50 L127 66 L135 40 L114 24 L140 24 Z" fill={DOC.ambar} />
    {Array.from({ length: 12 }, (_, i) => {
      const on = Math.sin(t * 5 + i * 1.3) > 0;
      return <circle key={i} cx={90 + ((i * 53) % 130)} cy={120 + i * 24} r={9} fill={[ROJO, DOC.ambar, "#60A5FA", VERDE][i % 4]} opacity={on ? 1 : 0.35} />;
    })}
  </svg>
);

/* ---------- Hamaca ---------- */
const Hamaca: React.FC<{ x: number; t: number; casete?: boolean }> = ({ x, t, casete = true }) => {
  const vaiven = Math.sin(t * 2) * 6;
  return (
    <>
      <svg width={700} height={420} viewBox="0 0 700 420" style={{ position: "absolute", left: x - 350, top: SUELO - 460 }}>
        <rect x={20} y={40} width={20} height={380} rx={8} fill="#7C4A1E" />
        <rect x={660} y={40} width={20} height={380} rx={8} fill="#7C4A1E" />
        <path d={`M40 90 Q350 ${300 + vaiven} 660 90`} stroke={DOC.coral} strokeWidth={30} fill="none" />
        <path d={`M40 90 Q350 ${300 + vaiven} 660 90`} stroke={DOC.ambar} strokeWidth={8} strokeDasharray="20 18" fill="none" />
      </svg>
      {casete ? <Casete x={x} y={SUELO - 300 + vaiven * 0.5} s={0.9} rot={-8 + vaiven * 0.3} t={t} lentes /> : null}
    </>
  );
};

/* ---------- Chapa de diciembre ---------- */
const Chapa: React.FC<{ x: number; y: number; a: number; on: number; k: number }> = ({ x, y, a, on, k }) => {
  if (k <= 0.01) return null;
  const color = on > 0.5 ? DOC.ambar : "#475569";
  const brillo = on > 0.5 ? Math.max(0, 1 - (on - 0.5) * 4) : 0;
  return (
    <div style={{ position: "absolute", left: x - 38, top: y, width: 76, height: 44, borderRadius: 22, background: "#0B1220", border: `4px solid ${color}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.anton, fontSize: 24, color, scale: String(k * (1 + 0.25 * brillo)), boxShadow: on > 0.5 ? `0 0 14px ${color}` : "none" }}>
      {a}
    </div>
  );
};

const ANIOS = Array.from({ length: 33 }, (_, i) => 1994 + i);
const fmtM = (n: number) => `${Math.round(n)} M$`;

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = usaPalabra(voz, inicios);
  const ini = (id: string) => inicios[id].escena / 30;

  const tGrabo = w("hook", "grabó", 1.0);
  const tSemana = w("hook", "semana", 3.2);
  const tCobrar = w("hook", "cobrar", 4.2);
  const tProm = ini("promesa");
  const tExistir = w("promesa", "existir", 2.3);
  const tSuel = ini("sueldo");
  const tCero = w("sueldo", "cero", 2.4);
  const tCant = ini("cantante");
  const tDic = w("cantante", "diciembre", 4.5);
  const tWow = ini("wow");
  const tDos = w("wow", "dos", 1.2);
  const tCien = w("wow", "cien", 5.0);
  const tSalio = w("wow", "salió", 6.2);
  const tSola = w("wow", "sola", 8.0);
  const tLec = ini("leccion");
  const tActivo = w("leccion", "activo", 0.5);
  const tRem = ini("remate");
  const tJefe = w("remate", "jefe", 1.6);

  // ---- HUD ----
  type H = { linea: string; cifra: string; nota?: string; color: string };
  const acumulado = interpolate(t, [tCien - 1.2, tSalio + 0.2], [0, 100], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  const anioCant = Math.round(interpolate(t, [tDic - 0.3, tWow + 0.3], [1994, 1999], clamp));
  let hud: H;
  if (t < tCobrar - 0.1) hud = { linea: t < tSemana ? "GRABADA EN 1994" : "1994 → 2026", cifra: "COBRADO: $0", color: "#94A3B8" };
  else if (t < tProm) hud = { linea: "1994 → 2026", cifra: "¡COBRA!", color: VERDE };
  else if (t < tSuel) hud = { linea: "¿COBRAR…", cifra: "SIN TRABAJAR?", color: DOC.ambar };
  else if (t < tCant) hud = { linea: "SUELDO HOY", cifra: t < tCero - 0.1 ? "$ 480" : "$0", color: t < tCero - 0.1 ? "#94A3B8" : ROJO };
  else if (t < tWow) hud = { linea: "CADA DICIEMBRE", cifra: t < tDic - 0.3 ? "1994" : `${anioCant} …`, color: DOC.ambar };
  else if (t < tCien - 1.2) hud = { linea: "AL AÑO (SE ESTIMA)", cifra: "≈ 2,5–3 M$", nota: "estimaciones de prensa; no son cifras oficiales", color: VERDE };
  else if (t < tLec) hud = { linea: "DESDE 1994 (SE ESTIMA)", cifra: `≈ ${fmtM(acumulado)}`, nota: "estimaciones de prensa; no son cifras oficiales", color: VERDE };
  else if (t < tRem) hud = { linea: "ACTIVO", cifra: "= PAGA SIN TI", color: DOC.ambar };
  else hud = { linea: "PLAN B", cifra: "¿CANTAR?", color: DOC.coral };
  const cambios = [tCobrar - 0.1, tProm, tSuel, tCero - 0.1, tCant, tDic - 0.3, tWow, tCien - 1.2, tLec, tRem];
  const ultimo = cambios.filter((c) => t >= c).sort((a, b) => b - a)[0] ?? -9;
  const golpe = Math.exp(-(t - ultimo) * 8);
  const zoomHud = t >= tSola - 0.2 && t < tLec ? 1 + 0.12 * interpolate(t, [tSola - 0.2, tSola + 0.3], [0, 1], clamp) : 1;

  // ---- chapas de diciembres (progreso) ----
  const kChapas = t >= tDic - 0.4 && t < tLec ? entrada(t, tDic - 0.4, 0.3) : 0;
  const onChapa = (i: number) => {
    if (t < tDic - 0.3) return 0;
    if (t < tWow) return i < 6 ? interpolate(t, [tDic - 0.3 + i * 0.25, tDic + i * 0.25], [0, 1], clamp) : 0;
    // en el wow se encienden todas, al ritmo del HUD
    const fin = tSalio + 0.2;
    const ini0 = tCien - 1.2;
    const ti = i < 6 ? -1 : ini0 + ((i - 6) / 27) * (fin - ini0);
    return interpolate(t, [ti - 0.15, ti], [0, 1], clamp);
  };

  // ---- hook: cajón, casete, registradora ----
  const enHook = t < tProm;
  const sube = interpolate(t, [0.1, tGrabo + 0.6], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const abre = interpolate(t, [tCobrar - 0.15, tCobrar + 0.1], [0, 1], clamp);
  const billete = interpolate(t, [tCobrar - 0.1, tCobrar + 0.7], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  const polvo = interpolate(t, [0.2, 1.6], [0, 1], clamp);

  // ---- promesa: hamaca + árbol + sello ----
  const kHamaca = t >= tProm && t < tCant ? entrada(t, tProm, 0.35) : 0;
  const kSello = ventana(t, tExistir - 0.1, tSuel + 0.1, 0.25);

  // ---- sueldo: pantalla partida ----
  const enSueldo = t >= tSuel && t < tCant;
  const corte = interpolate(t, [tSuel, tSuel + 0.35], [1080, 540], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const sueldo = t < tCero - 0.1 ? 480 : interpolate(t, [tCero - 0.1, tCero + 0.3], [480, 0], clamp);

  // ---- cantante + wow ----
  const kCantante = ventana(t, tCant + 0.1, tDic + 0.2, 0.35);
  const cantX = interpolate(t, [tCant + 0.1, tDic + 0.2], [460, 720], clamp);
  const enWow = t >= tCant && t < tLec;
  const lluvia = t >= tCien - 1.2 && t < tLec;

  // ---- lección ----
  const kLec = t >= tLec && t < tRem ? entrada(t, tLec, 0.3) : 0;
  const kIgual = entrada(t, tActivo + 0.2, 0.3);

  // ---- remate ----
  const kRem = entrada(t, tRem, 0.25);
  const puerta = interpolate(t, [tJefe + 0.3, tJefe + 0.6], [0, 1], { ...clamp, easing: (x) => x * x });

  const sac = [tCobrar, tExistir, tCero, tSola, tJefe + 0.6].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 9 * sac;
  const dy = Math.cos(t * 77) * 7 * sac;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: DOC.noche }}>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        {/* fondo: noche de diciembre con nieve */}
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 55%, ${DOC.indigo} 0%, ${DOC.noche} 75%)` }} />
        {Array.from({ length: 40 }, (_, i) => {
          const y = (((i * 97) % 1300) + t * (30 + (i % 5) * 12)) % 1350;
          return <div key={i} style={{ position: "absolute", left: (i * 211) % 1080 + Math.sin(t + i) * 12, top: y, width: 8 + (i % 3) * 3, height: 8 + (i % 3) * 3, borderRadius: "50%", background: "white", opacity: 0.35 }} />;
        })}
        <div style={{ position: "absolute", left: 0, right: 0, top: SUELO - 40, bottom: 0, background: "linear-gradient(180deg,#5B3A1E,#3F2814)" }} />

        {/* ===== HOOK: cajón polvoriento → casete → registradora ===== */}
        {enHook ? (
          <>
            {/* cajón */}
            <svg width={520} height={260} viewBox="0 0 520 260" style={{ position: "absolute", left: 60, top: SUELO - 300 }}>
              <rect x={0} y={60} width={520} height={200} rx={10} fill="#7C4A1E" stroke="#3F2814" strokeWidth={6} />
              <rect x={20} y={0} width={480} height={80} rx={8} fill="#92400E" stroke="#3F2814" strokeWidth={6} />
              <rect x={190} y={120} width={140} height={70} rx={8} fill={DOC.crema} stroke="#3F2814" strokeWidth={4} />
              <text x={260} y={172} textAnchor="middle" fontFamily={F.anton} fontSize={50} fill="#3F2814">1994</text>
            </svg>
            {/* polvo */}
            {Array.from({ length: 10 }, (_, i) => (
              <div key={i} style={{ position: "absolute", left: 140 + i * 38, top: SUELO - 330 - polvo * (60 + (i % 4) * 30), width: 26, height: 26, borderRadius: "50%", background: "#CBD5E1", opacity: 0.5 * (1 - polvo) + 0.05 }} />
            ))}
            <Casete x={320} y={SUELO - 320 - 300 * sube} s={1.1} rot={-6 + Math.sin(t * 3) * 4} t={t} gira={t > tGrabo} />
            <Registradora x={820} y={SUELO - 40} abre={abre} />
            {billete > 0 ? (
              <div style={{ position: "absolute", left: 760 - 40 * billete, top: SUELO - 120 - 380 * billete, width: 190, height: 90, borderRadius: 8, background: `linear-gradient(180deg, ${VERDE}, #15803D)`, border: "4px solid #0B3B1E", rotate: `${-20 + 30 * billete}deg`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.anton, fontSize: 54, color: "#0B3B1E", opacity: interpolate(t, [tProm - 0.2, tProm], [1, 0], clamp) }}>$</div>
            ) : null}
            {abre > 0.5 ? (
              <div style={{ position: "absolute", left: 640, top: 760 - 30 * entrada(t, tCobrar, 0.3), fontFamily: F.anton, fontSize: 90, color: DOC.ambar, rotate: "8deg", textShadow: "0 5px 0 #0B1026", scale: String(entrada(t, tCobrar, 0.2)) }}>¡CLING!</div>
            ) : null}
          </>
        ) : null}

        {/* ===== PROMESA: casete en la hamaca junto al árbol ===== */}
        {kHamaca > 0 && !enSueldo ? (
          <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kHamaca) }}>
            <Arbol x={170} t={t} s={0.9} />
            <Hamaca x={640} t={t} />
            {kSello > 0 ? (
              <div style={{ position: "absolute", left: 420, top: 760, rotate: "-10deg", scale: String(1.8 - 0.8 * kSello), opacity: Math.min(1, kSello), fontFamily: F.anton, fontSize: 76, color: ROJO, border: `8px solid ${ROJO}`, borderRadius: 16, padding: "0 20px", background: "rgba(255,255,255,0.92)" }}>SIN HORARIO</div>
            ) : null}
          </div>
        ) : null}

        {/* ===== SUELDO: pantalla partida ===== */}
        {enSueldo ? (
          <>
            {/* derecha: el casete sigue en la hamaca */}
            <div style={{ position: "absolute", left: corte, top: 0, width: Math.max(540, 1080 - corte), height: 1920, overflow: "hidden", background: "#1E2A78" }}>
              <div style={{ position: "absolute", left: -270, top: 0, width: 1080, height: 1920, transform: "scale(0.72)", transformOrigin: "540px 1370px" }}>
                <Hamaca x={540} t={t} />
              </div>
              <div style={{ position: "absolute", left: 0, right: 0, top: SUELO - 40, bottom: 0, background: "#3F2814" }} />
            </div>
            {/* izquierda: oficina */}
            <div style={{ position: "absolute", left: 0, top: 0, width: corte, height: 1920, overflow: "hidden", background: "#334155" }}>
              <div style={{ position: "absolute", left: 0, right: 0, top: SUELO - 40, bottom: 0, background: "#1F2937" }} />
              <div style={{ position: "absolute", left: 40, top: 760, width: 180, height: 140, background: "#94A3B8", border: "6px solid #0F172A" }} />
              <PersonaPlana x={270} y={SUELO - 40} escala={1.05} cuerpo="#E5E7EB" cuerpo2="#CBD5E1" ojos={t < tCero ? "abajo" : "cerrados"} boca="preocupado" brazoDer={55} brazoIzq={25} semilla={5}>
                <g>
                  <rect x={-24} y={-10} width={48} height={52} rx={8} fill="white" stroke="#475569" strokeWidth={4} />
                  <path d="M24 4 Q40 16 24 30" stroke="#475569" strokeWidth={5} fill="none" />
                </g>
              </PersonaPlana>
              {/* gafete */}
              <div style={{ position: "absolute", left: 300, top: SUELO - 40 - 170, width: 44, height: 56, borderRadius: 6, background: "#60A5FA", border: "3px solid #1E3A8A" }} />
              {/* recibo */}
              <div style={{ position: "absolute", left: 60, top: 1020, width: 170, height: 230, background: "white", borderRadius: 6, rotate: "-6deg", padding: 14, fontFamily: F.anton, fontSize: 30, color: "#0B1026", lineHeight: 1.2 }}>
                RECIBO<br />
                <span style={{ fontSize: 22, color: "#475569" }}>DÍA FALTADO</span>
                <div style={{ fontSize: 54, color: sueldo < 1 ? ROJO : "#0B1026", marginTop: 16 }}>${Math.round(sueldo)}</div>
              </div>
            </div>
            <div style={{ position: "absolute", left: corte - 5, top: 0, width: 10, height: 1920, background: "white" }} />
          </>
        ) : null}

        {/* ===== CANTANTE + WOW: calendario de diciembres, HUD que corre ===== */}
        {enWow ? (
          <div style={{ position: "absolute", inset: 0, opacity: entrada(t, tCant, 0.3) }}>
            <Arbol x={150} t={t} s={0.8} />
            {t >= tDic + 0.2 ? <div style={{ opacity: entrada(t, tDic + 0.2, 0.3) }}><Hamaca x={640} t={t} /></div> : null}
            {kCantante > 0 ? (
              <div style={{ opacity: Math.min(1, kCantante) }}>
                <PersonaPlana x={cantX} y={SUELO - 40} escala={1.0} cuerpo="#111827" cuerpo2="#0B0F1A" piel="#111827" ojos="cerrados" boca="plana" brazoDer={70} brazoIzq={-10} semilla={7}>
                  <g>
                    <rect x={-8} y={-10} width={16} height={70} rx={6} fill="#9CA3AF" />
                    <circle cx={0} cy={-22} r={22} fill="#6B7280" />
                  </g>
                </PersonaPlana>
                <Gorro x={cantX + 10} y={SUELO - 40 - 380} s={1.0} rot={-12} />
                <div style={{ position: "absolute", left: cantX - 130, top: SUELO - 40 - 520, width: 260, textAlign: "center", fontFamily: F.anton, fontSize: 40, color: "white", background: "rgba(11,16,38,0.8)", borderRadius: 12 }}>«LA CANTANTE»</div>
              </div>
            ) : null}
            {lluvia
              ? Array.from({ length: 18 }, (_, i) => {
                  const t0 = tCien - 1.2 + (i % 12) * 0.2;
                  if (t < t0) return null;
                  const y = 720 + ((t - t0) * 420) % 640;
                  return <div key={i} style={{ position: "absolute", left: 60 + ((i * 131) % 900), top: y, width: 80, height: 38, borderRadius: 4, background: `linear-gradient(180deg, ${VERDE}, #15803D)`, border: "2px solid #0B3B1E", rotate: `${Math.sin(t * 4 + i) * 25}deg` }} />;
                })
              : null}
            {t >= tDos - 0.2 ? (
              <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", scale: String(entrada(t, tDos - 0.2, 0.3)) }}>
                <span style={{ display: "inline-block", background: "white", color: "#0B1026", fontFamily: F.anton, fontSize: 64, padding: "4px 26px", borderRadius: 20, border: `6px solid ${VERDE}`, rotate: "-2deg" }}>CADA DICIEMBRE, SIN MOVERSE</span>
              </div>
            ) : null}
            {t >= tSola - 0.2 ? (
              <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", scale: String(entrada(t, tSola - 0.2, 0.25)) }}>
                <span style={{ display: "inline-block", background: DOC.ambar, color: "#0B1026", fontFamily: F.anton, fontSize: 70, padding: "4px 28px", borderRadius: 20, border: "6px solid #0B1026", rotate: "3deg" }}>GRABADA 1 SOLA VEZ</span>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* ===== LECCIÓN ===== */}
        {kLec > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kLec) }}>
            <Hamaca x={540} t={t} />
            <div style={{ position: "absolute", left: 90, right: 120, top: 640, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
              <div style={{ fontFamily: F.anton, fontSize: 130, color: DOC.ambar, textShadow: "0 8px 0 #0B1026", scale: String(entrada(t, tActivo - 0.1, 0.3)) }}>ACTIVO</div>
              <div style={{ opacity: kIgual, background: "white", color: "#0B1026", fontFamily: F.anton, fontSize: 62, padding: "6px 28px", borderRadius: 20, border: `6px solid ${VERDE}` }}>SE HACE 1 VEZ · PAGA SIN TI</div>
            </div>
          </div>
        ) : null}

        {/* ===== REMATE: el oficinista canta, el jefe cierra la puerta ===== */}
        {kRem > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kRem), background: "#334155" }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: SUELO - 40, bottom: 0, background: "#1F2937" }} />
            {/* puerta del jefe */}
            <div style={{ position: "absolute", left: 640, top: 640, width: 300, height: 690, background: "#0F172A" }} />
            <PersonaPlana x={790} y={SUELO - 40} escala={0.95} cuerpo={DOC.coral} cuerpo2={DOC.coralOsc} bigote ojos="sorpresa" boca="plana" semilla={9} />
            <div style={{ position: "absolute", left: 640, top: 640, width: 300, height: 690, transformOrigin: "100% 50%", transform: `perspective(1200px) rotateY(${-80 * (1 - puerta)}deg)`, background: "linear-gradient(90deg,#92400E,#7C4A1E)", border: "6px solid #3F2814" }}>
              <div style={{ position: "absolute", left: 30, top: 330, width: 26, height: 26, borderRadius: "50%", background: DOC.ambar }} />
              <div style={{ position: "absolute", left: 50, top: 80, width: 200, height: 60, background: DOC.crema, borderRadius: 6, fontFamily: F.anton, fontSize: 40, textAlign: "center", lineHeight: "60px", color: "#0B1026" }}>JEFE</div>
            </div>
            <PersonaPlana x={330} y={SUELO - 40} escala={1.1} cuerpo="#E5E7EB" cuerpo2="#CBD5E1" ojos="cerrados" boca="o" brazoDer={110} brazoIzq={-40} rot={Math.sin(t * 6) * 4} semilla={5} />
            <Gorro x={340} y={SUELO - 40 - 430} s={1.1} rot={-14 + Math.sin(t * 6) * 6} />
            {Array.from({ length: 6 }, (_, i) => {
              const t0 = tRem + 0.2 + i * 0.35;
              if (t < t0) return null;
              const p = (t - t0) % 2.1;
              return <div key={i} style={{ position: "absolute", left: 420 + p * 120 + Math.sin(p * 9 + i) * 30, top: 860 - p * 160, fontFamily: F.anton, fontSize: 70, color: [DOC.ambar, DOC.coral, "#60A5FA"][i % 3], rotate: `${Math.sin(p * 7) * 30}deg`, opacity: 1 - p / 2.1 }}>{i % 2 ? "♪" : "♫"}</div>;
            })}
            {puerta > 0.95 ? (
              <div style={{ position: "absolute", left: 600, top: 930, fontFamily: F.anton, fontSize: 110, color: "white", rotate: "-8deg", textShadow: "0 6px 0 #0B1026", scale: String(entrada(t, tJefe + 0.6, 0.15)) }}>¡PAM!</div>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* ===== HUD ===== */}
      <div style={{ position: "absolute", top: 225, left: 90, right: 120, height: 230, scale: String(zoomHud) }}>
        <div style={{ position: "absolute", inset: 0, background: "#0B1220", border: `7px solid ${hud.color}`, borderRadius: 30, scale: String(1 + 0.05 * golpe), boxShadow: `0 0 ${18 + 36 * golpe}px ${hud.color}88, 0 14px 30px rgba(0,0,0,0.4)` }}>
          <div style={{ position: "absolute", left: 26, right: 26, top: 14, fontFamily: F.anton, fontSize: hud.linea.length > 20 ? 48 : 58, color: hud.color, lineHeight: 1.05, textAlign: "center" }}>{hud.linea}</div>
          <div style={{ position: "absolute", left: 20, right: 20, top: 84, fontFamily: F.inter, fontWeight: 900, fontSize: hud.cifra.length > 12 ? 80 : 104, color: "#F8FAFC", lineHeight: 1.1, textAlign: "center", fontVariantNumeric: "tabular-nums" }}>{hud.cifra}</div>
        </div>
      </div>
      {hud.nota ? (
        <div style={{ position: "absolute", top: 470, left: 90, right: 120, textAlign: "center", fontFamily: F.inter, fontWeight: 700, fontSize: 28, color: "rgba(248,250,252,0.92)" }}>
          <span style={{ background: "rgba(11,16,38,0.8)", padding: "4px 14px", borderRadius: 10 }}>{hud.nota}</span>
        </div>
      ) : null}

      {/* chapas de diciembres 1994 → 2026 (progreso) */}
      {kChapas > 0
        ? ANIOS.map((a, i) => (
            <Chapa key={a} x={145 + (i % 11) * 82} y={525 + Math.floor(i / 11) * 54 + (hud.nota ? 0 : 0)} a={a} on={onChapa(i)} k={kChapas} />
          ))
        : null}

      {t >= tLec + 0.2 && t < tRem ? <Aviso y={1262} caja texto="Cifras estimadas por la prensa. Contenido informativo, no es asesoramiento financiero." /> : null}
      {t >= tRem ? <Aviso y={1262} caja texto="Contenido informativo, no es asesoramiento financiero." /> : null}

      {/* efectos */}
      <Sfx s="whoosh" volumen={0.3} en={0.05} />
      <SfxArchivo src="sfx/papel.mp3" en={0.3} volumen={0.3} />
      <Sfx s="pop" volumen={0.35} en={tGrabo} />
      <SfxArchivo src="sfx/caja-registradora.mp3" en={tCobrar - 0.2} volumen={0.4} />
      <Chispas en={tCobrar} x={760} y={900} color={VERDE} n={18} />
      <Sfx s="swoosh" volumen={0.35} en={tProm} />
      <SfxArchivo src="sfx/sello.mp3" en={tExistir - 0.05} volumen={0.5} />
      <Sfx s="impacto" volumen={0.4} en={tExistir} />
      <Sfx s="whoosh" volumen={0.3} en={tSuel} />
      <SfxArchivo src="sfx/resta.mp3" en={tCero - 0.1} volumen={0.45} />
      <Sfx s="swoosh" volumen={0.3} en={tCant} />
      <Sfx s="pop" volumen={0.35} en={tCant + 0.1} />
      {Array.from({ length: 6 }, (_, i) => (
        <Sfx key={i} s="tick" volumen={0.3} en={tDic - 0.2 + i * 0.25} />
      ))}
      <Sfx s="riser" volumen={0.3} en={tCien - 2.0} />
      {Array.from({ length: 9 }, (_, i) => (
        <SfxArchivo key={i} src="sfx/caja-registradora.mp3" en={tCien - 1.2 + i * 0.28} volumen={0.18} />
      ))}
      <Chispas en={tSalio} x={540} y={340} color={DOC.ambar} n={24} />
      <Sfx s="impacto" volumen={0.5} en={tSola} />
      <Sfx s="ding" volumen={0.4} en={tActivo} />
      <Sfx s="click" volumen={0.4} en={tRem} />
      <Sfx s="impacto" volumen={0.55} en={tJefe + 0.6} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "promesa", "sueldo", "cantante", "wow", "leccion", "remate"].map((id) => ({ id, render: () => null }));

export const W5214: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5214}
      pista="sunlight.mp3"
      nivelMusica={0.85}
      subtitulos="caja"
      subY={440}
      fondoFijo={({ inicios }) => <Escenario inicios={inicios} voz={voz} />}
    />
  ) : null;
