import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { COLORS } from "../brand";
import { Bocadillo, Chispas, DefEscena, Escena, Expresion, Montaje, Personaje, Pose, PropsVoz, Sfx, SUELO_Y, useSpring } from "../kit";
import { Aviso, clamp, en, F, FT, Ticket, useSeg } from "../estilos";
import { Buho, Mazo, Sala } from "./W49-04";

// W49-30 · «Tribunal de los Gastos · Caso 2: Vale contra sus 4 plataformas» · Reel · ESCALAR W49-04 (misma sala,
// misma Fiscal Búho, mismo mazo, misma pista) + estilo ticket (las pruebas salen de la impresora del juzgado).
// FORMATO juicio · CIERRE remate (el ex desde el público y el «¡NO!» a tres voces) · CTA personaje (etiqueta).
// Cuenta propia: 4 × $250 = $1,000 al mes; 1 capítulo → $1,000 por capítulo. Sin marcas de plataformas.

export const EXTRA_W4930: Record<string, number> = { hook: 0.3, pruebaA: 0.4, wow: 0.8, sentencia: 0.3, no: 0.5, cta: 1.4 };

/* ---------- controles remotos con logotipos inventados ---------- */
const PLATAFORMAS = [
  { color: "#EF4444", forma: "circulo" },
  { color: "#3B82F6", forma: "triangulo" },
  { color: "#F59E0B", forma: "estrella" },
  { color: "#10B981", forma: "rayo" },
] as const;

const Logo: React.FC<{ forma: string; color: string; r?: number }> = ({ forma, color, r = 14 }) => {
  if (forma === "circulo") return <circle r={r} fill={color} />;
  if (forma === "triangulo") return <path d={`M0 ${-r} L${r} ${r * 0.8} L${-r} ${r * 0.8} Z`} fill={color} />;
  if (forma === "estrella")
    return (
      <path
        d={Array.from({ length: 10 }, (_, i) => {
          const a = (i * Math.PI) / 5 - Math.PI / 2;
          const rr = i % 2 ? r * 0.45 : r * 1.1;
          return `${i ? "L" : "M"}${Math.cos(a) * rr} ${Math.sin(a) * rr}`;
        }).join(" ") + " Z"}
        fill={color}
      />
    );
  return <path d={`M${r * 0.2} ${-r * 1.1} L${-r * 0.7} ${r * 0.15} L0 ${r * 0.15} L${-r * 0.2} ${r * 1.1} L${r * 0.7} ${-r * 0.15} L0 ${-r * 0.15} Z`} fill={color} />;
};

const Control: React.FC<{ x: number; y: number; i: number; rot?: number; escala?: number }> = ({ x, y, i, rot = 0, escala = 1 }) => {
  const p = PLATAFORMAS[i];
  return (
    <svg width={70 * escala} height={150 * escala} viewBox="-35 -75 70 150" style={{ position: "absolute", left: x - 35 * escala, top: y - 75 * escala, rotate: `${rot}deg`, overflow: "visible" }}>
      <rect x={-30} y={-72} width={60} height={144} rx={22} fill="#1F2430" stroke={COLORS.navy} strokeWidth={4} />
      <circle cx={0} cy={-46} r={8} fill="#EF4444" opacity={0.85} />
      <g transform="translate(0 -6)">
        <Logo forma={p.forma} color={p.color} />
      </g>
      {[0, 1, 2].map((k) => (
        <circle key={k} cx={-12 + k * 12} cy={34} r={5} fill="#6B7280" />
      ))}
    </svg>
  );
};

