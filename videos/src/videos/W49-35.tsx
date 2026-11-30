import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DefEscena, Inicios, Montaje, PropsVoz, Sfx } from "../kit";
import {
  Anotacion,
  Aviso,
  Cara,
  CifraViva,
  clamp,
  en,
  entrada,
  F,
  FG,
  FranjasCine,
  GRAF,
  LineaViva,
  OjosPlano,
  BocaPlana,
  PersonaPlana,
  PieGrafica,
  Punto,
  puntoEn,
  RejillaMilimetrada,
  RotuloTrailer,
  useSeg,
} from "../estilos";

// W49-35 · Tráiler: «EL CUÑADO QUE LE GANÓ AL MERCADO» · Reel · ESTILO grafica (nuevo, src/estilos/grafica.tsx) con
// franjas de cine · CIERRE serie («PRÓXIMAMENTE: EL CUÑADO 2») · H31 + H27 + H24. Legal: +30 % marcado como
// ejemplo hipotético, la línea se desploma (riesgo visible), «todo lo invertido sube y baja», sin productos con nombre.

export const EXTRA_W4935: Record<string, number> = { hook: 0.2, gane: 0.1, martes: 0.5, senora: 0.3, cierre: 1.3 };

// gráfica: el origen de las dos líneas es el mismo punto (los dos empiezan con lo mismo)
const gx = (x: number) => 330 + (x - 120) * 0.75;
const P = (x: number, y: number): Punto => ({ x: gx(x), y });
const SUBIDA: Punto[] = [P(120, 1000), P(220, 990), P(300, 1006), P(380, 975), P(460, 945), P(540, 790), P(600, 570), P(640, 470)];
const DESPLOME: Punto[] = [P(640, 470), P(690, 640), P(720, 900), P(750, 1170), P(790, 1130), P(830, 1200)];
const SENORA: Punto[] = [P(120, 1000), P(200, 985), P(260, 996), P(330, 962), P(400, 974), P(470, 932), P(540, 948), P(610, 902), P(680, 918), P(750, 862), P(820, 882), P(890, 822), P(960, 800)];

const SfxX: React.FC<{ s: string; en: number; volumen?: number; rate?: number }> = ({ s, en: t0, volumen = 0.4, rate = 1 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.round(t0 * fps)} layout="none" durationInFrames={Math.round(2 * fps)}>
      <Audio src={staticFile(`sfx/extra/${s}.wav`)} volume={volumen} playbackRate={rate} />
    </Sequence>
  );
};

