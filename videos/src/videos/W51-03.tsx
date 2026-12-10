// W51-03 · «La prueba gratis termina en 3… 2… 1» · POV mudo con contador que baja (H51).
// Sin voz: el contador rojo de arriba (marcador tipo HUD, TECNICAS #13) manda todo el vídeo, el celular cuenta la
// historia y el final corta a «MARZO» con el mismo plano del fotograma 0 (bucle perfecto, TECNICAS #10).
// App inventada («StreamPlus+»), sin marcas ni cifras reales. Todo DIBUJO.
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { fontFamily } from "../brand";
import { Aviso, clamp, entrada, F, FG, PreguntaFinal } from "../estilos";

export const DURACION_W5103 = 560; // 18,7 s a 30 fps

// Tramos (segundos)
const T = { dos: 2.6, uno: 5.4, horas: 8.6, final: 11.6, cargo: 13.7, gato: 16.0, marzo: 17.9, bucle: 18.25 };

const ROJO = "#EF4444";
const MORADO = "#7C3AED";

const pad = (n: number) => String(Math.max(0, Math.floor(n))).padStart(2, "0");

/** Lo que marca el contador en cada segundo del vídeo. */
const contador = (t: number): { d: number; h: number; m: number; s: number } => {
  if (t < 0.5 || t >= T.bucle) return { d: 3, h: 0, m: 0, s: 0 };
  if (t < T.dos) return { d: 2, h: 23, m: 59, s: 59 - Math.floor(t - 0.5) };
  if (t < T.uno) return { d: 1, h: 23, m: 59, s: 59 - Math.floor(t - T.dos) };
  if (t < T.horas) return { d: 0, h: 23, m: 59, s: 59 - Math.floor(t - T.uno) };
  if (t < T.final) return { d: 0, h: 2, m: 59, s: 59 - Math.floor((t - T.horas) * 3) };
  if (t < T.cargo) return { d: 0, h: 0, m: 0, s: Math.max(1, 3 - Math.floor((t - T.final) / ((T.cargo - T.final) / 3))) };
  return { d: 0, h: 0, m: 0, s: 0 };
};

/** Etiqueta grande debajo del contador. */
const etiqueta = (t: number): { a: string; b?: string; desde: number } => {
  if (t < T.dos) return { a: "TERMINA EN 3 DÍAS", desde: -1 };
  if (t < T.uno) return { a: "2 DÍAS", b: "«ahorita la cancelo»", desde: T.dos };
  if (t < T.horas) return { a: "1 DÍA", b: "¿Dónde está el botón?", desde: T.uno };
  if (t < T.final) return { a: "3 HORAS", b: "«¿Por qué te vas? (1/14)»", desde: T.horas };
  if (t < T.cargo) return { a: "ÚLTIMOS SEGUNDOS", desde: T.final };
  if (t < T.gato) return { a: "CARGO REALIZADO ✅", desde: T.cargo };
  if (t < T.marzo) return { a: "…", desde: T.gato };
  if (t < T.bucle) return { a: "MARZO", desde: T.marzo };
  return { a: "TERMINA EN 3 DÍAS", desde: -1 };
};

/* ---------- Contador (HUD) ---------- */
const Contador: React.FC<{ t: number }> = ({ t }) => {
  const c = contador(t);
  const cobrado = t >= T.cargo && t < T.bucle;
  const urgente = t >= T.final && t < T.cargo;
  const late = urgente ? 1 + 0.06 * Math.abs(Math.sin(t * Math.PI * 1.5)) : 1;
  const tiembla = urgente ? Math.sin(t * 90) * 6 : 0;
  const texto = c.d > 0 ? `${c.d}d ${pad(c.h)}:${pad(c.m)}:${pad(c.s)}` : `${pad(c.h)}:${pad(c.m)}:${pad(c.s)}`;
  return (
    <div style={{ position: "absolute", top: 232, left: 90, right: 120, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          background: cobrado ? "#111827" : ROJO,
          borderRadius: 34,
          padding: "16px 36px 20px",
          textAlign: "center",
          boxShadow: `0 0 ${urgente ? 70 : 40}px rgba(239,68,68,${urgente ? 0.8 : 0.45})`,
          scale: String(late),
          translate: `${tiembla}px 0px`,
          border: cobrado ? `5px solid ${ROJO}` : "none",
        }}
      >
        <div style={{ fontFamily: F.roboto, fontWeight: 900, fontSize: 34, letterSpacing: 4, color: "#FFE4E6" }}>PRUEBA GRATIS · TERMINA EN</div>
        <div style={{ fontFamily: FG.mono, fontWeight: 800, fontSize: 118, lineHeight: 1.05, color: "#fff", fontVariantNumeric: "tabular-nums", letterSpacing: -2 }}>{texto}</div>
      </div>
    </div>
  );
};