/* ---------- Vale: cobija rosa sobre los hombros, chongo despeinado, abrazando los controles ---------- */
const Vale: React.FC<{ x?: number; expresion?: Expresion; pose?: Pose; controles?: number; aprieta?: boolean; salto?: number; volando?: number }> = ({
  x = 250,
  expresion = "preocupado",
  pose = "abraza",
  controles = 4,
  aprieta = false,
  salto,
  volando,
}) => {
  const t = useSeg();
  const e = 1.3;
  const caja = { left: x - 100 * e, top: SUELO_Y - 260 * e, width: 200 * e, height: 260 * e };
  const apr = aprieta ? 1 + 0.06 * Math.sin(t * 14) : 1;
  return (
    <>
      <svg style={{ position: "absolute", ...caja, overflow: "visible" }} viewBox="0 0 200 260">
        {/* chongo despeinado, detrás de la cabeza */}
        <circle cx={112} cy={22} r={26} fill="#3B2416" />
        <path d="M96 10 q-14 -18 -2 -26 M122 4 q10 -20 22 -12 M132 22 q20 -4 22 10" stroke="#3B2416" strokeWidth={5} fill="none" strokeLinecap="round" />
      </svg>
      <Personaje x={x} y={SUELO_Y} escala={e} color="#8B5CF6" expresion={expresion} pose={pose} mirar="der" salto={salto} semilla={5} />
      <svg style={{ position: "absolute", ...caja, overflow: "visible" }} viewBox="0 0 200 260">
        {/* cobija rosa sobre los hombros */}
        <path d="M28 150 Q100 118 172 150 L182 236 Q150 226 140 244 Q100 222 60 244 Q48 226 18 236 Z" fill="#F9A8D4" stroke={COLORS.navy} strokeWidth={4} strokeLinejoin="round" />
        <path d="M60 170 L64 230 M100 160 L100 226 M140 170 L136 230" stroke="#F472B6" strokeWidth={4} opacity={0.7} />
      </svg>
      <div style={{ position: "absolute", left: x - 85, top: SUELO_Y - 130, width: 170, height: 150, scale: String(apr) }}>
        {Array.from({ length: controles }).map((_, i) => (
          <Control key={i} x={35 + i * 34} y={70 + (i % 2) * 14} i={i} rot={-18 + i * 12} escala={0.65} />
        ))}
      </div>
      {volando !== undefined
        ? [1, 2, 3].map((i) => {
            const k = interpolate(t, [volando, volando + 0.9], [0, 1], clamp);
            const dx = (i - 2) * 520 * k + 120 * k;
            const dy = -900 * k + 1400 * k * k;
            return <Control key={i} x={x - 50 + i * 34 + dx} y={SUELO_Y - 140 + dy} i={i} rot={k * 720 * (i % 2 ? 1 : -1)} escala={0.8} />;
          })
        : null}
    </>
  );
};

/* ---------- el juez detrás del estrado (se tapa con el frente del estrado) ---------- */
const Juez: React.FC<{ expresion?: Expresion; gafas?: boolean; controlCae?: number }> = ({ expresion = "neutral", gafas = true, controlCae }) => {
  const t = useSeg();
  return (
    <>
      <Personaje x={540} y={745} escala={1.1} color="#4B5563" expresion={expresion} accesorio={gafas ? "gafas" : null} mirar="frente" semilla={7} />
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d="M466 650 Q540 630 614 650 L620 700 L460 700 Z" fill="#111827" />
        <rect x={190} y={700} width={700} height={330} rx={16} fill="#6B3E24" stroke="#3A2214" strokeWidth={6} />
        <rect x={170} y={680} width={740} height={40} rx={12} fill={COLORS.chocoLight} stroke="#3A2214" strokeWidth={6} />
        {[0, 1, 2].map((k) => (
          <rect key={k} x={230 + k * 220} y={750} width={180} height={240} rx={10} fill="none" stroke="#3A2214" strokeOpacity={0.5} strokeWidth={5} />
        ))}
        <path d="M540 800 L560 820 L540 840 L520 820 Z" fill={COLORS.gold} opacity={0.7} />
      </svg>
      {controlCae !== undefined && t >= controlCae ? (
        <Control x={600 + (t - controlCae) * 60} y={Math.min(SUELO_Y - 60, 700 + 1800 * (t - controlCae) ** 2)} i={2} rot={(t - controlCae) * 500} escala={0.9} />
      ) : null}
    </>
  );
};

