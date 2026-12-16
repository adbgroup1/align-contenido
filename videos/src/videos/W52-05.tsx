// W52-05 · «¿Y si mañana todos empezáramos con 1.000 dólares?» · La Calcu ESCALAR (H57, variación 2 de 2) + H38 + H62.
// Encargo E-23 · RADAR #2 «el reinicio». Estilo documental 2D (formas planas, PersonaPlana) con el HUD de La Calcu arriba:
// La Calcu (de W50-20) vive SOLO en el HUD. Tres caminos numerados 1 · 2 · 3, foco de luz en el que toca, año 0 → 10.
// Cifras (ejemplo hipotético, supuestos 4 % y 7 %): 1.000 / 1,04^10 = 675,56 ≈ 676 $ de hoy; 1.000 × 1,07^10 = 1.967,15.
// Cierre: el botón REINICIAR vuelve y Gasto estira la mano. Pregunta a comentarios: ¿1, 2 o 3?
import React from "react";
import { interpolate } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, clamp, en, entrada, F, useSeg } from "../estilos";
import { DOC, PersonaPlana } from "../estilos/documental";
import type { Gesto } from "../estilos/objetos";
import { Calcu } from "./W50-20";

export const EXTRA_W5205: Record<string, number> = { promesa: 0.2, dos: 0.3, tres: 0.4, cierre: 1.3 };

const SUELO = 1370;
const XS = [220, 540, 860];
const ESC = 1.05;
const ROJO = "#EF4444";
const VERDE = "#4ADE80";
const miles = (n: number) => Math.round(n).toLocaleString("de-DE");

const limpia = (s: string) => s.replace(/[¡¿«»…!?:.,]/g, "").toLowerCase();
const usaPalabra = (voz: Voz, inicios: Inicios) => (id: string, pre: string, def = 0) => {
  const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => limpia(x.t).startsWith(pre.toLowerCase()));
  return en(inicios, id, p?.inicio ?? def);
};
const ventana = (t: number, a: number, b: number, f = 0.3) => Math.min(entrada(t, a, f), interpolate(t, [b - 0.25, b], [1, 0], clamp));

/* ---------- Ciudad de fondo: edificios planos con ventanas ---------- */
const EDIFICIOS = [
  [40, 300, DOC.indigo],
  [170, 460, DOC.indigoClaro],
  [300, 360, DOC.indigo],
  [420, 540, "#2A3590"],
  [560, 330, DOC.indigoClaro],
  [680, 480, DOC.indigo],
  [810, 390, "#2A3590"],
  [930, 520, DOC.indigoClaro],
] as const;
const Ciudad: React.FC<{ t: number; parpadeo: number; crece: number }> = ({ t, parpadeo, crece }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    {EDIFICIOS.map(([x, h, c], i) => {
      const alto = h * (1 + crece * (i % 3 === 0 ? 0.35 : i % 3 === 1 ? -0.15 : 0.1));
      const on = parpadeo > 0 ? (Math.floor(t * 18 + i) % 2 === 0 ? 0.25 : 1) : 1;
      return (
        <g key={i} opacity={on}>
          <rect x={x} y={SUELO - 40 - alto} width={120} height={alto} rx={10} fill={c} />
          {Array.from({ length: Math.floor(alto / 60) }, (_, r) =>
            [0, 1].map((k) => (
              <rect key={`${r}-${k}`} x={x + 22 + k * 48} y={SUELO - alto - 10 + r * 60} width={28} height={30} rx={5} fill={(r * 7 + k * 3 + i) % 4 === 0 ? DOC.ambar : "#5C6BC0"} opacity={(r * 7 + k * 3 + i) % 4 === 0 ? 0.9 : 0.5} />
            )),
          )}
        </g>
      );
    })}
    <rect x={0} y={SUELO - 40} width={1080} height={700} fill="#141B45" />
    <rect x={0} y={SUELO - 40} width={1080} height={10} fill={DOC.turquesaOsc} opacity={0.6} />
  </svg>
);

