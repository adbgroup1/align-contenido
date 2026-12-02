import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { COLORS } from "../brand";
import { DefEscena, Escena, Expresion, Montaje, Personaje, Pose, PropsVoz, Sfx, SUELO_Y, useSpring } from "../kit";
import { Aviso, CirculoMano, clamp, Cochinito, F, FT, GIS, Manuscrito, Pizarron, Trazo, useSeg } from "../estilos";
import { Buho, Mazo, Sala } from "./W49-04";

// W50-01 · «Tribunal de los Gastos · Caso 3: Memo contra Diciembre» · Reel · ESCALAR juicio (W49-04, escala.json):
// misma sala, misma Fiscal Búho, mismo mazo, misma pista (lay-back). Estilo libreta, variante pizarrón de gis: la
// Fiscal apunta cada «una vez al año» con una rayita y su dibujo. Juez: el Cochinito con peluca.
// H30 (juicio en serie) + H25 (línea citable «una vez al año… siete veces») + H26 (sin CTA). CIERRE remate.
// Dato: cena de Nochebuena en casa 2025 ≈ $17,100 para 15 personas (ANPEC) → ≈ $1,140 por persona.

export const EXTRA_W5001: Record<string, number> = { hook: 0.3, posada: 0.2, rosca: 0.6, siete: 0.6, dato: 0.6, sentencia: 2.4 };

/** Efectos propios de sfx/extra (rayón de gis, bombo). */
const SfxX: React.FC<{ s: string; volumen?: number; en?: number }> = ({ s, volumen = 0.4, en: enS = 0 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(enS * fps))} layout="none" durationInFrames={Math.round(1.5 * fps)}>
      <Audio src={staticFile(`sfx/extra/${s}.wav`)} volume={volumen} />
    </Sequence>
  );
};

/* ---------- el pavo de Memo (suda, se encoge de vergüenza, acaba en los huesos) ---------- */
const Pavo: React.FC<{ x: number; y: number; escala?: number; sudor?: boolean; verguenza?: number; huesos?: boolean }> = ({ x, y, escala = 1, sudor = false, verguenza = 0, huesos = false }) => {
  const t = useSeg();
  const e = escala * (1 - 0.38 * verguenza);
  return (
    <svg width={260 * e} height={200 * e} viewBox="-130 -100 260 200" style={{ position: "absolute", left: x - 130 * e, top: y - 100 * e, overflow: "visible" }}>
      {huesos ? (
        <g stroke="#FFF7E0" strokeWidth={10} strokeLinecap="round" fill="none">
          <ellipse cx={0} cy={44} rx={128} ry={36} fill="#475569" stroke="#1E293B" strokeWidth={6} />
          <path d="M-70 20 Q0 -60 70 20" />
          {[-45, -15, 15, 45].map((dx) => (
            <path key={dx} d={`M${dx} ${-22 + Math.abs(dx) * 0.4} Q${dx * 1.1} 20 ${dx * 0.9} 50`} />
          ))}
          <path d="M-60 -30 L-100 -70 M60 -30 L100 -70" />
          <circle cx={-104} cy={-76} r={10} fill="#F5F0E1" />
          <circle cx={104} cy={-76} r={10} fill="#F5F0E1" />
        </g>
      ) : (
        <>
          {/* muslos con su papelito */}
          <path d="M-70 -20 L-108 -66" stroke="#92400E" strokeWidth={34} strokeLinecap="round" />
          <path d="M70 -20 L108 -66" stroke="#92400E" strokeWidth={34} strokeLinecap="round" />
          <path d="M-116 -76 l-14 -12 m14 12 l-2 -18 m2 18 l12 -10" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
          <path d="M116 -76 l14 -12 m-14 12 l2 -18 m-2 18 l-12 -10" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
          <ellipse cx={0} cy={10} rx={110} ry={78} fill="#B45309" stroke="#5B2A06" strokeWidth={6} />
          <ellipse cx={-30} cy={-18} rx={50} ry={22} fill="#F59E0B" opacity={0.45} />
          {/* carita */}
          <circle cx={-22} cy={12} r={7} fill="#1F1306" />
          <circle cx={22} cy={12} r={7} fill="#1F1306" />
          <path d={verguenza > 0.2 ? "M-14 40 Q0 30 14 40" : "M-14 34 Q0 44 14 34"} stroke="#1F1306" strokeWidth={5} fill="none" strokeLinecap="round" />
          {verguenza > 0.1 ? (
            <>
              <ellipse cx={-44} cy={30} rx={16} ry={9} fill="#EF4444" opacity={0.6 * Math.min(1, verguenza * 2)} />
              <ellipse cx={44} cy={30} rx={16} ry={9} fill="#EF4444" opacity={0.6 * Math.min(1, verguenza * 2)} />
            </>
          ) : null}
          {sudor
            ? [0, 1].map((k) => {
                const p = (t * 1.4 + k * 0.5) % 1;
                return <path key={k} d={`M${70 + k * 16} ${-30 + p * 60} q-8 13 0 20 q8 -7 0 -20 Z`} fill="#BFDBFE" opacity={1 - p} />;
              })
            : null}
        </>
      )}
    </svg>
  );
};

