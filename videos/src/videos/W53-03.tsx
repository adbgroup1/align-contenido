// W53-03 · «Te pagaron 10 % al mes… hasta el mes 4» (Día de los Inocentes, 28 dic) · narra Alain
// (H69 la estafa por dentro + H87 doble contador + H65 Alain). Encargo E-29. Estilo pizarrón (variante de `libreta`).
// Una sola metáfora: la bañera sin tapón (grifo = el dinero de los que entran, desagüe = lo que te pagan).
// Doble contador arriba: TE PAGARON sube (+100, +200, +300) y EN LA BAÑERA baja (900, 800, 700 → 0). PROGRESO: MES 1 → 4.
// Don Promesas es inventado (ninguna empresa, plataforma, persona ni cripto con nombre). El remate es para él, no para
// las víctimas. Cifras: 1,1^12 = 3,138 ≈ ×3,14; FTC: 7.900 M$ en estafas de inversión DENUNCIADAS en EE. UU. en 2025.
// Los 1.000 $ y 100 $ son un ejemplo propio («Ejemplo hipotético» en pantalla).
import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz, type Palabra } from "../kit";
import { Aviso, clamp, en, entrada, F, GIS, Pizarron, useSeg } from "../estilos";
import { Alain, type PoseAlain } from "../estilos/alain";
import { PersonaPlana } from "../estilos/documental";

export const EXTRA_W5303: Record<string, number> = { grifo: 0.4, wow: 0.2, cierre: 0.9 };

const AMARILLO = "#FDE68A";
const ROJO = "#FCA5A5";
const ROJO_F = "#EF4444";
const VERDE = "#86EFAC";
const AGUA = "#7DD3FC";
const CREMA = "#FFF1F2";

const limpia = (s: string) => s.replace(/[¡¿«»…!?:.,\[\]]/g, "").toLowerCase();
const ventana = (t: number, a: number, b: number, f = 0.3) => Math.min(entrada(t, a, f), interpolate(t, [b - 0.25, b], [1, 0], clamp));

const SfxArchivo: React.FC<{ src: string; en: number; volumen?: number }> = ({ src, en: s, volumen = 0.4 }) => (
  <Sequence from={Math.max(0, Math.round(s * 30))} layout="none" durationInFrames={75}>
    <Audio src={staticFile(src)} volume={volumen} />
  </Sequence>
);

/* ---------- Texto de gis ---------- */
const Gis: React.FC<{ x: number; y: number; size?: number; color?: string; k?: number; w?: number; rot?: number; children: React.ReactNode }> = ({ x, y, size = 80, color = GIS, k = 1, w = 860, rot = -2, children }) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: size, lineHeight: 1.02, color, rotate: `${rot}deg`, opacity: Math.min(1, k), scale: String(0.7 + 0.3 * Math.min(1, k)), textShadow: "0 0 2px rgba(255,255,255,0.35)" }}>
      {children}
    </div>
  );

