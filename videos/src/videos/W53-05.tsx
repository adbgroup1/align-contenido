// W53-05 · «Mi propósito de 2027: terminar de pagar la Navidad de 2026» · narra Alain
// (H85 el propósito que se arrastra + H65 Alain). Encargo E-31. Estilo `notas` en su variante post-its: post-its de
// colores sobre azul marino, un calendario de enero con la etiqueta SE VENDE y la cascada de propósitos al final.
// PROGRESO: contador «ENERO YA GASTADO x / 20» y la cascada de años. Cifras: Adobe prevé 21.300 M$ en «compra ahora,
// paga después» en compras navideñas en línea en EE. UU. (1 nov–31 dic 2026); 38 % espera no pagar todas las cuotas a
// tiempo (NerdWallet/Harris). 5 regalos × 4 pagos: ejemplo propio. Ninguna tienda, banco ni plataforma con nombre.
import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz, type Palabra } from "../kit";
import { Aviso, clamp, en, entrada, F, useSeg } from "../estilos";
import { Alain, type PoseAlain } from "../estilos/alain";
import { PersonaPlana } from "../estilos/documental";

export const EXTRA_W5305: Record<string, number> = { wow: 0.2, giro: 0.4, cierre: 0.8 };

const MARINO = "#0E1A33";
const BLANCO = "#F8FAFC";
const AMARILLO = "#FDE047";
const ROSA = "#F9A8D4";
const VERDE = "#86EFAC";
const AZUL = "#93C5FD";
const NARANJA = "#FDBA74";
const LILA = "#C4B5FD";
const ROJO = "#EF4444";
const TINTA = "#1E293B";
const COLORES = [ROSA, VERDE, AZUL, NARANJA, LILA];

const limpia = (s: string) => s.replace(/[¡¿«»…!?:;.,\[\]]/g, "").toLowerCase();
const ventana = (t: number, a: number, b: number, f = 0.3) => Math.min(entrada(t, a, f), interpolate(t, [b - 0.25, b], [1, 0], clamp));

const SfxArchivo: React.FC<{ src: string; en: number; volumen?: number }> = ({ src, en: s, volumen = 0.4 }) => (
  <Sequence from={Math.max(0, Math.round(s * 30))} layout="none" durationInFrames={75}>
    <Audio src={staticFile(src)} volume={volumen} />
  </Sequence>
);

/* ---------- Un post-it ---------- */
const PostIt: React.FC<{ x: number; y: number; w: number; h: number; color?: string; rot?: number; k?: number; esquina?: number; children?: React.ReactNode; sombra?: boolean }> = ({ x, y, w, h, color = AMARILLO, rot = -2, k = 1, esquina = 0, children, sombra = true }) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, rotate: `${rot}deg`, opacity: Math.min(1, k), scale: String(0.6 + 0.4 * Math.min(1, k)), transformOrigin: "50% 0%" }}>
      <div style={{ position: "absolute", inset: 0, background: color, clipPath: esquina > 0 ? `polygon(0 0, 100% 0, 100% ${100 - esquina * 40}%, ${100 - esquina * 40}% 100%, 0 100%)` : undefined, boxShadow: sombra ? "0 18px 30px rgba(0,0,0,0.45)" : undefined }} />
      {/* banda adhesiva */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h * 0.1, background: "rgba(0,0,0,0.06)" }} />
      {esquina > 0 ? (
        <div style={{ position: "absolute", right: 0, bottom: 0, width: `${esquina * 40}%`, height: `${esquina * 40}%`, background: `linear-gradient(135deg, rgba(0,0,0,0) 50%, ${color} 50%)`, filter: "brightness(0.82)", rotate: "180deg", boxShadow: "-6px -6px 14px rgba(0,0,0,0.3)" }} />
      ) : null}
      <div style={{ position: "absolute", inset: 0, padding: "6% 7%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", fontFamily: F.caveat, fontWeight: 700, color: TINTA, lineHeight: 1 }}>{children}</div>
    </div>
  );

