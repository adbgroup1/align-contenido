import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { DefEscena, Escena, Expresion, Montaje, Personaje, Pose, PropsVoz, Sfx, useSpring } from "../kit";
import { Aviso, clamp, F, Meme, useSeg } from "../estilos";

// W50-06 · «Le dije a mi familia que me subieron el sueldo» · Reel · estilo meme (franja blanca + reacción) ·
// situación de un plano: la mesa del comedor con la familia de frente, zoom de meme a quien habla.
// H34 (situación de un plano) + H25 (línea citable «Trescientos… al mes») + H28 (sin lección) + H26 (sin CTA).
// CIERRE silencio: «Al mes.» + grillos + la familia vuelve a comer a la vez + el Primo, en su silla, pasa la salsa.

export const EXTRA_W5006: Record<string, number> = { hook: 0.1, licenciado: -0.15, casa: -0.15, casita: -0.15, primo: -0.2, cuanto: -0.1, trescientos: 0.15, dia: -0.1, mes: 2.2 };

const TEXTO = "le dije a mi familia que me subieron el sueldo";
const ALTO = 520;
const MESA_Y = 1100;
const PIE_Y = 1190;

type Quien = "mama" | "tia" | "primo" | "abuelita";
const X: Record<Quien, number> = { mama: 175, tia: 395, primo: 615, abuelita: 835 };
const ESC = 1.45;

type Estado = Partial<Record<Quien, { expresion?: Expresion; pose?: Pose; mirar?: "izq" | "der" | "frente" }>>;

const SfxX: React.FC<{ s: string; en?: number; volumen?: number }> = ({ s, en = 0, volumen = 0.4 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(en * fps))} layout="none" durationInFrames={Math.round(2 * fps)}>
      <Audio src={staticFile(`sfx/extra/${s}.wav`)} volume={volumen} />
    </Sequence>
  );
};