/* ---------- Memo: godín con gorro y suéter navideño, abrazando el pavo ---------- */
const Memo: React.FC<{ x?: number; expresion?: Expresion; pose?: Pose; sudor?: boolean; verguenza?: number; huesos?: boolean; salto?: number; pavo?: boolean }> = ({
  x = 250,
  expresion = "preocupado",
  pose = "abraza",
  sudor = false,
  verguenza = 0,
  huesos = false,
  salto,
  pavo = true,
}) => {
  const t = useSeg();
  const e = 1.4;
  const caja = { left: x - 100 * e, top: SUELO_Y - 260 * e, width: 200 * e, height: 260 * e };
  return (
    <>
      <Personaje x={x} y={SUELO_Y} escala={e} color="#14B8A6" expresion={expresion} pose={pose} mirar="der" accesorio="santa" salto={salto} semilla={2} />
      <svg style={{ position: "absolute", ...caja, overflow: "visible" }} viewBox="0 0 200 260">
        {/* suéter navideño */}
        <path d="M40 156 Q100 140 160 156 L164 222 Q100 234 36 222 Z" fill="#DC2626" stroke={COLORS.navy} strokeWidth={4} strokeLinejoin="round" />
        <path d="M40 176 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8" stroke="#fff" strokeWidth={4} fill="none" />
        <path d="M100 186 L88 210 L112 210 Z" fill="#16A34A" />
        <circle cx={100} cy={184} r={3} fill={COLORS.gold} />
        {sudor
          ? [0, 1].map((k) => {
              const p = (t * 1.2 + k * 0.5) % 1;
              return <path key={k} d={`M${146 + k * 14} ${54 + p * 60} q-7 12 0 18 q7 -6 0 -18 Z`} fill="#BFDBFE" opacity={1 - p} />;
            })
          : null}
      </svg>
      {pavo ? <Pavo x={x + 6} y={SUELO_Y - 150} escala={0.82} sudor={sudor} verguenza={verguenza} huesos={huesos} /> : null}
    </>
  );
};