const Etiqueta: React.FC<{ t: number }> = ({ t }) => {
  const e = etiqueta(t);
  const k = e.desde < 0 ? 1 : Math.min(1, entrada(t, e.desde, 0.28));
  const marzo = e.a === "MARZO";
  return (
    <div style={{ position: "absolute", top: 482, left: 90, right: 120, textAlign: "center", fontFamily, scale: String(0.7 + 0.3 * k), opacity: Math.min(1, k * 1.6) }}>
      <div style={{ fontWeight: 900, fontSize: marzo ? 120 : 76, color: marzo ? "#FDE68A" : "#fff", letterSpacing: marzo ? 10 : 0, textShadow: "0 6px 24px rgba(0,0,0,0.6)", lineHeight: 1.05 }}>{e.a}</div>
      {e.b ? <div style={{ marginTop: 6, fontWeight: 800, fontSize: 50, color: "#FBBF24", textShadow: "0 4px 16px rgba(0,0,0,0.6)" }}>{e.b}</div> : null}
    </div>
  );
};

/* ---------- Fondo: sala de noche con la luz de la tele ---------- */
const Sala: React.FC<{ t: number }> = ({ t }) => {
  const parpadeo = 0.85 + 0.15 * Math.sin(t * 7) * Math.sin(t * 3.1);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #1E1B4B 0%, #0F0A24 55%, #07050F 100%)" }}>
      <div style={{ position: "absolute", left: -200, top: 700, width: 1500, height: 900, borderRadius: "50%", background: `radial-gradient(closest-side, rgba(124,58,237,${0.35 * parpadeo}), transparent)` }} />
      {/* respaldo del sofá */}
      <div style={{ position: "absolute", left: -60, right: -60, top: 1380, height: 700, borderRadius: "120px 120px 0 0", background: "#3B2F5C" }} />
      <div style={{ position: "absolute", left: -60, right: -60, top: 1560, height: 500, background: "#2E2450" }} />
    </AbsoluteFill>
  );
};

/* ---------- Celular ---------- */
const PX = 170, PY = 690, PW = 740, PH = 800;
const Celular: React.FC<{ children: React.ReactNode; t: number }> = ({ children, t }) => {
  const sacude = t >= T.final && t < T.cargo ? Math.sin(t * 60) * 4 : 0;
  return (
    <div style={{ position: "absolute", left: PX, top: PY, width: PW, height: PH, borderRadius: 70, background: "#0B0B0F", padding: 18, boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 0 4px #2A2A35", translate: `${sacude}px 0px` }}>
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 54, overflow: "hidden", background: "#13111C", fontFamily: F.roboto }}>{children}</div>
    </div>
  );
};

const CabeceraApp: React.FC<{ ruta?: string }> = ({ ruta }) => (
  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 120, background: "#1B1730", display: "flex", alignItems: "center", padding: "0 36px", gap: 18 }}>
    <div style={{ fontWeight: 900, fontSize: 44, color: "#fff" }}>
      Stream<span style={{ color: "#A78BFA" }}>Plus+</span>
    </div>
    {ruta ? <div style={{ flex: 1, textAlign: "right", fontSize: 26, color: "#A1A1AA", whiteSpace: "nowrap", overflow: "hidden" }}>{ruta}</div> : null}
  </div>
);

/** Pulgar que entra desde abajo y toca en (x, y) dentro del celular. */
const Pulgar: React.FC<{ x: number; y: number; toca?: boolean }> = ({ x, y, toca }) => (
  <svg width={240} height={520} viewBox="0 0 240 520" style={{ position: "absolute", left: PX + 18 + x - 70, top: PY + 18 + y - 30, overflow: "visible", filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.5))" }}>
    <path d="M 30 70 Q 30 0 90 0 Q 150 0 150 70 L 170 520 L 0 520 Z" fill="#D9A27A" />
    <path d="M 52 60 Q 52 18 90 18 Q 128 18 128 60 L 128 120 Q 90 132 52 120 Z" fill="#F2D3BE" stroke="#C48A63" strokeWidth={4} />
    {toca ? <circle cx={90} cy={30} r={70} fill="none" stroke="#fff" strokeWidth={6} opacity={0.7} /> : null}
  </svg>
);

