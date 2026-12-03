import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, Personaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, clamp, Cochinito, en, entrada, EstiloRanking, FichaTier, FILAS_TIER, FRK, GEO_TIER, pesos, useSeg } from "../estilos";

// W50-03 · «Tier list: dónde guarda la lana el mexicano» · Reel · ESTILO ranking (nuevo, src/estilos/ranking.tsx)
// · CIERRE comentario (la ficha «TU LANA» se queda sin clasificar; el comentario fijado lo pone Decisiones)
// H35 (ranking que se discute) + H7 + H27 inversión. Personajes de serie: la Abuelita y el Primo Charly.

export const EXTRA_W5003: Record<string, number> = { hook: 0.15, colchon: 0.2, tanda: -0.1, a: -0.1, dato: 0.1, f: 0.15, primo: 0.35, viernes: 0.8, cta: 1.5 };

const FILAS = [...FILAS_TIER.slice(0, 4), { etiqueta: "F", color: "#7FBFFF" }];
const S = 0, A = 1, B = 2, C = 3, Fi = 4;

const SfxX: React.FC<{ s: string; en?: number; volumen?: number }> = ({ s, en: e = 0, volumen = 0.4 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(e * fps))} layout="none" durationInFrames={Math.round(2 * fps)}>
      <Audio src={staticFile(`sfx/extra/${s}.wav`)} volume={volumen} />
    </Sequence>
  );
};

/* ---------- dibujos de las fichas (caja 220 × 150) ---------- */
const Colchon: React.FC = () => (
  <svg viewBox="0 0 220 150" width={220} height={150}>
    <rect x={22} y={52} width={176} height={66} rx={22} fill="#BFDBFE" stroke="#1E3A8A" strokeWidth={5} />
    {[50, 82, 114, 146, 178].map((x) => (
      <line key={x} x1={x} y1={56} x2={x} y2={114} stroke="#93C5FD" strokeWidth={6} />
    ))}
    {[66, 110, 154].map((x) => (
      <circle key={x} cx={x} cy={85} r={5} fill="#1E3A8A" />
    ))}
    {/* el fajo que asoma */}
    <rect x={128} y={36} width={64} height={30} rx={5} fill="#86EFAC" stroke="#166534" strokeWidth={4} rotate={-10} transform="rotate(-10 160 50)" />
    <text x={160} y={57} fontSize={20} textAnchor="middle" fill="#166534" fontWeight={900} transform="rotate(-10 160 50)">$</text>
  </svg>
);

const CochinitoFicha: React.FC<{ roto: boolean }> = ({ roto }) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <Cochinito x={110} y={82} escala={0.33} gesto={roto ? "llora" : "feliz"} />
    {roto ? (
      <svg viewBox="0 0 220 150" width={220} height={150} style={{ position: "absolute", inset: 0 }}>
        <path d="M110 30 L98 60 L120 78 L102 104 L116 130" stroke="#111" strokeWidth={6} fill="none" strokeLinejoin="round" />
        {[40, 180, 60, 160].map((x, i) => (
          <circle key={i} cx={x} cy={126 - (i % 2) * 8} r={10} fill="#FBBF24" stroke="#92400E" strokeWidth={3} />
        ))}
      </svg>
    ) : null}
  </div>
);

const Tanda: React.FC<{ diez: boolean }> = ({ diez }) => (
  <svg viewBox="0 0 220 150" width={220} height={150}>
    <rect x={50} y={12} width={120} height={132} rx={10} fill="#FEF3C7" stroke="#92400E" strokeWidth={4} />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <text x={62} y={40 + i * 26} fontSize={20} fill="#111" fontWeight={800}>{i + 1}.</text>
        <rect x={86} y={30 + i * 26} width={46} height={8} rx={4} fill="#D6D3D1" />
        <path d={`M140 ${32 + i * 26} l7 7 l12 -14`} stroke="#16A34A" strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    ))}
    <text x={58} y={140} fontSize={20} fill={diez ? "#DC2626" : "#111"} fontWeight={900}>10.</text>
    <text x={140} y={140} fontSize={22}>{diez ? "😬" : "⏳"}</text>
  </svg>
);

const SubeInflacion: React.FC = () => (
  <svg viewBox="0 0 220 150" width={220} height={150}>
    <polyline points="30,120 70,100 100,108 140,70 190,40" fill="none" stroke="#16A34A" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M176 32 L196 36 L190 56" fill="none" stroke="#16A34A" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    <polyline points="30,126 80,118 130,112 190,104" fill="none" stroke="#F87171" strokeWidth={5} strokeDasharray="10 8" />
    <text x={110} y={146} fontSize={17} textAnchor="middle" fill="#B45309" fontWeight={800}>⚠️ con su riesgo</text>
  </svg>
);