/* ---------- Botón rojo REINICIAR con mano ---------- */
const Boton: React.FC<{ x: number; y: number; k: number; pulsa: number; t: number; parpadea?: boolean }> = ({ x, y, k, pulsa, t, parpadea }) => {
  if (k <= 0.01) return null;
  const hundido = Math.max(0, Math.sin(Math.min(1, pulsa) * Math.PI)) * 22;
  const luz = parpadea ? 0.6 + 0.4 * Math.abs(Math.sin(t * 6)) : 1;
  return (
    <div style={{ position: "absolute", left: x - 200, top: y - 160, width: 400, height: 320, scale: String(k), opacity: Math.min(1, k) }}>
      <svg width={400} height={320} viewBox="0 0 400 320" style={{ overflow: "visible" }}>
        <ellipse cx={200} cy={250} rx={170} ry={46} fill="#1F2937" />
        <rect x={30} y={200} width={340} height={50} fill="#374151" />
        <ellipse cx={200} cy={200} rx={170} ry={46} fill="#4B5563" />
        <g transform={`translate(0 ${hundido})`}>
          <rect x={70} y={120} width={260} height={80} fill="#991B1B" />
          <ellipse cx={200} cy={200} rx={130} ry={36} fill="#991B1B" />
          <ellipse cx={200} cy={120} rx={130} ry={36} fill={ROJO} opacity={luz} />
          <ellipse cx={170} cy={110} rx={50} ry={12} fill="white" opacity={0.35} />
        </g>
        <text x={200} y={300} textAnchor="middle" fontFamily={F.anton} fontSize={44} fill="white">REINICIAR</text>
      </svg>
    </div>
  );
};
const Mano: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) =>
  k <= 0.01 ? null : (
    <svg width={132} height={216} viewBox="0 0 220 360" style={{ position: "absolute", left: x - 66, top: y - 216 + (1 - k) * -120, overflow: "visible" }}>
      <rect x={70} y={0} width={80} height={220} rx={30} fill="#C68B59" />
      <rect x={60} y={-20} width={100} height={90} rx={16} fill={DOC.coral} />
      <rect x={52} y={200} width={116} height={120} rx={50} fill="#C68B59" />
      <rect x={96} y={290} width={30} height={70} rx={15} fill="#B87A48" />
    </svg>
  );

/* ---------- Tele ---------- */
const Tele: React.FC<{ x: number; base: number; s: number }> = ({ x, base, s }) => (
  <svg width={420} height={320} viewBox="0 0 420 320" style={{ position: "absolute", left: x - 210 * s, top: base - 320 * s, width: 420 * s, height: 320 * s, overflow: "visible" }}>
    <rect x={10} y={10} width={400} height={250} rx={18} fill="#111827" stroke="#374151" strokeWidth={10} />
    <rect x={30} y={30} width={360} height={210} rx={8} fill={s > 0.6 ? "#38BDF8" : "#1F2937"} />
    {s > 0.6 ? <path d="M30 180 Q120 120 200 170 T390 140 L390 240 L30 240 Z" fill="#22C55E" opacity={0.8} /> : null}
    <rect x={190} y={260} width={40} height={40} fill="#374151" />
    <rect x={120} y={298} width={180} height={18} rx={8} fill="#374151" />
  </svg>
);

/* ---------- Colchón con billetes ---------- */
const Colchon: React.FC<{ x: number; y: number; w?: number; billetes: number; rot?: number }> = ({ x, y, w = 300, billetes, rot = 0 }) => (
  <svg width={w} height={120} viewBox={`0 0 ${w} 120`} style={{ position: "absolute", left: x - w / 2, top: y - 120, overflow: "visible", rotate: `${rot}deg` }}>
    {Array.from({ length: 5 }, (_, i) => (
      <rect key={i} x={30 + i * ((w - 90) / 4)} y={30 - billetes * 26 + (i % 2) * 6} width={60 * billetes + 4} height={30 * billetes + 4} rx={4} fill={VERDE} stroke="#14532D" strokeWidth={3} opacity={billetes > 0.05 ? 1 : 0} />
    ))}
    <rect x={0} y={40} width={w} height={70} rx={26} fill="#E0E7FF" stroke="#94A3B8" strokeWidth={5} />
    {Array.from({ length: Math.floor(w / 50) }, (_, i) => (
      <circle key={i} cx={30 + i * 50} cy={75} r={5} fill="#94A3B8" />
    ))}
  </svg>
);