/* ---------- Pantallas de la app ---------- */
const PantallaInicio: React.FC = () => (
  <>
    <CabeceraApp />
    <div style={{ position: "absolute", top: 150, left: 30, right: 30, height: 330, borderRadius: 30, background: "linear-gradient(135deg, #7C3AED, #DB2777)", padding: 30, color: "#fff" }}>
      <div style={{ fontSize: 30, opacity: 0.85 }}>Estreno</div>
      <div style={{ fontSize: 56, fontWeight: 900, lineHeight: 1.05, marginTop: 8 }}>Amor en la oficina</div>
      <div style={{ fontSize: 30, marginTop: 10 }}>Temporada 4 · 22 episodios</div>
      <div style={{ position: "absolute", bottom: 28, left: 30, background: "#fff", color: "#111", fontWeight: 900, fontSize: 36, borderRadius: 18, padding: "10px 30px" }}>▶ Ver ahora</div>
    </div>
    <div style={{ position: "absolute", top: 510, left: 30, right: 30, display: "flex", gap: 20 }}>
      {["#0EA5E9", "#F59E0B", "#10B981"].map((c, i) => (
        <div key={i} style={{ flex: 1, height: 220, borderRadius: 24, background: c, opacity: 0.85 }} />
      ))}
    </div>
  </>
);

const PantallaEpisodio: React.FC<{ t: number }> = ({ t }) => {
  const l = t - T.dos;
  const quedan = Math.max(1, 5 - Math.floor(Math.max(0, l - 0.9) * 3.2));
  const auto = l > 2.3;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #F97316, #7C2D12 60%, #1C1917)" }} />
      <div style={{ position: "absolute", left: 260 + Math.sin(l * 3) * 30, top: 260, width: 180, height: 180, borderRadius: 90, background: "#FDE68A", opacity: 0.9 }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 300, background: "#1C1917" }} />
      <div style={{ position: "absolute", left: 30, right: 30, bottom: 40, height: 10, borderRadius: 5, background: "rgba(255,255,255,0.3)" }}>
        <div style={{ width: `${auto ? 5 : 97}%`, height: "100%", borderRadius: 5, background: "#A78BFA" }} />
      </div>
      {l > 0.6 ? (
        <div style={{ position: "absolute", right: 30, bottom: 90, background: "rgba(0,0,0,0.8)", borderRadius: 22, padding: "18px 26px", color: "#fff", fontSize: 38, fontWeight: 700, opacity: auto ? 0 : 1, scale: String(Math.min(1, entrada(t, T.dos + 0.6, 0.25))) }}>
          Siguiente episodio en <span style={{ color: "#FBBF24", fontSize: 54 }}>{quedan}</span>
        </div>
      ) : null}
      {auto ? <div style={{ position: "absolute", left: 30, top: 40, color: "#fff", fontSize: 40, fontWeight: 900, textShadow: "0 2px 8px #000" }}>Episodio 2 de 22</div> : null}
    </>
  );
};

const MENUS = [
  { titulo: "Ajustes", fila: "Cuenta", n: 2 },
  { titulo: "Cuenta", fila: "Plan", n: 3 },
  { titulo: "Plan", fila: "Más", n: 4 },
  { titulo: "Más", fila: "Ayuda", n: 1 },
  { titulo: "Ayuda", fila: "Más opciones", n: 5 },
  { titulo: "Más opciones", fila: "¿…?", n: 3 },
];
const RELLENO = ["Perfil", "Idioma", "Subtítulos", "Descargas", "Privacidad", "Avisos"];
const DUR_MENU = (T.horas - T.uno - 0.2) / MENUS.length;