/* ---------- Chat dibujado a mano ---------- */
const ChatGis: React.FC<{ t: number; k: number; silencio: number }> = ({ t, k, silencio }) => {
  if (k <= 0.01) return null;
  const burbuja = (y: number, mes: number) => (
    <div key={mes} style={{ position: "absolute", left: 110, top: y, display: "flex", alignItems: "center", gap: 18 }}>
      <div style={{ padding: "8px 26px", border: `5px solid ${GIS}`, borderRadius: "28px 28px 28px 6px", fontFamily: F.caveat, fontWeight: 700, fontSize: 64, color: VERDE, rotate: `${(mes % 2 ? -1 : 1) * 1.5}deg` }}>¡ME PAGARON!</div>
      <div style={{ fontFamily: F.caveat, fontWeight: 700, fontSize: 44, color: GIS, opacity: 0.7 }}>mes {mes}</div>
    </div>
  );
  const parp = 0.55 + 0.45 * Math.abs(Math.sin(t * 3));
  return (
    <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, k) }}>
      <div style={{ position: "absolute", left: 60, top: 30, width: 796, height: 110, borderBottom: `5px solid ${GIS}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: 70, color: AMARILLO }}>INVERSIÓN 10 % !!</div>
      {burbuja(170, 1)}
      {burbuja(290, 2)}
      {burbuja(410, 3)}
      <div style={{ position: "absolute", left: 60, right: 60, top: 540, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: 50, color: ROJO, opacity: parp }}>— mes 4: Don Promesas salió del grupo —</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 610, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: 90, color: GIS, opacity: 0.35 + 0.65 * silencio, letterSpacing: 20 }}>. . .</div>
    </div>
  );
};

/* ---------- Calendario de gis ---------- */
const CalendarioGis: React.FC<{ k: number; circulo: number }> = ({ k, circulo }) => {
  if (k <= 0.01) return null;
  const x0 = 170;
  const y0 = 220;
  const c = 82;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, k) }}>
      <Gis x={28} y={60} size={78} color={AMARILLO} k={k}>28 DIC · DÍA DE LOS INOCENTES</Gis>
      <svg width={916} height={856} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 31 }, (_, i) => {
          const col = (i + 1) % 7;
          const fila = Math.floor((i + 1) / 7);
          return (
            <text key={i} x={x0 + col * c + 40} y={y0 + fila * c + 60} textAnchor="middle" fontFamily="Caveat, cursive" fontWeight={700} fontSize={48} fill={GIS} opacity={i === 27 ? 1 : 0.6}>{i + 1}</text>
          );
        })}
        {/* círculo rojo alrededor del 28 */}
        {(() => {
          const i = 27;
          const col = (i + 1) % 7;
          const fila = Math.floor((i + 1) / 7);
          const cx = x0 + col * c + 40;
          const cy = y0 + fila * c + 44;
          const L = 2 * Math.PI * 52;
          return <ellipse cx={cx} cy={cy} rx={56} ry={46} fill="none" stroke={ROJO_F} strokeWidth={8} strokeDasharray={L} strokeDashoffset={L * (1 - circulo)} transform={`rotate(-12 ${cx} ${cy})`} />;
        })()}
      </svg>
    </div>
  );
};

/* ---------- La bañera sin tapón ---------- */
const Banera: React.FC<{ t: number; nivel: number; grifo: number; desague: number; etiquetas: number; x?: number; y?: number; s?: number; rot?: number }> = ({ t, nivel, grifo, desague, etiquetas, x = 0, y = 0, s = 1, rot = 0 }) => {
  const top = 470;
  const bottom = 680;
  const agua = bottom - 14 - (bottom - top - 30) * nivel;
  return (
    <div style={{ position: "absolute", inset: 0, translate: `${x}px ${y}px`, scale: String(s), rotate: `${rot}deg`, transformOrigin: "458px 600px" }}>
      <svg width={916} height={856} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <defs>
          <clipPath id="tina">
            <path d={`M190 ${top} L726 ${top} Q726 ${bottom} 620 ${bottom} L296 ${bottom} Q190 ${bottom} 190 ${top} Z`} />
          </clipPath>
        </defs>
        {/* agua */}
        <g clipPath="url(#tina)">
          <rect x={180} y={agua} width={560} height={bottom - agua + 10} fill={AGUA} opacity={0.55} />
          <path d={`M180 ${agua} q 35 ${-8 * Math.sin(t * 4)} 70 0 t 70 0 t 70 0 t 70 0 t 70 0 t 70 0 t 70 0 t 70 0`} stroke="white" strokeWidth={4} fill="none" opacity={nivel > 0.02 ? 0.7 : 0} />
        </g>
        {/* tina de gis */}
        <path d={`M170 ${top} L746 ${top}`} stroke={GIS} strokeWidth={9} strokeLinecap="round" />
        <path d={`M190 ${top} Q190 ${bottom} 296 ${bottom} L620 ${bottom} Q726 ${bottom} 726 ${top}`} stroke={GIS} strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d={`M270 ${bottom} l-20 40 M650 ${bottom} l20 40`} stroke={GIS} strokeWidth={8} strokeLinecap="round" />
        {/* grifo */}
        <path d="M150 300 L150 360 Q150 380 175 380 L240 380 L240 400" stroke={GIS} strokeWidth={14} fill="none" strokeLinecap="round" />
        <rect x={124} y={290} width={52} height={20} rx={8} fill={GIS} />
        {grifo > 0.01 ? (
          <g opacity={grifo}>
            {Array.from({ length: 5 }, (_, i) => {
              const ph = (t * 2.2 + i * 0.2) % 1;
              return <rect key={i} x={232} y={405 + ph * (agua - 405)} width={16} height={34} rx={8} fill={AGUA} opacity={0.9} />;
            })}
          </g>
        ) : null}
        {/* desagüe sin tapón */}
        <circle cx={600} cy={bottom - 4} r={14} fill="#0B1F17" stroke={GIS} strokeWidth={5} />
        {desague > 0.01 ? (
          <g opacity={desague}>
            {Array.from({ length: 4 }, (_, i) => {
              const ph = (t * 2.6 + i * 0.25) % 1;
              return <rect key={i} x={593} y={bottom + 10 + ph * 120} width={14} height={30} rx={7} fill={AGUA} opacity={0.9 - ph * 0.6} />;
            })}
          </g>
        ) : null}
      </svg>
      {/* letrero LA INVERSIÓN */}
      <div style={{ position: "absolute", left: 330, top: 560, width: 260, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: 52, color: AMARILLO, rotate: "-3deg" }}>LA INVERSIÓN</div>
      {etiquetas > 0.01 ? (
        <>
          <div style={{ position: "absolute", left: 270, top: 300, opacity: etiquetas, fontFamily: F.caveat, fontWeight: 700, fontSize: 50, color: VERDE, padding: "0 14px", border: `4px solid ${VERDE}`, borderRadius: 14, rotate: "-5deg" }}>GRIFO = LOS NUEVOS</div>
          <div style={{ position: "absolute", left: 90, top: 745, opacity: etiquetas, fontFamily: F.caveat, fontWeight: 700, fontSize: 50, color: ROJO, padding: "0 14px", border: `4px solid ${ROJO}`, borderRadius: 14, rotate: "3deg" }}>DESAGÜE = LOS PAGOS →</div>
        </>
      ) : null}
    </div>
  );
};

/* ---------- Don Promesas (traje brillante, sonrisa de anuncio, celular) ---------- */
const DonPromesas: React.FC<{ x: number; y: number; s?: number; t: number; puntillas?: boolean; boca?: "sonrisa" | "picara" | "o" }> = ({ x, y, s = 0.62, t, puntillas = false, boca = "sonrisa" }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 916, height: 856, translate: `0 ${puntillas ? -Math.abs(Math.sin(t * 9)) * 14 : 0}px` }}>
    <PersonaPlana x={x} y={y} escala={s} cuerpo="#D4A017" cuerpo2="#A16207" bigote ojos="guino" boca={boca} brazoDer={60} brazoIzq={25} espejo semilla={9}>
      <rect x={-14} y={-10} width={36} height={60} rx={8} fill="#111827" stroke="#E5E7EB" strokeWidth={4} />
    </PersonaPlana>
    {/* brillos del traje */}
    {[0, 1, 2].map((i) => {
      const ph = (t * 1.5 + i * 0.33) % 1;
      return <path key={i} transform={`translate(${x - 40 + i * 40} ${y - 160 * s * 1.6 + i * 30}) scale(${Math.sin(ph * Math.PI) * 1.2})`} d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z" fill="white" style={{}} />;
    })}
  </div>
);

/* ---------- Doble contador ---------- */
const Contador: React.FC<{ k: number; pagado: number; banera: number; mes: number; golpe: number }> = ({ k, pagado, banera, mes, golpe }) => {
  if (k <= 0.01) return null;
  const caja = (titulo: string, valor: string, color: string, sc: number) => (
    <div style={{ width: 400, height: 150, border: `6px solid ${color}`, borderRadius: 26, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, color, background: "rgba(10,25,18,0.55)", scale: String(sc) }}>
      <div style={{ fontSize: 46, lineHeight: "58px", color: GIS }}>{titulo}</div>
      <div style={{ fontSize: 86, lineHeight: "82px" }}>{valor}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top: 18, opacity: Math.min(1, k) }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {caja("TE PAGARON", `+${pagado} $`, VERDE, 1 + 0.06 * golpe)}
        {caja("EN LA BAÑERA", `${banera === 0 ? "0" : banera.toLocaleString("es-MX").replace(/,/g, ".")} $`, banera === 0 ? ROJO_F : AMARILLO, 1 + 0.06 * golpe)}
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 18, marginTop: 10, alignItems: "center" }}>
        {[1, 2, 3, 4].map((m) => (
          <div key={m} style={{ padding: "0 18px", borderRadius: 20, border: `4px solid ${mes >= m ? (m === 4 ? ROJO_F : AMARILLO) : "rgba(241,245,249,0.3)"}`, fontFamily: F.caveat, fontWeight: 700, fontSize: 40, color: mes >= m ? (m === 4 ? ROJO_F : AMARILLO) : "rgba(241,245,249,0.35)", scale: mes === m ? "1.15" : "1" }}>MES {m}</div>
        ))}
        <div style={{ fontFamily: F.inter, fontWeight: 700, fontSize: 22, color: GIS, opacity: 0.75, marginLeft: 8 }}>Ejemplo hipotético</div>
      </div>
    </div>
  );
};

/* ---------- Poses de Alain ---------- */
type Ancla = number | `${"ini" | "fin"}:${string}`;
type Tramo = { id: string; poses: [Ancla, PoseAlain][] };
const TRAMOS: Tramo[] = [
  { id: "hook", poses: [[0, "movil"]] },
  { id: "promesa", poses: [[0, "habla"], ["ini:te", "senala"]] },
  { id: "promete", poses: [[0, "sorpresa"]] },
  { id: "paga", poses: [[0, "habla"]] },
  { id: "donde", poses: [[0, "piensa"]] },
  { id: "grifo", poses: [[0, "senala"], ["ini:lo", "habla"], ["ini:nadie", "sorpresa"]] },
  { id: "linea", poses: [[0, "idea"]] },
  { id: "wow", poses: [[0, "habla"], ["ini:eso", "brazos-cruzados"]] },
  { id: "inocente", poses: [[0, "enfadado"]] },
  { id: "cierre", poses: [[0, "habla"], ["fin:misma", "pulgar"]] },
];
const segAncla = (a: Ancla, palabras: Palabra[]) => {
  if (typeof a === "number") return a;
  const [lado, pre] = a.split(":");
  const p = palabras.find((x) => limpia(x.t).startsWith(pre));
  return p ? (lado === "ini" ? p.inicio : p.fin) : 0;
};

/* ---------- Bocadillo = subtítulo (de W52-02) ---------- */
const Bocadillo: React.FC<{ t: number; palabras: Palabra[]; desde: number; hasta: number; quien?: string }> = ({ t, palabras, desde, hasta, quien }) => {
  const k = entrada(t, desde, 0.22) * interpolate(t, [hasta - 0.12, hasta], [1, 0], clamp);
  if (k <= 0) return null;
  const tl = t - desde;
  const sig = palabras.findIndex((p) => p.inicio > tl);
  const pag = sig === -1 ? palabras.length - 1 : Math.max(0, sig - 1);
  const ini = Math.floor(pag / 8) * 8;
  const trozo = palabras.slice(ini, ini + 8);
  return (
    <div style={{ position: "absolute", top: 1170, left: 70, width: 560, padding: "22px 28px", borderRadius: 32, background: quien ? "#FEF3C7" : "white", color: "#0F172A", fontFamily: F.inter, fontSize: 46, fontWeight: 800, lineHeight: 1.16, boxShadow: "0 20px 50px rgba(0,0,0,0.45)", opacity: Math.min(1, k), scale: String(0.85 + 0.15 * Math.min(1, k)), transformOrigin: "100% 50%" }}>
      {quien ? <div style={{ fontSize: 28, color: "#A16207", marginBottom: 4 }}>{quien}</div> : <div style={{ position: "absolute", right: -28, top: 50, width: 0, height: 0, borderTop: "20px solid transparent", borderBottom: "20px solid transparent", borderLeft: "30px solid white" }} />}
      {trozo.map((p, i) => {
        const visible = tl >= p.inicio - 0.05;
        const suena = tl >= p.inicio && tl < p.fin + 0.05;
        return (
          <span key={i} style={{ opacity: visible ? 1 : 0.12, color: suena ? "#B45309" : undefined }}>
            {p.t}{" "}
          </span>
        );
      })}
    </div>
  );
};

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const { durationInFrames, fps } = useVideoConfig();
  const fin = durationInFrames / fps;
  const w = (id: string, pre: string, def = 0) => {
    const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => limpia(x.t).startsWith(pre.toLowerCase()));
    return en(inicios, id, p?.inicio ?? def);
  };
  const ini = (id: string) => inicios[id].escena / fps;

  const tSilencio = w("hook", "silencio", 2.4);
  const tProm = ini("promesa");
  const tInoc = w("promesa", "inocentes", 1.6);
  const tPromete = ini("promete");
  const tGarant = w("promete", "garantizado", 1.4);
  const tPaga = ini("paga");
  const tCien = w("paga", "cien", 1.8);
  const tPrinc = w("paga", "principio", 2.6);
  const palPaga = voz.escenas.find((e) => e.id === "paga")?.palabras ?? [];
  const tPagaF = en(inicios, "paga", palPaga.length ? palPaga[palPaga.length - 1].inicio : 4.2);
  const tDonde = ini("donde");
  const tGrifo = ini("grifo");
  const tDesague = w("grifo", "desagüe", 4.0);
  const tNadie = w("grifo", "nadie", 7.0);
  const tLinea = ini("linea");
  const tWow = ini("wow");
  const tTripl = w("wow", "triplicar", 1.6);
  const tEso = w("wow", "eso", 3.6);
  const tHonesto = w("wow", "honesto", 5.4);
  const tInocente = ini("inocente");
  const tCierre = ini("cierre");
  const tMisma = w("cierre", "misma", 4.2);

  // escena actual, pose y bocadillo
  const ids = voz.escenas.map((e) => e.id);
  const actual = [...ids].reverse().find((id) => t >= inicios[id].escena / fps) ?? ids[0];
  const ev = voz.escenas.find((e) => e.id === actual)!;
  const v0 = en(inicios, actual, 0);
  const tramo = TRAMOS.find((x) => x.id === actual)!;
  const previo = TRAMOS[TRAMOS.indexOf(tramo) - 1];
  const pose = t < v0 && previo ? previo.poses[previo.poses.length - 1][1] : [...tramo.poses].reverse().find(([a]) => t - v0 >= segAncla(a, ev.palabras))?.[1] ?? "habla";
  const palabrasAbs = ev.palabras.map((p) => ({ ...p, inicio: p.inicio + v0, fin: p.fin + v0 }));
  const siguiente = ids[ids.indexOf(actual) + 1];
  const finEscena = siguiente ? inicios[siguiente].escena / fps : fin;
  const esDon = actual === "promete" || actual === "inocente";

  // ---- doble contador (mes 1 → 4) ----
  let mes = 0;
  if (t >= tCien) mes = 1;
  if (t >= tPrinc) mes = 2;
  if (t >= tPagaF) mes = 3;
  if (t >= tNadie) mes = 4;
  const pagado = Math.min(mes, 3) * 100;
  const banera = mes === 0 ? 1000 : mes < 4 ? 1000 - mes * 100 : 0;
  const golpeMes = [tCien, tPrinc, tPagaF, tNadie].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 7) : 0), 0);
  const kCont = t >= tPaga && t < tLinea ? entrada(t, tPaga, 0.3) : 0;

  // ---- bañera ----
  const kTina = ventana(t, tPromete, tLinea + 0.1, 0.35);
  const nivelMes = interpolate(t, [tNadie, tNadie + 1.2], [1, 0], clamp);
  const nivel = (0.12 + 0.83 * (mes < 4 ? banera / 1000 : 0.7)) * nivelMes;
  const grifo = t >= tGrifo && t < tNadie ? 1 : t >= tPromete && t < tGrifo ? 0.6 : 0;
  const desague = t >= tPaga && t < tNadie + 1.2 ? 1 : 0;
  const etiquetas = entrada(t, tGrifo + 0.2, 0.3);
  const zoomTina = t >= tDonde && t < tLinea ? interpolate(t, [tDonde, tDonde + 0.8], [1, 1.06], clamp) : 1;
  // Don Promesas se va de puntillas con la bañera bajo el brazo
  const huida = interpolate(t, [tNadie + 0.9, Math.max(tNadie + 1.0, tLinea + 0.05)], [0, 1], { ...clamp, easing: (x) => x * x });
  const kRotulo = ventana(t, tNadie + 0.8, tLinea + 0.2, 0.3);

  // ---- billetes que llegan ----
  const billetes = [tCien, tPrinc, tPagaF].map((g) => interpolate(t, [g, g + 0.6], [0, 1], clamp));

  const kChat = ventana(t, -1, tProm + 0.1, 0.3);
  const kCal = ventana(t, tProm, tPromete + 0.1, 0.3);
  const circulo = interpolate(t, [tInoc - 0.2, tInoc + 0.5], [0, 1], clamp);
  const kLinea = ventana(t, tLinea, tInocente + 0.1, 0.3);
  const trazo1 = interpolate(t, [tTripl - 0.2, tTripl + 0.6], [0, 1], clamp);
  const sub1 = interpolate(t, [tEso - 0.2, tEso + 0.3], [0, 1], clamp);
  const sub2 = interpolate(t, [tEso + 0.3, tEso + 0.8], [0, 1], clamp);
  const kInoc = ventana(t, tInocente - 0.05, tCierre + 0.3, 0.2);
  const kCierre = entrada(t, tCierre, 0.3);

  const sac = [0.02, tGarant, tNadie, tHonesto, tInocente].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 10 * sac;
  const dy = Math.cos(t * 77) * 8 * sac;

  return (
    <>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        <Pizarron x={60} y={220} w={960} h={900}>
          {/* 1 · el chat del grupo */}
          <ChatGis t={t} k={kChat} silencio={entrada(t, tSilencio, 0.4)} />

          {/* 2 · calendario del 28 */}
          <CalendarioGis k={kCal} circulo={circulo} />

          {/* 3–5 · la bañera */}
          {kTina > 0 ? (
            <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kTina), scale: String(zoomTina), transformOrigin: "458px 600px" }}>
              <Banera t={t} nivel={nivel} grifo={grifo} desague={desague} etiquetas={etiquetas} x={huida * 700} y={-huida * 60} s={1 - 0.45 * huida} rot={huida * 8} />
              {t < tPaga ? <Gis x={28} y={60} size={88} color={AMARILLO} k={entrada(t, tPromete + 0.2, 0.3)}>10 % AL MES · <span style={{ color: VERDE }}>GARANTIZADO</span></Gis> : null}
              {t >= tDonde && t < tGrifo + 0.2 ? <Gis x={28} y={250} size={84} color={GIS} k={entrada(t, tDonde + 0.2, 0.3)}>¿DE DÓNDE SALE?</Gis> : null}
              {/* Don Promesas: junto a la bañera; en el mes 4 se va con ella */}
              {t < tDonde || t >= tNadie + 0.8 ? <DonPromesas x={790 + huida * 420} y={830 - huida * 40} t={t} puntillas={huida > 0} boca={t < tPaga ? "sonrisa" : "picara"} /> : null}
              {/* billetes que llegan al de la izquierda */}
              {billetes.map((b, i) =>
                b > 0 && b < 1 ? (
                  <div key={i} style={{ position: "absolute", left: interpolate(b, [0, 1], [600, 60]), top: interpolate(b, [0, 1], [700, 760]) - Math.sin(b * Math.PI) * 120, width: 110, height: 50, borderRadius: 6, background: VERDE, border: "3px solid #14532D", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: 36, color: "#14532D", rotate: `${b * 360}deg` }}>100 $</div>
                ) : null,
              )}
              {kRotulo > 0 ? (
                <div style={{ position: "absolute", left: 40, right: 40, top: 330, textAlign: "center", scale: String(0.8 + 0.2 * Math.min(1, kRotulo)), opacity: Math.min(1, kRotulo) }}>
                  <span style={{ display: "inline-block", background: CREMA, color: "#1C3A2E", fontFamily: F.caveat, fontWeight: 700, fontSize: 66, lineHeight: 1.05, padding: "10px 26px", borderRadius: 20, rotate: "-3deg", boxShadow: "0 10px 0 rgba(0,0,0,0.25)" }}>
                    LA BAÑERA NO TENÍA TAPÓN.<br />
                    <span style={{ color: ROJO_F }}>TENÍA GRUPO.</span>
                  </span>
                </div>
              ) : null}
            </div>
          ) : null}
          <Contador k={kCont} pagado={pagado} banera={banera} mes={mes} golpe={golpeMes} />

          {/* 6–7 · la línea y la cuenta */}
          {kLinea > 0 ? (
            <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kLinea) }}>
              <svg width={916} height={856} style={{ position: "absolute", inset: 0 }}>
                <path d="M110 430 L806 430" stroke={GIS} strokeWidth={6} strokeDasharray="18 14" opacity={t < tWow ? 0.4 + 0.3 * Math.abs(Math.sin(t * 4)) : 0.25} />
                <path d={`M150 ${470} L${150 + 620 * sub1} 470`} stroke={AMARILLO} strokeWidth={9} strokeLinecap="round" />
                <path d={`M170 ${492} L${170 + 580 * sub2} 488`} stroke={AMARILLO} strokeWidth={9} strokeLinecap="round" />
              </svg>
              {t >= tWow ? (
                <div style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: 150, lineHeight: 1, color: GIS, clipPath: `inset(0 ${100 - trazo1 * 100}% 0 0)` }}>
                  1,1<sup style={{ fontSize: 80 }}>12</sup> = <span style={{ color: AMARILLO }}>×3,14</span>
                </div>
              ) : null}
              {t >= tTripl ? <Gis x={28} y={515} size={64} color={GIS} k={entrada(t, tTripl + 0.3, 0.3)}>EN UN AÑO. <span style={{ color: ROJO }}>«GARANTIZADO».</span></Gis> : null}
              {t >= tEso ? <Gis x={28} y={625} size={56} color={AMARILLO} k={entrada(t, tEso, 0.3)} rot={0}>Ningún negocio honesto promete eso.</Gis> : null}
              {t >= tWow ? (
                <div style={{ position: "absolute", left: 40, right: 40, top: 740, textAlign: "center", fontFamily: F.inter, fontWeight: 700, fontSize: 27, color: GIS, opacity: 0.85 * entrada(t, tWow + 0.5, 0.3) }}>Estafas de inversión denunciadas en EE. UU. en 2025: 7.900 M$ (FTC). Solo lo denunciado.</div>
              ) : null}
            </div>
          ) : null}

          {/* 8 · ¡INOCENTE! y cierre */}
          {kInoc > 0 ? (
            <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kInoc) }}>
              {Array.from({ length: 40 }, (_, i) => {
                const t0 = tInocente - 0.05;
                const dt = Math.max(0, t - t0);
                const ang = (i * 137.5 * Math.PI) / 180;
                const v = 260 + (i % 7) * 50;
                const x = 458 + Math.cos(ang) * v * dt;
                const y = 520 + Math.sin(ang) * v * dt + 300 * dt * dt;
                return <div key={i} style={{ position: "absolute", left: x, top: y, width: 18, height: 10, background: [AMARILLO, ROJO, VERDE, AGUA, "#C4B5FD"][i % 5], rotate: `${dt * 400 + i * 30}deg` }} />;
              })}
              <DonPromesas x={458} y={840} s={0.78} t={t} boca="picara" />
              <Gis x={28} y={90} size={150} color={AMARILLO} k={entrada(t, tInocente, 0.25)} rot={-6}>¡INOCENTE!</Gis>
              <Gis x={540} y={330} w={340} size={44} color={ROJO} k={entrada(t, tInocente + 0.6, 0.3)} rot={8}>(no devuelve nada)</Gis>
            </div>
          ) : null}
          {kCierre > 0 ? (
            <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kCierre) }}>
              <Gis x={28} y={110} size={70} color={GIS} k={kCierre}>MÁNDASELO AL DEL GRUPO</Gis>
              <Gis x={28} y={210} size={70} color={AMARILLO} k={entrada(t, tCierre + 0.4, 0.3)}>QUE YA TE INVITÓ A UNO</Gis>
              <Gis x={28} y={420} size={60} color={GIS} k={entrada(t, tCierre + 1.0, 0.3)} rot={0}>el 28… o cualquier otro día:</Gis>
              <Gis x={28} y={500} size={96} color={ROJO} k={entrada(t, tMisma - 0.4, 0.3)} rot={-3}>misma respuesta: NO</Gis>
            </div>
          ) : null}
        </Pizarron>
      </div>

      <Alain pose={pose} palabras={pose === "habla" ? palabrasAbs : undefined} alto={720} x={560} entrada={false} />
      <Bocadillo t={t} palabras={ev.palabras} desde={v0} hasta={finEscena} quien={esDon ? "DON PROMESAS" : undefined} />
      {t >= tCierre + 0.2 ? <Aviso y={1010} texto="Ejemplo hipotético. Contenido informativo, no es asesoramiento financiero." /> : null}

      {/* efectos */}
      <Sfx s="impacto" en={0.05} volumen={0.4} />
      <SfxArchivo src="sfx/extra/grillos.wav" en={tSilencio} volumen={0.35} />
      <Sfx s="swoosh" en={tProm + 0.1} volumen={0.3} />
      <Sfx s="pop" en={tInoc - 0.2} volumen={0.35} />
      <Sfx s="whoosh" en={tPromete} volumen={0.3} />
      <SfxArchivo src="sfx/extra/trompetas.wav" en={tGarant} volumen={0.25} />
      {[tCien, tPrinc, tPagaF].map((g) => (
        <SfxArchivo key={g} src="sfx/caja-registradora.mp3" en={g} volumen={0.22} />
      ))}
      <Sfx s="pop" en={tDonde + 0.2} volumen={0.35} />
      <Sfx s="swoosh" en={tGrifo + 0.2} volumen={0.3} />
      <Sfx s="pop" en={tDesague} volumen={0.3} />
      <Sfx s="impacto" en={tNadie} volumen={0.45} />
      <SfxArchivo src="sfx/sello.mp3" en={tNadie + 0.8} volumen={0.45} />
      <Sfx s="riser" en={tLinea} volumen={0.28} />
      <SfxArchivo src="sfx/extra/rayon.wav" en={tTripl - 0.2} volumen={0.4} />
      <Sfx s="ding" en={tTripl + 0.5} volumen={0.4} />
      <Chispas en={tTripl + 0.6} x={540} y={600} color={AMARILLO} n={22} />
      <Sfx s="impacto" en={tHonesto} volumen={0.4} />
      <SfxArchivo src="sfx/extra/trompetas.wav" en={tInocente} volumen={0.35} />
      <Sfx s="click" en={tCierre + 0.1} volumen={0.35} />
      <Sfx s="pop" en={tMisma - 0.4} volumen={0.4} />
    </>
  );
};

const ESCENAS: DefEscena[] = TRAMOS.map(({ id }) => ({ id, render: () => null }));

const FondoAula: React.FC = () => {
  const t = useSeg();
  return (
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 70% at 50% 30%, #3A2F2A 0%, #221B18 60%, #110D0B 100%)" }}>
      {Array.from({ length: 24 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: (i * 211) % 1080, top: 180 + ((i * 337) % 1500), width: 6, height: 6, borderRadius: 3, background: "#FDE68A", opacity: 0.06 + 0.08 * Math.sin(t * 1.3 + i) }} />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1160, bottom: 0, background: "linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.5))" }} />
    </div>
  );
};

export const W5303: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5303}
      pista="lofi-polaroids.mp3"
      nivelMusica={0.8}
      subtitulos="ninguno"
      fondoFijo={() => <FondoAula />}
      capa={({ inicios }) => <Escenario inicios={inicios} voz={voz} />}
    />
  ) : null;