/* ---------- Pila de billetes ---------- */
const Pila: React.FC<{ x: number; base: number; n: number }> = ({ x, base, n }) => (
  <>
    {Array.from({ length: Math.ceil(n) }, (_, i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x - 70 + Math.sin(i * 2.1) * 6,
          top: base - (i + 1) * 20,
          width: 140,
          height: 18,
          borderRadius: 4,
          background: "linear-gradient(180deg,#4ADE80,#15803D)",
          border: "2px solid #0B3B1E",
          opacity: Math.min(1, n - i),
        }}
      />
    ))}
  </>
);

const Etiqueta: React.FC<{ x: number; y: number; k: number; color?: string; tam?: number; children: React.ReactNode }> = ({ x, y, k, color = "white", tam = 44, children }) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", left: x - 230, width: 460, top: y, textAlign: "center", scale: String(k), opacity: Math.min(1, k) }}>
      <span style={{ display: "inline-block", background: "rgba(11,16,38,0.88)", border: `4px solid ${color}`, color, borderRadius: 18, padding: "6px 16px", fontFamily: F.anton, fontSize: tam, lineHeight: 1.1 }}>{children}</span>
    </div>
  );

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = usaPalabra(voz, inicios);
  const ini = (id: string) => inicios[id].escena / 30;
  const finVideo = (inicios.cierre.escena + inicios.cierre.dur) / 30;

  const tTodo = w("hook", "todo", 1.7);
  const tMil = w("hook", "mil", 4.1);
  const tProm = ini("promesa");
  const tUno = ini("uno");
  const tDiez1 = w("uno", "diez", 3.1);
  const tPisa = w("uno", "pisapapeles", 4.6);
  const tBucle = ini("bucle");
  const tDos = ini("dos");
  const tCon2 = w("dos", "con", 2.1);
  const tHoy = w("dos", "hoy", 7.2);
  const tBurla = ini("burla");
  const tTres = ini("tres");
  const tCon3 = w("tres", "con", 1.5);
  const tSiete = w("tres", "siete.", 5.5);
  const tCierre = ini("cierre");
  const tTu = w("cierre", "tú", 2.7);

  // ---- año del HUD ----
  let anio = 0;
  if (t >= tUno && t < tBucle) anio = interpolate(t, [tDiez1, tPisa], [0, 10], clamp);
  else if (t >= tDos && t < tTres) anio = interpolate(t, [tCon2, tHoy], [0, 10], clamp);
  else if (t >= tTres && t < tCierre) anio = interpolate(t, [tCon3, tSiete], [0, 10], clamp);
  else if (t >= tCierre) anio = 10;
  const anioEnt = Math.floor(anio + 0.001);

  // foco: quién está en luz (0 = todos)
  const foco = t >= tUno && t < tBucle ? 1 : t >= tBucle && t < tTres ? 2 : t >= tTres && t < tCierre ? 3 : 0;

  // dinero de cada uno
  const guardo = 1000 / Math.pow(1.04, t >= tDos ? anio : 0);
  const invierto = 1000 * Math.pow(1.07, t >= tTres ? anio : 0);

  // HUD: texto según tramo
  type H = { linea: string; cifra: string; color: string; nota?: string };
  let hud: H;
  if (t < tProm) hud = { linea: "REINICIAR", cifra: "1.000 $ PARA CADA UNO", color: ROJO };
  else if (t < tUno) hud = { linea: "AÑO 0 → 10", cifra: "1 · 2 · 3", color: DOC.ambar };
  else if (foco === 1) hud = { linea: `AÑO ${anioEnt}`, cifra: "1 · GASTO: 0 $", color: ROJO };
  else if (t < tDos) hud = { linea: "AÑO 0", cifra: "2 · ¿?", color: DOC.turquesa };
  else if (foco === 2) hud = { linea: `AÑO ${anioEnt}`, cifra: `2 · GUARDO: ≈${miles(guardo)} $ de hoy`, color: DOC.turquesa, nota: "Ejemplo hipotético · inflación supuesta 4 % anual" };
  else if (foco === 3) hud = { linea: `AÑO ${anioEnt}`, cifra: `3 · INVIERTO: ≈${miles(invierto)} $`, color: VERDE, nota: "Ejemplo hipotético: no garantiza nada · 7 % anual supuesto" };
  else hud = { linea: "AÑO 10", cifra: "¿1, 2 O 3?", color: DOC.ambar };
  const cambios = [tProm, tUno, tBucle, tDos, tTres, tCierre];
  const ultimo = cambios.filter((c) => t >= c).pop() ?? -9;
  const golpe = Math.exp(-(t - ultimo) * 8);

  // La Calcu en el HUD
  const gCalcu: Gesto = t < tProm ? "sorpresa" : t < tUno ? "feliz" : t >= tBurla && t < tTres ? "malvada" : t >= tCierre ? "malvada" : foco === 2 ? "triste" : "neutral";
  const hablaCalcu = (t >= en(inicios, "promesa") && t < tUno - 0.3) || (t >= en(inicios, "burla") && t < tTres - 0.3) || t >= en(inicios, "cierre");
  const risa = t >= tBurla && t < tTres ? Math.abs(Math.sin(t * 22)) * 10 : 0;
  const pantalla = t >= tBurla + 0.6 && t < tTres ? (Math.floor(t * 8) % 2 ? "JAJAJA" : "") : foco === 2 ? miles(guardo) : foco === 3 ? miles(invierto) : foco === 1 ? "0" : "1000";

  // ---- hook ----
  const kBoton1 = interpolate(t, [tProm, tProm + 0.4], [1, 0], clamp);
  const pulsa = interpolate(t, [0.25, 0.7], [0, 1], clamp);
  const kMano = interpolate(t, [0, 0.25, 0.9, 1.3], [0.7, 1, 1, 0], clamp);
  const parpadeo = t >= 0.6 && t < tTodo + 1.4 ? 1 : 0;
  const lluvia = interpolate(t, [tMil - 0.3, tProm + 0.6], [0, 1], clamp);
  const kGente = 1;
  const kNumeros = entrada(t, tProm + 0.5, 0.35);

  // ---- uno: la tele ----
  const kTele = ventana(t, tUno + 0.5, tBucle + 0.1, 0.35);
  const teleS = interpolate(t, [tDiez1, tPisa + 0.3], [0.95, 0.2], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  const teleX = interpolate(t, [tDiez1, tPisa + 0.3], [XS[0] + 90, XS[0] + 150], clamp);
  const teleBase = SUELO - 40 + interpolate(t, [tDiez1, tPisa + 0.3], [0, -95], clamp);
  const kMesita = entrada(t, tPisa - 0.3, 0.3);
  const pisaEnMano = t >= tCierre;

  // ---- dos / bucle: Guardo y el colchón ----
  const acostado = t >= tBucle + 0.3 && t < tDos + 0.4 ? 1 : 0;
  const billetesColchon = interpolate(guardo, [676, 1000], [0.45, 1], clamp);
  const kRegla = ventana(t, tCon2 + 0.4, tTres, 0.3);

  // ---- tres: pila que crece ----
  const nPila = 6 + interpolate(invierto, [1000, 1967], [0, 6], clamp);
  const crece = interpolate(t, [tSiete, tSiete + 1.2], [0, 1], clamp) * (t < tCierre + 0.5 ? 1 : 1);

  // ---- cierre ----
  const kBoton2 = entrada(t, tCierre + 0.2, 0.4);
  const brazoGasto = t >= tCierre ? interpolate(t, [tCierre + 1.0, tCierre + 1.8], [10, 125], clamp) + Math.sin(t * 6) * (t > tCierre + 1.8 ? 4 : 0) : 10;
  const kPregunta = entrada(t, tTu, 0.35);

  // dim (foco)
  const dim = (i: number) => (foco === 0 || foco === i + 1 ? 1 : 0.35);

  // sacudida
  const sac = [0.6, tMil, tPisa, tHoy, tSiete].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 10 * sac;
  const dy = Math.cos(t * 77) * 8 * sac;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: `linear-gradient(180deg, ${DOC.noche} 0%, #141B45 70%)` }}>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        <Ciudad t={t} parpadeo={parpadeo} crece={crece} />
        {/* foco de luz */}
        {foco > 0 ? (
          <div style={{ position: "absolute", left: XS[foco - 1] - 230, top: 520, width: 460, height: 760, background: "linear-gradient(180deg, rgba(255,243,224,0.0), rgba(255,243,224,0.16))", clipPath: "polygon(40% 0, 60% 0, 100% 100%, 0 100%)", opacity: entrada(t, cambios.filter((c) => t >= c).pop() ?? 0, 0.3) }} />
        ) : null}

        {/* lluvia de billetes */}
        {lluvia > 0 && lluvia < 1 ? (
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            {Array.from({ length: 36 }, (_, i) => {
              const f = (lluvia * 1.6 + (i * 0.137) % 1) % 1;
              const x = (i * 97) % 1000 + 40 + Math.sin(t * 3 + i) * 30;
              const y = 480 + f * 950;
              return <rect key={i} x={x} y={y} width={70} height={36} rx={4} fill={VERDE} stroke="#14532D" strokeWidth={3} transform={`rotate(${(i * 37) % 60 - 30 + t * 90 * ((i % 2) * 2 - 1)} ${x + 35} ${y + 18})`} opacity={1 - lluvia * 0.6} />;
            })}
          </svg>
        ) : null}

        {/* ===== Gasto (1) ===== */}
        <div style={{ position: "absolute", inset: 0, opacity: kGente * dim(0) }}>
          {kTele > 0 ? (
            <div style={{ opacity: Math.min(1, kTele) }}>
              {kMesita > 0 ? <div style={{ position: "absolute", left: teleX - 70, top: SUELO - 135, width: 140, height: 95, borderTop: "14px solid #92400E", borderLeft: "10px solid #78350F", borderRight: "10px solid #78350F", opacity: kMesita }} /> : null}
              <Tele x={teleX} base={teleBase} s={teleS} />
              {t >= tPisa ? <div style={{ position: "absolute", left: teleX - 40, top: teleBase - 70, width: 80, height: 14, background: "white", rotate: "-8deg", opacity: entrada(t, tPisa + 0.3, 0.3) }} /> : null}
            </div>
          ) : null}
          <PersonaPlana x={XS[0] - (kTele > 0 ? 25 : 0)} y={SUELO - 40} escala={ESC} cuerpo={DOC.coral} cuerpo2={DOC.coralOsc} brazoDer={t >= tCierre ? brazoGasto : 10} ojos={t >= tPisa && t < tBucle ? "abajo" : "abiertos"} boca={t >= tPisa && t < tBucle ? "preocupado" : t >= tCierre ? "picara" : "sonrisa"} semilla={1}>
            {pisaEnMano ? <rect x={-30} y={-10} width={60} height={42} rx={6} fill="#111827" stroke="#374151" strokeWidth={4} /> : null}
          </PersonaPlana>
          {/* gorra al revés */}
          <svg width={200 * ESC} height={440 * ESC} viewBox="0 0 200 440" style={{ position: "absolute", left: XS[0] - (kTele > 0 ? 25 : 0) - 100 * ESC, top: SUELO - 40 - 440 * ESC, overflow: "visible" }}>
            <path d="M34 92 Q100 10 166 92 Z" fill={DOC.ambar} />
            <rect x={150} y={78} width={52} height={18} rx={9} fill={DOC.ambarOsc} />
          </svg>
        </div>

        {/* ===== Guardo (2) ===== */}
        <div style={{ position: "absolute", inset: 0, opacity: kGente * dim(1) }}>
          <Colchon x={XS[1] + (acostado ? 0 : 150)} y={SUELO - 30} w={acostado ? 470 : 260} billetes={billetesColchon} />
          <PersonaPlana x={acostado ? XS[1] + 20 : XS[1] - 40} y={acostado ? SUELO - 150 : SUELO - 40} escala={ESC} cuerpo={DOC.turquesa} cuerpo2={DOC.turquesaOsc} rot={acostado ? -90 : 0} ojos={acostado ? "cerrados" : t >= tHoy && t < tTres ? "sorpresa" : "abiertos"} boca={acostado ? "sonrisa" : t >= tHoy && t < tTres ? "o" : "plana"} semilla={2} />
          {kRegla > 0 ? (
            <div style={{ position: "absolute", left: XS[1] + 60, top: SUELO - 230, width: 230 * billetesColchon + 40, height: 30, background: "#FDE68A", border: "3px solid #92400E", borderRadius: 4, opacity: kRegla, backgroundImage: "repeating-linear-gradient(90deg, #92400E 0 2px, transparent 2px 18px)" }} />
          ) : null}
        </div>

        {/* ===== Invierto (3) ===== */}
        <div style={{ position: "absolute", inset: 0, opacity: kGente * dim(2) }}>
          <Pila x={XS[2] + 60} base={SUELO - 40} n={t >= tTres ? nPila : 6 * kGente} />
          <PersonaPlana x={XS[2] - 70} y={SUELO - 40} escala={ESC} cuerpo={DOC.ambar} cuerpo2={DOC.ambarOsc} lentes boca={t >= tSiete ? "picara" : "sonrisa"} semilla={3} />
          {/* mochila */}
          <div style={{ position: "absolute", left: XS[2] - 70 - 100 * ESC - 12, top: SUELO - 40 - 300 * ESC, width: 60, height: 140, borderRadius: 16, background: "#7C3AED", border: "4px solid #4C1D95" }} />
        </div>

        {/* números 1 · 2 · 3 */}
        {kNumeros > 0
          ? XS.map((x, i) => (
              <div key={i} style={{ position: "absolute", left: x - 45 - (i === 1 ? 30 : 60) * (ESC / 0.78), top: SUELO - 40 - 440 * ESC - 105 + Math.sin(t * 3 + i) * 6, width: 90, height: 90, borderRadius: 45, background: [ROJO, DOC.turquesa, VERDE][i], border: "5px solid white", textAlign: "center", fontFamily: F.anton, fontSize: 62, lineHeight: "82px", color: "#0B1026", scale: String(kNumeros * (foco === i + 1 ? 1.15 : 1)), opacity: dim(i) }}>
                {i + 1}
              </div>
            ))
          : null}

        {/* etiquetas */}
        <Etiqueta x={XS[0] + 40} y={SUELO - 735} k={ventana(t, tPisa + 0.2, tBucle, 0.3)} color={ROJO}>
          GASTO: 0 $
        </Etiqueta>
        <Etiqueta x={XS[1]} y={SUELO - 735} k={ventana(t, tBucle + 0.2, tDos, 0.3)} color={DOC.turquesa} tam={70}>
          ¿?
        </Etiqueta>
        <Etiqueta x={XS[1]} y={SUELO - 735} k={ventana(t, tHoy, tTres, 0.3)} color={DOC.turquesa}>
          ≈676 $ DE HOY
        </Etiqueta>
        <Etiqueta x={XS[2] - 40} y={SUELO - 735} k={ventana(t, tSiete, tCierre, 0.3)} color={VERDE}>
          ≈1.967 $
        </Etiqueta>

        {/* botones */}
        <Boton x={540} y={760} k={kBoton1} pulsa={pulsa} t={t} />
        <Mano x={540} y={700 + Math.max(0, Math.sin(Math.min(1, pulsa) * Math.PI)) * 22} k={kMano} />
        <Boton x={330} y={700} k={kBoton2 * 0.66} pulsa={0} t={t} parpadea />
        {kPregunta > 0 ? (
          <div style={{ position: "absolute", left: 470, right: 100, top: 540, textAlign: "center", scale: String(kPregunta) }}>
            <span style={{ display: "inline-block", background: "white", color: "#0B1026", fontFamily: F.anton, fontSize: 84, padding: "4px 24px", borderRadius: 24, border: "6px solid #0B1026", rotate: "-3deg" }}>¿1, 2 O 3?</span>
          </div>
        ) : null}
      </div>

      {/* ===== HUD de La Calcu ===== */}
      <div style={{ position: "absolute", top: 225, left: 90, right: 120, height: 250 }}>
        <div style={{ position: "absolute", inset: 0, background: "#0B1220", border: `7px solid ${hud.color}`, borderRadius: 32, scale: String(1 + 0.06 * golpe), boxShadow: `0 0 ${20 + 40 * golpe}px ${hud.color}88, 0 14px 30px rgba(0,0,0,0.4)` }}>
          <div style={{ position: "absolute", left: 220, right: 20, top: 14, fontFamily: F.anton, fontSize: 64, color: hud.color, lineHeight: 1.05 }}>{hud.linea}</div>
          <div style={{ position: "absolute", left: 220, right: 20, top: 92, fontFamily: F.inter, fontWeight: 900, fontSize: hud.cifra.length > 22 ? 38 : hud.cifra.length > 16 ? 44 : 54, color: "#F8FAFC", lineHeight: 1.1, fontVariantNumeric: "tabular-nums" }}>{hud.cifra}</div>
          {/* barra de años */}
          <div style={{ position: "absolute", left: 220, right: 30, top: 196, height: 18, borderRadius: 9, background: "rgba(255,255,255,0.12)", overflow: "hidden" }}>
            <div style={{ width: `${anio * 10}%`, height: "100%", background: hud.color }} />
          </div>
        </div>
        <Calcu x={110} y={262 - risa} escala={0.5 * (1 + 0.08 * golpe)} gesto={gCalcu} habla={hablaCalcu} pantalla={pantalla} teclea={anio > 0 && anio < 10} t={t} />
      </div>
      {hud.nota ? (
        <div style={{ position: "absolute", top: 490, left: 90, right: 120, textAlign: "center", fontFamily: F.inter, fontWeight: 700, fontSize: 28, color: "rgba(248,250,252,0.9)" }}>
          <span style={{ background: "rgba(11,16,38,0.8)", padding: "4px 14px", borderRadius: 10 }}>{hud.nota}</span>
        </div>
      ) : null}
      {t > tTu + 0.6 ? <Aviso y={1336} caja texto="Ejemplo hipotético: no garantiza nada. Contenido informativo, no es asesoramiento financiero." /> : null}

      {/* efectos */}
      <Sfx s="click" volumen={0.45} en={0.45} />
      <Sfx s="impacto" volumen={0.45} en={0.6} />
      <Sfx s="riser" volumen={0.3} en={tTodo} />
      <Sfx s="ding" volumen={0.35} en={tMil} />
      <Chispas en={tMil} x={540} y={800} color={VERDE} n={26} />
      <Sfx s="pop" volumen={0.4} en={tProm + 0.5} />
      <Sfx s="swoosh" volumen={0.3} en={tUno + 0.5} />
      <Sfx s="impacto" volumen={0.35} en={tPisa} />
      <Sfx s="pop" volumen={0.35} en={tBucle + 0.2} />
      <Sfx s="riser" volumen={0.25} en={tCon2} />
      <Sfx s="impacto" volumen={0.4} en={tHoy} />
      <Sfx s="pop" volumen={0.35} en={tBurla + 0.6} />
      <Sfx s="riser" volumen={0.25} en={tCon3} />
      <Sfx s="ding" volumen={0.4} en={tSiete} />
      <Chispas en={tSiete} x={XS[2]} y={1000} color={VERDE} n={24} />
      <Sfx s="pop" volumen={0.4} en={tCierre + 0.2} />
      <Sfx s="impacto" volumen={0.35} en={tTu} />
      {finVideo < 0 ? <span /> : null}
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "promesa", "uno", "bucle", "dos", "burla", "tres", "cierre"].map((id) => ({ id, render: () => null }));

export const W5205: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5205}
      pista="minimal-ambient-tech.mp3"
      nivelMusica={0.85}
      subtitulos="caja"
      subY={440}
      fondoFijo={({ inicios }) => <Escenario inicios={inicios} voz={voz} />}
    />
  ) : null;