const PantallaMenus: React.FC<{ t: number }> = ({ t }) => {
  const l = t - T.uno;
  const i = Math.min(MENUS.length - 1, Math.floor(l / DUR_MENU));
  const m = MENUS[i];
  const k = (l - i * DUR_MENU) / DUR_MENU;
  const desliza = interpolate(k, [0, 0.18], [120, 0], clamp);
  const filas = RELLENO.slice(0, 6);
  filas.splice(Math.min(5, m.n), 0, m.fila);
  const ruta = MENUS.slice(0, i + 1).map((x) => x.titulo).join(" › ");
  return (
    <>
      <CabeceraApp ruta={ruta} />
      <div style={{ position: "absolute", top: 140, left: 0, right: 0, translate: `${desliza}px 0px` }}>
        <div style={{ fontSize: 54, fontWeight: 900, color: "#fff", padding: "0 36px 16px" }}>‹ {m.titulo}</div>
        {filas.slice(0, 7).map((f, j) => {
          const es = f === m.fila;
          const pulsada = es && k > 0.62;
          return (
            <div key={j} style={{ fontSize: 40, color: es ? "#fff" : "#71717A", padding: "18px 36px", borderBottom: "2px solid #27272A", background: pulsada ? "#4C1D95" : "transparent", display: "flex", justifyContent: "space-between", fontWeight: es ? 700 : 400 }}>
              <span>{f}</span>
              <span>›</span>
            </div>
          );
        })}
      </div>
    </>
  );
};

const PantallaEncuesta: React.FC<{ t: number }> = ({ t }) => {
  const l = t - T.horas;
  const total = 14 + Math.floor(Math.max(0, l - 0.8) * 2.2);
  const barra = interpolate(l, [0, 0.8, 3], [12, 12, 1], clamp);
  const opciones = ["Es muy caro", "Ya no lo uso", "Solo era la prueba", "Otro (explica en 500 palabras)"];
  const marcada = l > 0.5 ? 2 : -1;
  return (
    <>
      <CabeceraApp />
      <div style={{ position: "absolute", top: 150, left: 36, right: 36, color: "#fff" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32, color: "#A1A1AA" }}>
          <span>Pregunta 1 de {total}</span>
          <span style={{ color: "#F87171" }}>{l > 1 ? "◀ retrocediendo" : ""}</span>
        </div>
        <div style={{ height: 16, borderRadius: 8, background: "#27272A", marginTop: 14 }}>
          <div style={{ width: `${barra}%`, height: "100%", borderRadius: 8, background: "#A78BFA" }} />
        </div>
        <div style={{ fontSize: 56, fontWeight: 900, marginTop: 34, lineHeight: 1.1 }}>¿Por qué te vas? 🥺</div>
        {opciones.map((o, j) => (
          <div key={j} style={{ display: "flex", gap: 22, alignItems: "center", fontSize: 38, marginTop: 26, color: j === marcada ? "#fff" : "#D4D4D8" }}>
            <span style={{ width: 44, height: 44, borderRadius: 22, border: "4px solid #A78BFA", background: j === marcada ? "#A78BFA" : "transparent", flex: "none" }} />
            {o}
          </div>
        ))}
        <div style={{ marginTop: 40, textAlign: "center", fontSize: 38, fontWeight: 900, background: "#3F3F46", color: "#A1A1AA", borderRadius: 20, padding: "18px 0" }}>Siguiente (13 más)</div>
      </div>
    </>
  );
};