/* ---------- público (siluetas) con el ex y sus palomitas ---------- */
const Publico: React.FC<{ exFoco?: boolean; exMano?: boolean; exBaja?: number; uuuh?: number }> = ({ exFoco = false, exMano = false, exBaja, uuuh }) => {
  const t = useSeg();
  const baja = exBaja !== undefined ? interpolate(t, [exBaja, exBaja + 0.5], [0, 200], clamp) : 0;
  const cabeza = (x: number, k: number) => (
    <g key={x} transform={`translate(${x} ${1560 + Math.sin(t * 3 + k) * 4})`}>
      <ellipse cx={0} cy={150} rx={95} ry={110} fill="#140C08" />
      <circle cx={0} cy={0} r={62} fill="#140C08" />
    </g>
  );
  return (
    <>
      {exFoco ? <div style={{ position: "absolute", left: 670, top: 1300, width: 260, height: 520, background: "radial-gradient(ellipse at 50% 30%, rgba(255,230,150,0.45), transparent 70%)" }} /> : null}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        {[110, 330, 560, 1000].map((x, k) => cabeza(x, k))}
        <g transform={`translate(800 ${1550 + baja})`}>
          {exMano ? <rect x={40} y={-170} width={34} height={190} rx={17} fill="#2D2D44" transform="rotate(12 57 20)" /> : null}
          <ellipse cx={0} cy={160} rx={95} ry={110} fill="#2D2D44" />
          <circle cx={0} cy={0} r={62} fill="#2D2D44" />
          <circle cx={-20} cy={-6} r={7} fill="#fff" />
          <circle cx={20} cy={-6} r={7} fill="#fff" />
          {/* palomitas */}
          <g transform="translate(95 70)">
            {[0, 1, 2, 3].map((k) => (
              <circle key={k} cx={-24 + k * 16} cy={-8 - (k % 2) * 8} r={13} fill="#FEF3C7" />
            ))}
            <path d="M-40 -6 L40 -6 L30 70 L-30 70 Z" fill="#fff" />
            <path d="M-25 -6 L-20 70 M0 -6 L0 70 M25 -6 L20 70" stroke="#EF4444" strokeWidth={10} />
          </g>
        </g>
      </svg>
      {uuuh !== undefined && t >= uuuh ? (
        <div style={{ position: "absolute", left: 80, top: 1200, fontFamily: F.bangers, fontSize: 86, color: COLORS.gold, rotate: "-8deg", scale: String(interpolate(t, [uuuh, uuuh + 0.2], [0.5, 1], clamp)), textShadow: "0 5px 0 #140C08" }}>
          ¡UUUUH!
        </div>
      ) : null}
    </>
  );
};

/* ---------- textos ---------- */
const Cartel: React.FC<{ arriba: string; abajo: React.ReactNode; delay?: number; top?: number }> = ({ arriba, abajo, delay = 0.1, top = 310 }) => {
  const s = useSpring(delay, 12, 0.7);
  return (
    <div style={{ position: "absolute", top, left: 110, right: 140, scale: `1 ${0.2 + 0.8 * s}`, transformOrigin: "50% 0%", opacity: s }}>
      <div style={{ background: COLORS.paper, border: `6px solid ${COLORS.choco}`, borderRadius: 20, padding: "20px 26px", textAlign: "center", boxShadow: "0 20px 40px rgba(0,0,0,0.35)" }}>
        <div style={{ fontSize: 38, fontWeight: 800, color: COLORS.choco, letterSpacing: 4 }}>{arriba}</div>
        <div style={{ fontSize: 60, fontWeight: 900, color: COLORS.navy, lineHeight: 1.1 }}>{abajo}</div>
      </div>
    </div>
  );
};

const Posiciones: React.FC<{ vale?: React.ComponentProps<typeof Vale>; buho?: { expresion?: Expresion; pose?: Pose }; juez?: React.ComponentProps<typeof Juez> }> = ({ vale = {}, buho = {}, juez = {} }) => (
  <>
    <Juez {...juez} />
    <Vale {...vale} />
    <Buho x={830} escala={1.3} mirar="izq" expresion={buho.expresion ?? "pensativo"} pose={buho.pose ?? "quieto"} />
  </>
);

const AVISO_CORTO = "Ejemplo propio · Contenido informativo, no es asesoramiento financiero.";

