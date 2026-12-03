import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, BarraEstado, Chancla, clamp, en, entrada, F, MamaMexicana, pesos, useSeg } from "../estilos";
import type { Gesto } from "../estilos/objetos";

// W50-05 · «Si la Bolsa fuera mamá mexicana (parte 1)» · Reel · ESTILO banco (app de inversión genérica, sin marca)
// · CIERRE serie (la Mamá se quita el delantal + «Parte 2: si el Interés fuera tu abuelita»).
// H33 (si X fuera mexicano) + H27 inversión + H22 serie. La gráfica ES la Mamá: su cabeza va en la punta de la línea.

export const EXTRA_W5005: Record<string, number> = { hook: 0.1, vendo: -0.05, tio: 0.25, subiste: -0.1, salo: 0.1, frijoles: 0.35, leccion: 0.3, parte2: 1.8 };

const SfxX: React.FC<{ s: string; en?: number; volumen?: number }> = ({ s, en: e = 0, volumen = 0.4 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(e * fps))} layout="none" durationInFrames={Math.round(2 * fps)}>
      <Audio src={staticFile(`sfx/extra/${s}.wav`)} volume={volumen} />
    </Sequence>
  );
};

// gráfica: 26 puntos de «historia» (fijos) y la punta, que es la Mamá
const HIST = [0.2, 0.5, 0.1, 0.9, 1.4, 0.8, 1.2, 1.9, 1.5, 2.2, 1.6, 1.1, 1.8, 2.4, 2.0, 2.6, 2.1, 1.5, 1.9, 2.5, 2.2, 1.8, 2.3, 1.9, 1.4, 1.0];
const CX0 = 110, CX1 = 790, CY0 = 900, CY1 = 1190;
const yDe = (v: number) => interpolate(v, [-4, 5], [CY1, CY0]);

// zigzag largo de la lección (ejemplo hipotético: sube y baja, con tendencia que no se promete)
const LARGO = Array.from({ length: 60 }, (_, i) => Math.sin(i * 0.9) * 1.6 + Math.sin(i * 0.31) * 1.2 + i * 0.07 - 2);

