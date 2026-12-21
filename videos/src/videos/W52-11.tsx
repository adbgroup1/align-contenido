// W52-11 · «Japón tardó 31 años en hacer esto» · el concepto con cara: el Bono Abuelo (1 %) contra el Bono Joven (3 %)
// sobre un balancín (H81 + H62 + H75). Encargo E-26. Estilo collage sobre kraft: recortes con borde de tijera, letras
// de nota de secuestro, sellos de goma y tiras de papel como subtítulo. Una sola metáfora: el balancín (TASA en un
// extremo, PRECIO del bono viejo en el otro). Voz: Valeria (eleven_v3).
// Cifras: Banco de Japón 1,25 % → 1,5 % el 18 dic 2026, la más alta desde 1995; bono japonés a 10 años > 3 % el 1 sep
// 2026, por primera vez desde 1996. Precio 100 → 90 → 83: EJEMPLO HIPOTÉTICO (bono a 10 años al 1 % descontado al 3 %
// = 82,9). Sin bonos, fondos ni bancos con nombre; sin bandera ni símbolos oficiales; nada de «ahora conviene».
import React from "react";
import { interpolate } from "remotion";
import { DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { AvisoRecorte, BORDE_RECORTE, clamp, COLLAGE, en, entrada, FC, FondoCollage, LetrasRecortadas, Recorte, SelloCollage, TiraPapel, useSeg } from "../estilos";

export const EXTRA_W5211: Record<string, number> = { barato: 0.3, wow: 0.4, cierre: 0.6 };

const IDS = ["hook", "promesa", "abuelo", "joven", "barato", "secreto", "wow", "cierre"];
const limpia = (s: string) => s.replace(/[¡¿«»…!?:.,]/g, "").toLowerCase();

const FX = 540; // punto de apoyo del balancín
const FY = 1130;
const MEDIO = 390; // media tabla

/* ---------- El Bono Abuelo y el Bono Joven: papeles con cara ---------- */
const Bono: React.FC<{ x: number; y: number; s?: number; rot?: number; t: number; tipo: "abuelo" | "joven"; gorra?: number; quitaGorra?: number; cara?: "normal" | "susto" | "triste" | "pillo" }> = ({ x, y, s = 1, rot = 0, t, tipo, gorra = 0, quitaGorra = 0, cara = "normal" }) => {
  const abuelo = tipo === "abuelo";
  const papel = abuelo ? "#E9D8A6" : "#FFFFFF";
  const resp = Math.sin(t * 3 + (abuelo ? 0 : 1.5)) * 3;
  const parpadeo = Math.floor(t * 10 + (abuelo ? 0 : 7)) % 37 === 0;
  const tieneGorra = !abuelo || gorra > 0.01;
  const gorraY = abuelo ? -120 * quitaGorra : 0;
  return (
    <div style={{ position: "absolute", left: x - 100 * s, top: y - 250 * s, width: 200 * s, height: 250 * s, rotate: `${rot}deg`, transformOrigin: "50% 100%", filter: BORDE_RECORTE }}>
      <svg width={200 * s} height={250 * s} viewBox="0 0 200 250" style={{ overflow: "visible" }}>
        {/* piernas */}
        <rect x={62} y={212} width={18} height={36} rx={8} fill="#334155" />
        <rect x={120} y={212} width={18} height={36} rx={8} fill="#334155" />
        <g transform={`translate(0 ${resp})`}>
          {/* hoja con esquina doblada */}
          <path d="M 30 30 L 150 30 L 176 56 L 176 220 L 30 220 Z" fill={papel} stroke="#3F3F46" strokeWidth={5} strokeLinejoin="round" />
          <path d="M 150 30 L 150 56 L 176 56" fill={abuelo ? "#D4BE85" : "#E5E7EB"} stroke="#3F3F46" strokeWidth={4} strokeLinejoin="round" />
          {/* líneas de texto del bono */}
          {[150, 166, 182].map((ly) => (
            <line key={ly} x1={48} y1={ly} x2={158} y2={ly} stroke="#71717A" strokeWidth={4} opacity={0.5} />
          ))}
          {abuelo ? <path d="M 40 200 q 20 -10 40 0 M 120 70 q 10 6 20 0" stroke="#A16207" strokeWidth={3} fill="none" opacity={0.6} /> : null}
          {/* brazos */}
          <path d={`M 30 130 q -26 ${10 + resp} -34 40`} stroke="#3F3F46" strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d={`M 176 130 q 26 ${10 - resp} 34 40`} stroke="#3F3F46" strokeWidth={8} fill="none" strokeLinecap="round" />
          {/* cara */}
          {cara === "susto" ? (
            <>
              <circle cx={78} cy={88} r={13} fill="white" stroke="#111" strokeWidth={3} />
              <circle cx={122} cy={88} r={13} fill="white" stroke="#111" strokeWidth={3} />
              <circle cx={78} cy={88} r={5} fill="#111" />
              <circle cx={122} cy={88} r={5} fill="#111" />
            </>
          ) : parpadeo ? (
            <>
              <line x1={68} y1={88} x2={88} y2={88} stroke="#111" strokeWidth={4} />
              <line x1={112} y1={88} x2={132} y2={88} stroke="#111" strokeWidth={4} />
            </>
          ) : (
            <>
              <circle cx={78} cy={88} r={7} fill="#111" />
              <circle cx={122} cy={88} r={7} fill="#111" />
            </>
          )}
          {abuelo ? (
            <>
              {/* cejas blancas y bigote */}
              <path d={cara === "triste" ? "M 64 70 l 26 8 M 136 70 l -26 8" : "M 64 74 q 14 -10 28 0 M 108 74 q 14 -10 28 0"} stroke="#F8FAFC" strokeWidth={8} strokeLinecap="round" fill="none" />
              <path d="M 70 116 q 15 -14 30 -2 q 15 -12 30 2 q -12 14 -30 6 q -18 8 -30 -6 z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth={3} />
              {cara === "triste" ? <path d="M 86 136 q 14 -8 28 0" stroke="#111" strokeWidth={4} fill="none" strokeLinecap="round" /> : cara === "susto" ? <ellipse cx={100} cy={136} rx={8} ry={10} fill="#111" /> : null}
              {/* lentes */}
              <circle cx={78} cy={88} r={17} fill="none" stroke="#78350F" strokeWidth={3} />
              <circle cx={122} cy={88} r={17} fill="none" stroke="#78350F" strokeWidth={3} />
              <line x1={95} y1={88} x2={105} y2={88} stroke="#78350F" strokeWidth={3} />
            </>
          ) : (
            <path d={cara === "pillo" ? "M 80 118 q 20 18 42 -4" : "M 80 114 q 20 18 40 0"} stroke="#111" strokeWidth={5} fill="none" strokeLinecap="round" />
          )}
        </g>
      </svg>
      {/* etiqueta en el pecho */}
      <div style={{ position: "absolute", left: "50%", top: 168 * s + resp * s, translate: "-50% 0", background: abuelo ? COLLAGE.rojo : "#16A34A", color: "white", fontFamily: FC.archivo, fontSize: 38 * s, lineHeight: 1, padding: `${6 * s}px ${12 * s}px`, rotate: abuelo ? "-6deg" : "5deg", boxShadow: "3px 3px 0 rgba(0,0,0,0.3)", whiteSpace: "nowrap" }}>
        {abuelo ? "1 %" : "3 %"}
      </div>
      {/* gorra (el Joven siempre; el Abuelo, para disimular) y la etiqueta escondida debajo */}
      {abuelo && gorra > 0.01 && quitaGorra > 0.3 ? (
        <div style={{ position: "absolute", left: "50%", top: 4 * s, translate: "-50% 0", background: COLLAGE.rojo, color: "white", fontFamily: FC.archivo, fontSize: 30 * s, padding: `${3 * s}px ${10 * s}px`, rotate: "4deg", whiteSpace: "nowrap" }}>1 %</div>
      ) : null}
      {tieneGorra ? (
        <svg width={200 * s} height={120 * s} viewBox="0 0 200 120" style={{ position: "absolute", left: 0, top: (-36 + gorraY) * s, overflow: "visible", opacity: abuelo ? Math.min(1, gorra) : 1, rotate: `${abuelo ? -14 * quitaGorra : 0}deg` }}>
          <path d="M 44 70 Q 100 6 156 70 Z" fill={COLLAGE.azul} stroke="#111" strokeWidth={4} />
          <rect x={130} y={62} width={64} height={14} rx={7} fill="#1E3A8A" stroke="#111" strokeWidth={3} />
          <circle cx={100} cy={30} r={7} fill={COLLAGE.amarillo} />
        </svg>
      ) : null}
    </div>
  );
};

/* ---------- Bocadillo de papel ---------- */
const Dice: React.FC<{ x: number; y: number; k: number; children: React.ReactNode; cola?: number; tam?: number }> = ({ x, y, k, children, cola = 60, tam = 40 }) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", left: x, top: y, background: COLLAGE.papel, padding: "12px 22px", borderRadius: 22, fontFamily: FC.grotesk, fontWeight: 700, fontSize: tam, lineHeight: 1.1, color: "#111", rotate: "-3deg", scale: String(Math.min(1.06, k)), opacity: Math.min(1, k), filter: BORDE_RECORTE, whiteSpace: "nowrap", textAlign: "center" }}>
      {children}
      <div style={{ position: "absolute", left: cola, bottom: -24, width: 0, height: 0, borderLeft: "16px solid transparent", borderRight: "16px solid transparent", borderTop: `26px solid ${COLLAGE.papel}` }} />
    </div>
  );