const PantallaCancelar: React.FC<{ t: number }> = ({ t }) => {
  const notifEn = T.cargo - 1 / 30; // un fotograma antes del toque
  const n = interpolate(t, [notifEn, notifEn + 0.12], [-320, 0], clamp);
  const hayNotif = t >= notifEn;
  return (
    <>
      <CabeceraApp ruta="Más opciones › Cancelar" />
      <div style={{ position: "absolute", top: 170, left: 36, right: 36, color: "#fff", textAlign: "center" }}>
        <div style={{ fontSize: 46, fontWeight: 900, lineHeight: 1.15 }}>¿Seguro? Te vamos a extrañar 💔</div>
        <div style={{ fontSize: 32, color: "#A1A1AA", marginTop: 16 }}>Perderás «Amor en la oficina» T4</div>
      </div>
      <div style={{ position: "absolute", top: 470, left: 90, right: 90, height: 130, borderRadius: 30, background: ROJO, color: "#fff", fontWeight: 900, fontSize: 60, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 40px rgba(239,68,68,0.6)" }}>CANCELAR</div>
      <div style={{ position: "absolute", top: 640, left: 0, right: 0, textAlign: "center", color: "#71717A", fontSize: 30 }}>Seguir viendo</div>
      {hayNotif ? (
        <div style={{ position: "absolute", top: 380 + n, left: 18, right: 18, background: "rgba(250,250,250,0.98)", borderRadius: 30, padding: "22px 26px", boxShadow: "0 20px 50px rgba(0,0,0,0.6)", display: "flex", gap: 18 }}>
          <div style={{ width: 76, height: 76, borderRadius: 18, background: MORADO, color: "#fff", fontWeight: 900, fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>S+</div>
          <div style={{ color: "#111827" }}>
            <div style={{ fontSize: 26, color: "#6B7280" }}>StreamPlus+ · ahora</div>
            <div style={{ fontSize: 38, fontWeight: 900 }}>Cargo realizado ✅</div>
            <div style={{ fontSize: 31, lineHeight: 1.2 }}>Gracias por seguir con nosotros 💛 Te vemos en marzo</div>
          </div>
        </div>
      ) : null}
    </>
  );
};

/* ---------- El gato que lo ha visto todo ---------- */
const Gato: React.FC<{ t: number }> = ({ t }) => {
  const l = t - T.gato;
  const k = Math.min(1, entrada(t, T.gato, 0.35));
  const niega = l > 0.3 ? Math.sin((l - 0.3) * 4.2) * 14 : 0;
  const parpadea = Math.floor(l * 30) % 50 < 3;
  return (
    <svg width={760} height={760} viewBox="0 0 760 760" style={{ position: "absolute", left: 160, top: 690, overflow: "visible", opacity: Math.min(1, k * 1.5), translate: `0px ${(1 - k) * 120}px` }}>
      {/* cuerpo */}
      <ellipse cx={380} cy={600} rx={250} ry={170} fill="#F59E0B" />
      <path d="M 600 640 Q 720 560 690 440" stroke="#F59E0B" strokeWidth={46} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${niega} 380 360)`}>
        {/* orejas */}
        <path d="M 210 260 L 230 90 L 340 200 Z" fill="#F59E0B" />
        <path d="M 550 260 L 530 90 L 420 200 Z" fill="#F59E0B" />
        <path d="M 235 230 L 245 130 L 310 200 Z" fill="#FCA5A5" />
        <path d="M 525 230 L 515 130 L 450 200 Z" fill="#FCA5A5" />
        <circle cx={380} cy={340} r={190} fill="#F59E0B" />
        {/* rayas */}
        <path d="M 330 160 L 340 220 M 380 152 L 380 218 M 430 160 L 420 220" stroke="#B45309" strokeWidth={14} strokeLinecap="round" />
        {/* ojos de decepción: medio cerrados */}
        {[310, 450].map((x, i) => (
          <g key={i}>
            <ellipse cx={x} cy={330} rx={40} ry={parpadea ? 3 : 34} fill="#FEF3C7" />
            {!parpadea ? <ellipse cx={x} cy={344} rx={14} ry={20} fill="#111" /> : null}
            {!parpadea ? <rect x={x - 44} y={290} width={88} height={34} fill="#F59E0B" /> : null}
            <path d={`M ${x - 44} 292 L ${x + 44} 292`} stroke="#B45309" strokeWidth={8} strokeLinecap="round" />
          </g>
        ))}
        <path d="M 365 400 L 395 400 L 380 418 Z" fill="#DB2777" />
        <path d="M 350 450 Q 380 438 410 450" stroke="#7C2D12" strokeWidth={7} fill="none" strokeLinecap="round" />
        {[-1, 1].map((s) => (
          <g key={s} stroke="#7C2D12" strokeWidth={4} strokeLinecap="round">
            <path d={`M ${380 + s * 60} 410 L ${380 + s * 170} 395`} />
            <path d={`M ${380 + s * 60} 425 L ${380 + s * 170} 435`} />
          </g>
        ))}
      </g>
    </svg>
  );
};

/* ---------- Sonido ---------- */
const S: React.FC<{ src: string; en: number; vol?: number; dur?: number; rate?: number; loop?: boolean }> = ({ src, en, vol = 0.4, dur = 2, rate = 1, loop }) => (
  <Sequence from={Math.round(en * 30)} durationInFrames={Math.max(1, Math.round(dur * 30))} layout="none">
    <Audio src={staticFile(src)} volume={vol} playbackRate={rate} loop={loop} />
  </Sequence>
);

const Sonido: React.FC = () => (
  <>
    <Audio src={staticFile("musica/long-day.mp3")} volume={(f) => 0.14 * interpolate(f, [0, 10, DURACION_W5103 - 20, DURACION_W5103], [0.4, 1, 1, 0.6], clamp)} />
    {/* tic-tac de fondo: normal hasta las 3 horas, más rápido después */}
    <S src="sfx/tictac.mp3" en={0} dur={T.horas} vol={0.55} loop />
    <S src="sfx/tictac.mp3" en={T.horas} dur={T.final - T.horas} vol={0.65} rate={1.7} loop />
    <S src="sfx/notificacion.mp3" en={T.dos - 0.05} vol={0.5} dur={1} />
    <S src="sfx/click.wav" en={T.dos + 0.25} vol={0.4} dur={0.5} />
    {MENUS.map((_, i) => (
      <S key={i} src="sfx/click.wav" en={T.uno + i * DUR_MENU + DUR_MENU * 0.62} vol={0.45} dur={0.5} />
    ))}
    <S src="sfx/whoosh.wav" en={T.uno - 0.1} vol={0.25} dur={1} />
    <S src="sfx/whoosh.wav" en={T.horas - 0.1} vol={0.25} dur={1} />
    <S src="sfx/resta.mp3" en={T.horas + 1.1} vol={0.35} dur={1.5} />
    {/* 3, 2, 1 */}
    {[0, 1, 2].map((i) => (
      <S key={i} src="sfx/extra/bip.wav" en={T.final + (i * (T.cargo - T.final)) / 3} vol={0.5} dur={0.6} />
    ))}
    <S src="sfx/riser.wav" en={T.final} vol={0.3} dur={2} />
    <S src="sfx/caja-registradora.mp3" en={T.cargo - 0.03} vol={0.7} dur={2} />
    <S src="sfx/extra/grillos.wav" en={T.gato + 0.1} vol={0.35} dur={T.marzo - T.gato - 0.1} />
    <S src="sfx/impacto.wav" en={T.marzo} vol={0.45} dur={1} />
    <S src="sfx/tictac.mp3" en={T.bucle} dur={DURACION_W5103 / 30 - T.bucle} vol={0.55} />
  </>
);

/* ---------- Vídeo ---------- */
export const W5103: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const marzo = t >= T.marzo && t < T.bucle;
  const gato = t >= T.gato && t < T.marzo;
  const flash = (t >= T.cargo - 0.03 ? interpolate(t, [T.cargo - 0.03, T.cargo + 0.25], [0.55, 0], clamp) : 0) + (t >= T.marzo ? interpolate(t, [T.marzo, T.marzo + 0.2], [0.6, 0], clamp) : 0);
  return (
    <AbsoluteFill style={{ background: "#07050F" }}>
      <Sala t={t} />
      {marzo ? (
        <AbsoluteFill style={{ background: "#0B0B0F" }} />
      ) : gato ? (
        <>
          <Gato t={t} />
          <PreguntaFinal texto="¿Tú cancelas o «el mes que viene»? 1 o 2" en={T.gato + 0.5} y={1310} tam={42} />
        </>
      ) : (
        <>
          <Celular t={t}>
            {t < T.dos || t >= T.bucle ? <PantallaInicio /> : t < T.uno ? <PantallaEpisodio t={t} /> : t < T.horas ? <PantallaMenus t={t} /> : t < T.final ? <PantallaEncuesta t={t} /> : <PantallaCancelar t={t} />}
          </Celular>
          {/* el pulgar */}
          {t >= T.dos && t < T.dos + 0.9 ? <Pulgar x={330} y={interpolate(t, [T.dos, T.dos + 0.3], [700, 430], clamp)} toca={t > T.dos + 0.25 && t < T.dos + 0.45} /> : null}
          {t >= T.uno && t < T.horas ? (() => {
            const l = t - T.uno;
            const i = Math.min(MENUS.length - 1, Math.floor(l / DUR_MENU));
            const fila = Math.min(5, MENUS[i].n);
            return <Pulgar x={360} y={140 + 90 + 74 * fila + 30} toca={(l - i * DUR_MENU) / DUR_MENU > 0.62} />;
          })() : null}
          {t >= T.final && t < T.cargo + 0.5 ? <Pulgar x={350} y={interpolate(t, [T.final, T.cargo - 0.05], [760, 520], clamp)} toca={t >= T.cargo - 0.05} /> : null}
        </>
      )}
      <Contador t={t} />
      <Etiqueta t={t} />
      {t >= T.gato && t < T.bucle ? <Aviso y={1520} /> : null}
      <AbsoluteFill style={{ background: "#fff", opacity: flash, pointerEvents: "none" }} />
      <Sonido />
    </AbsoluteFill>
  );
};