const Rotulo: React.FC<{ y: number; size?: number; color?: string; k: number; left?: number; children: React.ReactNode }> = ({ y, size = 64, color = BLANCO, k, left = 70, children }) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", left, right: 70, top: y, textAlign: "center", fontFamily: F.inter, fontWeight: 900, fontSize: size, lineHeight: 1.05, color, opacity: Math.min(1, k), translate: `0 ${(1 - Math.min(1, k)) * 30}px`, textShadow: "0 4px 18px rgba(0,0,0,0.5)" }}>{children}</div>
  );

/* ---------- Calendario de enero (2027 empieza en viernes) ---------- */
const X0 = 120;
const Y0 = 580;
const C = 120;
const diaPos = (d: number) => {
  const i = d - 1 + 4; // 1 ene 2027 = viernes (lunes = col 0)
  return { x: X0 + (i % 7) * C, y: Y0 + Math.floor(i / 7) * 100 };
};
const Calendario: React.FC<{ k: number; t: number; sevende: number }> = ({ k, t, sevende }) => {
  if (k <= 0.01) return null;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, k), translate: `0 ${(1 - Math.min(1, k)) * 60}px` }}>
      <div style={{ position: "absolute", left: X0 - 30, top: Y0 - 120, width: C * 7 + 60, height: 720, borderRadius: 26, background: BLANCO, boxShadow: "0 24px 50px rgba(0,0,0,0.5)" }} />
      <div style={{ position: "absolute", left: X0 - 30, top: Y0 - 120, width: C * 7 + 60, height: 70, borderRadius: "26px 26px 0 0", background: ROJO, color: "white", fontFamily: F.inter, fontWeight: 900, fontSize: 44, textAlign: "center", lineHeight: "70px" }}>ENERO 2027</div>
      {["L", "M", "X", "J", "V", "S", "D"].map((d, i) => (
        <div key={d} style={{ position: "absolute", left: X0 + i * C, top: Y0 - 44, width: C, textAlign: "center", fontFamily: F.inter, fontWeight: 800, fontSize: 28, color: "#64748B" }}>{d}</div>
      ))}
      {Array.from({ length: 31 }, (_, i) => {
        const p = diaPos(i + 1);
        return (
          <div key={i} style={{ position: "absolute", left: p.x, top: p.y, width: C - 10, height: 90, borderRadius: 12, background: "#F1F5F9", fontFamily: F.inter, fontWeight: 700, fontSize: 30, color: "#334155", padding: "6px 10px" }}>{i + 1}</div>
        );
      })}
      {/* etiqueta SE VENDE que cuelga */}
      {sevende > 0.01 ? (
        <div style={{ position: "absolute", left: 700, top: Y0 - 50, transformOrigin: "50% 0%", rotate: `${Math.sin(t * 3) * 7 + 8}deg`, opacity: Math.min(1, sevende), scale: String(0.5 + 0.5 * Math.min(1, sevende)) }}>
          <div style={{ width: 4, height: 70, background: "#94A3B8", marginLeft: 128 }} />
          <div style={{ width: 260, padding: "10px 0", borderRadius: 16, background: ROJO, border: "6px solid white", color: "white", textAlign: "center", fontFamily: F.inter, fontWeight: 900, fontSize: 48, boxShadow: "0 10px 20px rgba(0,0,0,0.4)" }}>SE VENDE</div>
        </div>
      ) : null}
    </div>
  );
};

/* 5 regalos × 4 pagos cada 14 días: el regalo r empieza el día 2 + 3r */
const PAGOS = Array.from({ length: 5 }, (_, r) => Array.from({ length: 4 }, (_, j) => ({ r, j, dia: 2 + 3 * r + 14 * j }))).flat();