const BilleteVuela: React.FC<{ t: number }> = ({ t }) => {
  const ala = Math.sin(t * 22) * 14;
  return (
    <svg viewBox="0 0 220 150" width={220} height={150}>
      <path d={`M70 70 Q40 ${44 - ala} 20 ${58 - ala} Q44 72 70 82 Z`} fill="#E5E7EB" stroke="#6B7280" strokeWidth={3} />
      <path d={`M150 70 Q180 ${44 - ala} 200 ${58 - ala} Q176 72 150 82 Z`} fill="#E5E7EB" stroke="#6B7280" strokeWidth={3} />
      <rect x={62} y={52} width={96} height={52} rx={6} fill="#86EFAC" stroke="#166534" strokeWidth={4} />
      <text x={110} y={88} fontSize={30} textAnchor="middle" fill="#166534" fontWeight={900}>$</text>
      <text x={110} y={136} fontSize={20} textAnchor="middle" fill="#6B7280" fontWeight={800}>«el viernes»</text>
    </svg>
  );
};

const TuLana: React.FC<{ t: number }> = ({ t }) => (
  <svg viewBox="0 0 220 150" width={220} height={150}>
    <rect x={56} y={50} width={108} height={58} rx={8} fill="#86EFAC" stroke="#166534" strokeWidth={4} rotate={0} />
    <text x={110} y={90} fontSize={34} textAnchor="middle" fill="#166534" fontWeight={900}>$</text>
    <text x={110} y={42 + Math.sin(t * 6) * 4} fontSize={36} textAnchor="middle" fill="#DC2626" fontWeight={900}>¿?</text>
  </svg>
);

/* ---------- personajes de serie ---------- */
const Abuelita: React.FC<{ x: number; y: number; esc: number; e: React.ComponentProps<typeof Personaje>["expresion"]; pose?: React.ComponentProps<typeof Personaje>["pose"]; mirar?: "izq" | "der" | "frente" }> = ({ x, y, esc, e, pose, mirar = "der" }) => {
  const caja = { left: x - 100 * esc, top: y - 260 * esc, width: 200 * esc, height: 260 * esc };
  return (
    <>
      <svg style={{ position: "absolute", ...caja, overflow: "visible" }} viewBox="0 0 200 260">
        <circle cx={100} cy={20} r={28} fill="#D1D5DB" stroke="#6B7280" strokeWidth={4} />
      </svg>
      <Personaje x={x} y={y} escala={esc} color="#C4B5FD" expresion={e} pose={pose} mirar={mirar} accesorio="gafas" semilla={4} />
      <svg style={{ position: "absolute", ...caja, overflow: "visible" }} viewBox="0 0 200 260">
        <path d="M36 158 Q100 136 164 158 L170 210 Q100 196 30 210 Z" fill="#7C3AED" opacity={0.85} />
      </svg>
    </>
  );
};

/** La polilla que muerde el fajo del colchón (escena del dato). */
const Polilla: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => {
  const ala = Math.abs(Math.sin(t * 26));
  return (
    <svg width={110} height={90} viewBox="-55 -45 110 90" style={{ position: "absolute", left: x - 55, top: y - 45, overflow: "visible" }}>
      <ellipse cx={-22} cy={-4} rx={30} ry={22 * (0.3 + ala * 0.7)} fill="#A8A29E" stroke="#57534E" strokeWidth={3} />
      <ellipse cx={22} cy={-4} rx={30} ry={22 * (0.3 + ala * 0.7)} fill="#A8A29E" stroke="#57534E" strokeWidth={3} />
      <ellipse cx={0} cy={2} rx={9} ry={20} fill="#57534E" />
      <circle cx={-4} cy={-14} r={3} fill="#fff" />
      <circle cx={4} cy={-14} r={3} fill="#fff" />
    </svg>
  );
};

