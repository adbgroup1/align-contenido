import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { DefEscena, Expresion, Montaje, Personaje, Pose, PropsVoz } from "../kit";
import { Cara, clamp, ComentarioFijado, F } from "../estilos";
import { AvisoRecorte, COLLAGE, FC, FondoCollage, LetrasRecortadas, Recorte, SelloCollage, TiraPapel, useStop } from "../estilos";

// W50-11 · «Tipos de personas cuando baja la bolsa» · Reel · ESTILO collage (nuevo, ESTILOS.md ficha 10) ·
// formato «tipos de personas» (ficha spDLnTtHYXU). H39 (la gente se etiqueta y comenta su número) + H28 (sin lección)
// + H27 (inversión). Tema general. Ningún arquetipo hace «lo correcto»: no hay recomendación.
// Remate: la polilla sale del colchón y aparece el 6, «el que hizo este vídeo». CIERRE comentario fijado.

export const EXTRA_W5011: Record<string, number> = { hook: 0.2, uno: -0.1, cinco: 0.5, seis: 0.3, cual: 2.6 };

const SfxF: React.FC<{ src: string; en: number; volumen?: number; dur?: number }> = ({ src, en: s, volumen = 0.4, dur = 2.5 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(s * fps))} layout="none" durationInFrames={Math.round(dur * fps)}>
      <Audio src={staticFile(src)} volume={volumen} />
    </Sequence>
  );
};

/* ---------- Cabecera de cada tipo: número de recortes + título en tira negra ---------- */
const Cabecera: React.FC<{ n: string; titulo: string; semilla: number }> = ({ n, titulo, semilla }) => {
  const { t, jitter } = useStop();
  const [jx, jy] = jitter(semilla + 40);
  const k = interpolate(t, [0.05, 0.25], [0, 1], clamp);
  return (
    <>
      <LetrasRecortadas texto={n} en={-1} semilla={semilla} tam={150} y={235} />
      <div style={{ position: "absolute", left: 90, right: 120, top: 445, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            background: COLLAGE.tinta,
            color: "#FFFFFF",
            fontFamily: FC.archivo,
            fontSize: titulo.length > 30 ? 50 : 58,
            lineHeight: 1.12,
            padding: "14px 26px",
            textAlign: "center",
            rotate: `${semilla % 2 ? -2 : 2}deg`,
            translate: `${jx + (1 - k) * 1100}px ${jy}px`,
            boxShadow: "7px 8px 0 rgba(0,0,0,0.3)",
            maxWidth: 860,
          }}
        >
          {titulo}
        </div>
      </div>
    </>
  );
};

/** «Foto» de revista recortada: rectángulo de color con un personaje dentro. */
const Foto: React.FC<{ color: string; semilla: number; rot?: number; children: React.ReactNode; y?: number }> = ({ color, semilla, rot = -3, children, y = 960 }) => (
  <Recorte x={540} y={y} ancho={640} alto={560} rot={rot} en={0} entrada="pegar" semilla={semilla} cinta={["tl", "br"]}>
    <div style={{ position: "absolute", inset: 0, background: color, overflow: "hidden" }}>{children}</div>
  </Recorte>
);

const P: React.FC<{ color: string; expresion: Expresion; pose: Pose; accesorio?: "lazo" | "gafas" | "corbata" | "sombrero" | null; bigote?: boolean; mirar?: "izq" | "der" | "frente"; x?: number; escala?: number; semilla?: number; colorAccesorio?: string }> = ({
  color,
  expresion,
  pose,
  accesorio = null,
  bigote = false,
  mirar = "frente",
  x = 320,
  escala = 1.45,
  semilla = 1,
  colorAccesorio,
}) => <Personaje x={x} y={530} escala={escala} color={color} expresion={expresion} pose={pose} accesorio={accesorio} bigote={bigote} mirar={mirar} semilla={semilla} colorAccesorio={colorAccesorio} />;