/** Pared del comedor con papel picado. */
const Comedor: React.FC = () => {
  const t = useSeg();
  const colores = ["#EC4899", "#F59E0B", "#10B981", "#3B82F6", "#8B5CF6", "#EF4444"];
  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #FDE7C2 0%, #F8D49A 100%)" }}>
      <svg width={1080} height={1400} style={{ position: "absolute", left: 0, top: 500 }}>
        <path d="M0 40 Q540 110 1080 40" stroke="#7C5A3A" strokeWidth={4} fill="none" />
        {Array.from({ length: 11 }).map((_, i) => {
          const x = 30 + i * 98;
          const y = 40 + Math.sin((x / 1080) * Math.PI) * 50;
          const r = Math.sin(t * 2 + i) * 5;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
              <path d="M0 0 h70 v70 l-12 -10 l-12 10 l-11 -10 l-12 10 l-11 -10 l-12 10 Z" fill={colores[i % colores.length]} opacity={0.9} />
              <circle cx={35} cy={30} r={10} fill="#FDE7C2" />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const Abuelita: React.FC<{ e?: Expresion; mirar?: "izq" | "der" | "frente" }> = ({ e = "feliz", mirar = "frente" }) => {
  const esc = ESC;
  const x = X.abuelita;
  const caja = { left: x - 100 * esc, top: PIE_Y - 260 * esc, width: 200 * esc, height: 260 * esc };
  return (
    <>
      <svg style={{ position: "absolute", ...caja, overflow: "visible" }} viewBox="0 0 200 260">
        <circle cx={100} cy={20} r={28} fill="#D1D5DB" stroke="#6B7280" strokeWidth={4} />
      </svg>
      <Personaje x={x} y={PIE_Y} escala={esc} color="#C4B5FD" expresion={e} mirar={mirar} accesorio="gafas" semilla={4} />
      <svg style={{ position: "absolute", ...caja, overflow: "visible" }} viewBox="0 0 200 260">
        <path d="M36 158 Q100 136 164 158 L170 210 Q100 196 30 210 Z" fill="#7C3AED" opacity={0.85} />
      </svg>
    </>
  );
};

const Familia: React.FC<{ estado?: Estado; primoFuera?: boolean; comen?: boolean; salsa?: number }> = ({ estado = {}, primoFuera = false, comen = false, salsa }) => {
  const t = useSeg();
  const st = (q: Quien) => estado[q] ?? {};
  const bote = (k: number) => (comen ? Math.abs(Math.sin(t * 6 + k)) * 12 : 0);
  const salsaK = salsa === undefined ? 0 : interpolate(t, [salsa, salsa + 0.6], [0, 1], clamp);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, translate: `0px ${bote(0)}px` }}>
        <Personaje x={X.mama} y={PIE_Y} escala={ESC} color="#F472B6" expresion={st("mama").expresion ?? "feliz"} pose={st("mama").pose} mirar={st("mama").mirar ?? "der"} accesorio="lazo" colorAccesorio="#DC2626" semilla={1} />
      </div>
      <div style={{ position: "absolute", inset: 0, translate: `0px ${bote(1)}px` }}>
        <Personaje x={X.tia} y={PIE_Y} escala={ESC} color="#FB923C" expresion={st("tia").expresion ?? "feliz"} pose={st("tia").pose} mirar={st("tia").mirar ?? "der"} accesorio="gafas" semilla={2} />
      </div>
      {!primoFuera ? (
        <div style={{ position: "absolute", inset: 0, translate: `0px ${bote(2)}px` }}>
          <Personaje x={X.primo} y={PIE_Y} escala={ESC} color="#22C55E" expresion={st("primo").expresion ?? "feliz"} pose={st("primo").pose} mirar={st("primo").mirar ?? "izq"} accesorio="gorra" colorAccesorio="#1D4ED8" semilla={3} />
        </div>
      ) : null}
      <div style={{ position: "absolute", inset: 0, translate: `0px ${bote(3)}px` }}>
        <Abuelita e={st("abuelita").expresion ?? "feliz"} mirar={st("abuelita").mirar ?? "izq"} />
      </div>
      {/* mesa con mantel */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={40} y={MESA_Y} width={1000} height={340} rx={14} fill="#FFFFFF" />
        {Array.from({ length: 10 }).map((_, i) => (
          <rect key={i} x={40 + i * 100} y={MESA_Y} width={50} height={340} fill="#FEE2E2" />
        ))}
        <rect x={40} y={MESA_Y} width={1000} height={18} fill="#DC2626" opacity={0.8} />
        {[175, 395, 615, 835].map((x) => (
          <ellipse key={x} cx={x} cy={MESA_Y + 30} rx={80} ry={20} fill="#F3F4F6" stroke="#9CA3AF" strokeWidth={4} />
        ))}
        {/* tortillero */}
        <ellipse cx={505} cy={MESA_Y + 10} rx={60} ry={26} fill="#EA580C" />
      </svg>
      {/* la salsa: el Primo la pasa como si nada */}
      <svg width={60} height={110} style={{ position: "absolute", left: 700 - salsaK * 180, top: MESA_Y - 90 + salsaK * 160, scale: String(1 + salsaK * 0.8) }}>
        <rect x={14} y={0} width={32} height={24} rx={6} fill="#111827" />
        <rect x={6} y={22} width={48} height={84} rx={14} fill="#B91C1C" />
        <rect x={12} y={50} width={36} height={28} rx={4} fill="#FDE68A" />
      </svg>
    </>
  );
};

/** Zoom de meme: salta hacia (x, y) con muelle. */
const Zoom: React.FC<{ x: number; z: number; en?: number; children: React.ReactNode }> = ({ x, z, en = 0, children }) => {
  const s = useSpring(en, 16, 0.4);
  const k = 1 + (z - 1) * s;
  return <div style={{ position: "absolute", inset: 0, scale: String(k), transformOrigin: `${x}px 1000px` }}>{children}</div>;
};

const Plano: React.FC<{ z?: number; zx?: number; en?: number; children?: React.ReactNode; familia?: React.ComponentProps<typeof Familia>; textos?: { en: number; texto: string }[] }> = ({ z = 1, zx = 540, en, children, familia, textos }) => (
  <Meme textos={textos ?? [{ en: 0, texto: TEXTO }]} alto={ALTO} fondo="#FDE7C2">
    <div style={{ position: "absolute", left: 0, right: 0, top: -ALTO, height: 1920 }}>
      <Zoom x={zx} z={z} en={en}>
        <Comedor />
        <Familia {...familia} />
      </Zoom>
      {children}
    </div>
  </Meme>
);

const Etiqueta: React.FC<{ texto: string; x: number; y: number; en?: number; color?: string; size?: number; rot?: number }> = ({ texto, x, y, en = 0, color = "#374151", size = 50, rot = -4 }) => {
  const s = useSpring(en, 12, 0.5);
  return <div style={{ position: "absolute", left: x, top: y, fontFamily: F.roboto, fontWeight: 700, fontSize: size, color, rotate: `${rot}deg`, scale: String(s), whiteSpace: "nowrap" }}>{texto}</div>;
};

/* ---------- escenas ---------- */
const TODOS_FRENTE = (e: Expresion): Estado => ({ mama: { expresion: e, mirar: "frente" }, tia: { expresion: e, mirar: "frente" }, primo: { expresion: e, mirar: "frente" }, abuelita: { expresion: e, mirar: "frente" } });

const Hook: React.FC = () => {
  const t = useSeg();
  const giro = t > 0.9;
  return (
    <Escena sinEntrada sonidoEntrada={null} sacudidas={[0.9]}>
      <Plano z={giro ? 1.12 : 1} en={0.9} familia={{ estado: giro ? TODOS_FRENTE("sorpresa") : {}, comen: !giro }}>
        {giro ? <Etiqueta texto="¡DUN!" x={380} y={545} en={0.9} color="#DC2626" size={120} /> : null}
      </Plano>
      <SfxX s="bombo" en={0.9} volumen={0.6} />
    </Escena>
  );
};

const Licenciado: React.FC = () => {
  const t = useSeg();
  return (
    <Escena sonidoEntrada={null}>
      <Plano z={1.7} zx={X.mama} familia={{ estado: { ...TODOS_FRENTE("sorpresa"), mama: { expresion: "triste", pose: "abraza", mirar: "frente" } } }}>
        {/* lágrimas a chorro */}
        {[0, 1, 2, 3].map((k) => {
          const p = (t * 1.8 + k * 0.25) % 1;
          return <div key={k} style={{ position: "absolute", left: 175 + (k % 2 ? 110 : -110) + (k % 2 ? 1 : -1) * p * 80, top: 800 + p * 200, width: 26, height: 34, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "#60A5FA", opacity: 1 - p }} />;
        })}
        <Etiqueta texto="(no es licenciado)" x={520} y={560} en={0.8} />
      </Plano>
      <Sfx s="pop" volumen={0.3} en={0.8} />
    </Escena>
  );
};

const Casa: React.FC = () => (
  <Escena sonidoEntrada={null}>
    <Plano z={1.7} zx={X.abuelita} familia={{ estado: { ...TODOS_FRENTE("sorpresa"), abuelita: { expresion: "feliz", mirar: "frente" } } }}>
      <Etiqueta texto="💍?" x={600} y={545} en={0.3} size={100} color="#111" rot={6} />
    </Plano>
  </Escena>
);

const Casita: React.FC = () => (
  <Escena sonidoEntrada={null}>
    <Plano z={1.7} zx={X.tia} familia={{ estado: { ...TODOS_FRENTE("neutral"), tia: { expresion: "feliz", pose: "senala", mirar: "frente" } } }}>
      {/* el tamal en la mano */}
      <svg width={160} height={90} viewBox="-80 -45 160 90" style={{ position: "absolute", left: 560, top: 880, rotate: "-25deg" }}>
        <path d="M-70 0 Q-30 -38 46 -22 L74 0 L46 22 Q-30 38 -70 0 Z" fill="#D9C27A" stroke="#5B4A12" strokeWidth={5} />
        <ellipse cx={0} cy={0} rx={38} ry={16} fill="#FDE68A" />
      </svg>
      <Etiqueta texto="🏠" x={150} y={545} en={0.8} size={100} />
    </Plano>
  </Escena>
);

const Primo: React.FC = () => {
  const s = useSpring(0.0, 13, 0.6);
  return (
    <Escena sonidoEntrada="swoosh">
      <Plano familia={{ estado: TODOS_FRENTE("sorpresa"), primoFuera: true }}>
        {/* el Primo ya está a tu lado: en primer plano */}
        <div style={{ position: "absolute", inset: 0, translate: `${(1 - s) * 500}px 0px` }}>
          <Personaje x={830} y={1950} escala={3.0} color="#22C55E" expresion="feliz" pose="saluda" mirar="izq" accesorio="gorra" colorAccesorio="#1D4ED8" semilla={3} />
        </div>
        <Etiqueta texto="(silla vacía)" x={520} y={760} en={1.2} size={36} />
      </Plano>
    </Escena>
  );
};

const Cuanto: React.FC = () => {
  const t = useSeg();
  return (
    <Escena sonidoEntrada={null}>
      <Plano z={1 + 0.12 * Math.min(1, t / 1.2)} familia={{ estado: { ...TODOS_FRENTE("pensativo"), mama: { expresion: "pensativo", mirar: "frente", pose: "senala" } }, primoFuera: true }}>
      </Plano>
      <Sfx s="riser" volumen={0.25} en={0} />
    </Escena>
  );
};

const Trescientos: React.FC = () => (
  <Escena sonidoEntrada={null} sacudidas={[0.2]}>
    <Plano z={1.18} familia={{ estado: { mama: { expresion: "sorpresa", pose: "brazos-arriba", mirar: "frente" }, tia: { expresion: "sorpresa", pose: "brazos-arriba", mirar: "frente" }, abuelita: { expresion: "sorpresa", mirar: "frente" } }, primoFuera: true }}>
      <Etiqueta texto="$300" x={380} y={540} en={0.15} color="#16A34A" size={140} />
    </Plano>
    <Sfx s="ding" volumen={0.35} en={0.2} />
  </Escena>
);

const Dia: React.FC = () => (
  <Escena sonidoEntrada={null}>
    <Plano z={1.7} zx={X.tia} familia={{ estado: { ...TODOS_FRENTE("feliz"), tia: { expresion: "feliz", pose: "brazos-arriba", mirar: "frente" } }, primoFuera: true }}>
      <Etiqueta texto="¿×30?" x={600} y={550} en={0.2} color="#16A34A" size={100} />
    </Plano>
  </Escena>
);

const Mes: React.FC = () => {
  const t = useSeg();
  const vuelven = t > 2.1;
  const s = useSpring(0.5, 12, 0.5);
  return (
    <Escena sonidoEntrada={null}>
      <Plano familia={{ estado: vuelven ? {} : TODOS_FRENTE("neutral"), comen: vuelven, salsa: 2.4 }}>
        {!vuelven ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 540, textAlign: "center", fontFamily: F.anton, fontSize: 170, color: "#111827", scale: String(s) }}>AL MES</div>
        ) : null}
        {t > 1.0 && t < 2.1 ? <Etiqueta texto="🦗" x={880} y={600} en={1.0} size={90} /> : null}
        {vuelven ? <Aviso y={1470} caja texto="Ejemplo propio · Contenido informativo, no es asesoramiento financiero." /> : null}
      </Plano>
      <SfxX s="grillos" en={0.9} volumen={0.5} />
      <Sfx s="pop" volumen={0.3} en={2.4} />
    </Escena>
  );
};

const ESCENAS: DefEscena[] = [
  { id: "hook", render: () => <Hook /> },
  { id: "licenciado", render: () => <Licenciado /> },
  { id: "casa", render: () => <Casa /> },
  { id: "casita", render: () => <Casita /> },
  { id: "primo", render: () => <Primo /> },
  { id: "cuanto", render: () => <Cuanto /> },
  { id: "trescientos", render: () => <Trescientos /> },
  { id: "dia", render: () => <Dia /> },
  { id: "mes", render: () => <Mes /> },
];

export const W5006: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? <Montaje videoId={videoId} voz={voz} escenas={ESCENAS} extra={EXTRA_W5006} pista="quiet-courtyard.mp3" nivelMusica={0.6} subtitulos="caja" subY={500} /> : null;