const Fajo: React.FC<{ desde: number; muerde: number; hasta: number }> = ({ desde, muerde, hasta }) => {
  const t = useSeg();
  if (t < desde || t > hasta) return null;
  const k = entrada(t, desde, 0.3);
  const valor = interpolate(t, [muerde, muerde + 1.6], [10000, 9639], clamp);
  const mordidas = Math.floor(interpolate(t, [muerde, muerde + 1.6], [0, 4], clamp));
  const ang = t * 4;
  const px = 250 + Math.cos(ang) * 45;
  const py = 1260 + Math.sin(ang * 1.3) * 40;
  return (
    <div style={{ position: "absolute", left: 140, top: 1160, width: 800, height: 225, scale: String(Math.min(1, k)), background: "#FFFFFF", borderRadius: 28, boxShadow: "0 14px 30px rgba(0,0,0,0.45)", zIndex: 10 }}>
      <svg width={220} height={150} viewBox="0 0 220 150" style={{ position: "absolute", left: 20, top: 20 }}>
        {[0, 1, 2].map((i) => (
          <rect key={i} x={30} y={60 - i * 14} width={160} height={66} rx={8} fill="#86EFAC" stroke="#166534" strokeWidth={4} />
        ))}
        <text x={110} y={86} fontSize={34} textAnchor="middle" fill="#166534" fontWeight={900}>$</text>
        {Array.from({ length: mordidas }).map((_, i) => (
          <circle key={i} cx={186 - i * 18} cy={34 + (i % 2) * 10} r={14} fill="#FFFFFF" />
        ))}
      </svg>
      <div style={{ position: "absolute", left: 260, top: 26, fontFamily: FRK.lilita, fontSize: 40, color: "#6B7280" }}>Quietos un año:</div>
      <div style={{ position: "absolute", left: 260, top: 70, fontFamily: FRK.lilita, fontSize: 96, color: valor < 9999 ? "#DC2626" : "#111827", fontVariantNumeric: "tabular-nums" }}>{pesos(valor)}</div>
      <div style={{ position: "absolute", left: 24, right: 24, bottom: 14, textAlign: "center", fontFamily: FRK.rubik, fontWeight: 600, fontSize: 23, color: "#6B7280" }}>
        Ejemplo hipotético · inflación anual oct. 2026: 3.75 % (INEGI) · lo que compran
      </div>
      {t < muerde + 2.2 ? (
        <div style={{ position: "absolute", left: -140, top: -1160 }}>
          <Polilla x={px} y={py} t={t} />
        </div>
      ) : null}
    </div>
  );
};

const Titulo: React.FC = () => (
  <div style={{ position: "absolute", left: 90, right: 120, top: 10, textAlign: "center" }}>
    <span style={{ display: "inline-block", background: "#FF7F7F", color: "#1A1A1A", fontFamily: FRK.lilita, fontSize: 40, padding: "2px 22px", borderRadius: 12, rotate: "-2deg" }}>TIER LIST</span>
    <div style={{ fontFamily: FRK.lilita, fontSize: 52, lineHeight: 1.05, color: "#FFFFFF", marginTop: 10 }}>¿DÓNDE GUARDA LA LANA EL MEXICANO?</div>
  </div>
);