const Celular: React.FC<{ x: number; y: number; rot?: number; escala?: number; grafica?: boolean }> = ({ x, y, rot = 0, escala = 1, grafica = true }) => (
  <svg width={110 * escala} height={190 * escala} viewBox="0 0 110 190" style={{ position: "absolute", left: x - 55 * escala, top: y - 95 * escala, rotate: `${rot}deg`, overflow: "visible" }}>
    <rect x={0} y={0} width={110} height={190} rx={16} fill="#111827" stroke="#9CA3AF" strokeWidth={4} />
    <rect x={8} y={12} width={94} height={160} rx={8} fill="#FFFFFF" />
    {grafica ? <path d="M16 50 L38 70 L52 60 L70 120 L94 150" stroke="#E63946" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
  </svg>
);

const Polilla: React.FC<{ x: number; y: number; escala?: number }> = ({ x, y, escala = 1 }) => {
  const { t } = useStop();
  const ala = 0.5 + 0.5 * Math.abs(Math.sin(t * 14));
  return (
    <svg width={200 * escala} height={140 * escala} viewBox="0 0 200 140" style={{ position: "absolute", left: x - 100 * escala, top: y - 70 * escala, overflow: "visible" }}>
      <g transform={`translate(100 70) scale(${ala} 1) translate(-100 -70)`}>
        <ellipse cx={55} cy={55} rx={52} ry={40} fill="#B9A6FF" stroke="#111" strokeWidth={4} />
        <ellipse cx={145} cy={55} rx={52} ry={40} fill="#B9A6FF" stroke="#111" strokeWidth={4} />
      </g>
      <ellipse cx={100} cy={78} rx={20} ry={42} fill="#8C7A68" stroke="#111" strokeWidth={4} />
      <circle cx={92} cy={58} r={6} fill="#fff" />
      <circle cx={108} cy={58} r={6} fill="#fff" />
      <circle cx={93} cy={59} r={3} fill="#111" />
      <circle cx={109} cy={59} r={3} fill="#111" />
      <path d="M92 76 Q100 84 108 76" stroke="#111" strokeWidth={3} fill="none" />
      <path d="M92 38 Q80 12 66 10 M108 38 Q120 12 134 10" stroke="#111" strokeWidth={4} fill="none" />
    </svg>
  );
};

/* ---------- Escenas ---------- */

const Hook: React.FC = () => {
  const { t } = useStop();
  const p = interpolate(t, [0, 1.4], [0.45, 1], clamp);
  const caras: Array<[number, number, "sorpresa" | "llora" | "malvada" | "neutral" | "triste"]> = [
    [150, 760, "sorpresa"],
    [370, 720, "llora"],
    [590, 735, "neutral"],
    [790, 715, "malvada"],
    [960, 770, "triste"],
  ];
  // puntos de la gráfica que cae (se dibuja en stop-motion)
  const pts = [
    [40, 60],
    [120, 90],
    [190, 70],
    [270, 170],
    [340, 150],
    [430, 290],
    [520, 270],
    [600, 400],
  ];
  const n = Math.max(2, Math.ceil(pts.length * p));
  const d = pts
    .slice(0, n)
    .map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`)
    .join(" ");
  return (
    <>
      {caras.map(([x, y, g], i) => (
        <Recorte key={i} x={x} y={y} ancho={190} alto={190} rot={(i - 2) * 7} en={0.3 + i * 0.15} entrada="pegar" semilla={i + 20}>
          <svg width={190} height={190} viewBox="0 0 190 190">
            <circle cx={95} cy={95} r={88} fill={["#F9A8D4", "#FDE68A", "#A5F3FC", "#C4B5FD", "#FDBA74"][i]} />
            <Cara x={95} y={95} escala={0.75} gesto={g} semilla={i} />
          </svg>
        </Recorte>
      ))}
      <Recorte x={540} y={1090} ancho={660} alto={470} rot={-2} en={-1} entrada="ya" semilla={9} cinta={["tl", "tr"]}>
        <svg width={660} height={470} viewBox="0 0 660 470" style={{ background: "#FFFFFF" }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={i * 60} y1={0} x2={i * 60} y2={470} stroke="#CBD5E1" strokeWidth={2} />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={`h${i}`} x1={0} y1={i * 60} x2={660} y2={i * 60} stroke="#CBD5E1" strokeWidth={2} />
          ))}
          <path d={d} stroke={COLLAGE.rojo} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {n >= pts.length ? <path d="M560 380 L612 410 L604 352 Z" fill={COLLAGE.rojo} /> : null}
        </svg>
      </Recorte>
      <LetrasRecortadas texto="TIPOS DE PERSONAS CUANDO BAJA LA BOLSA" en={-3} semilla={4} tam={74} y={240} />
    </>
  );
};

const Uno: React.FC = () => {
  const { t } = useStop();
  const aperturas = Math.min(47, 39 + Math.floor(t * 2.4));
  return (
    <>
      <Cabecera n="1." titulo="EL QUE ABRE LA APP CADA 5 MINUTOS" semilla={11} />
      <Foto color={COLLAGE.amarillo} semilla={12}>
        <P color="#38BDF8" expresion="sorpresa" pose="senala" semilla={2} />
        <Celular x={420} y={250} rot={14} escala={0.9} />
      </Foto>
      <Recorte x={790} y={760} ancho={250} alto={110} rot={8} en={0.4} entrada="pegar" semilla={13} papel>
        <div style={{ fontFamily: FC.archivo, fontSize: 30, color: COLLAGE.tinta, textAlign: "center", paddingTop: 10 }}>
          APERTURAS
          <div style={{ fontFamily: F.anton, fontSize: 52, color: COLLAGE.rojo, lineHeight: 1 }}>{aperturas}</div>
        </div>
      </Recorte>
      <TiraPapel texto="«¡Ya bajó otro peso!»" en={1.1} semilla={14} />
    </>
  );
};

const Dos: React.FC = () => {
  const { t } = useStop();
  const sube = 2.7;
  const papeles = [0, 1, 2, 3].map((i) => {
    const s = Math.max(0, t - 0.2 - i * 0.35);
    return { x: 250 + s * 260 + i * 10, y: 230 - s * 120 + s * s * 70, r: s * 200 * (i % 2 ? 1 : -1), vis: t > 0.2 + i * 0.35 };
  });
  return (
    <>
      <Cabecera n="2." titulo="EL QUE VENDE EN PÁNICO… Y AL DÍA SIGUIENTE SUBE" semilla={21} />
      <Foto color="#F4A3A8" semilla={22} rot={3}>
        {/* ventana */}
        <div style={{ position: "absolute", left: 360, top: 70, width: 240, height: 300, background: "#BAE6FD", border: "14px solid #7C4A2D" }} />
        <div style={{ position: "absolute", left: 474, top: 70, width: 12, height: 300, background: "#7C4A2D" }} />
        <P color="#F472B6" expresion={t < sube ? "preocupado" : "sorpresa"} pose="brazos-arriba" accesorio="lazo" x={230} semilla={5} colorAccesorio={COLLAGE.azul} />
        {papeles.map((p, i) =>
          p.vis ? (
            <div key={i} style={{ position: "absolute", left: p.x, top: p.y, width: 110, height: 76, background: "#FFFFFF", border: "3px solid #111", rotate: `${p.r}deg`, fontFamily: FC.archivo, fontSize: 18, textAlign: "center", paddingTop: 22 }}>
              ACCIONES
            </div>
          ) : null,
        )}
      </Foto>
      <Recorte x={800} y={830} ancho={200} alto={260} rot={10} en={sube} entrada="pegar" semilla={23}>
        <svg width={200} height={260} viewBox="0 0 200 260">
          <path d="M100 0 L200 110 L140 110 L140 260 L60 260 L60 110 L0 110 Z" fill="#16A34A" stroke="#111" strokeWidth={5} />
        </svg>
      </Recorte>
      <TiraPapel texto={t < 1.9 ? "«¡Vendo todo, vendo todo!»" : "«…¿Neta ya subió?»"} en={0.1} semilla={t < 1.9 ? 24 : 25} />
      <SfxF src="sfx/papel.mp3" en={0.25} volumen={0.5} />
    </>
  );
};

const Tres: React.FC = () => {
  const { t } = useStop();
  const despierta = 0.35;
  return (
    <>
      <Cabecera n="3." titulo="EL QUE NI SABÍA QUE TENÍA INVERSIONES" semilla={31} />
      <Foto color="#93C5FD" semilla={32}>
        {/* escritorio */}
        <div style={{ position: "absolute", left: 40, top: 420, width: 560, height: 40, background: "#7C4A2D" }} />
        <div style={{ position: "absolute", left: 420, top: 330, width: 140, height: 90, background: "#1F2937", borderRadius: 8 }} />
        <P color="#FBBF24" expresion={t < despierta ? "pensativo" : "sorpresa"} pose={t < despierta ? "quieto" : "encoge"} accesorio="corbata" x={250} semilla={7} colorAccesorio={COLLAGE.azul} />
        {t < despierta ? (
          <div style={{ position: "absolute", left: 360, top: 80, fontFamily: F.caveat, fontWeight: 700, fontSize: 90, color: "#111" }}>Zzz</div>
        ) : (
          <div style={{ position: "absolute", left: 380, top: 70, fontFamily: F.anton, fontSize: 130, color: COLLAGE.rojo, rotate: "10deg" }}>¿?</div>
        )}
      </Foto>
      <TiraPapel texto="«¿Yo tengo inversiones? ¿Desde cuándo?»" en={0.1} semilla={33} tam={44} />
      <SfxF src="sfx/papel.mp3" en={0.05} volumen={0.4} />
    </>
  );
};

const Cuatro: React.FC = () => {
  const { t } = useStop();
  const sirena = 1.95;
  const on = t > sirena ? Math.floor(t * 6) % 2 : -1;
  return (
    <>
      <Cabecera n="4." titulo="EL CUÑADO QUE «COMPRA LA BAJADA» CON LA TARJETA" semilla={41} />
      <Foto color="#334155" semilla={42} rot={-4}>
        <P color="#64748B" expresion="feliz" pose="senala" accesorio="gafas" x={260} semilla={9} />
        {/* tarjeta de crédito en la mano */}
        <div style={{ position: "absolute", left: 380, top: 270, width: 170, height: 106, borderRadius: 12, background: "linear-gradient(135deg,#FBBF24,#F59E0B)", border: "4px solid #111", rotate: "-14deg" }}>
          <div style={{ position: "absolute", left: 16, top: 26, width: 36, height: 26, borderRadius: 4, background: "#D1D5DB" }} />
        </div>
        {on >= 0 ? <div style={{ position: "absolute", inset: 0, background: on ? "rgba(239,68,68,0.45)" : "rgba(59,130,246,0.45)" }} /> : null}
      </Foto>
      {on >= 0 ? (
        <>
          <div style={{ position: "absolute", left: 0, top: 640, width: 80, height: 640, background: on ? "#EF4444" : "#3B82F6", opacity: 0.8 }} />
          <div style={{ position: "absolute", right: 0, top: 640, width: 80, height: 640, background: on ? "#3B82F6" : "#EF4444", opacity: 0.8 }} />
        </>
      ) : null}
      <TiraPapel texto="«Compro la bajada… con la tarjeta de crédito.»" en={0.1} semilla={43} tam={42} />
      <SfxF src="sfx/extra/sirena.wav" en={sirena} volumen={0.3} />
    </>
  );
};

const Cinco: React.FC = () => {
  const { t } = useStop();
  const levanta = interpolate(t, [0.2, 0.7], [0, -28], clamp);
  const sale = 1.35;
  const pv = Math.max(0, t - sale);
  return (
    <>
      <Cabecera n="5." titulo="EL ABUELO DEL COLCHÓN" semilla={51} />
      <Foto color="#E9D5FF" semilla={52} rot={2}>
        {/* colchón que se levanta */}
        <div style={{ position: "absolute", left: 300, top: 360, width: 320, height: 120, transformOrigin: "100% 100%", rotate: `${levanta}deg`, background: "repeating-linear-gradient(90deg,#F8FAFC 0 26px,#93C5FD 26px 34px)", border: "5px solid #111", borderRadius: 18 }} />
        <div style={{ position: "absolute", left: 290, top: 470, width: 340, height: 60, background: "#7C4A2D" }} />
        <P color="#D6A77A" expresion={t < sale ? "neutral" : "sorpresa"} pose="senala" accesorio="sombrero" bigote x={190} semilla={11} colorAccesorio="#FDE68A" />
      </Foto>
      {t > sale ? <Polilla x={640 + pv * 160} y={1000 - pv * 330} escala={1.1} /> : null}
      <TiraPapel texto="«Por eso yo lo tengo en el colchón.»" en={0.1} semilla={53} tam={44} />
      <SfxF src="sfx/papel.mp3" en={0.2} volumen={0.45} />
    </>
  );
};

const Seis: React.FC = () => {
  const { t } = useStop();
  const gotas = [0, 1, 2].map((i) => ((t * 1.6 + i * 0.33) % 1) * 120);
  return (
    <>
      <Cabecera n="6." titulo="EL QUE HIZO ESTE VIDEO" semilla={61} />
      <Foto color="#FFFFFF" semilla={62} rot={-2}>
        <P color="#7C9BFF" expresion="preocupado" pose="senala" x={250} semilla={13} />
        <Celular x={420} y={280} rot={-8} escala={1.1} />
        {gotas.map((g, i) => (
          <div key={i} style={{ position: "absolute", left: 175 + i * 48, top: 150 + g, width: 18, height: 26, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "#38BDF8", opacity: 1 - g / 130 }} />
        ))}
      </Foto>
      <TiraPapel texto="Y el que hizo este video." en={0.1} semilla={63} />
    </>
  );
};

const Cual: React.FC<{ hablaHasta: number }> = ({ hablaHasta }) => {
  const tipos: Array<[string, string]> = [
    ["1", "#38BDF8"],
    ["2", "#F472B6"],
    ["3", "#FBBF24"],
    ["4", "#64748B"],
    ["5", "#D6A77A"],
    ["6", "#7C9BFF"],
  ];
  return (
    <>
      <LetrasRecortadas texto="¿CUÁL ERES?" en={-3} semilla={71} tam={100} y={240} />
      {tipos.map(([n, c], i) => {
        const col = i % 3;
        const fila = Math.floor(i / 3);
        return (
          <Recorte key={n} x={230 + col * 300} y={700 + fila * 290} ancho={240} alto={250} rot={(i % 2 ? 5 : -5) + col} en={0.05 + i * 0.12} entrada="pegar" semilla={80 + i} papel>
            <div style={{ position: "absolute", inset: 0, background: c, overflow: "hidden" }}>
              <Personaje x={120} y={240} escala={0.72} color={COLLAGE.papel} expresion={["sorpresa", "preocupado", "pensativo", "feliz", "neutral", "preocupado"][i] as Expresion} semilla={i} />
            </div>
            <div style={{ position: "absolute", left: -18, top: -24, fontFamily: F.anton, fontSize: 84, color: "#fff", background: COLLAGE.tinta, padding: "0 18px", rotate: "-8deg" }}>{n}</div>
          </Recorte>
        );
      })}
      <ComentarioFijado texto="¿Cuál eres? 1, 2, 3, 4, 5… o 6 👇" en={hablaHasta} y={1230} />
      <SelloCollage texto="NADIE TE LO DIJO" en={hablaHasta + 0.9} x={540} y={850} rot={-12} tam={64} />
      <AvisoRecorte texto="Invertir tiene riesgo · Contenido informativo, no es asesoramiento financiero." y={1430} />
    </>
  );
};

const ESCENAS: DefEscena[] = [
  { id: "hook", render: () => <Hook /> },
  { id: "uno", render: () => <Uno /> },
  { id: "dos", render: () => <Dos /> },
  { id: "tres", render: () => <Tres /> },
  { id: "cuatro", render: () => <Cuatro /> },
  { id: "cinco", render: () => <Cinco /> },
  { id: "seis", render: () => <Seis /> },
  { id: "cual", render: ({ voz }) => <Cual hablaHasta={voz.segundos + 0.15} /> },
];

export const W5011: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS.map((e) => ({ ...e, render: (ctx) => <AbsoluteFill>{e.render(ctx)}</AbsoluteFill> }))}
      extra={EXTRA_W5011}
      subtitulos="ninguno"
      pista="lofi-polaroids.mp3"
      fondoFijo={() => <FondoCollage />}
    />
  ) : null;