/* ---------- el juez: el Cochinito con peluca, detrás del estrado ---------- */
const Juez: React.FC<{ gesto?: React.ComponentProps<typeof Cochinito>["gesto"]; tamal?: number }> = ({ gesto = "neutral", tamal }) => {
  const t = useSeg();
  const e = 0.6;
  const cx = 540;
  const cy = 600;
  const baja = tamal === undefined ? 0 : interpolate(t, [tamal, tamal + 0.5], [0, 170], clamp);
  return (
    <>
      {/* peluca detrás */}
      <svg width={420 * e} height={360 * e} viewBox="0 0 420 360" style={{ position: "absolute", left: cx - 210 * e, top: cy - 180 * e, overflow: "visible" }}>
        {[
          [40, 150], [30, 200], [36, 250], [60, 100], [100, 60], [150, 36], [210, 28], [270, 36], [320, 60], [360, 100], [390, 150], [384, 200], [390, 250],
        ].map(([px, py], i) => (
          <circle key={i} cx={px} cy={py} r={34} fill="#F8FAFC" stroke="#111" strokeWidth={6} />
        ))}
      </svg>
      <Cochinito x={cx} y={cy} escala={e} gesto={gesto} />
      {tamal !== undefined ? (
        <svg width={140} height={80} viewBox="-70 -40 140 80" style={{ position: "absolute", left: 660 - 70, top: 640 - 40 + baja, overflow: "visible", rotate: "-20deg" }}>
          <path d="M-62 0 Q-30 -34 40 -20 L66 0 L40 20 Q-30 34 -62 0 Z" fill="#D9C27A" stroke="#5B4A12" strokeWidth={5} />
          <ellipse cx={0} cy={0} rx={34} ry={14} fill="#FDE68A" />
        </svg>
      ) : null}
      {/* frente del estrado (tapa al juez y al tamal escondido) */}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect x={190} y={700} width={700} height={330} rx={16} fill="#6B3E24" stroke="#3A2214" strokeWidth={6} />
        <rect x={170} y={680} width={740} height={40} rx={12} fill={COLORS.chocoLight} stroke="#3A2214" strokeWidth={6} />
        {[0, 1, 2].map((k) => (
          <rect key={k} x={230 + k * 220} y={750} width={180} height={240} rx={10} fill="none" stroke="#3A2214" strokeOpacity={0.5} strokeWidth={5} />
        ))}
        <path d="M540 800 L560 820 L540 840 L520 820 Z" fill={COLORS.gold} opacity={0.7} />
      </svg>
    </>
  );
};

type PropsMemo = React.ComponentProps<typeof Memo>;
const SalaCompleta: React.FC<{ memo?: PropsMemo; buho?: { expresion?: Expresion; pose?: Pose }; juez?: React.ComponentProps<typeof Juez> }> = ({ memo = {}, buho = {}, juez = {} }) => (
  <>
    <Sala />
    <Juez {...juez} />
    <Memo {...memo} />
    <Buho x={840} escala={1.3} mirar="izq" expresion={buho.expresion ?? "pensativo"} pose={buho.pose ?? "quieto"} />
  </>
);

/* ---------- el pizarrón de las pruebas: 7 rayitas, cada una con su dibujito ---------- */
const XR = (i: number) => 110 + i * 112;
const DIBUJOS: ((x: number) => string[])[] = [
  // 0 posada: piñata de estrella
  (x) => [
    Array.from({ length: 10 }, (_, k) => {
      const a = (k * Math.PI) / 5 - Math.PI / 2;
      const r = k % 2 ? 16 : 38;
      return `${k ? "L" : "M"}${x + Math.cos(a) * r} ${470 + Math.sin(a) * r}`;
    }).join(" ") + " Z",
  ],
  // 1 intercambio: regalo
  (x) => [`M${x - 32} 450 h64 v50 h-64 Z`, `M${x} 450 v50 M${x - 32} 470 h64`, `M${x} 450 q-22 -26 -26 -6 q4 10 26 6 q22 -26 26 -6 q-4 10 -26 6`],
  // 2 Nochebuena: pavo
  (x) => [`M${x - 38} 480 q38 -50 76 0 q-38 30 -76 0 Z`, `M${x - 26} 462 l-16 -22 M${x + 26} 462 l16 -22`],
  // 3 recalentado: tupper con vapor
  (x) => [`M${x - 36} 470 h72 l-6 34 h-60 Z`, `M${x - 40} 466 h80`, `M${x - 12} 456 q-8 -12 0 -24 q8 -12 0 -24 M${x + 12} 456 q-8 -12 0 -24`],
  // 4 Año Nuevo: cohete
  (x) => [`M${x} 500 v-60 M${x} 440 l-26 -10 M${x} 440 l26 -10 M${x} 440 l-12 -26 M${x} 440 l12 -26 M${x} 440 l0 -30`],
  // 5 uvas: racimo
  (x) => [
    ...[
      [-16, 448], [16, 448], [0, 448], [-8, 470], [8, 470], [0, 492],
    ].map(([dx, cy]) => `M${x + dx + 11} ${cy} a11 11 0 1 0 -22 0 a11 11 0 1 0 22 0`),
    `M${x} 437 q4 -14 14 -18`,
  ],
  // 6 rosca: rosca de reyes
  (x) => [`M${x + 40} 470 a40 24 0 1 0 -80 0 a40 24 0 1 0 80 0`, `M${x + 16} 470 a16 9 0 1 0 -32 0 a16 9 0 1 0 32 0`, `M${x - 26} 458 l6 4 M${x + 22} 460 l-6 4 M${x - 4} 488 l6 -2`],
];