const Lazo: React.FC<{ x: number; y: number; color: string; s?: number }> = ({ x, y, color, s = 1 }) => (
  <svg width={140} height={140} style={{ position: "absolute", left: x - 70, top: y - 70, scale: String(s), overflow: "visible" }}>
    <rect x={25} y={55} width={90} height={75} rx={8} fill={color} stroke={TINTA} strokeWidth={4} />
    <rect x={62} y={55} width={16} height={75} fill="white" opacity={0.85} />
    <path d="M70 55 C40 20 15 45 70 55 C125 45 100 20 70 55 Z" fill={color} stroke={TINTA} strokeWidth={4} />
  </svg>
);

/* ---------- Poses de Alain ---------- */
type Ancla = number | `${"ini" | "fin"}:${string}`;
type Tramo = { id: string; poses: [Ancla, PoseAlain][] };
const TRAMOS: Tramo[] = [
  { id: "hook", poses: [[0, "encoge"]] },
  { id: "promesa", poses: [[0, "senala"]] },
  { id: "regalos", poses: [[0, "habla"], ["ini:cada", "billetes"]] },
  { id: "juntos", poses: [[0, "piensa"]] },
  { id: "wow", poses: [[0, "habla"], ["ini:se", "movil"]] },
  { id: "acaba", poses: [[0, "triste"]] },
  { id: "giro", poses: [[0, "habla"], ["ini:terminar", "carcajada"]] },
  { id: "cierre", poses: [[0, "habla"], ["ini:cuál", "presenta"]] },
];
const segAncla = (a: Ancla, palabras: Palabra[]) => {
  if (typeof a === "number") return a;
  const [lado, pre] = a.split(":");
  const p = palabras.find((x) => limpia(x.t).startsWith(pre));
  return p ? (lado === "ini" ? p.inicio : p.fin) : 0;
};