/* ---------- escenas ---------- */
const Hook: React.FC = () => (
  <Escena sinEntrada sacudidas={[0.05]}>
    <Sala />
    <Posiciones vale={{ expresion: "sorpresa", aprieta: true }} buho={{ pose: "senala" }} juez={{ expresion: "enfadado" }} />
    <Mazo x={300} y={690} golpe={0.05} escala={0.8} />
    <div style={{ position: "absolute", top: 290, left: 90, right: 120, textAlign: "center" }}>
      <div style={{ display: "inline-block", background: COLORS.red, color: "#fff", fontFamily: F.anton, fontSize: 120, padding: "0 34px", borderRadius: 16, rotate: "-2deg", boxShadow: "0 12px 30px rgba(0,0,0,0.4)" }}>CASO 2</div>
      <div style={{ marginTop: 18, fontFamily: F.anton, fontSize: 74, color: "#fff", lineHeight: 1.05, textShadow: "0 6px 20px rgba(0,0,0,0.7)" }}>
        Vale vs. sus <span style={{ color: COLORS.gold }}>4 plataformas</span>
      </div>
    </div>
    <Publico />
    <Sfx s="impacto" volumen={0.55} en={0} />
  </Escena>
);

const PruebaA: React.FC<{ dur: number }> = ({ dur }) => {
  const t = useSeg();
  return (
    <Escena sonidoEntrada="swoosh">
      <Sala />
      <Posiciones vale={{ expresion: "preocupado" }} buho={{ pose: "senala", expresion: "feliz" }} />
      <Publico />
      <AbsoluteFill style={{ background: "rgba(20,12,8,0.35)" }} />
      <Ticket
        y={370}
        desde={0.15}
        cabecera={["JUZGADO DE LOS GASTOS", "PRUEBA A · EXP. 002", "CLIENTA: VALE"]}
        lineas={[
          { en: 1.5, concepto: "● PLATAFORMA 1", importe: "$250" },
          { en: 1.8, concepto: "▲ PLATAFORMA 2", importe: "$250" },
          { en: 2.1, concepto: "★ PLATAFORMA 3", importe: "$250" },
          { en: 2.4, concepto: "ϟ PLATAFORMA 4", importe: "$250" },
          { en: 2.7, concepto: "", tipo: "sep" },
          { en: 3.0, concepto: "TOTAL/MES", importe: "$1,000", tipo: "total" },
        ]}
        largoExtra={interpolate(t, [3.6, dur / 30 - 0.4], [0, 560], clamp)}
      />
      {[1.5, 1.8, 2.1, 2.4].map((s) => (
        <Sfx key={s} s="tick" volumen={0.3} en={s} />
      ))}
      <Sfx s="ding" volumen={0.35} en={3.0} />
      <Sfx s="swoosh" volumen={0.2} en={3.7} />
    </Escena>
  );
};

const Perfil: React.FC = () => (
  <Escena>
    <Sala />
    <Posiciones vale={{ expresion: "triste", aprieta: true }} buho={{ expresion: "pensativo" }} juez={{ expresion: "pensativo" }} />
    <Bocadillo texto="«Es que ahí tengo mi perfil»" x={420} y={850} ancho={560} size={50} delay={0.25} colaX={-120} />
    <Publico />
  </Escena>
);

const PruebaB: React.FC = () => {
  const t = useSeg();
  return (
    <Escena sonidoEntrada="swoosh">
      <Sala />
      <Posiciones vale={{ expresion: t > 1.6 ? "sorpresa" : "preocupado", aprieta: t > 1.6 }} buho={{ pose: "senala", expresion: "feliz" }} />
      <Publico exFoco={t > 1.5} uuuh={2.2} />
      <Ticket
        y={370}
        ancho={640}
        desde={0.1}
        cabecera={["PRUEBA B", "REPORTE DE ACTIVIDAD"]}
        lineas={[
          { en: 0.9, concepto: "PERFIL:", importe: "Vale ♥" },
          { en: 1.5, concepto: "ÚLTIMO USO:", importe: "el ex", tipo: "grande" },
          { en: 1.9, concepto: "HORA:", importe: "3:14 a.m." },
        ]}
      />
      <Sfx s="tick" volumen={0.3} en={0.9} />
      <Sfx s="impacto" volumen={0.4} en={1.5} />
      <Sfx s="pop" volumen={0.35} en={2.2} />
    </Escena>
  );
};