const Rayitas: React.FC<{ previas: number; nuevas: number[]; dur?: number }> = ({ previas, nuevas, dur = 0.22 }) => {
  const t = useSeg();
  const total = previas + nuevas.filter((s) => t >= s).length;
  return (
    <>
      {Array.from({ length: previas + nuevas.length }).map((_, i) => {
        const enS = i < previas ? -10 : nuevas[i - previas];
        const x = XR(i);
        return (
          <React.Fragment key={i}>
            <Trazo d={`M${x} 200 q8 90 -4 196`} en={enS} dur={dur} color={GIS} grosor={16} largo={260} />
            {DIBUJOS[i](x).map((d, k) => (
              <Trazo key={k} d={d} en={enS + dur + k * 0.08} dur={0.25} color={GIS} grosor={6} largo={420} />
            ))}
          </React.Fragment>
        );
      })}
      {/* contador de gastos: un $ más por cada rayita */}
      <div style={{ position: "absolute", left: 40, top: 40, fontFamily: F.caveat, fontWeight: 700, fontSize: 76, color: GIS, rotate: "-2deg" }}>
        TOTAL:{" "}
        <span style={{ color: "#FCA5A5", fontSize: 76 + total * 8, letterSpacing: -4 }}>{"$".repeat(Math.max(1, total))}</span>
      </div>
    </>
  );
};

const Polvo: React.FC<{ previas: number; en: number[] }> = ({ previas, en: momentos }) => {
  const t = useSeg();
  return (
    <>
      {momentos.map((m, j) =>
        t >= m && t < m + 0.6
          ? Array.from({ length: 6 }).map((_, k) => {
              const p = (t - m) / 0.6;
              return <div key={`${j}-${k}`} style={{ position: "absolute", left: XR(previas + j) + (k - 3) * 10 + p * (k - 3) * 14, top: 400 + p * 90 + k * 4, width: 8, height: 8, borderRadius: 4, background: GIS, opacity: 0.7 * (1 - p) }} />;
            })
          : null,
      )}
    </>
  );
};

const Etiqueta: React.FC<{ textos: [number, string][] }> = ({ textos }) => {
  const t = useSeg();
  const vis = textos.filter(([s]) => t >= s);
  if (!vis.length) return null;
  const [s, txt] = vis[vis.length - 1];
  return <Manuscrito key={s} texto={txt} en={s} x={60} y={600} size={96} color={COLORS.gold} rot={-3} ancho={800} cps={30} />;
};