/* ---------- Mano recortada ---------- */
// (x, y) = la punta de los dedos; gira alrededor de ella (0 = apunta a la izquierda; -90 = hacia abajo)
const Mano: React.FC<{ x: number; y: number; rot?: number; s?: number; children?: React.ReactNode }> = ({ x, y, rot = 0, s = 1, children }) => (
  <div style={{ position: "absolute", left: x - 20 * s, top: y - 52 * s, width: 260 * s, height: 120 * s, rotate: `${rot}deg`, filter: BORDE_RECORTE, transformOrigin: `${20 * s}px ${52 * s}px` }}>
    <svg width={260 * s} height={120 * s} viewBox="0 0 260 120" style={{ overflow: "visible" }}>
      <rect x={150} y={36} width={130} height={52} rx={10} fill="#1E3A8A" />
      <path d="M 150 40 Q 90 22 60 40 L 20 46 Q 8 52 20 58 L 70 60 L 30 70 Q 18 76 30 82 L 80 80 Q 70 92 84 96 L 150 88 Z" fill="#E0A97A" stroke="#7C4A2A" strokeWidth={4} strokeLinejoin="round" />
    </svg>
    {children}
  </div>
);

/* ---------- Edificio de gobierno genérico (sin símbolos) ---------- */
const Edificio: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", left: x - 170, top: y - 260, width: 340, height: 260, filter: BORDE_RECORTE, opacity: Math.min(1, k), scale: String(0.8 + 0.2 * Math.min(1, k)), transformOrigin: "50% 100%" }}>
      <svg width={340} height={260} viewBox="0 0 340 260">
        <path d="M 20 80 L 170 10 L 320 80 Z" fill="#CBD5E1" stroke="#334155" strokeWidth={5} />
        <rect x={30} y={80} width={280} height={22} fill="#94A3B8" stroke="#334155" strokeWidth={4} />
        {[60, 120, 180, 240].map((cx) => (
          <rect key={cx} x={cx} y={104} width={30} height={120} fill="#E2E8F0" stroke="#334155" strokeWidth={4} />
        ))}
        <rect x={10} y={224} width={320} height={30} fill="#94A3B8" stroke="#334155" strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 36, textAlign: "center", fontFamily: FC.bebas, fontSize: 46, color: "#111" }}>PAÍS</div>
    </div>
  );