/* ---------- Bocadillo = subtítulo ---------- */
const Bocadillo: React.FC<{ t: number; palabras: Palabra[]; desde: number; hasta: number }> = ({ t, palabras, desde, hasta }) => {
  const k = entrada(t, desde, 0.22) * interpolate(t, [hasta - 0.12, hasta], [1, 0], clamp);
  if (k <= 0) return null;
  const tl = t - desde;
  const sig = palabras.findIndex((p) => p.inicio > tl);
  const pag = sig === -1 ? palabras.length - 1 : Math.max(0, sig - 1);
  const ini = Math.floor(pag / 8) * 8;
  const trozo = palabras.slice(ini, ini + 8);
  return (
    <div style={{ position: "absolute", top: 1200, left: 70, width: 560, padding: "22px 28px", borderRadius: 32, background: "white", color: "#0F172A", fontFamily: F.inter, fontSize: 46, fontWeight: 800, lineHeight: 1.16, boxShadow: "0 20px 50px rgba(0,0,0,0.45)", opacity: Math.min(1, k), scale: String(0.85 + 0.15 * Math.min(1, k)), transformOrigin: "100% 50%" }}>
      <div style={{ position: "absolute", right: -28, top: 50, width: 0, height: 0, borderTop: "20px solid transparent", borderBottom: "20px solid transparent", borderLeft: "30px solid white" }} />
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

const CASCADA = ["2026: TERMINAR DE PAGAR LA DE 2025", "2025: LA DE 2024", "2024: LA DE 2023", "2023: LA DE 2022", "2022: LA DE 2021", "2021: LA DE 2020", "2020: LA DE 2019", "2019: …"];

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const { durationInFrames, fps } = useVideoConfig();
  const fin = durationInFrames / fps;
  const w = (id: string, pre: string, def = 0) => {
    const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => limpia(x.t).startsWith(pre.toLowerCase()));
    return en(inicios, id, p?.inicio ?? def);
  };
  const ini = (id: string) => inicios[id].escena / fps;

  const tTerminar = w("hook", "terminar", 2.4);
  const tProm = ini("promesa");
  const tVendido = w("promesa", "vendido", 2.2);
  const tRegalos = ini("regalos");
  const tCinco = w("regalos", "cinco", 1.2);
  const tCada = w("regalos", "cada", 2.4);
  const tJuntos = ini("juntos");
  const tNunca = w("juntos", "nunca", 2.4);
  const tWow = ini("wow");
  const tUnico = w("wow", "único", 0.8);
  const tVeintiun = w("wow", "veintiún", 5.0);
  const tAcaba = ini("acaba");
  const tGiro = ini("giro");
  const tTerm2 = w("giro", "terminar", 3.0);
  const tCierre = ini("cierre");
  const tVendiste = w("cierre", "vendiste", 3.4);
  const tCual = w("cierre", "cuál", 4.6);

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

  // ---- post-it 2027: grande en el gancho; pequeño en la esquina mientras tanto (bucle); vuelve en «acaba» ----
  const aEsquina = interpolate(t, [tProm, tProm + 0.5], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const vuelve = interpolate(t, [tAcaba - 0.1, tAcaba + 0.4], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const grande = t < tAcaba - 0.1 ? 1 - aEsquina : vuelve;
  const esquinaLev = interpolate(t, [tAcaba + 0.6, tGiro + 0.2], [0, 1], clamp);
  const pX = interpolate(grande, [0, 1], [70, 150]);
  const pY = interpolate(grande, [0, 1], [230, 300]);
  const pW = interpolate(grande, [0, 1], [230, 780]);
  const pH = interpolate(grande, [0, 1], [190, 620]);
  const pS = interpolate(grande, [0, 1], [0.27, 1]);
  const enCascada = t >= tGiro;
  const medio = interpolate(t, [tGiro, tGiro + 0.5], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const qX = interpolate(medio, [0, 1], [pX, 300]);
  const qY = interpolate(medio, [0, 1], [pY, 230]);
  const qW = interpolate(medio, [0, 1], [pW, 480]);
  const qH = interpolate(medio, [0, 1], [pH, 330]);
  const qS = interpolate(medio, [0, 1], [pS, 0.6]);

  // ---- calendario y pagos ----
  const kCal = ventana(t, tProm + 0.2, tWow + 0.05, 0.35);
  const kSeVende = ventana(t, tVendido - 0.2, tCada + 0.2, 0.25);
  const caeLazo = (r: number) => interpolate(t, [tCinco - 0.3 + r * 0.22, tCinco + 0.1 + r * 0.22], [0, 1], { ...clamp, easing: (x) => x * x });
  const reparte = (r: number) => interpolate(t, [tCada + r * 0.25, tCada + 0.5 + r * 0.25], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  const gastados = PAGOS.filter((p) => reparte(p.r) > 0.9).length;
  const kGastado = ventana(t, tCada, tWow + 0.05, 0.25);
  const escondidos = interpolate(t, [tNunca - 0.1, tNunca + 0.4], [0, 1], clamp);
  const visibleUno = Math.floor(Math.max(0, t - tNunca) / 0.35) % 20;

  // ---- wow ----
  const kWow = ventana(t, tWow, tAcaba + 0.05, 0.3);
  const cifra = interpolate(t, [tVeintiun - 0.6, tVeintiun + 0.9], [0, 21300], clamp);
  const derrite = interpolate(t, [tWow + 1.2, tWow + 3.0], [0, 1], clamp);

  // ---- cascada ----
  const nCasc = (i: number) => entrada(t, tTerm2 - 0.4 + i * 0.32, 0.2);

  const kCierre = entrada(t, tCierre, 0.3);
  const ofrece = entrada(t, tCierre + 0.3, 0.4);
  const escribe = entrada(t, tCual - 0.2, 0.3);

  const sac = [0.02, tVendido, tVeintiun + 0.9, tTerm2 - 0.3].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 10 * sac;
  const dy = Math.cos(t * 77) * 8 * sac;

  return (
    <>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        {/* 2–4 · calendario de enero con pagos */}
        <Rotulo y={250} size={52} left={330} k={ventana(t, tProm + 0.2, tRegalos + 0.1)}>¿CUÁNTO DE TU ENERO<br /><span style={{ color: AMARILLO }}>YA ESTÁ VENDIDO?</span></Rotulo>
        <Calendario k={kCal} t={t} sevende={kSeVende} />
        {kCal > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kCal) }}>
            {/* lazos que caen */}
            {t < tCada + 1.8
              ? Array.from({ length: 5 }, (_, r) => {
                  const c = caeLazo(r);
                  const sale = reparte(r);
                  return c > 0 && sale < 1 ? <Lazo key={r} x={250 + r * 150} y={interpolate(c, [0, 1], [150, 560])} color={COLORES[r]} s={1 - sale} /> : null;
                })
              : null}
            {/* fichas de pago */}
            {PAGOS.map((p, i) => {
              const k = reparte(p.r);
              if (k <= 0) return null;
              const destino = p.dia <= 31 ? diaPos(p.dia) : { x: 760, y: Y0 + 590 };
              const ox = 250 + p.r * 150;
              const x = interpolate(k, [0, 1], [ox, destino.x + 30 + p.j * 0]);
              const y = interpolate(k, [0, 1], [560, destino.y + 40]) - Math.sin(k * Math.PI) * 120;
              const esc = escondidos > 0 ? (i === visibleUno ? 1 : 1 - escondidos) : 1;
              if (p.dia > 31 && k >= 1) return null;
              return (
                <div key={i} style={{ position: "absolute", left: x + (p.r % 2) * 22, top: y, width: 46, height: 46, borderRadius: 23, background: COLORES[p.r], border: `4px solid ${TINTA}`, scale: String(esc), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.inter, fontWeight: 900, fontSize: 22, color: TINTA }}>{p.j + 1}</div>
              );
            })}
            {/* los de febrero se apilan en una caja */}
            {reparte(0) > 0.9 ? (
              <div style={{ position: "absolute", left: 650, top: Y0 + 590, width: 300, padding: "8px 0", borderRadius: 16, background: "#E2E8F0", color: TINTA, textAlign: "center", fontFamily: F.inter, fontWeight: 900, fontSize: 30, opacity: 1 - escondidos * 0.6 }}>
                + {PAGOS.filter((p) => p.dia > 31 && reparte(p.r) > 0.9).length} EN FEBRERO →
              </div>
            ) : null}
          </div>
        ) : null}
        {kGastado > 0 ? (
          <div style={{ position: "absolute", left: 330, right: 60, top: 250, opacity: Math.min(1, kGastado), display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{ padding: "10px 22px", borderRadius: 18, background: ROJO, color: "white", fontFamily: F.inter, fontWeight: 900, fontSize: 38 }}>
              ENERO YA GASTADO · {gastados} / 20
            </div>
            <div style={{ fontFamily: F.caveat, fontWeight: 700, fontSize: 44, color: AMARILLO }}>{t < tJuntos ? "5 × 4 = 20 · ejemplo" : "5 TIENDAS · NUNCA JUNTOS"}</div>
          </div>
        ) : null}

        {/* 5 · wow: 21.300 M$ */}
        {kWow > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kWow) }}>
            <Rotulo y={290} size={50} left={330} color={AZUL} k={entrada(t, tUnico - 0.2, 0.3)}>Y NO SOY EL ÚNICO</Rotulo>
            {Array.from({ length: 10 }, (_, i) => {
              const col = i % 5;
              const fila = Math.floor(i / 5);
              const malo = [1, 3, 5, 8].includes(i);
              const kk = entrada(t, tWow + 0.2 + i * 0.07, 0.25);
              return (
                <div key={i} style={{ position: "absolute", inset: 0, opacity: kk }}>
                  <PersonaPlana x={170 + col * 185} y={560 + fila * 230} escala={0.4} cuerpo={malo ? "#64748B" : "#3B82F6"} cuerpo2={malo ? "#475569" : "#1D4ED8"} boca={malo && derrite > 0.5 ? "preocupado" : "sonrisa"} ojos={malo && derrite > 0.5 ? "sorpresa" : "abiertos"} brazoDer={50} semilla={i}>
                    <rect x={-10} y={-20} width={50} height={32} rx={5} fill={malo ? ROJO : AMARILLO} stroke={TINTA} strokeWidth={3} />
                    {malo ? <path d={`M0 12 L0 ${12 + 40 * derrite} M15 12 L15 ${12 + 60 * derrite} M30 12 L30 ${12 + 30 * derrite}`} stroke={ROJO} strokeWidth={7} strokeLinecap="round" /> : null}
                  </PersonaPlana>
                </div>
              );
            })}
            <div style={{ position: "absolute", left: 60, right: 60, top: 820, textAlign: "center", opacity: entrada(t, tVeintiun - 0.6, 0.2) }}>
              <div style={{ fontFamily: F.inter, fontWeight: 900, fontSize: 130, color: AMARILLO, lineHeight: 1, textShadow: "0 6px 24px rgba(0,0,0,0.6)" }}>{Math.round(cifra).toLocaleString("es-MX").replace(/,/g, ".")} M$</div>
              <div style={{ fontFamily: F.inter, fontWeight: 800, fontSize: 36, color: BLANCO, marginTop: 6 }}>en «compra ahora, paga después» · EE. UU.</div>
              <div style={{ fontFamily: F.inter, fontWeight: 600, fontSize: 24, color: "#CBD5E1", marginTop: 4 }}>previsión de Adobe, compras navideñas en línea 2026</div>
            </div>
            <div style={{ position: "absolute", left: 60, right: 60, top: 1040, textAlign: "center", opacity: entrada(t, tVeintiun + 1.0, 0.3) }}>
              <span style={{ display: "inline-block", padding: "8px 22px", borderRadius: 14, background: ROJO, color: "white", fontFamily: F.inter, fontWeight: 900, fontSize: 36 }}>38 % CREE QUE NO PAGARÁ A TIEMPO</span>
              <div style={{ fontFamily: F.inter, fontWeight: 600, fontSize: 22, color: "#CBD5E1", marginTop: 4 }}>encuesta NerdWallet/Harris</div>
            </div>
          </div>
        ) : null}

        {/* 7 · la cascada de propósitos (debajo del de 2027) */}
        {enCascada && t < tCierre + 0.4
          ? CASCADA.map((txt, i) => {
              const k = nCasc(i);
              const col = i % 2;
              return (
                <PostIt key={i} x={80 + col * 480 + ((i * 37) % 50) - 25} y={540 + Math.floor(i / 2) * 150 + (i % 2) * 35} w={440} h={210} color={COLORES[i % 5]} rot={((i * 53) % 14) - 7} k={k * (1 - entrada(t, tCierre, 0.3))}>
                  <div style={{ fontSize: i === 0 ? 40 : 50 }}>{txt}</div>
                </PostIt>
              );
            })
          : null}

        {/* el post-it de 2027 */}
        {t < tCierre + 0.3 ? (
          <div style={{ opacity: enCascada ? 1 - entrada(t, tGiro + 0.1, 0.5) * 0.0 : 1 }}>
            <PostIt x={qX} y={qY} w={qW} h={qH} rot={-3} esquina={esquinaLev} k={1 - entrada(t, tCierre, 0.3)}>
              <div style={{ fontSize: 96 * qS, color: "#B91C1C" }}>PROPÓSITO 2027:</div>
              <div style={{ fontSize: 104 * qS, marginTop: 18 * qS }}>terminar de pagar la Navidad de 2026</div>
              <div style={{ position: "absolute", right: 40 * qS, bottom: 30 * qS, fontSize: 70 * qS, opacity: interpolate(t, [tTerminar, tTerminar + 0.4], [0, 1], clamp) }}>✓?</div>
            </PostIt>
          </div>
        ) : null}

        {/* 8 · cierre: el post-it en blanco que se ofrece */}
        {kCierre > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kCierre) }}>
            <Rotulo y={240} size={42} k={kCierre}>NO ES SI LO PUEDES PAGAR A PLAZOS.</Rotulo>
            <Rotulo y={320} size={54} color={AMARILLO} k={entrada(t, tVendiste - 0.6, 0.3)}>ES CUÁNTO DE TU ENERO YA VENDISTE.</Rotulo>
            <PostIt x={interpolate(ofrece, [0, 1], [560, 190])} y={520} w={620} h={460} rot={interpolate(ofrece, [0, 1], [12, -2])} k={ofrece}>
              <div style={{ fontSize: 96, clipPath: `inset(0 ${100 - escribe * 100}% 0 0)` }}>¿CUÁL ARRASTRAS TÚ?</div>
              <div style={{ fontSize: 48, marginTop: 20, color: "#64748B", opacity: escribe }}>escríbelo abajo ↓</div>
            </PostIt>
          </div>
        ) : null}
      </div>

      <Alain pose={pose} palabras={pose === "habla" ? palabrasAbs : undefined} alto={720} x={560} entrada={false} espejo={pose === "presenta"} />
      <Bocadillo t={t} palabras={ev.palabras} desde={v0} hasta={finEscena} />
      {t >= tCierre + 0.2 ? <Aviso y={1090} texto="5 regalos × 4 pagos: ejemplo. Contenido informativo, no es asesoramiento financiero." /> : null}

      {/* efectos */}
      <Sfx s="impacto" en={0.05} volumen={0.4} />
      <SfxArchivo src="sfx/papel.mp3" en={tProm} volumen={0.4} />
      <Sfx s="pop" en={tVendido - 0.2} volumen={0.4} />
      {[0, 1, 2, 3, 4].map((r) => (
        <Sfx key={r} s="pop" en={tCinco + 0.1 + r * 0.22} volumen={0.25} />
      ))}
      <SfxArchivo src="sfx/caja-registradora.mp3" en={tCada + 0.4} volumen={0.3} />
      <SfxArchivo src="sfx/tictac.mp3" en={tNunca} volumen={0.25} />
      <Sfx s="swoosh" en={tWow} volumen={0.3} />
      <Sfx s="riser" en={tVeintiun - 1.5} volumen={0.28} />
      <Sfx s="ding" en={tVeintiun + 0.9} volumen={0.4} />
      <Chispas en={tVeintiun + 0.9} x={540} y={900} color={AMARILLO} n={22} />
      <SfxArchivo src="sfx/extra/grillos.wav" en={tAcaba + 0.2} volumen={0.3} />
      <SfxArchivo src="sfx/papel.mp3" en={tAcaba + 0.6} volumen={0.4} />
      {CASCADA.map((_, i) => (
        <SfxArchivo key={i} src="sfx/papel.mp3" en={tTerm2 - 0.4 + i * 0.32} volumen={0.22} />
      ))}
      <Sfx s="impacto" en={tTerm2 - 0.3} volumen={0.4} />
      <Sfx s="click" en={tCual - 0.2} volumen={0.35} />
    </>
  );
};

const ESCENAS: DefEscena[] = TRAMOS.map(({ id }) => ({ id, render: () => null }));

const FondoMarino: React.FC = () => {
  const t = useSeg();
  return (
    <div style={{ position: "absolute", inset: 0, background: `radial-gradient(110% 70% at 50% 35%, #1B2C52 0%, ${MARINO} 60%, #070D1C 100%)` }}>
      {Array.from({ length: 30 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: (i * 197) % 1080, top: 160 + ((i * 331) % 1600), width: 7, height: 7, borderRadius: 4, background: AMARILLO, opacity: 0.05 + 0.07 * Math.sin(t * 1.1 + i) }} />
      ))}
    </div>
  );
};

export const W5305: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5305}
      pista="lay-back.mp3"
      nivelMusica={0.85}
      subtitulos="ninguno"
      fondoFijo={() => <FondoMarino />}
      capa={({ inicios }) => <Escenario inicios={inicios} voz={voz} />}
    />
  ) : null;