/** El Cuñado: lentes de sol, chaleco acolchado y el celular en alto. `desinfla` 0–1 encoge el chaleco. */
const Cunado: React.FC<{ x: number; y: number; escala: number; ojos?: OjosPlano; boca?: BocaPlana; celular?: boolean; desinfla?: number; semilla?: number }> = ({
  x,
  y,
  escala: e,
  ojos = "abiertos",
  boca = "sonrisa",
  celular = true,
  desinfla = 0,
  semilla = 0.7,
}) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
    <PersonaPlana x={x} y={y} escala={e} cuerpo="#334155" cuerpo2="#1E293B" ojos={ojos} boca={boca} brazoDer={celular ? 150 : 15} brazoIzq={12} semilla={semilla} />
    <svg
      viewBox="0 0 200 440"
      width={200 * e}
      height={440 * e}
      style={{ position: "absolute", left: x - 100 * e, top: y - 440 * e, overflow: "visible" }}
    >
      {/* chaleco acolchado (se desinfla) */}
      <g transform={`translate(100 440) scale(${1 - desinfla * 0.22} ${1 - desinfla * 0.08}) translate(-100 -440)`}>
        <rect x={24} y={176} width={152} height={250} rx={64} fill="#F97316" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M30 ${226 + i * 50} Q100 ${236 + i * 50} 170 ${226 + i * 50}`} stroke="#C2410C" strokeWidth={5} fill="none" />
        ))}
        <rect x={92} y={176} width={16} height={250} fill="#334155" />
      </g>
      {/* lentes de sol */}
      <g>
        <rect x={56} y={92} width={40} height={28} rx={10} fill="#0F172A" />
        <rect x={104} y={92} width={40} height={28} rx={10} fill="#0F172A" />
        <path d="M96 102 L104 102" stroke="#0F172A" strokeWidth={5} />
        <path d="M62 98 L74 98" stroke="#fff" strokeWidth={3} opacity={0.5} />
      </g>
      {/* celular en alto */}
      {celular ? (
        <g transform="translate(222 18) rotate(12)">
          <rect x={-30} y={-52} width={60} height={104} rx={10} fill="#111827" stroke="#9CA3AF" strokeWidth={3} />
          <rect x={-24} y={-44} width={48} height={86} rx={6} fill="#0D1117" />
          <path d="M-18 30 L-6 22 L4 26 L18 -30" stroke={GRAF.verde} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
    </svg>
  </div>
);

/** Todo lo que pasa en la gráfica (escenas 1–5), continuo, en tiempo del vídeo. */
const Grafica: React.FC<{ inicios: Inicios }> = ({ inicios }) => {
  const t = useSeg();
  const pSub = interpolate(t, [0.1, en(inicios, "hook", 3.3)], [0, 1], { ...clamp, easing: (x) => x * x });
  const tCae = en(inicios, "martes", 1.3);
  const pCae = interpolate(t, [tCae, tCae + 0.9], [0, 1], clamp);
  const tSen = en(inicios, "senora", 0.6);
  const pSen = interpolate(t, [tSen, en(inicios, "senora", 5.9)], [0, 1], clamp);
  const fin = en(inicios, "navidad", -0.2);
  if (t > fin + 1) return <AbsoluteFill style={{ background: "#000" }} />;
  // cifra viva
  const cifra = Math.round(30 * interpolate(t, [en(inicios, "hook", 2.0), en(inicios, "hook", 3.3)], [0, 1], clamp));
  const golpe = Math.max(0, 1 - Math.abs(t - en(inicios, "hook", 3.35)) / 0.25);
  // la cámara empuja despacio; tiembla en el desplome
  const temblor = pCae > 0 && pCae < 1 ? Math.sin(t * 70) * 10 : 0;
  const zoom = 1 + t * 0.004;
  const estado = t < tCae - 0.2 ? "sube" : t < en(inicios, "estrategia", 0) ? "cae" : t < en(inicios, "senora", 0) ? "estrategia" : "senora";
  const tic = Math.floor(t * 8) % 3 === 0; // el ojo que tiembla
  const pSenora = puntoEn(SENORA, pSen);
  const brinca = Math.abs(Math.sin(t * 6)) * 14;
  return (
    <AbsoluteFill style={{ transform: `scale(${zoom}) translate(${temblor}px, 0)` }}>
      <RejillaMilimetrada desplaza={t * 18} />
      {/* eje: línea de salida */}
      <div style={{ position: "absolute", left: 320, right: 100, top: 1000, borderTop: "3px dashed #374151" }} />
      <div style={{ position: "absolute", left: 330, top: 1010, fontFamily: FG.mono, fontSize: 26, color: GRAF.etiqueta }}>lo que metieron</div>
      {/* línea del Cuñado (se apaga cuando entra la Señora Mercado) */}
      <AbsoluteFill style={{ opacity: interpolate(t, [tSen, tSen + 0.6], [1, 0.3], clamp) }}>
        <LineaViva puntos={SUBIDA} progreso={pSub} color={t < tCae ? GRAF.verde : GRAF.rojo} punta={pCae <= 0} />
        <LineaViva puntos={DESPLOME} progreso={pCae} color={GRAF.rojo} />
      </AbsoluteFill>
      {/* línea de la Señora Mercado */}
      <LineaViva puntos={SENORA} progreso={pSen} color={GRAF.azul} relleno punta={false} />
      {pSen > 0 ? (
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform={`translate(${pSenora.x} ${pSenora.y - 80 - brinca})`}>
            {/* la canasta con cara tranquila, llena de cositas */}
            <circle cx={-34} cy={-46} r={20} fill="#F87171" />
            <circle cx={0} cy={-56} r={22} fill="#FBBF24" />
            <circle cx={34} cy={-44} r={19} fill="#34D399" />
            <rect x={-20} y={-80} width={14} height={34} rx={6} fill="#A78BFA" />
            <path d="M-74 -30 L74 -30 L58 60 L-58 60 Z" fill="#B45309" />
            <path d="M-66 0 L66 0 M-62 30 L62 30" stroke="#78350F" strokeWidth={5} />
            <path d="M-56 -30 Q0 -120 56 -30" stroke="#78350F" strokeWidth={8} fill="none" />
            <Cara x={0} y={18} escala={0.42} gesto="feliz" />
          </g>
        </svg>
      ) : null}
      {/* el Cuñado, a la izquierda */}
      <Cunado
        x={185}
        y={1300}
        escala={0.78}
        ojos={estado === "cae" ? "sorpresa" : estado === "estrategia" ? (tic ? "guino" : "abiertos") : estado === "senora" ? "abajo" : "abiertos"}
        boca={estado === "cae" ? "o" : estado === "senora" ? "preocupado" : "sonrisa"}
        celular={estado === "sube" || estado === "estrategia"}
        desinfla={interpolate(t, [tCae, tCae + 0.8], [0, 1], clamp)}
      />
      {/* cifra viva arriba */}
      {estado === "sube" && t > en(inicios, "hook", 1.9) ? <CifraViva texto={`+${cifra} %`} etiqueta="en una semana" color={GRAF.verde} y={420} golpe={golpe} /> : null}
      {estado === "senora" ? <CifraViva texto="↗ despacito" etiqueta="" color={GRAF.azul} y={260} /> : null}
      {/* anotaciones a mano */}
      {t < tSen + 0.4 ? <Anotacion texto="«Es estrategia»" x={560} y={1080} ancho={420} haciaX={gx(830)} haciaY={1190} desde={en(inicios, "estrategia", 1.7)} tam={64} /> : null}
      {t < en(inicios, "senora", 0) ? null : (
        <Anotacion
          texto="Fondo indexado = comprar un poquito de todo el mercado (no ganarle)"
          x={330}
          y={520}
          ancho={620}
          haciaX={gx(610)}
          haciaY={890}
          desde={en(inicios, "senora", 2.0)}
          color="#C7D2FE"
          tam={50}
        />
      )}
      {t > en(inicios, "senora", 4.0) ? (
        <div style={{ position: "absolute", left: gx(540), top: 1080, fontFamily: F.caveat, fontWeight: 700, fontSize: 40, color: "#C7D2FE", opacity: interpolate(t, [en(inicios, "senora", 4.0), en(inicios, "senora", 4.4)], [0, 1], clamp) }}>
          (también baja a ratos)
        </div>
      ) : null}
      <PieGrafica texto="Ejemplo hipotético · todo lo invertido sube y baja" y={1335} />
      {/* sonido */}
      <Sfx s="riser" volumen={0.3} en={en(inicios, "hook", 1.8)} />
      <Sfx s="ding" volumen={0.4} en={en(inicios, "hook", 3.35)} />
      <SfxX s="rebobina" en={tCae} volumen={0.35} rate={0.6} />
      <Sfx s="impacto" volumen={0.5} en={tCae + 0.85} />
      <Sfx s="pop" volumen={0.35} en={en(inicios, "estrategia", 1.7)} />
      <Sfx s="swoosh" volumen={0.25} en={en(inicios, "senora", 2.0)} />
    </AbsoluteFill>
  );
};

/* ---------- escenas ---------- */

const Hook: React.FC = () => {
  const t = useSeg();
  const flash = interpolate(t, [3.55, 3.6, 3.95], [0, 1, 0], clamp);
  return (
    <AbsoluteFill>
      {t < 2.35 ? <RotuloTrailer texto="EN UN MUNDO DONDE TODOS AHORRAN…" desde={-1} y={236} tam={64} /> : <RotuloTrailer texto="UN HOMBRE. UNA CAPTURA DE PANTALLA." desde={2.35} y={236} tam={64} />}
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
      <Sfx s="click" volumen={0.5} en={3.55} />
      <Sfx s="impacto" volumen={0.45} en={0} />
    </AbsoluteFill>
  );
};

/** La captura se queda congelada en un marco dorado. */
const Captura: React.FC = () => {
  const t = useSeg();
  const k = entrada(t, 0.15, 0.4);
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 300,
          top: 420,
          width: 680,
          height: 640,
          border: "16px solid #D4A017",
          borderRadius: 10,
          boxShadow: "0 0 0 6px #8A6A0A, 0 0 60px rgba(212,160,23,0.55), inset 0 0 40px rgba(212,160,23,0.35)",
          transform: `scale(${1.25 - 0.25 * k}) rotate(${-2 * k}deg)`,
          opacity: Math.min(1, k * 1.5),
        }}
      >
        <div style={{ position: "absolute", bottom: -78, left: 0, right: 0, textAlign: "center", fontFamily: FG.mono, fontSize: 28, color: "#FDE68A" }}>
          captura_FINAL_definitiva(3).png
        </div>
      </div>
      <Sfx s="pop" volumen={0.4} en={0.2} />
    </AbsoluteFill>
  );
};

const Martes: React.FC = () => <RotuloTrailer texto="ESTE MARTES…" desde={0} y={300} tam={130} color="#F87171" />;

const Navidad: React.FC = () => {
  const t = useSeg();
  const k = entrada(t, 0, 0.4);
  const zzz = (t * 0.8) % 1;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#2B1408, #4A1F0B)" }}>
      {/* ventana con nieve y papel picado */}
      <div style={{ position: "absolute", left: 140, top: 430, width: 360, height: 300, background: "#0B1026", border: "14px solid #7C2D12", borderRadius: 12, overflow: "hidden" }}>
        {Array.from({ length: 18 }).map((_, i) => (
          <div key={i} style={{ position: "absolute", left: (i * 53) % 340, top: ((i * 37 + t * 60) % 300) - 10, width: 8, height: 8, borderRadius: 4, background: "#fff", opacity: 0.8 }} />
        ))}
      </div>
      {/* esfera navideña */}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d="M600 430 Q760 520 940 430" stroke="#16A34A" strokeWidth={14} fill="none" />
        {[640, 720, 800, 880].map((x, i) => (
          <circle key={x} cx={x} cy={455 + Math.sin(((x - 600) / 340) * Math.PI) * 36} r={16} fill={["#DC2626", "#FACC15", "#38BDF8", "#DC2626"][i]} opacity={0.6 + 0.4 * Math.abs(Math.sin(t * 4 + i))} />
        ))}
      </svg>
      {/* la familia */}
      <PersonaPlana x={260} y={1130} escala={0.85} cuerpo="#7C3AED" cuerpo2="#5B21B6" ojos="cerrados" boca="plana" semilla={1.1} />
      <PersonaPlana x={500} y={1130} escala={0.9} cuerpo="#DB2777" cuerpo2="#9D174D" ojos="abajo" boca="plana" semilla={2.4} />
      <div style={{ position: "absolute", left: 300, top: 690 - zzz * 60, fontFamily: F.caveat, fontWeight: 700, fontSize: 54 + zzz * 20, color: "#E9D5FF", opacity: 1 - zzz }}>Zzz</div>
      <Cunado x={790} y={1130} escala={0.95} boca="sonrisa" celular />
      {/* mesa */}
      <div style={{ position: "absolute", left: 60, right: 60, top: 1000, height: 260, background: "#B91C1C", borderRadius: "24px 24px 6px 6px", boxShadow: "0 -6px 0 #7F1D1D inset" }} />
      {[180, 420, 660, 880].map((x) => (
        <div key={x} style={{ position: "absolute", left: x - 70, top: 1030, width: 140, height: 46, borderRadius: "50%", background: "#F8FAFC", boxShadow: "inset 0 -6px 0 #CBD5E1" }} />
      ))}
      <div style={{ position: "absolute", left: 530, top: 930, width: 26, height: 80, background: "#FEF3C7", borderRadius: 6 }} />
      <div style={{ position: "absolute", left: 531, top: 900 + Math.sin(t * 9) * 3, width: 24, height: 34, background: "#FBBF24", borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", boxShadow: "0 0 30px #FBBF24" }} />
      <div style={{ position: "absolute", top: 240, left: 90, right: 120, textAlign: "center", opacity: k }}>
        <div style={{ fontFamily: F.anton, fontSize: 96, color: "#fff", letterSpacing: 3 }}>DICIEMBRE</div>
        <div style={{ fontFamily: F.caveat, fontWeight: 700, fontSize: 60, color: "#FDE68A", marginTop: -6 }}>la captura, otra vez</div>
      </div>
      <Sfx s="whoosh" volumen={0.3} en={0} />
      <Sfx s="pop" volumen={0.3} en={1.6} />
    </AbsoluteFill>
  );
};

const B15: React.FC = () => {
  const t = useSeg();
  const k = interpolate(t, [0, 0.25], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <div
        style={{
          position: "absolute",
          left: 110,
          right: 140,
          top: 640,
          border: "8px solid #fff",
          padding: "34px 36px",
          display: "flex",
          gap: 34,
          alignItems: "center",
          opacity: k,
          color: "#fff",
        }}
      >
        <div style={{ fontFamily: F.anton, fontSize: 170, lineHeight: 1, border: "8px solid #fff", padding: "6px 22px", flex: "none" }}>B15</div>
        <div style={{ fontFamily: F.anton, fontSize: 54, lineHeight: 1.12, letterSpacing: 1 }}>
          CONTIENE ESCENAS
          <br />
          DE CAPTURAS
          <br />
          DE PANTALLA
        </div>
      </div>
      <div style={{ position: "absolute", left: 110, right: 140, top: 560, fontFamily: FG.mono, fontSize: 30, color: "#9CA3AF", opacity: k }}>CLASIFICACIÓN</div>
      <SfxX s="bombo" en={0} volumen={0.5} />
    </AbsoluteFill>
  );
};

const Cierre: React.FC = () => {
  const t = useSeg();
  const titulo = entrada(t, 0.1, 0.5);
  const brillo = interpolate(t, [0.4, 1.4], [-30, 130], clamp);
  const etiqueta = entrada(t, 1.75, 0.35);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #1F2937, #000 70%)" }}>
      <div style={{ position: "absolute", top: 300, left: 90, right: 120, textAlign: "center", fontFamily: FG.mono, fontSize: 32, color: "#9CA3AF", letterSpacing: 6 }}>
        BASADA EN HECHOS REALES
      </div>
      <div style={{ position: "absolute", top: 470, left: 60, right: 90, textAlign: "center", transform: `scale(${0.8 + 0.2 * titulo})`, opacity: titulo }}>
        <div style={{ fontFamily: F.anton, fontSize: 58, color: "#fff", letterSpacing: 10 }}>PRÓXIMAMENTE</div>
        <div
          style={{
            fontFamily: F.anton,
            fontSize: 150,
            lineHeight: 1.3,
            letterSpacing: 4,
            backgroundImage: `linear-gradient(100deg, #B8860B 0%, #FDE68A ${brillo - 15}%, #fff ${brillo}%, #FDE68A ${brillo + 15}%, #B8860B 100%)`,
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          EL CUÑADO 2
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 870,
          left: 90,
          right: 120,
          textAlign: "center",
          fontFamily: F.caveat,
          fontWeight: 700,
          fontSize: 84,
          color: "#FDE68A",
          transform: `scale(${0.7 + 0.3 * etiqueta}) rotate(-2deg)`,
          opacity: etiqueta,
        }}
      >
        Etiqueta a tu cuñado 👇
      </div>
      <div style={{ position: "absolute", top: 1180, left: 90, right: 120, textAlign: "center", fontFamily: F.roboto, fontSize: 30, color: "#D1D5DB", lineHeight: 1.3 }}>
        Todo lo invertido sube y baja. Rendimientos pasados no garantizan rendimientos futuros.
      </div>
      <Aviso hipotetico y={1300} />
      <SfxX s="bombo" en={0.1} volumen={0.55} />
      <SfxX s="bombo" en={1.75} volumen={0.45} />
      <SfxX s="bombo" en={3.9} volumen={0.6} />
    </AbsoluteFill>
  );
};

const ESCENAS: DefEscena[] = [
  { id: "hook", render: () => <Hook /> },
  { id: "gane", render: () => <Captura /> },
  { id: "martes", render: () => <Martes /> },
  { id: "estrategia", render: () => null },
  { id: "senora", render: () => null },
  { id: "navidad", render: () => <Navidad /> },
  { id: "b15", render: () => <B15 />, estiloSub: "ninguno" },
  { id: "cierre", render: () => <Cierre />, estiloSub: "ninguno" },
];

export const W4935: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W4935}
      pista="minimal-ambient-tech.mp3"
      subtitulos="limpio"
      subY={440}
      fondoFijo={({ inicios }) => <Grafica inicios={inicios} />}
      capa={() => <Franjas />}
    />
  ) : null;

const Franjas: React.FC = () => {
  const f = useCurrentFrame();
  return <FranjasCine arriba={200} abajo={250} abre={interpolate(f, [0, 8], [0.6, 1], clamp)} />;
};