/* ---------- Balancín ---------- */
const Balancin: React.FC<{ ang: number; t: number; izq?: React.ReactNode; der?: React.ReactNode; zoom?: number; interroga?: number }> = ({ ang, izq, der, zoom = 1, interroga = 0 }) => {
  const r = (ang * Math.PI) / 180;
  const punta = (d: number) => ({ x: FX + d * Math.cos(r), y: FY - 40 + d * Math.sin(r) });
  return (
    <div style={{ position: "absolute", inset: 0, scale: String(zoom), transformOrigin: `${FX}px ${FY}px` }}>
      {/* apoyo */}
      <div style={{ position: "absolute", left: FX - 90, top: FY - 40, width: 180, height: 140, filter: BORDE_RECORTE }}>
        <svg width={180} height={140} viewBox="0 0 180 140">
          <path d="M 90 0 L 175 135 L 5 135 Z" fill="#92400E" stroke="#451A03" strokeWidth={6} strokeLinejoin="round" />
          <circle cx={90} cy={18} r={12} fill="#FDE68A" stroke="#451A03" strokeWidth={4} />
        </svg>
      </div>
      {interroga > 0.01 ? (
        <div style={{ position: "absolute", left: FX - 50, top: FY + 10, width: 100, height: 100, borderRadius: 50, background: COLLAGE.amarillo, fontFamily: FC.archivo, fontSize: 70, textAlign: "center", lineHeight: "100px", scale: String(interroga), filter: BORDE_RECORTE }}>?</div>
      ) : null}
      {/* tabla */}
      <div style={{ position: "absolute", left: FX - MEDIO, top: FY - 62, width: MEDIO * 2, height: 36, background: "repeating-linear-gradient(90deg, #B45309 0 120px, #A1460A 120px 124px)", border: "5px solid #451A03", borderRadius: 10, rotate: `${ang}deg`, transformOrigin: "50% 50%", filter: BORDE_RECORTE }} />
      {/* lo que va encima de cada extremo (pies en la punta) */}
      {izq ? <div style={{ position: "absolute", left: punta(-MEDIO + 90).x, top: punta(-MEDIO + 90).y - 14 }}>{izq}</div> : null}
      {der ? <div style={{ position: "absolute", left: punta(MEDIO - 90).x, top: punta(MEDIO - 90).y - 14 }}>{der}</div> : null}
    </div>
  );
};