const PlanoPizarron: React.FC<{ previas: number; nuevas: number[]; textos: [number, string][]; buhoPose?: Pose; buhoExp?: Expresion; extra?: React.ReactNode }> = ({
  previas,
  nuevas,
  textos,
  buhoPose = "senala",
  buhoExp = "pensativo",
  extra,
}) => {
  return (
    <>
      <Sala />
      <AbsoluteFill style={{ background: "rgba(20,12,8,0.35)" }} />
      <Pizarron x={50} y={280} w={980} h={900}>
        <Rayitas previas={previas} nuevas={nuevas} />
        <Polvo previas={previas} en={nuevas} />
        <Etiqueta textos={textos} />
        {extra}
      </Pizarron>
      <Buho x={900} y={SUELO_Y + 20} escala={1.15} mirar="izq" expresion={buhoExp} pose={buhoPose} />
      {nuevas.map((s) => (
        <React.Fragment key={s}>
          <SfxX s="rayon" volumen={0.4} en={s} />
        </React.Fragment>
      ))}
    </>
  );
};

/* ---------- escenas ---------- */
const Hook: React.FC = () => {
  const k = useSpring(0.1, 11, 0.6);
  return (
    <Escena sinEntrada sacudidas={[0.05]}>
      <SalaCompleta memo={{ expresion: "preocupado", sudor: true }} buho={{ pose: "senala", expresion: "enfadado" }} juez={{ gesto: "enojo" }} />
      <Mazo x={330} y={690} golpe={0.05} escala={0.75} />
      <div style={{ position: "absolute", top: 268, left: 90, right: 120, textAlign: "center", scale: String(0.7 + 0.3 * k) }}>
        <div style={{ display: "inline-block", background: COLORS.red, color: "#fff", fontFamily: F.anton, fontSize: 96, padding: "0 30px", borderRadius: 16, rotate: "-2deg", boxShadow: "0 12px 30px rgba(0,0,0,0.4)" }}>CASO 3</div>
        <div style={{ marginTop: 6, fontFamily: F.anton, fontSize: 66, color: "#fff", lineHeight: 1.05, textShadow: "0 6px 20px rgba(0,0,0,0.8)" }}>
          MEMO vs. <span style={{ color: COLORS.gold }}>DICIEMBRE</span>
        </div>
      </div>
      <Sfx s="impacto" volumen={0.55} en={0} />
    </Escena>
  );
};

const Posada: React.FC = () => (
  <Escena sonidoEntrada="swoosh">
    <PlanoPizarron previas={0} nuevas={[3.6]} textos={[[0.2, "¿«Una vez al año»?"], [2.0, "Prueba A: la posada"]]} buhoPose="quieto" buhoExp="feliz" />
  </Escena>
);

const Una: React.FC = () => {
  const t = useSeg();
  return (
    <Escena>
      <div style={{ position: "absolute", inset: 0, scale: String(1 + 0.04 * t), transformOrigin: "25% 60%" }}>
        <SalaCompleta memo={{ expresion: "preocupado", sudor: true }} buho={{ expresion: "pensativo" }} juez={{ gesto: "neutral" }} />
      </div>
    </Escena>
  );
};

const Ritmo: React.FC = () => (
  <Escena sonidoEntrada="swoosh">
    <PlanoPizarron
      previas={1}
      nuevas={[0.4, 1.4, 2.7]}
      textos={[[0.13, "El intercambio"], [1.26, "La cena de Nochebuena"], [2.64, "El recalentado"]]}
    />
  </Escena>
);

const Uvas: React.FC = () => (
  <Escena sonidoEntrada="swoosh">
    <PlanoPizarron previas={4} nuevas={[0.3]} textos={[[0.05, "Año Nuevo"], [1.1, "Las uvas…"]]} buhoExp="feliz" />
  </Escena>
);

const Fruta: React.FC = () => (
  <Escena sacudidas={[0.4]}>
    <SalaCompleta memo={{ expresion: "enfadado", pose: "senala", salto: 0.3 }} buho={{ expresion: "neutral" }} juez={{ gesto: "sorpresa" }} />
    <div style={{ position: "absolute", left: 120, top: 360, fontFamily: F.bangers, fontSize: 92, color: "#C084FC", rotate: "-6deg", textShadow: "0 6px 0 #140C08" }}>¡ES FRUTA!</div>
    <Sfx s="pop" volumen={0.35} en={0.4} />
  </Escena>
);