const PruebaC: React.FC = () => (
  <Escena sonidoEntrada="swoosh">
    <Sala />
    <Posiciones vale={{ expresion: "preocupado" }} buho={{ pose: "senala", expresion: "pensativo" }} />
    <Publico />
    <AbsoluteFill style={{ background: "rgba(20,12,8,0.35)" }} />
    <Ticket
      y={370}
      desde={0.1}
      cabecera={["PRUEBA C", "CONSUMO DEL MES"]}
      lineas={[
        { en: 1.4, concepto: "CAPÍTULOS VISTOS:", importe: "1", tipo: "grande" },
        { en: 3.2, concepto: "(DE UNA SERIE YA VISTA)", tipo: "nota" },
      ]}
      sello={{ texto: "REPETIDO", en: 4.0 }}
    />
    <Sfx s="tick" volumen={0.3} en={1.4} />
    <Sfx s="impacto" volumen={0.45} en={4.0} />
  </Escena>
);

const Wow: React.FC = () => {
  const t = useSeg();
  const k1 = useSpring(0.35, 12, 0.6);
  const k2 = useSpring(2.0, 9, 0.6);
  return (
    <Escena sacudidas={[2.1]}>
      <Sala />
      <Posiciones vale={{ expresion: "sorpresa" }} buho={{ pose: "brazos-arriba", expresion: "feliz" }} juez={{ expresion: t > 2.4 ? "sorpresa" : "pensativo", gafas: t < 2.4 }} />
      <Publico />
      <AbsoluteFill style={{ background: `rgba(20,12,8,${0.2 + 0.4 * k2})` }} />
      <div style={{ position: "absolute", top: 300, left: 90, right: 120, textAlign: "center" }}>
        <div style={{ fontFamily: FT.mono, fontWeight: 700, fontSize: 96, color: "#fff", opacity: k1, scale: String(0.6 + 0.4 * k1) }}>$1,000 ÷ 1</div>
        <div style={{ fontFamily: F.anton, fontSize: 210, lineHeight: 1, color: COLORS.gold, scale: String(k2 * (1 + 0.04 * Math.sin(t * 10))), textShadow: "0 10px 30px rgba(0,0,0,0.6)" }}>= $1,000</div>
        <div style={{ fontFamily: F.anton, fontSize: 92, color: "#fff", opacity: k2 }}>POR CAPÍTULO</div>
      </div>
      {t > 2.4 ? <div style={{ position: "absolute", left: 600, top: 620 + (t - 2.4) * 200, fontSize: 60 }}>👓</div> : null}
      <Chispas en={2.1} />
      <Sfx s="riser" volumen={0.3} en={0.6} />
      <Sfx s="ding" volumen={0.45} en={2.1} />
    </Escena>
  );
};

const Sentencia: React.FC = () => {
  const t = useSeg();
  return (
    <Escena sacudidas={[0.2]}>
      <Sala />
      <Posiciones vale={{ expresion: t > 1.6 ? "triste" : "sorpresa", controles: t > 1.4 ? 1 : 4, volando: 1.4, pose: "abraza" }} buho={{ pose: "senala", expresion: "feliz" }} juez={{ expresion: "enfadado", gafas: false }} />
      <Mazo x={300} y={690} golpe={0.2} escala={0.8} />
      <Cartel arriba="SENTENCIA" abajo={<>Lo caro no es la cuota: <span style={{ color: COLORS.blue }}>es lo poco que lo usas</span></>} delay={0.4} />
      <Publico exBaja={t > 3.3 ? 3.3 : undefined} />
      <Sfx s="impacto" volumen={0.5} en={0.2} />
      <Sfx s="swoosh" volumen={0.3} en={1.4} />
    </Escena>
  );
};

const Ex: React.FC = () => {
  const t = useSeg();
  return (
    <Escena>
      <Sala />
      <Posiciones vale={{ controles: 1, expresion: "pensativo" }} buho={{ expresion: "pensativo" }} juez={{ expresion: "pensativo", gafas: false }} />
      <Publico exFoco exMano={t > 0.3} />
      <Bocadillo texto="«¿Ya no puedo ver?»" x={600} y={980} ancho={500} size={52} delay={0.3} colaX={140} />
      <Sfx s="pop" volumen={0.35} en={0.3} />
    </Escena>
  );
};