const App: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = (id: string, pre: string, def = 0) => {
    const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => x.t.replace(/[¡¿«]/g, "").toLowerCase().startsWith(pre.toLowerCase()));
    return en(inicios, id, p?.inicio ?? def);
  };
  const dur = (id: string) => voz.escenas.find((e) => e.id === id)!.segundos;
  const tMala = en(inicios, "mala", 0);
  const tVendo = en(inicios, "vendo", 0);
  const tChancla = w("tio", "ocurra", 0.7);
  const tPasa = w("pasa", "ya", 0.6);
  const tSubiste = en(inicios, "subiste", 0);
  const tSalo = w("salo", "salo", 1.3);
  const tVerme = w("frijoles", "verme", 0.7);
  const tFrijoles = w("frijoles", "frijoles", 4);
  const tLeccion = en(inicios, "leccion", 0);
  const tParte2 = en(inicios, "parte2", 0);
  const tFin = tParte2 + dur("parte2");

  // % del día (ejemplo de la escena)
  const pct = interpolate(t, [0, tMala, tMala + 1.2, tPasa, tPasa + 1.2, tSalo, tSalo + 0.5], [-1.4, -1.4, -3, -3, 4, 4, 3.6], clamp);
  const leccionK = interpolate(t, [tLeccion - 0.1, tLeccion + 0.5], [0, 1], clamp);
  const parte2K = interpolate(t, [tParte2, tParte2 + 0.5], [0, 1], clamp);
  const verde = pct >= 0;
  const color = verde ? "#16A34A" : "#DC2626";

  // sacudidas
  const golpes = [0.05, tChancla, tVerme + 0.25];
  const sac = golpes.reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 22 * sac;
  const dy = Math.cos(t * 77) * 14 * sac;

  // puntos de la gráfica del día
  const pasos = HIST.length + 1;
  const px = (i: number) => CX0 + (i / (pasos - 1)) * (CX1 - CX0);
  const ptsDia = [...HIST.map((v, i) => `${px(i)},${yDe(v - 1.5 + Math.sin(t * 2 + i) * 0.05)}`), `${px(pasos - 1)},${yDe(pct)}`].join(" ");
  const tip = { x: px(pasos - 1), y: yDe(pct) };
  // lección: zigzag largo que se dibuja
  const visibles = Math.max(2, Math.floor(interpolate(t, [tLeccion, tLeccion + dur("leccion") * 0.7], [2, LARGO.length], clamp)));
  const ptsLargo = LARGO.slice(0, visibles).map((v, i) => `${CX0 + (i / (LARGO.length - 1)) * (CX1 - CX0)},${interpolate(v, [-4.5, 3], [CY1, CY0 - 120])}`).join(" ");
  const tipL = { x: CX0 + ((visibles - 1) / (LARGO.length - 1)) * (CX1 - CX0), y: interpolate(LARGO[visibles - 1], [-4.5, 3], [CY1, CY0 - 120]) };

  // la Mamá
  const gesto: Gesto =
    t < tPasa ? (t < tMala ? "enojo" : t < tVendo ? "triste" : "enojo") : t < tSubiste ? "feliz" : t < tSalo - 1.0 ? "sorpresa" : t < en(inicios, "frijoles", 0) ? "coqueta" : t < tLeccion ? "enojo" : "feliz";
  const mamaHabla = ["hook", "mala", "tio", "pasa", "salo", "frijoles", "parte2"].some((id) => {
    const a = en(inicios, id, 0);
    return t >= a && t < a + dur(id) - 0.1;
  });
  const mama = leccionK > 0 && parte2K < 1 ? { x: tipL.x, y: tipL.y - 60, s: 0.5 } : parte2K > 0 ? { x: 540, y: 960, s: interpolate(parte2K, [0, 1], [0.5, 0.95]) } : { x: tip.x, y: tip.y - 95, s: 0.8 };
  const delantal = 1 - interpolate(t, [tParte2 + 1.4, tParte2 + 2.0], [0, 1], clamp);

  const valor = 10000 * (1 + pct / 100);
  const aperturas = t < tSubiste ? 10 : t < tVerme ? 11 : 12;

  // el dedo del hijo y la chancla que vuela al botón
  const dedo = interpolate(t, [tVendo, tVendo + 0.5, tChancla, tChancla + 0.3], [0, 1, 1, 0], clamp);
  const vuelo = interpolate(t, [tChancla - 0.35, tChancla], [0, 1], clamp);
  const chanclaEnBoton = t >= tChancla - 0.35 && t < tPasa + 0.5;
  const cbx = interpolate(vuelo, [0, 1], [tip.x, 760]);
  const cby = interpolate(vuelo, [0, 1], [tip.y, 1320]) - Math.sin(vuelo * Math.PI) * 260;
  // chanclazo a la pantalla
  const zas = interpolate(t, [tVerme - 0.1, tVerme + 0.25], [0, 1], clamp);
  const grieta = t >= tVerme + 0.25 && t < tLeccion;

  const notifHook = t < tMala - 0.1;
  const titulo = entrada(t, tMala, 0.35);
  const botones = 1 - leccionK;

  return (
    <div style={{ position: "absolute", inset: 0, background: "#F3F4F6", fontFamily: F.roboto, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 760, background: "linear-gradient(170deg, #1E3A8A, #111827)" }} />
        <BarraEstado color="#fff" top={180} bateria={23} />
        {/* título de la serie, en la barra de la app */}
        {!notifHook ? (
          <div style={{ position: "absolute", top: 240, left: 90, right: 120, textAlign: "center", scale: String(Math.min(1, titulo)) }}>
            <span style={{ display: "inline-block", background: "#FBBF24", color: "#111827", fontWeight: 900, fontSize: 31, padding: "6px 16px", borderRadius: 14, whiteSpace: "nowrap" }}>
              SI LA BOLSA FUERA MAMÁ MEXICANA · PARTE 1
            </span>
          </div>
        ) : null}
        <div style={{ position: "absolute", top: 330, left: 90, right: 120, color: "#fff" }}>
          <div style={{ fontSize: 36, opacity: 0.8 }}>Tu inversión (ejemplo)</div>
          <div style={{ fontSize: 120, fontWeight: 900, letterSpacing: -3, fontVariantNumeric: "tabular-nums", lineHeight: 1.05 }}>{pesos(valor, true)}</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
            <span style={{ background: verde ? "#DCFCE7" : "#FEE2E2", color, fontWeight: 900, fontSize: 44, padding: "4px 18px", borderRadius: 12 }}>
              {verde ? "+" : "−"}
              {Math.abs(pct).toFixed(1)} % HOY
            </span>
            <span style={{ fontSize: 32, opacity: 0.9 }}>👀 la abriste hoy: <b style={{ color: "#FBBF24", fontSize: 40 }}>{aperturas}</b> veces</span>
          </div>
        </div>
        {/* tarjeta de la gráfica */}
        <div style={{ position: "absolute", top: 640, left: 50, right: 50, height: 600, background: "#fff", borderRadius: 40, boxShadow: "0 12px 30px rgba(0,0,0,0.15)" }}>
          <div style={{ position: "absolute", top: 22, left: 40, fontSize: 32, color: "#6B7280", fontWeight: 700 }}>{leccionK > 0.5 ? "Varios años (ejemplo hipotético)" : "Hoy"}</div>
        </div>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={CX0} x2={CX1 + 60} y1={CY0 + i * ((CY1 - CY0) / 3)} y2={CY0 + i * ((CY1 - CY0) / 3)} stroke="#E5E7EB" strokeWidth={3} />
          ))}
          <g opacity={1 - leccionK}>
            <polyline points={ptsDia} fill="none" stroke={color} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
          </g>
          {leccionK > 0 ? <polyline points={ptsLargo} fill="none" stroke="#1D4ED8" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" opacity={leccionK * (1 - parte2K)} /> : null}
        </svg>
        {leccionK > 0 && parte2K < 1 ? (
          <div style={{ position: "absolute", top: 1180, left: 90, right: 120, textAlign: "center", opacity: leccionK * (1 - parte2K) }}>
            <span style={{ background: "#111827", color: "#FBBF24", fontWeight: 800, fontSize: 32, padding: "8px 18px", borderRadius: 12 }}>EJEMPLO HIPOTÉTICO · INVERTIR TIENE RIESGO</span>
          </div>
        ) : null}
        {/* botones */}
        {botones > 0 ? (
          <div style={{ position: "absolute", top: 1262, left: 90, right: 120, display: "flex", gap: 30, opacity: botones }}>
            <div style={{ flex: 1, height: 100, borderRadius: 50, border: "5px solid #1D4ED8", color: "#1D4ED8", fontWeight: 900, fontSize: 42, display: "flex", alignItems: "center", justifyContent: "center" }}>COMPRAR</div>
            <div
              style={{
                flex: 1,
                height: 100,
                borderRadius: 50,
                background: "#DC2626",
                color: "#fff",
                fontWeight: 900,
                fontSize: 42,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                scale: String(1 + dedo * 0.06 * Math.abs(Math.sin(t * 12))),
              }}
            >
              VENDER TODO
            </div>
          </div>
        ) : null}
        {/* parte 2 */}
        {parte2K > 0 ? (
          <div style={{ position: "absolute", top: 1250, left: 90, right: 120, display: "flex", justifyContent: "center", scale: String(Math.min(1, entrada(t, tParte2 + 0.9, 0.35))) }}>
            <div style={{ background: "#111827", color: "#fff", borderRadius: 22, padding: "14px 26px", textAlign: "center", fontWeight: 900, fontSize: 40, lineHeight: 1.15, border: "5px solid #FBBF24" }}>
              PARTE 2: SI EL INTERÉS
              <br />
              FUERA TU ABUELITA 👵
            </div>
          </div>
        ) : null}
        {/* la Mamá (la punta de la gráfica) */}
        <MamaMexicana x={mama.x} y={mama.y} escala={mama.s} gesto={gesto} habla={mamaHabla} chancla={t < tChancla - 0.35 || t > tPasa + 0.5} delantal={delantal} />
        {/* el dedo del hijo */}
        {dedo > 0 ? <div style={{ position: "absolute", left: 700, top: 1330 + (1 - dedo) * 500, fontSize: 150, rotate: "-10deg" }}>👆</div> : null}
        {chanclaEnBoton ? <Chancla x={cbx} y={cby} escala={0.7} rot={vuelo * 540 + (vuelo >= 1 ? 70 : 0)} /> : null}
        {t >= tSubiste && t < tSalo ? <Chispas en={tSubiste + 0.1} x={tip.x} y={tip.y - 120} color="#16A34A" n={28} /> : null}
      </div>
      {/* chanclazo a la cámara + grieta */}
      {zas > 0 && zas < 1 ? <Chancla x={interpolate(zas, [0, 1], [tip.x, 540])} y={interpolate(zas, [0, 1], [tip.y, 900])} escala={interpolate(zas, [0, 1], [0.5, 4])} rot={zas * 200} /> : null}
      {grieta ? (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          {[
            "M540 900 L420 760 L380 600 L300 520",
            "M540 900 L700 820 L820 700 L960 660",
            "M540 900 L600 1040 L560 1180 L640 1320",
            "M540 900 L380 980 L240 960 L120 1060",
            "M540 900 L520 700 L560 560",
          ].map((d, i) => (
            <path key={i} d={d} stroke="#fff" strokeWidth={8} fill="none" opacity={0.95} style={{ filter: "drop-shadow(0 0 3px rgba(0,0,0,0.8))" }} />
          ))}
          <circle cx={540} cy={900} r={30} fill="rgba(255,255,255,0.6)" />
        </svg>
      ) : null}
      {grieta && t > tFrijoles ? <div style={{ position: "absolute", left: 680, top: 980, fontSize: 120, scale: String(Math.min(1, entrada(t, tFrijoles, 0.3))) }}>🫘</div> : null}
      {/* notificación del gancho: la Mamá te escribe */}
      {notifHook ? (
        <div style={{ position: "absolute", top: 235, left: 50, right: 50, background: "rgba(255,255,255,0.98)", borderRadius: 34, padding: "22px 30px", boxShadow: "0 18px 50px rgba(0,0,0,0.35)", display: "flex", gap: 22, alignItems: "center" }}>
          <div style={{ width: 84, height: 84, borderRadius: 22, background: "#DC2626", color: "#fff", fontSize: 50, display: "flex", alignItems: "center", justifyContent: "center" }}>🩴</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 30, color: "#6B7280" }}>Mamá (la Bolsa) · ahora</div>
            <div style={{ fontSize: 46, color: "#111827", fontWeight: 900, lineHeight: 1.1 }}>¿¡OTRA VEZ ME ESTÁS VIENDO!?</div>
          </div>
        </div>
      ) : null}
      {t > tFin + 0.1 ? <Aviso y={1500} caja texto="Ejemplo hipotético · Invertir tiene riesgo · Contenido informativo, no es asesoramiento financiero." /> : null}
      {/* sonido */}
      <Sfx s="impacto" volumen={0.5} en={0.05} />
      <Sfx s="tick" volumen={0.3} en={tMala + 0.3} />
      <SfxX s="sirena" volumen={0.25} en={tVendo} />
      <Sfx s="swoosh" volumen={0.35} en={tChancla - 0.35} />
      <SfxX s="plano" volumen={0.5} en={tChancla} />
      <Sfx s="ding" volumen={0.35} en={tPasa + 0.6} />
      <SfxX s="trompetas" volumen={0.25} en={tSubiste + 0.1} />
      <SfxX s="rayon" volumen={0.35} en={tSalo + 0.1} />
      <Sfx s="swoosh" volumen={0.4} en={tVerme - 0.1} />
      <Sfx s="impacto" volumen={0.55} en={tVerme + 0.25} />
      <Sfx s="pop" volumen={0.35} en={tFrijoles} />
      <Sfx s="riser" volumen={0.25} en={tParte2 + 0.2} />
      <SfxX s="acorde" volumen={0.35} en={tParte2 + 0.9} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "mala", "vendo", "tio", "pasa", "subiste", "salo", "frijoles", "leccion", "parte2"].map((id) => ({
  id,
  estiloSub: id === "hook" ? "ninguno" : undefined,
  render: () => null,
}));

export const W5005: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5005}
      pista="long-day.mp3"
      nivelMusica={0.7}
      subtitulos="caja"
      subY={430}
      fondoFijo={({ inicios }) => <App inicios={inicios} voz={voz} />}
    />
  ) : null;