/* ---------- el vídeo ---------- */
const Tabla: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = (id: string, pre: string, def = 0) => {
    const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => x.t.replace(/[¡¿«]/g, "").toLowerCase().startsWith(pre.toLowerCase()));
    return en(inicios, id, p?.inicio ?? def);
  };
  const tColchonC = w("colchon", "C.", 2.5);
  const tRompe = w("cochinito", "rompe", 2.8);
  const tDiez = w("tanda", "diez", 4.5);
  const tPrimo = en(inicios, "primo", 0);
  const tCorre = en(inicios, "viernes", 2.2);
  const tSube = en(inicios, "viernes", 3.2);
  const tCta = en(inicios, "cta", 0);
  const tFin = tCta + voz.escenas.find((e) => e.id === "cta")!.segundos;

  const fichas: FichaTier[] = [
    { id: "colchon", nombre: "EL COLCHÓN", dibujo: () => <Colchon />, aparece: -1, cae: tColchonC + 0.1, fila: C, duda: [S, C], cambia: { aFila: S, en: tSube } },
    { id: "cochinito", nombre: "EL COCHINITO", dibujo: (s) => <CochinitoFicha roto={s >= tRompe} />, aparece: en(inicios, "cochinito", -0.1), cae: w("cochinito", "C,", 1.4) + 0.1, fila: C },
    { id: "tanda", nombre: "LA TANDA", dibujo: (s) => <Tanda diez={s >= tDiez} />, aparece: en(inicios, "tanda", -0.1), cae: w("tanda", "B.", 1.3) + 0.1, fila: B },
    { id: "a", nombre: "QUE PAGUE MÁS QUE LA INFLACIÓN", dibujo: () => <SubeInflacion />, aparece: en(inicios, "a", -0.1), cae: w("a", "A.", 2.6) + 0.1, fila: A, duda: [S, A] },
    { id: "f", nombre: "SE LO PRESTÉ A MI PRIMO", dibujo: (s) => <BilleteVuela t={s} />, aparece: en(inicios, "f", -0.1), tapadaHasta: tPrimo, cae: tPrimo + 1.35, fila: Fi },
    { id: "tulana", nombre: "TU LANA", dibujo: (s) => <TuLana t={s} />, aparece: tCta - 0.05, cae: 999, fila: null, sinSonido: true },
  ];

  // la Abuelita: enojada, luego de brazos cruzados (encoge), sorprendida con el dato y feliz cuando sube el colchón
  const abu =
    t < tColchonC
      ? { e: "enfadado" as const, pose: "brazos-arriba" as const }
      : t < en(inicios, "dato", 0)
        ? { e: "enfadado" as const, pose: "encoge" as const }
        : t < tSube - 0.6
          ? { e: "sorpresa" as const, pose: "quieto" as const }
          : { e: "feliz" as const, pose: "senala" as const };
  const primoK = entrada(t, tPrimo + 0.5, 0.35);
  const primoX = 880 + interpolate(t, [tCorre, tCorre + 0.9], [0, 520], clamp);
  const abuX = 190 + interpolate(t, [tSube - 0.9, tSube - 0.1], [0, 40], clamp);

  const shh = entrada(t, tSube - 0.1, 0.3);
  const preg = entrada(t, tCta + 1.4, 0.3);

  return (
    <EstiloRanking
      titulo={<Titulo />}
      filas={FILAS}
      fichas={fichas}
      zoom={{ fila: Fi, desde: en(inicios, "f", 0), hasta: tPrimo + 1.8, z: 1.1 }}
      encima={
        <>
          <Fajo desde={en(inicios, "dato", -0.1)} muerde={w("dato", "valen", 2.5)} hasta={en(inicios, "f", -0.15)} />
          {/* personajes, por delante de la tabla */}
          <Abuelita x={abuX} y={1600} esc={1.2} e={abu.e} pose={abu.pose} />
          {t > tPrimo && primoX < 1400 ? (
            <div style={{ position: "absolute", inset: 0, translate: `0px ${(1 - Math.min(1, primoK)) * 420}px` }}>
              <Personaje x={primoX} y={1600} escala={1.2} color="#22C55E" expresion="feliz" pose={t < tCorre ? "saluda" : "quieto"} mirar={t < tCorre ? "izq" : "der"} anda={t >= tCorre} accesorio="gorra" colorAccesorio="#1D4ED8" semilla={3} />
            </div>
          ) : null}
          {shh > 0 && t < tCta ? (
            <div style={{ position: "absolute", left: 250, top: 1190, fontSize: 90, scale: String(Math.min(1, shh)) }}>🤫</div>
          ) : null}
          {preg > 0 ? (
            <div style={{ position: "absolute", left: 670, top: 1215, width: 290, textAlign: "center", scale: String(Math.min(1.05, preg)), rotate: "4deg", zIndex: 20 }}>
              <span style={{ background: "#FFDF7F", color: "#1A1A1A", fontFamily: FRK.lilita, fontSize: 44, lineHeight: 1.15, padding: "6px 16px", borderRadius: 14, display: "inline-block" }}>¿S, A, B, C o F? 👇</span>
            </div>
          ) : null}
          {t > tFin + 0.1 ? <Aviso y={1440} caja texto="Ejemplo hipotético · Contenido informativo, no es asesoramiento financiero." /> : null}
          {/* efectos */}
          <Sfx s="impacto" volumen={0.45} en={0.05} />
          <Sfx s="impacto" volumen={0.35} en={tRompe} />
          <Chispas en={tRompe} x={GEO_TIER.x0 + GEO_TIER.anchoEtiqueta + 14 + 1 * (GEO_TIER.tam * GEO_TIER.escalaFila + 12) + (GEO_TIER.tam * GEO_TIER.escalaFila) / 2} y={GEO_TIER.top + C * GEO_TIER.altoFila + GEO_TIER.altoFila / 2} n={20} />
          <Sfx s="ding" volumen={0.3} en={tDiez} />
          <Sfx s="riser" volumen={0.3} en={en(inicios, "f", -0.4)} />
          <Sfx s="impacto" volumen={0.45} en={tPrimo} />
          <SfxX s="claxon" volumen={0.3} en={tCorre} />
          <SfxX s="rebobina" volumen={0.4} en={tSube - 0.45} />
          <Sfx s="pop" volumen={0.35} en={tCta + 1.4} />
        </>
      }
    />
  );
};

const ESCENAS: DefEscena[] = ["hook", "colchon", "cochinito", "tanda", "a", "dato", "f", "primo", "viernes", "cta"].map((id) => ({ id, render: () => null }));

export const W5003: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5003}
      pista="sunlight.mp3"
      nivelMusica={0.7}
      subtitulos="caja"
      subY={412}
      fondoFijo={({ inicios }) => <Tabla inicios={inicios} voz={voz} />}
    />
  ) : null;