const No: React.FC = () => {
  const t = useSeg();
  const k = useSpring(0.55, 8, 0.5);
  return (
    <Escena sacudidas={[0.62]} sonidoEntrada={null}>
      <Sala />
      <Posiciones vale={{ controles: 1, expresion: "enfadado", pose: "senala" }} buho={{ expresion: "enfadado", pose: "senala" }} juez={{ expresion: "enfadado", gafas: false }} />
      <Publico exBaja={0.8} />
      <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", fontFamily: F.anton, fontSize: 300, color: COLORS.red, scale: String(k), opacity: t > 0.5 ? 1 : 0, textShadow: "0 12px 0 #140C08" }}>¡NO!</div>
      <Sfx s="impacto" volumen={0.5} en={0.6} />
    </Escena>
  );
};

const Cta: React.FC = () => (
  <Escena sacudidas={[2.6]}>
    <Sala />
    <Posiciones vale={{ controles: 1, expresion: "feliz" }} buho={{ expresion: "feliz", pose: "senala" }} juez={{ expresion: "sorpresa", gafas: false, controlCae: 2.9 }} />
    <Mazo x={300} y={690} golpe={2.6} escala={0.8} />
    <Publico exBaja={0} />
    <div style={{ position: "absolute", top: 300, left: 90, right: 120, textAlign: "center" }}>
      <div style={{ display: "inline-block", background: "#fff", color: COLORS.navy, fontSize: 58, fontWeight: 900, padding: "14px 28px", borderRadius: 18, lineHeight: 1.1, boxShadow: "0 12px 30px rgba(0,0,0,0.4)" }}>
        Etiqueta al que te presta la cuenta 👇
      </div>
    </div>
    <Aviso y={1290} caja texto={AVISO_CORTO} />
    <Sfx s="impacto" volumen={0.5} en={2.6} />
    <Sfx s="pop" volumen={0.35} en={3.3} />
  </Escena>
);

const ESCENAS: DefEscena[] = [
  { id: "hook", render: () => <Hook /> },
  { id: "pruebaA", render: ({ dur }) => <PruebaA dur={dur} /> },
  { id: "perfil", render: () => <Perfil /> },
  { id: "pruebaB", render: () => <PruebaB /> },
  { id: "pruebaC", render: () => <PruebaC /> },
  { id: "wow", render: () => <Wow /> },
  { id: "sentencia", render: () => <Sentencia /> },
  { id: "ex", render: () => <Ex /> },
  { id: "no", subtitulos: false, render: () => <No /> },
  { id: "cta", render: () => <Cta /> },
];

/** Cabecera fija de la serie + el «¡NO!» de Vale y la Fiscal a la vez que el del juez. */
const Capa: React.FC<{ inicios: Parameters<typeof en>[0] }> = ({ inicios }) => {
  const { fps } = useVideoConfig();
  const no = en(inicios, "no", 0);
  return (
    <>
      <div style={{ position: "absolute", top: 224, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ fontFamily: FT.mono, fontWeight: 700, fontSize: 30, color: COLORS.gold, background: "rgba(20,12,8,0.75)", padding: "6px 20px", borderRadius: 999, letterSpacing: 2 }}>TRIBUNAL DE LOS GASTOS · CASO 2</span>
      </div>
      <Sequence from={Math.round((no + 0.41) * fps)} layout="none" durationInFrames={60}>
        <Audio src={staticFile("voz/W49-30-no/vale.mp3")} volume={0.9} />
      </Sequence>
      <Sequence from={Math.round((no - 0.16 + 0.17) * fps)} layout="none" durationInFrames={60}>
        <Audio src={staticFile("voz/W49-30-no/fiscal.mp3")} volume={0.9} startFrom={5} />
      </Sequence>
    </>
  );
};

export const W4930: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W4930}
      pista="lay-back.mp3"
      capa={({ inicios }) => <Capa inicios={inicios} />}
    />
  ) : null;