const Rosca: React.FC = () => {
  const t = useSeg();
  return (
    <Escena sonidoEntrada={null} sacudidas={[0.6]}>
      <PlanoPizarron
        previas={5}
        nuevas={[0.0, 0.45]}
        textos={[[0.0, "Las uvas (sí cuentan)"], [0.45, "La rosca"]]}
        buhoExp="feliz"
        buhoPose="brazos-arriba"
        extra={<CirculoMano cx={XR(3)} cy={330} rx={430} ry={210} en={1.0} color="#FCA5A5" />}
      />
      {t > 1.0 ? <Sfx s="ding" volumen={0.4} en={1.0} /> : null}
    </Escena>
  );
};

const Siete: React.FC = () => {
  const t = useSeg();
  const k = useSpring(4.0, 9, 0.6);
  return (
    <Escena>
      <div style={{ position: "absolute", inset: 0, scale: String(interpolate(t, [0, 5.5], [1, 1.22], clamp)), transformOrigin: "25% 68%" }}>
        <SalaCompleta memo={{ expresion: t > 4 ? "triste" : "pensativo", pose: "abraza" }} buho={{ expresion: "feliz" }} juez={{ gesto: "neutral", tamal: 2.6 }} />
      </div>
      <Pizarron x={110} y={262} w={860} h={232}>
        <Manuscrito texto="«Una vez al año…»" en={0.8} x={30} y={14} size={88} color={GIS} cps={18} />
        <div style={{ position: "absolute", right: 30, top: 30, fontFamily: F.caveat, fontWeight: 700, fontSize: 150, color: "#FCA5A5", opacity: t > 4 ? 1 : 0, scale: String(0.4 + 0.6 * k), rotate: "-8deg", lineHeight: 1 }}>×7</div>
      </Pizarron>
      <Sfx s="pop" volumen={0.4} en={4.0} />
      <Sfx s="swoosh" volumen={0.2} en={2.6} />
    </Escena>
  );
};

const Dato: React.FC = () => {
  const t = useSeg();
  const cae = useSpring(0.1, 12, 0.7);
  return (
    <Escena>
      <SalaCompleta memo={{ expresion: "triste", verguenza: interpolate(t, [3.0, 4.4], [0, 1], clamp) }} buho={{ expresion: "feliz", pose: "senala" }} juez={{ gesto: "sorpresa" }} />
      <div style={{ position: "absolute", inset: 0, translate: `0px ${(1 - cae) * -600}px` }}>
        <Pizarron x={110} y={262} w={860} h={360}>
          <Manuscrito texto="Cena en casa 2025" en={0.5} x={40} y={20} size={64} color={GIS} cps={30} />
          <Manuscrito texto="≈ $1,140" en={2.85} x={40} y={90} size={150} color={COLORS.gold} cps={14} />
          <Manuscrito texto="por persona" en={3.8} x={520} y={160} size={64} color={GIS} cps={30} />
          <div style={{ position: "absolute", left: 40, bottom: 18, fontFamily: FT.mono, fontSize: 24, color: GIS, opacity: 0.8 }}>Fuente: ANPEC (dic 2025): $17,100 para 15 personas</div>
        </Pizarron>
      </div>
      <Sfx s="ding" volumen={0.4} en={2.9} />
    </Escena>
  );
};

