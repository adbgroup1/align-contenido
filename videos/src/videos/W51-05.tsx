// W51-05 · «¿Quién es el verdadero padre de este interés? · PARTE 1» · Reel · frutinovela por capítulos
// ESTILO telenovela con frutas con cara (H53 + H22 + H25; fichas Pk6PaQjRniY y LADXfLw-lAo). Público hispano general,
// registro neutro. CIERRE serie («Continuará…»), sin CTA. La Tarjeta es la misma villana de «LA TARJETA» (W49-26).
// Todo DIBUJO. Sin cifras reales: los 500 son de la historia.
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile } from "remotion";
import { DefEscena, Montaje, PropsVoz, Sfx } from "../kit";
import { Aviso, Cara, clamp, en, entrada, F, Gesto, MarcoTelenovela, Tarjeta, useSeg } from "../estilos";

export const EXTRA_W5105: Record<string, number> = { hook: 0.4, antes: 0.2, prestamo: 0.3, fresa: 0.5, crece: 1.4, pina: 0.6, tarjeta: 2.7 };

/* ---------- Escenario ---------- */
const Salon: React.FC<{ tono?: string; luz?: string }> = ({ tono = "#3B0764", luz = "#9333EA" }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 42%, ${luz}, ${tono} 72%)` }}>
    <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 150, background: "repeating-linear-gradient(90deg,#7F1D1D 0 32px,#991B1B 32px 64px)" }} />
    <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 150, background: "repeating-linear-gradient(90deg,#991B1B 0 32px,#7F1D1D 32px 64px)" }} />
    {/* el frutero elegante: borde dorado */}
    <div style={{ position: "absolute", left: 60, right: 60, top: 1235, height: 170, borderRadius: "0 0 400px 400px", background: "linear-gradient(180deg,#FCD34D,#B45309)", boxShadow: "0 -6px 0 #FDE68A inset, 0 20px 40px rgba(0,0,0,0.5)" }} />
  </AbsoluteFill>
);

/* ---------- Reparto (frutas con cara) ---------- */
type PF = { x: number; y: number; escala?: number; gesto?: Gesto; habla?: boolean; rot?: number; semilla?: number };
const Lienzo: React.FC<PF & { w: number; h: number; children: React.ReactNode }> = ({ x, y, escala = 1, rot = 0, w, h, children }) => (
  <svg
    width={w}
    height={h}
    viewBox={`0 0 ${w} ${h}`}
    style={{ position: "absolute", left: x - (w * escala) / 2, top: y - (h * escala) / 2, width: w * escala, height: h * escala, rotate: `${rot}deg`, overflow: "visible", filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.4))" }}
  >
    {children}
  </svg>
);

/** La Piña: corona de hojas, pestañas largas y aretes. La protagonista sufrida. */
const Pina: React.FC<PF & { brazo?: "carga" | "senala" | "nada" }> = ({ brazo = "nada", ...p }) => {
  const t = useSeg();
  const resp = 1 + Math.sin(t * 3 + (p.semilla ?? 0)) * 0.012;
  return (
    <Lienzo {...p} w={400} h={560}>
      <g transform={`translate(200 330) scale(1 ${resp}) translate(-200 -330)`}>
        {/* corona */}
        {[-50, -25, 0, 25, 50].map((a, i) => (
          <path key={i} d="M 200 170 Q 185 60 200 0 Q 215 60 200 170 Z" fill={i % 2 ? "#15803D" : "#22C55E"} transform={`rotate(${a} 200 170)`} />
        ))}
        <ellipse cx={200} cy={340} rx={155} ry={195} fill="#F5B82E" />
        {/* rombos */}
        <clipPath id="pinaClip">
          <ellipse cx={200} cy={340} rx={155} ry={195} />
        </clipPath>
        <g clipPath="url(#pinaClip)" stroke="#C2780C" strokeWidth={5} opacity={0.55}>
          {[-300, -220, -140, -60, 20, 100, 180, 260].map((d) => (
            <React.Fragment key={d}>
              <line x1={d} y1={100} x2={d + 420} y2={600} />
              <line x1={d + 420} y1={100} x2={d} y2={600} />
            </React.Fragment>
          ))}
        </g>
        {/* aretes */}
        <circle cx={58} cy={330} r={20} fill="none" stroke="#FDE68A" strokeWidth={8} />
        <circle cx={342} cy={330} r={20} fill="none" stroke="#FDE68A" strokeWidth={8} />
        {/* mejillas */}
        <ellipse cx={120} cy={360} rx={26} ry={14} fill="#FB7185" opacity={0.55} />
        <ellipse cx={280} cy={360} rx={26} ry={14} fill="#FB7185" opacity={0.55} />
        <Cara x={200} y={330} escala={1.05} gesto={p.gesto ?? "triste"} habla={p.habla} pestanas semilla={p.semilla} />
        {brazo === "senala" ? <path d="M 340 400 Q 420 360 470 330" stroke="#F5B82E" strokeWidth={26} strokeLinecap="round" fill="none" /> : null}
        {brazo === "carga" ? <path d="M 70 430 Q 120 500 200 500 Q 280 500 330 430" stroke="#E5A21E" strokeWidth={26} strokeLinecap="round" fill="none" /> : null}
      </g>
    </Lienzo>
  );
};

/** El Plátano: bigote y sombrero de copa. Señorón de la familia. */
const Platano: React.FC<PF & { manoPecho?: boolean; billete?: number }> = ({ manoPecho, billete, ...p }) => (
  <Lienzo {...p} w={360} h={620}>
    <path d="M 150 110 Q 60 300 130 560 Q 170 600 230 560 Q 300 330 240 110 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth={6} />
    <path d="M 175 560 Q 180 590 200 600" stroke="#713F12" strokeWidth={14} strokeLinecap="round" />
    {/* sombrero de copa */}
    <rect x={110} y={88} width={170} height={22} rx={8} fill="#111" />
    <rect x={140} y={0} width={110} height={96} rx={8} fill="#111" />
    <rect x={140} y={66} width={110} height={14} fill="#7F1D1D" />
    <Cara x={195} y={230} escala={0.85} gesto={p.gesto ?? "feliz"} habla={p.habla} semilla={p.semilla} />
    {/* bigote */}
    <path d="M 195 268 Q 160 250 130 280 Q 160 272 195 284 Q 230 272 260 280 Q 230 250 195 268 Z" fill="#3F2A14" />
    {manoPecho ? <path d="M 110 380 Q 160 340 200 330" stroke="#FACC15" strokeWidth={24} strokeLinecap="round" fill="none" /> : null}
    {billete !== undefined ? (
      <g transform={`translate(${250 + billete * 120} 360) rotate(-12)`}>
        <path d="M 0 0 Q -20 -10 -70 10" stroke="#FACC15" strokeWidth={22} strokeLinecap="round" fill="none" transform="translate(-40 -10)" />
        <rect x={0} y={-40} width={170} height={84} rx={8} fill="#86EFAC" stroke="#166534" strokeWidth={5} />
        <text x={85} y={18} textAnchor="middle" fontFamily={F.roboto} fontWeight={900} fontSize={46} fill="#166534">500</text>
      </g>
    ) : null}
  </Lienzo>
);

/** La Fresa: lentes de sol, la chismosa del frutero. */
const Fresa: React.FC<PF & { desmayo?: number }> = ({ desmayo = 0, ...p }) => (
  <Lienzo {...p} rot={(p.rot ?? 0) + desmayo * 95} w={340} h={420}>
    <path d="M 170 400 Q 20 300 30 170 Q 40 90 170 100 Q 300 90 310 170 Q 320 300 170 400 Z" fill="#E11D48" />
    {[[90, 200], [150, 160], [230, 180], [110, 280], [200, 260], [260, 250], [170, 330], [80, 140], [280, 140]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx={6} ry={9} fill="#FDE68A" />
    ))}
    {[-60, -20, 20, 60].map((a, i) => (
      <path key={i} d="M 170 105 Q 150 60 170 30 Q 190 60 170 105 Z" fill="#16A34A" transform={`rotate(${a} 170 105)`} />
    ))}
    <Cara x={170} y={210} escala={0.8} gesto={desmayo > 0.5 ? "sorpresa" : p.gesto ?? "neutral"} habla={p.habla} semilla={p.semilla} />
    {/* lentes de sol (se le suben al desmayarse) */}
    <g transform={`translate(0 ${desmayo * -60})`}>
      <rect x={92} y={180} width={64} height={46} rx={18} fill="#111" opacity={0.92} />
      <rect x={184} y={180} width={64} height={46} rx={18} fill="#111" opacity={0.92} />
      <path d="M 156 196 L 184 196" stroke="#111" strokeWidth={8} />
      <path d="M 104 190 L 124 186" stroke="#fff" strokeWidth={5} opacity={0.5} strokeLinecap="round" />
    </g>
  </Lienzo>
);

/** El «interés»: limoncito con cara que crece (limón → naranja → toronja). */
const Fruto: React.FC<PF & { etapa?: number; chupon?: boolean }> = ({ etapa = 0, chupon, ...p }) => {
  const colores = ["#FDE047", "#FB923C", "#F9A8D4"];
  const tam = [1, 1.5, 2.1];
  const i = Math.floor(etapa);
  const f = etapa - i;
  const c = colores[Math.min(2, i)];
  const s = tam[Math.min(2, i)] + (i < 2 ? f * (tam[i + 1] - tam[i]) : 0);
  return (
    <Lienzo {...p} escala={(p.escala ?? 1) * s} w={180} h={180}>
      <ellipse cx={90} cy={95} rx={78} ry={70} fill={i >= 2 ? "#FB7185" : c} />
      <ellipse cx={90} cy={95} rx={78} ry={70} fill={c} opacity={i >= 2 ? 0.6 : 1} />
      <path d="M 90 26 Q 100 4 124 10" stroke="#15803D" strokeWidth={8} fill="none" strokeLinecap="round" />
      <Cara x={90} y={88} escala={0.42} gesto={p.gesto ?? "feliz"} semilla={p.semilla} />
      {chupon ? (
        <g>
          <circle cx={90} cy={128} r={16} fill="#38BDF8" />
          <rect x={72} y={118} width={36} height={10} rx={5} fill="#0EA5E9" />
        </g>
      ) : null}
    </Lienzo>
  );
};

/* ---------- Piezas de telenovela ---------- */
const Rayo: React.FC<{ en: number }> = ({ en }) => {
  const t = useSeg();
  const o = interpolate(t, [en, en + 0.05, en + 0.3], [0, 1, 0], clamp);
  return (
    <>
      <AbsoluteFill style={{ background: "#fff", opacity: o * 0.7 }} />
      <svg width={300} height={700} viewBox="0 0 300 700" style={{ position: "absolute", left: 700, top: 160, opacity: o }}>
        <path d="M 180 0 L 60 320 L 160 320 L 40 700 L 260 260 L 150 260 L 260 0 Z" fill="#FEF08A" stroke="#fff" strokeWidth={6} />
      </svg>
    </>
  );
};

const Titular: React.FC<{ texto: string; en?: number; y?: number; tam?: number; color?: string }> = ({ texto, en = 0, y = 320, tam = 66, color = "#FDE68A" }) => {
  const t = useSeg();
  const k = Math.min(1, entrada(t, en, 0.35));
  return (
    <div style={{ position: "absolute", top: y, left: 90, right: 120, textAlign: "center", fontFamily: F.playfair, fontWeight: 900, fontSize: tam, lineHeight: 1.08, color, textShadow: "0 4px 18px #000, 0 0 2px #000", opacity: k, scale: String(0.85 + 0.15 * k) }}>
      {texto}
    </div>
  );
};

/** Zoom en tres golpes, cada uno a una cara distinta (x, y). */
const ZoomTriple: React.FC<{ children: React.ReactNode; puntos: [number, number][]; en: number; paso?: number }> = ({ children, puntos, en, paso = 0.42 }) => {
  const t = useSeg();
  const i = Math.floor((t - en) / paso);
  if (t < en || i >= puntos.length) return <AbsoluteFill>{children}</AbsoluteFill>;
  const [x, y] = puntos[i];
  return (
    <AbsoluteFill style={{ transformOrigin: `${x}px ${y}px`, scale: String(1.9 + i * 0.25), translate: `${540 - x}px ${880 - y}px` }}>
      {children}
    </AbsoluteFill>
  );
};

/* ---------- Escenas ---------- */
const Hook: React.FC = () => {
  const t = useSeg();
  const z = 1 + interpolate(t, [0, 0.35, 0.36, 3.6], [0, 0.04, 0.16, 0.24], clamp);
  return (
    <AbsoluteFill>
      <Salon tono="#2E1065" />
      <AbsoluteFill style={{ transformOrigin: "540px 900px", scale: String(z) }}>
        <Pina x={540} y={930} escala={1.2} gesto="llora" brazo="carga" />
        <Fruto x={540} y={1200} escala={1.0} etapa={0} gesto="feliz" />
      </AbsoluteFill>
      <Rayo en={0.35} />
      <Titular texto="¿Quién es el verdadero padre de este interés?" y={330} tam={70} />
    </AbsoluteFill>
  );
};

const Sepia: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ filter: "sepia(0.85) contrast(1.05) brightness(0.95)" }}>
    {children}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(60,30,0,0.55) 100%)" }} />
  </AbsoluteFill>
);

const Antes: React.FC = () => {
  const t = useSeg();
  return (
    <Sepia>
      <Salon />
      <Pina x={360} y={950} escala={0.95} gesto="feliz" semilla={1} />
      <Platano x={740} y={930} escala={0.95} gesto="feliz" rot={Math.sin(t * 2) * 2} />
      <Titular texto="HACE 3 MESES" y={330} tam={92} color="#FEF3C7" />
    </Sepia>
  );
};

const Prestamo: React.FC = () => {
  const t = useSeg();
  const b = interpolate(t, [0.3, 1.2], [0, -1.6], clamp);
  return (
    <Sepia>
      <Salon />
      <Pina x={330} y={950} escala={0.95} gesto={t > 1.2 ? "coqueta" : "feliz"} semilla={1} />
      <Platano x={760} y={930} escala={1} gesto="feliz" habla={t < 3.4} billete={b} />
      <Titular texto="«Sin intereses… ¡somos familia!»" en={0.2} y={330} tam={64} color="#FEF3C7" />
    </Sepia>
  );
};

const FresaEntra: React.FC = () => {
  const t = useSeg();
  const x = interpolate(t, [0, 0.35], [-200, 210], clamp);
  return (
    <Sepia>
      <ZoomTriple puntos={[[210, 1020], [330, 900], [760, 860]]} en={1.2}>
        <Salon />
        <Pina x={420} y={950} escala={0.9} gesto="sorpresa" semilla={1} />
        <Platano x={790} y={930} escala={0.95} gesto="sorpresa" />
        <Fresa x={x} y={1080} escala={0.85} gesto="neutral" habla={t < 2.4} rot={-6} />
      </ZoomTriple>
      <Titular texto="¿Por escrito?" en={0.15} y={330} tam={96} color="#FEF3C7" />
      <Sfx s="swoosh" volumen={0.35} en={0} />
      <Sfx s="impacto" volumen={0.4} en={1.2} />
      <Sfx s="impacto" volumen={0.45} en={1.62} />
      <Sfx s="impacto" volumen={0.55} en={2.04} />
    </Sepia>
  );
};

const Crece: React.FC = () => {
  const t = useSeg();
  const etapa = interpolate(t, [0.3, 1.0, 1.4, 2.1, 2.5], [0, 1, 1, 2, 2], clamp);
  const mes = t < 0.9 ? 1 : t < 2.0 ? 2 : 3;
  const arrastra = interpolate(t, [0, 3.2], [0, -120], clamp);
  return (
    <AbsoluteFill>
      <Salon tono="#1E1B4B" luz="#6D28D9" />
      <Pina x={330 + arrastra * 0.3} y={940} escala={0.9} gesto="triste" rot={-8 - Math.sin(t * 6) * 3} brazo="senala" semilla={1} />
      <Fruto x={720} y={1180 - etapa * 120} escala={0.9} etapa={etapa} gesto={etapa > 1.5 ? "malvada" : "feliz"} />
      <div style={{ position: "absolute", top: 300, left: 90, right: 120, display: "flex", justifyContent: "center", gap: 26 }}>
        {[1, 2, 3].map((m) => (
          <div key={m} style={{ fontFamily: F.roboto, fontWeight: 900, fontSize: 56, padding: "10px 24px", borderRadius: 16, background: m === mes ? "#FDE68A" : "rgba(255,255,255,0.12)", color: m === mes ? "#111" : "rgba(255,255,255,0.5)", scale: m === mes ? "1.12" : "1" }}>
            MES {m}
          </div>
        ))}
      </div>
      <Sfx s="pop" volumen={0.45} en={0.95} />
      <Sfx s="pop" volumen={0.5} en={2.05} />
      <Audio src={staticFile("sfx/resta.mp3")} volume={0.25} />
    </AbsoluteFill>
  );
};

const Ofendido: React.FC = () => {
  const t = useSeg();
  return (
    <AbsoluteFill>
      <Salon tono="#1E1B4B" luz="#6D28D9" />
      <Pina x={250} y={900} escala={0.85} gesto="triste" semilla={1} />
      <Fruto x={430} y={1190} escala={0.7} etapa={2} gesto="malvada" />
      <AbsoluteFill style={{ transformOrigin: "760px 820px", scale: String(1 + interpolate(t, [0, 0.15], [0, 0.18], clamp)) }}>
        <Platano x={760} y={920} escala={1.05} gesto="enojo" habla manoPecho rot={4} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Puerta: React.FC<{ abre: number }> = ({ abre }) => (
  <div style={{ position: "absolute", right: 150, top: 560, width: 300, height: 700, background: "#1C1917", boxShadow: "inset 0 0 60px #000" }}>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg,#7C2D12,#9A3412)", transformOrigin: "right center", transform: `perspective(900px) rotateY(${-abre * 75}deg)`, border: "6px solid #451A03" }}>
      <div style={{ position: "absolute", left: 28, top: 340, width: 26, height: 26, borderRadius: 13, background: "#FCD34D" }} />
    </div>
  </div>
);

const PinaSenala: React.FC = () => {
  const t = useSeg();
  const abre = interpolate(t, [0.6, 1.8], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Salon tono="#450A0A" luz="#7F1D1D" />
      <Puerta abre={abre} />
      <div style={{ opacity: interpolate(t, [1.1, 1.8], [0, 1], clamp) }}>
        <Tarjeta x={800} y={850} escala={0.75} gesto="malvada" />
      </div>
      <Pina x={330} y={950} escala={1} gesto="llora" habla={t < 1.6} brazo="senala" semilla={1} />
      <Sfx s="riser" volumen={0.35} en={0.4} />
    </AbsoluteFill>
  );
};

const TarjetaEntra: React.FC = () => {
  const t = useSeg();
  const x = interpolate(t, [0, 0.6], [1000, 720], clamp);
  const gemelos = interpolate(t, [2.2, 2.7], [0, 1], clamp);
  const desmayo = interpolate(t, [2.9, 3.3], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Salon tono="#450A0A" luz="#991B1B" />
      <Puerta abre={1} />
      {[0, 1].map((i) => (
        <div key={i} style={{ opacity: gemelos, translate: `0px ${(1 - gemelos) * 80}px` }}>
          <Fruto x={640 + i * 200} y={1170 - (i ? 0 : 20) + Math.abs(Math.sin(t * 8 + i)) * -18} escala={1.15} etapa={0} gesto="feliz" chupon semilla={i + 3} />
        </div>
      ))}
      <Tarjeta x={x} y={800} escala={0.95} gesto="malvada" habla={t < 3.6} rot={-8} />
      <Pina x={250} y={960} escala={0.9} gesto="sorpresa" semilla={1} />
      <Fresa x={440} y={1120 + desmayo * 70} escala={0.75} gesto="sorpresa" desmayo={desmayo} />
      <Sfx s="pop" volumen={0.4} en={2.2} />
      <Sfx s="swoosh" volumen={0.35} en={2.9} />
      <Sfx s="impacto" volumen={0.5} en={4.4} />
    </AbsoluteFill>
  );
};

const Continuara: React.FC<{ desde: number }> = ({ desde }) => {
  const t = useSeg() - desde;
  if (t < 0) return null;
  const negro = interpolate(t, [0, 0.2], [0, 1], clamp);
  const kC = interpolate(t, [0.3, 1.0], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "#000", opacity: negro }}>
      <div style={{ position: "absolute", top: 760, left: 0, right: 0, textAlign: "center", fontFamily: F.playfairIt, fontSize: 120, color: "#FDE68A", opacity: kC, scale: String(1.1 - 0.1 * kC) }}>Continuará…</div>
      <div style={{ position: "absolute", top: 930, left: 0, right: 0, textAlign: "center", fontFamily: F.roboto, fontWeight: 900, fontSize: 46, color: "#E9D5FF", opacity: kC, letterSpacing: 4 }}>PARTE 2 MUY PRONTO</div>
      <div style={{ opacity: kC }}>
        <Aviso y={1440} />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Capa: sello PARTE 1 desde el fotograma 0 ---------- */
const SelloParte: React.FC = () => (
  <div style={{ position: "absolute", top: 222, left: 90, background: "#DC2626", color: "#fff", fontFamily: F.roboto, fontWeight: 900, fontSize: 40, letterSpacing: 3, padding: "8px 22px", borderRadius: 10, rotate: "-4deg", boxShadow: "0 6px 18px rgba(0,0,0,0.5)", border: "3px solid #FECACA" }}>
    PARTE 1
  </div>
);

const ESCENAS: DefEscena[] = [
  { id: "hook", render: () => <Hook /> },
  { id: "antes", render: () => <Antes /> },
  { id: "prestamo", render: () => <Prestamo /> },
  { id: "fresa", render: () => <FresaEntra /> },
  { id: "crece", render: () => <Crece /> },
  { id: "ofendido", render: () => <Ofendido /> },
  { id: "pina", render: () => <PinaSenala /> },
  { id: "tarjeta", render: () => <TarjetaEntra /> },
];

export const W5105: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5105}
      pista="piano-strings-light.mp3"
      nivelMusica={0.8}
      subtitulos="limpio"
      subY={470}
      capa={({ inicios }) => (
        <>
          <Continuara desde={en(inicios, "tarjeta", 4.2)} />
          <MarcoTelenovela />
          <SelloParte />
          <Sequence layout="none" durationInFrames={60}>
            <Audio src={staticFile("sfx/extra/acorde.wav")} volume={0.45} />
          </Sequence>
        </>
      )}
    />
  ) : null;