/* ---------- Cartel de la tasa ---------- */
const CartelTasa: React.FC<{ valor: string; col?: string; tam?: number }> = ({ valor, col = COLLAGE.rojo, tam = 54 }) => (
  <div style={{ position: "absolute", left: -110, top: -150, width: 220, background: COLLAGE.papel, border: `5px solid #111`, textAlign: "center", fontFamily: FC.archivo, lineHeight: 1, padding: "8px 0", filter: BORDE_RECORTE, rotate: "4deg" }}>
    <div style={{ fontFamily: FC.bebas, fontSize: 40, color: "#111" }}>TASA</div>
    <div style={{ fontSize: tam, color: col }}>{valor}</div>
  </div>
);

/* ---------- Subtítulo: trozos de la voz en tira de papel ---------- */
const TROZOS: Record<string, [string, string][]> = {
  hook: [["japón", "Japón tardó 31 años en hacer esto."]],
  promesa: [["y", "Y con eso bajó el precio de un papel «seguro»…"], ["el", "…el bono."]],
  abuelo: [["un", "Un bono = prestarle a un país a cambio de un interés fijo."], ["el", "El abuelo paga 1 %."]],
  joven: [["ahora", "Ahora sale uno nuevo que paga 3 %."], ["a", "¿A quién le prestas tus 100?"]],
  barato: [["nadie", "Nadie quiere al abuelo…"], ["a", "…a menos que se venda más barato."]],
  secreto: [["y", "Y aquí está lo que casi nadie sabe."]],
  wow: [["el", "No perdió por no pagar:"], ["perdió", "perdió por pagar poco."], ["cuando", "Tasas suben → bonos viejos bajan."]],
  cierre: [["cuánto", "¿Cuánto pagarías tú por el abuelo?"], ["pon", "Pon una cifra en los comentarios."]],
};

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const ini = (id: string) => inicios[id].escena / 30;
  const w = (id: string, pre: string, def = 0) => {
    const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => limpia(x.t).startsWith(pre));
    return en(inicios, id, p?.inicio ?? def);
  };
  const actual = [...IDS].reverse().find((id) => t >= ini(id)) ?? "hook";

  const tAnios = w("hook", "años", 1.84);
  const tProm = ini("promesa");
  const tSeguro = w("promesa", "seguro", 1.96);
  const tAb = ini("abuelo");
  const tAbuelo = w("abuelo", "abuelo", 3.89);
  const tJov = ini("joven");
  const tQuien = w("joven", "quién", 2.42);
  const tBar = ini("barato");
  const tMenos = w("barato", "menos", 1.97);
  const tBarato = w("barato", "barato", 2.92);
  const tSec = ini("secreto");
  const tWow = ini("wow");
  const tPoco = w("wow", "poco", 3.36);
  const tTasas = w("wow", "tasas", 4.94);
  const tBajan = w("wow", "bajan", 6.72);
  const tCierre = ini("cierre");
  const tPon = w("cierre", "pon", 2.02);

  // ---- ángulo del balancín (positivo = baja la derecha; negativo = baja la izquierda, la del abuelo) ----
  let ang = 0;
  if (t < tProm) ang = interpolate(t, [0.4, tAnios + 0.2], [0, -14], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  else if (t < tAb) ang = -14;
  else if (t < tJov) ang = interpolate(t, [tAb, tAb + 0.5], [-14, 0], clamp);
  else if (t < tBar) ang = interpolate(t, [tJov + 0.1, tJov + 0.5, tJov + 0.9], [0, 6, 0], clamp);
  else if (t < tWow) ang = interpolate(t, [tBar + 0.3, tBarato + 0.3], [0, -9], clamp);
  else if (t < tCierre) ang = interpolate(t, [tTasas - 0.3, tTasas + 0.6], [-4, -16], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 }) + Math.sin(t * 3) * 0.8;
  else ang = -10;

  // ---- el Abuelo: sobre el balancín, sale volando al cojín, vuelve por el edificio ----
  const enCojin = t >= tAnios + 0.1 && t < tAb + 0.35;
  const vuelo = interpolate(t, [tAnios + 0.1, tAnios + 0.7], [0, 1], clamp);
  const cojinX = 190;
  const cojinY = 1250;
  const tSaleEdificio = tAb + 2.4;
  const gorraAb = t >= w("barato", "abuelo", 0.69) && t < tWow ? entrada(t, w("barato", "abuelo", 0.69), 0.3) : 0;
  const quita = t >= tBarato - 0.5 && t < tWow ? interpolate(t, [tBarato - 0.5, tBarato], [0, 1], clamp) : 0;
  const caraAb: "normal" | "susto" | "triste" = actual === "hook" && t > tAnios ? "susto" : actual === "promesa" ? "susto" : actual === "barato" || actual === "wow" ? "triste" : "normal";

  // ---- el Joven ----
  const kJoven = t >= tJov ? 1 : 0;

  // ---- precio (HUD) ----
  const precio = t < tBar + 0.6 ? 100 : t < tMenos ? Math.round(interpolate(t, [tBar + 0.6, tBar + 1.4], [100, 90], clamp)) : Math.round(interpolate(t, [tMenos + 0.3, tBarato + 0.2], [90, 83], clamp));
  const pasos = [100, ...(t >= tBar + 1.4 ? [90] : []), ...(t >= tBarato + 0.2 ? [83] : [])];

  // ---- zoom al punto de apoyo en el secreto ----
  const zoom = t >= tSec && t < tWow ? interpolate(t, [tSec, tSec + 1.6], [1, 1.35], clamp) : t >= tWow ? interpolate(t, [tWow, tWow + 0.5], [1.35, 1], clamp) : 1;
  const interroga = t >= tSec + 0.3 && t < tWow + 0.2 ? entrada(t, tSec + 0.3, 0.3) : 0;

  const abueloEnTabla = t >= tSaleEdificio || t < tAnios + 0.1;
  const abueloTabla = (
    <Bono x={0} y={0} s={0.95} t={t} tipo="abuelo" gorra={gorraAb} quitaGorra={quita} cara={caraAb} rot={-ang * 0.3} />
  );
  const izq = abueloEnTabla && t < tCierre ? abueloTabla : actual === "wow" ? abueloTabla : null;
  const der = actual === "hook" || actual === "promesa" ? (
    <CartelTasa valor={t < tAnios ? "1,25 %" : "1,5 %"} />
  ) : kJoven && t < tWow ? (
    <Bono x={0} y={0} s={0.95} t={t} tipo="joven" cara={actual === "barato" ? "pillo" : "normal"} />
  ) : actual === "wow" ? (
    <CartelTasa valor={t >= tTasas ? "↑ SUBE" : "1,5 %"} col={COLLAGE.rojo} tam={50} />
  ) : null;

  return (
    <>
      {/* ===== arriba: titulares y tarjetas de cada tramo ===== */}
      {actual === "hook" ? (
        <>
          <LetrasRecortadas texto="JAPÓN TARDÓ 31 AÑOS" en={-1} semilla={11} tam={78} y={250} x={80} ancho={920} />
          <Recorte x={540} y={540} ancho={760} alto={180} rot={-2} en={0.6} entrada="pegar" semilla={4} papel cinta={["tl", "tr"]}>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1.05 }}>
              <div style={{ fontFamily: FC.archivo, fontSize: 58, color: "#111" }}>
                TASA 1,25 % → <span style={{ color: COLLAGE.rojo }}>1,5 %</span>
              </div>
              <div style={{ fontFamily: FC.bebas, fontSize: 46, color: COLLAGE.azul }}>LA MÁS ALTA DESDE 1995</div>
              <div style={{ fontFamily: FC.grotesk, fontWeight: 600, fontSize: 20, color: "#444" }}>Banco de Japón, 18 dic 2026</div>
            </div>
          </Recorte>
        </>
      ) : null}
      {actual === "promesa" ? (
        <>
          <LetrasRecortadas texto="¿SEGURO?" en={tProm - 0.05} semilla={21} tam={120} y={330} x={80} ancho={920} />
          <SelloCollage texto="¿SEGURO?" en={tSeguro} x={cojinX + 60} y={cojinY - 330} rot={-14} tam={64} />
        </>
      ) : null}
      {actual === "abuelo" ? (
        <>
          <Recorte x={540} y={330} ancho={840} alto={150} rot={1.5} en={tAb} entrada="deslizar" semilla={3} papel cinta={["tr"]}>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1.05 }}>
              <div style={{ fontFamily: FC.archivo, fontSize: 52, color: "#111" }}>BONO = UN PRÉSTAMO</div>
              <div style={{ fontFamily: FC.bebas, fontSize: 54, color: COLLAGE.rojo }}>100 → 1 % AL AÑO</div>
            </div>
          </Recorte>
          <Edificio x={720} y={800} k={entrada(t, tAb + 0.1, 0.3)} />
          <Mano x={interpolate(t, [tAb + 0.2, tAb + 1.3, tAb + 1.7, tAb + 2.3], [1150, 830, 830, 1200], clamp)} y={700} s={0.9}>
            {t < tAb + 1.5 ? (
              <div style={{ position: "absolute", left: -40, top: 10, background: "#A7F3D0", border: "4px solid #065F46", fontFamily: FC.archivo, fontSize: 40, padding: "2px 14px", rotate: "-6deg" }}>100</div>
            ) : null}
          </Mano>
          {t >= tAb + 1.5 && t < tSaleEdificio ? (
            <Bono x={interpolate(t, [tAb + 1.5, tSaleEdificio], [720, FX - MEDIO + 90], clamp)} y={interpolate(t, [tAb + 1.5, tAb + 1.9, tSaleEdificio], [800, 760, FY - 54], clamp)} s={interpolate(t, [tAb + 1.5, tAb + 1.8], [0.4, 0.95], clamp)} t={t} tipo="abuelo" />
          ) : null}
          <Dice x={110} y={640} k={t >= tAbuelo ? entrada(t, tAbuelo, 0.25) : 0} cola={120}>
            «En mis tiempos,
            <br />
            el 1 % era un lujo»
          </Dice>
        </>
      ) : null}
      {actual === "joven" ? (
        <>
          <LetrasRecortadas texto="¿1 % O 3 %?" en={tJov - 0.05} semilla={31} tam={110} y={270} x={80} ancho={920} />
          <Recorte x={540} y={520} ancho={820} alto={120} rot={-1.5} en={tJov + 0.3} entrada="pegar" semilla={8} papel>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1.05 }}>
              <div style={{ fontFamily: FC.archivo, fontSize: 32, color: "#111", whiteSpace: "nowrap" }}>BONO DE JAPÓN A 10 AÑOS: MÁS DE 3 %</div>
              <div style={{ fontFamily: FC.grotesk, fontWeight: 700, fontSize: 26, color: COLLAGE.azul }}>sep 2026, por 1.ª vez desde 1996 · Euronews</div>
            </div>
          </Recorte>
          {[
            { x: 300, txt: "1 %", col: COLLAGE.rojo },
            { x: 780, txt: "3 %", col: "#16A34A" },
          ].map((b, i) => {
            const elegido = i === 1 && t >= tQuien + 0.4;
            return (
              <div key={b.txt} style={{ position: "absolute", left: b.x - 140, top: 640, width: 280, height: 130, borderRadius: 26, background: elegido ? b.col : COLLAGE.papel, border: `7px solid ${b.col}`, color: elegido ? "white" : b.col, fontFamily: FC.archivo, fontSize: 80, textAlign: "center", lineHeight: "118px", filter: BORDE_RECORTE, scale: String(entrada(t, tJov + 0.5 + i * 0.15, 0.25) * (elegido ? 1 + 0.12 * Math.exp(-(t - tQuien - 0.4) * 7) : 1)) }}>
                {b.txt}
              </div>
            );
          })}
        </>
      ) : null}
      {actual === "barato" || actual === "secreto" ? (
        <Recorte x={540} y={360} ancho={860} alto={230} rot={-1} en={tBar} entrada="pegar" semilla={6} papel cinta={["tl", "br"]}>
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1 }}>
            <div style={{ fontFamily: FC.bebas, fontSize: 48, color: "#111" }}>PRECIO DEL BONO ABUELO</div>
            <div style={{ fontFamily: FC.archivo, fontSize: 112, color: precio < 100 ? COLLAGE.rojo : "#111" }}>{precio}</div>
            <div style={{ fontFamily: FC.grotesk, fontWeight: 700, fontSize: 34, color: "#444" }}>
              {pasos.join(" → ")} · <span style={{ background: COLLAGE.amarillo, padding: "0 8px" }}>Ejemplo hipotético</span>
            </div>
          </div>
        </Recorte>
      ) : null}
      {actual === "secreto" ? <LetrasRecortadas texto="¿?" en={tSec + 0.1} semilla={41} tam={100} y={560} x={80} ancho={920} /> : null}
      {actual === "barato" ? (
        <>
          {t >= tBarato - 1.0 ? <Mano x={250} y={interpolate(t, [tBarato - 1.0, tBarato - 0.5, tBarato, tBarato + 0.6], [60, 850, 740, 520], clamp)} rot={-90} s={0.9} /> : null}
        </>
      ) : null}
      {actual === "wow" ? (
        <>
          <Recorte x={540} y={330} ancho={900} alto={170} rot={-1.5} en={tWow} entrada="pegar" semilla={9} papel cinta={["tl", "tr"]}>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FC.archivo, fontSize: 52, color: "#111", textAlign: "center", lineHeight: 1.1 }}>
              <span>
                TASAS <span style={{ color: COLLAGE.rojo }}>↑</span> = PRECIO DEL
                <br />
                BONO VIEJO <span style={{ color: COLLAGE.rojo }}>↓</span>
              </span>
            </div>
          </Recorte>
          <SelloCollage texto="PAGA POCO" en={tPoco} x={300} y={560} rot={-10} tam={70} />
          <SelloCollage texto="SEGURO ≠ NO BAJA" en={tBajan} x={600} y={720} rot={8} tam={64} color={COLLAGE.azul} />
          {t >= tTasas ? (
            <div style={{ position: "absolute", left: 90, top: 1190, fontFamily: FC.bebas, fontSize: 60, color: "white", background: COLLAGE.rojo, padding: "0 16px", rotate: "-4deg", filter: BORDE_RECORTE, scale: String(entrada(t, tTasas + 0.3, 0.25)) }}>PRECIO ↓</div>
          ) : null}
        </>
      ) : null}
      {actual === "cierre" ? (
        <>
          <LetrasRecortadas texto="¿CUÁNTO PAGARÍAS?" en={tCierre - 0.05} semilla={51} tam={86} y={280} x={80} ancho={920} />
          <Recorte x={760} y={760} ancho={340} alto={230} rot={5} en={tCierre + 0.3} entrada="caer" semilla={12} papel cinta={["tl", "tr"]}>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1 }}>
              <div style={{ fontFamily: FC.bebas, fontSize: 70, color: COLLAGE.rojo }}>SE VENDE</div>
              <div style={{ fontFamily: FC.archivo, fontSize: 66, color: "#111", textDecoration: "line-through", textDecorationColor: COLLAGE.rojo, textDecorationThickness: 9 }}>100</div>
              <div style={{ fontFamily: FC.archivo, fontSize: 60, color: COLLAGE.azul }}>¿ … ?</div>
            </div>
          </Recorte>
          <Bono x={520} y={1020} s={1.15} t={t} tipo="abuelo" cara="normal" rot={Math.sin(t * 4) * 3} />
        </>
      ) : null}

      {/* ===== el balancín ===== */}
      {actual !== "cierre" ? <Balancin ang={ang} t={t} izq={izq} der={der} zoom={zoom} interroga={interroga} /> : null}

      {/* ===== el Abuelo vuela al cojín ===== */}
      {enCojin ? (
        <>
          <div style={{ position: "absolute", left: cojinX - 150, top: cojinY - 40, width: 300, height: 70, borderRadius: "50%", background: "#DB2777", border: "5px solid #831843", filter: BORDE_RECORTE }} />
          <Bono
            x={interpolate(vuelo, [0, 1], [FX - MEDIO + 90, cojinX])}
            y={interpolate(vuelo, [0, 0.4, 1], [FY - 140, FY - 300, cojinY - 20])}
            s={0.95}
            t={t}
            tipo="abuelo"
            cara={vuelo < 1 || actual === "promesa" ? "susto" : "normal"}
            rot={interpolate(vuelo, [0, 1], [0, 360 * 1 - 8])}
          />
        </>
      ) : null}

      {/* ===== subtítulos en tira de papel ===== */}
      {(() => {
        const ev = voz.escenas.find((e) => e.id === actual)!;
        const v0 = en(inicios, actual, 0);
        const lista = TROZOS[actual];
        let desdeIdx = 0;
        const inicios2 = lista.map(([pre], i) => {
          const j = ev.palabras.findIndex((x, k) => k >= desdeIdx && limpia(x.t).startsWith(pre));
          if (j >= 0) desdeIdx = j + 1;
          return i === 0 ? ini(actual) - (actual === "hook" ? 1 : 0) : v0 + (j >= 0 ? ev.palabras[j].inicio : 0) - 0.05;
        });
        let idx = 0;
        inicios2.forEach((s0, i) => {
          if (t >= s0) idx = i;
        });
        const txt = lista[idx][1];
        return <TiraPapel key={`${actual}-${idx}`} texto={txt} en={inicios2[idx]} y={1330} semilla={10 + IDS.indexOf(actual) * 3 + idx} tam={txt.length > 34 ? 40 : 46} />;
      })()}
      {actual === "cierre" ? <AvisoRecorte y={1470} texto="Ejemplo hipotético. Contenido informativo, no es asesoramiento financiero." /> : null}

      {/* efectos */}
      <Sfx s="impacto" en={0.03} volumen={0.4} />
      <Sfx s="swoosh" en={tAnios + 0.1} volumen={0.35} />
      <Sfx s="pop" en={tAnios + 0.7} volumen={0.4} />
      <Sfx s="pop" en={tAb + 0.1} volumen={0.3} />
      <Sfx s="pop" en={tAbuelo} volumen={0.3} />
      <Sfx s="pop" en={tJov + 0.05} volumen={0.35} />
      <Sfx s="click" en={tQuien + 0.4} volumen={0.4} />
      <Sfx s="tick" en={tBar + 1.0} volumen={0.25} />
      <Sfx s="tick" en={tBarato} volumen={0.25} />
      <Sfx s="swoosh" en={tBarato - 0.5} volumen={0.3} />
      <Sfx s="riser" en={tSec + 0.2} volumen={0.3} />
      <Sfx s="impacto" en={tTasas + 0.2} volumen={0.4} />
      <Sfx s="ding" en={tBajan} volumen={0.35} />
      <Sfx s="pop" en={tCierre + 0.3} volumen={0.35} />
      <Sfx s="click" en={tPon} volumen={0.35} />
    </>
  );
};

const ESCENAS: DefEscena[] = IDS.map((id) => ({ id, render: () => null }));

export const W5211: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5211}
      pista="sunlight.mp3"
      nivelMusica={0.9}
      subtitulos="ninguno"
      fondoFijo={() => <FondoCollage />}
      capa={({ inicios }) => <Escenario inicios={inicios} voz={voz} />}
    />
  ) : null;