const Sentencia: React.FC = () => {
  const t = useSeg();
  const cal = interpolate(t, [3.4, 3.75], [-1700, 0], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const kE = useSpring(2.0, 9, 0.6);
  return (
    <Escena sacudidas={[0.25, 2.0, 3.75]}>
      <SalaCompleta memo={{ expresion: "sorpresa", sudor: true }} buho={{ expresion: "feliz", pose: "brazos-arriba" }} juez={{ gesto: "enojo" }} />
      <Mazo x={330} y={690} golpe={0.25} escala={0.75} />
      <div style={{ position: "absolute", top: 300, left: 110, right: 140, textAlign: "center" }}>
        <div style={{ background: COLORS.paper, border: `6px solid ${COLORS.choco}`, borderRadius: 20, padding: "16px 24px", boxShadow: "0 20px 40px rgba(0,0,0,0.35)" }}>
          <div style={{ fontSize: 40, fontWeight: 800, color: COLORS.choco, letterSpacing: 4 }}>SENTENCIA</div>
          <div style={{ fontFamily: F.anton, fontSize: 130, color: COLORS.red, lineHeight: 1.05, opacity: t > 2.0 ? 1 : 0, scale: String(0.5 + 0.5 * kE) }}>ENERO</div>
        </div>
      </div>
      {/* cae el calendario: 2 de enero, Memo con el pavo en los huesos */}
      <div style={{ position: "absolute", inset: 0, translate: `0px ${cal}px` }}>
        <AbsoluteFill style={{ background: "#2A190F" }} />
        <div style={{ position: "absolute", left: 190, top: 290, width: 700, height: 560, background: "#FFFDF5", borderRadius: 18, boxShadow: "0 30px 60px rgba(0,0,0,0.5)", overflow: "hidden" }}>
          <div style={{ height: 150, background: COLORS.red, color: "#fff", fontFamily: F.anton, fontSize: 100, textAlign: "center", lineHeight: "150px" }}>ENERO</div>
          <div style={{ fontFamily: F.anton, fontSize: 300, color: COLORS.navy, textAlign: "center", lineHeight: 1.1 }}>2</div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 26, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: 50, color: COLORS.red, rotate: "-3deg" }}>…y faltan 13 días para la quincena</div>
        </div>
        {[300, 760].map((x) => (
          <div key={x} style={{ position: "absolute", left: x, top: 270, width: 26, height: 60, borderRadius: 13, background: "#9CA3AF" }} />
        ))}
        <Memo x={540} expresion="triste" pose="abraza" huesos />
        <Aviso y={1470} caja texto="Dato: ANPEC, cena en casa 2025 · Contenido informativo, no es asesoramiento financiero." />
      </div>
      <Sfx s="impacto" volumen={0.5} en={0.25} />
      <Sfx s="impacto" volumen={0.5} en={2.0} />
      <SfxX s="bombo" volumen={0.5} en={3.75} />
    </Escena>
  );
};

const ESCENAS: DefEscena[] = [
  { id: "hook", render: () => <Hook /> },
  { id: "posada", render: () => <Posada /> },
  { id: "una", render: () => <Una /> },
  { id: "ritmo", render: () => <Ritmo /> },
  { id: "uvas", render: () => <Uvas /> },
  { id: "fruta", render: () => <Fruta /> },
  { id: "rosca", render: () => <Rosca /> },
  { id: "siete", render: () => <Siete /> },
  { id: "dato", render: () => <Dato /> },
  { id: "sentencia", render: () => <Sentencia /> },
];

/** Cabecera fija de la serie. */
const Capa: React.FC = () => (
  <div style={{ position: "absolute", top: 224, left: 0, right: 0, textAlign: "center" }}>
    <span style={{ fontFamily: FT.mono, fontWeight: 700, fontSize: 30, color: COLORS.gold, background: "rgba(20,12,8,0.75)", padding: "6px 20px", borderRadius: 999, letterSpacing: 2 }}>TRIBUNAL DE LOS GASTOS · CASO 3</span>
  </div>
);

export const W5001: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? <Montaje videoId={videoId} voz={voz} escenas={ESCENAS} extra={EXTRA_W5001} pista="lay-back.mp3" subtitulos="limpio" subY={470} capa={() => <Capa />} /> : null;
