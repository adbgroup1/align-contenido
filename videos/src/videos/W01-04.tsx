/* «Qué hacer primero si te caen cincuenta mil euros» (básico de «La herencia», 31 dic 2026). Alain, en el despacho de día, a cámara.
   Diez fajos en la mesa: cada paso se lleva unos cuantos (impuestos a la bandeja, deuda encima de la tarjeta, colchón al cajón) hasta que quedan dos.
   Modelo: W01-03.tsx. Dirección: semanas/2027-W01/guiones.md, «W01-04». */
import { Audio } from "@remotion/media";
import React, { useMemo } from "react";
import { Easing, Sequence, staticFile } from "remotion";
import { Son } from "../estilos/cine";
import { Bola, Cap, Caja, Cil, Halo, Lamina, lim, Mano, mezcla, paso, Plano, V3 } from "../estilos/escenario";
import { Fajo, fig, Movil, papel, PropsReel, Reel, T, usarBase, usarImagenes, usarLienzo } from "../estilos/serie";
import { Despacho } from "../estilos/sets";

// segundos de silencio DESPUÉS de cada escena
export const EXTRA_W0104: Record<string, number> = { hook: 0.25, nada: 0.6, ideas: 0.3, impuestos: 0.35, deuda: 0.35, colchon: 0.4, resto: 0.45, hoy: 0.4, cierre: 1.3 };
const D = "img/W01-04/";
const MESA = 0.792;

/* ---------- texturas ---------- */
const usarTexturas = () => {
  const base = usarBase();
  const [a, b, c, d] = usarImagenes([D + "alain-a-verde.jpg", D + "alain-b-verde.jpg", D + "alain-c-verde.jpg", D + "alain-d-verde.jpg"]);
  return useMemo(() => ({ ...base, a, b, c, d }), [base, a, b, c, d]);
};
type Tex = ReturnType<typeof usarTexturas>;

/* ---------- los diez fajos: dónde empiezan y a dónde va cada uno ---------- */
const BANDEJA: V3 = [-0.6, MESA, 0.16];
const TARJETA: V3 = [0.44, MESA, 0.36];
const CAJA: V3 = [0.68, MESA, -0.28]; // cajonera con su cajón hacia ti
const inicio = (i: number): V3 => [-0.36 + (i % 5) * 0.18, MESA, 0.06 + Math.floor(i / 5) * 0.12];
type Paso = { ids: number[]; id: string; w: string; dur: number };
const PASOS: Paso[] = [
  { ids: [0, 5, 1], id: "impuestos", w: "separa", dur: 0.9 },
  { ids: [4, 9], id: "deuda", w: "cada", dur: 0.8 },
  { ids: [3, 8, 7], id: "colchon", w: "lo", dur: 1.0 },
  { ids: [2, 6], id: "resto", w: "poco", dur: 0.9 },
];
const destino = (p: number, k: number, cajon: number): V3 => {
  if (p === 0) return [BANDEJA[0] + (k - 1) * 0.012, BANDEJA[1] + 0.012 + k * 0.025, BANDEJA[2] + (k - 1) * 0.01];
  if (p === 1) return [TARJETA[0] + k * 0.01, TARJETA[1] + 0.002 + k * 0.025, TARJETA[2] - k * 0.008];
  if (p === 2) return [CAJA[0] + (k - 1) * 0.03, CAJA[1] + 0.03 + (k % 2) * 0.025, CAJA[2] + cajon + (k - 1) * 0.05];
  return [0.02 + k * 0.004, MESA + k * 0.025, 0.14];
};
const ry0 = (i: number) => (i * 0.37) % 0.3 - 0.15;

/** Teléfono viejo de baquelita. `suena`: −1 a 1 mientras timbra. */
const Telefono: React.FC<{ p: V3; ry?: number; suena: number }> = ({ p, ry = 0, suena }) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Caja p={[0, 0.04, 0]} s={[0.17, 0.08, 0.2]} b={0.025} c="#16110E" ru={0.25} me={0.2} />
    <Cil p={[0, 0.075, 0.055]} a={0.05} h={0.012} r={[0.45, 0, 0]} c="#E9E2D0" ru={0.4} />
    <Cil p={[0, 0.082, 0.058]} a={0.014} h={0.01} r={[0.45, 0, 0]} c="#16110E" ru={0.3} />
    <group position={[0, 0.115 + Math.abs(suena) * 0.008, -0.03]} rotation={[0, 0, suena * 0.05]}>
      <Cap p={[0, 0, 0]} a={0.018} l={0.16} r={[0, 0, Math.PI / 2]} c="#16110E" ru={0.25} me={0.2} />
      <Bola p={[-0.1, -0.012, 0]} a={0.032} e={[1, 0.7, 1]} c="#16110E" ru={0.25} />
      <Bola p={[0.1, -0.012, 0]} a={0.032} e={[1, 0.7, 1]} c="#16110E" ru={0.25} />
    </group>
  </group>
);

/** Notificaciones en el móvil: llegan de una en una. */
const pintaNotis = (x: CanvasRenderingContext2D, n: number) => {
  x.fillStyle = "#0A0D14";
  x.fillRect(0, 0, 600, 1280);
  x.fillStyle = "rgba(255,255,255,.85)";
  x.textAlign = "center";
  x.font = `600 120px ${fig.fontFamily}`;
  x.fillText("9:41", 300, 260);
  const notis: [string, string][] = [["Primo Dani", "¡Tengo una idea!"], ["Tu cuñado", "Te paso un negocio"], ["Primo Dani", "Y otra mejor"]];
  x.textAlign = "left";
  notis.slice(0, n).forEach(([q, m], i) => {
    const y = 420 + i * 230;
    x.fillStyle = "rgba(255,255,255,.16)";
    x.beginPath();
    x.roundRect(30, y, 540, 200, 34);
    x.fill();
    x.fillStyle = "#fff";
    x.font = `900 50px ${fig.fontFamily}`;
    x.fillText(q, 64, y + 80);
    x.font = `600 44px ${fig.fontFamily}`;
    x.fillStyle = "rgba(255,255,255,.85)";
    x.fillText(m, 64, y + 152);
  });
};

/** Sobre con ventana (el de los impuestos). */
const pintaSobre = (x: CanvasRenderingContext2D) => {
  papel(x, 640, 340, "#F1ECE1");
  x.fillStyle = "rgba(170,200,225,.55)";
  x.fillRect(60, 150, 300, 110);
  x.strokeStyle = "rgba(60,60,60,.35)";
  x.lineWidth = 3;
  x.strokeRect(60, 150, 300, 110);
  x.fillStyle = "rgba(40,40,40,.55)";
  [175, 205, 235].forEach((y, i) => x.fillRect(80, y, 220 - i * 40, 10));
};

/* ---------- el despacho, de día ---------- */
const Oficina: React.FC<{ t: number; T: T; tex: Tex }> = ({ t, T, tex }) => {
  const sobre = usarLienzo(640, 340, pintaSobre, []);
  // gancho: caen los diez fajos, uno detrás de otro
  const tc = -0.2;
  // ideas: el móvil vibra tres veces y llegan las notificaciones
  const ti = T.s("ideas");
  const vibras = [ti + 0.15, T.w("ideas", "idea") - 0.1, T.w("ideas", "dos") - 0.15];
  const nNotis = vibras.filter((v) => t >= v).length;
  const pant = usarLienzo(600, 1280, (x) => pintaNotis(x, nNotis), [nNotis]);
  const vib = vibras.some((v) => t >= v && t < v + 0.45) ? Math.sin(t * 210) : 0;
  const movilFuera = paso(t, T.s("impuestos") - 0.2, T.s("impuestos") + 0.35);
  // el cajón: se abre antes de «colchón» y se cierra sin llave (se queda un poco abierto: a mano)
  const tg = T.w("colchon", "guardado");
  const cajon = 0.02 + 0.2 * paso(t, T.s("colchon") - 0.1, T.s("colchon") + 0.6) - 0.17 * paso(t, tg + 1.05, tg + 1.6);
  // la tarjeta brilla en rojo hasta que le caen los billetes encima
  const td = T.w("deuda", "cada");
  const brilla = (1 - paso(t, td + 0.7, td + 1.0)) * (0.55 + 0.45 * Math.sin(t * 6)) * paso(t, T.s("deuda") - 0.2, T.s("deuda") + 0.2);
  // libreta y bolígrafo, hacia ti
  const ta = T.w("hoy", "apunta");
  const lib = Easing.inOut(Easing.cubic)(lim((t - ta + 0.2) / 1.1));
  // el teléfono viejo
  const tt = T.w("cierre", "tío");
  const suena = (t > tt - 0.05 && t < tt + 1.3) || (t > tt + 1.9 && t < tt + 3.2) ? Math.sin(t * 140) : 0;

  // Alain: atiende (a), habla (b, a ratos), «nada» (c), confidencia al final (d)
  const habla = (id: string) => t >= T.ini[id].voz / 30 && t < T.f(id) - 0.1;
  let quien = tex.a;
  if (t >= T.s("nada") && t < T.s("ideas")) quien = tex.c;
  else if (t >= T.s("cierre")) quien = tex.d;
  else if (t >= T.s("resto") && t < T.s("hoy")) quien = tex.b;
  else if (["hook", "ideas", "impuestos", "deuda", "colchon", "hoy"].some(habla)) quien = Math.floor(t / 0.8) % 2 === 0 ? tex.b : tex.a;

  // los fajos
  const fajos = Array.from({ length: 10 }, (_, i) => {
    const caida = Easing.bounce(lim((t - tc - i * 0.07) / 0.45));
    let p: V3 = inicio(i);
    p = [p[0], p[1] + (1 - caida) * 0.3, p[2]];
    let ry = ry0(i);
    PASOS.forEach((ps, n) => {
      const k = ps.ids.indexOf(i);
      if (k < 0) return;
      const t0 = T.w(ps.id, ps.w) + k * 0.12;
      const u = Easing.inOut(Easing.cubic)(lim((t - t0) / ps.dur));
      if (u <= 0) return;
      const q = destino(n, k, cajon);
      p = [mezcla(p[0], q[0], u), mezcla(p[1], q[1], u) + Math.sin(u * Math.PI) * 0.07, mezcla(p[2], q[2], u)];
      ry = mezcla(ry, n === 3 ? 0 : ry * 0.4, u);
    });
    return { p, ry, visible: t >= tc - 0.05 };
  });

  // la mano de Alain acompaña al montón que se mueve
  let mano: V3 | null = null;
  PASOS.slice(0, 3).forEach((ps) => {
    const t0 = T.w(ps.id, ps.w), t1 = t0 + ps.dur + (ps.ids.length - 1) * 0.12;
    if (t < t0 - 0.4 || t > t1 + 0.35) return;
    const f = fajos[ps.ids[0]].p;
    const llega = paso(t, t0 - 0.4, t0), va = paso(t, t1, t1 + 0.35);
    mano = [f[0], f[1] + 0.05 + (1 - llega) * 0.12 + va * 0.12, f[2] - 0.08 - (1 - llega) * 0.35 - va * 0.35];
  });

  return (
    <Despacho t={t} tex={tex} quien={quien} dia>
      {fajos.map((f, i) => (f.visible ? <Fajo key={i} p={f.p} ry={f.ry} n={1} tex={tex} /> : null))}
      {mano ? <Mano p={mano} r={[0.08, Math.PI, 0]} cierre={0.35} pulgar={0.4} manga="#EDE7DB" e={1.1} /> : null}
      {/* la bandeja con el sobre de ventana */}
      <group position={BANDEJA}>
        <Caja p={[0, 0.006, 0]} s={[0.3, 0.012, 0.24]} b={0.003} c="#3B2416" ru={0.5} />
        {[-0.145, 0.145].map((x) => <Caja key={x} p={[x, 0.02, 0]} s={[0.012, 0.03, 0.24]} b={0.002} c="#2E1A0E" ru={0.5} />)}
        {[-0.115, 0.115].map((z) => <Caja key={z} p={[0, 0.02, z]} s={[0.3, 0.03, 0.012]} b={0.002} c="#2E1A0E" ru={0.5} />)}
        <Lamina p={[0.01, 0.0135, 0.01]} r={[-Math.PI / 2, 0, 0.08]} an={0.24} al={0.13} map={sobre} />
      </group>
      {/* la tarjeta de crédito */}
      <group position={TARJETA} rotation={[0, -0.25, 0]}>
        <Caja p={[0, 0.0008, 0]} s={[0.0856, 0.0016, 0.054]} b={0.0007} c="#1C2B4A" ru={0.25} me={0.5} />
        <Caja p={[-0.022, 0.0018, -0.004]} s={[0.012, 0.0006, 0.009]} b={0.0002} c="#D9B45A" me={0.9} ru={0.25} />
        {brilla > 0.01 ? <Halo p={[0, 0.01, 0]} a={0.32} c="#FF4A3D" op={0.5 * brilla} /> : null}
      </group>
      {/* la cajonera del colchón */}
      <group position={CAJA}>
        <Caja p={[0, 0.11, -0.02]} s={[0.34, 0.22, 0.3]} b={0.006} c="#4A2A17" ru={0.45} />
        <Caja p={[0, 0.06, 0.135]} s={[0.3, 0.09, 0.012]} b={0.002} c="#2E1A0E" ru={0.6} />
        <group position={[0, 0, cajon]}>
          <Caja p={[0, 0.022, 0]} s={[0.28, 0.01, 0.26]} c="#9A6A40" />
          {[-0.14, 0.14].map((x) => <Caja key={x} p={[x, 0.06, 0]} s={[0.01, 0.075, 0.26]} c="#9A6A40" />)}
          <Caja p={[0, 0.06, 0.135]} s={[0.32, 0.098, 0.016]} b={0.005} c="#6B3F24" ru={0.4} />
          <Bola p={[0, 0.062, 0.15]} a={0.013} c="#C99B3B" me={0.95} ru={0.2} />
        </group>
        <Caja p={[0, 0.226, -0.02]} s={[0.36, 0.014, 0.32]} b={0.004} c="#5A341B" ru={0.4} />
      </group>
      {/* el móvil, encima de los fajos */}
      {movilFuera < 1 && t >= ti - 0.3 ? <Movil p={[0.0 + movilFuera * 0.5, MESA + 0.03 + Math.sin(movilFuera * Math.PI) * 0.05, 0.1 + movilFuera * 0.2]} ry={0.2} pantalla={pant} encendido={nNotis > 0} vib={vib} /> : null}
      {/* libreta en blanco y bolígrafo */}
      {t >= ta - 0.3 ? (
        <group position={[mezcla(-0.05, -0.12, lib), MESA, mezcla(-0.2, 0.36, lib)]} rotation={[0, mezcla(0.4, 0.05, lib), 0]}>
          <Caja p={[0, 0.006, 0]} s={[0.15, 0.012, 0.21]} b={0.003} c="#7A2E2A" ru={0.6} />
          <Caja p={[0.004, 0.0125, 0]} s={[0.142, 0.002, 0.2]} b={0.001} c="#F4EFE3" ru={0.9} />
          <Cil p={[0.11, 0.009, 0.0]} a={0.0055} b={0.005} h={0.14} r={[Math.PI / 2, 0, 0.1]} c="#1D2C66" ru={0.3} me={0.3} />
        </group>
      ) : null}
      <Telefono p={[-0.3, MESA, -0.02]} ry={0.35} suena={suena} />
      {suena !== 0 ? <Halo p={[-0.3, MESA + 0.13, -0.02]} a={0.25} c="#FFE7B0" op={0.25} /> : null}
    </Despacho>
  );
};

/* ---------- los planos ---------- */
const CARA: V3 = [0, 1.48, -0.62];
const planosDe = (T: T, fin: number): Plano[] => {
  const tc = 0.05;
  const tp = T.w("hook", "qué") - 0.1;
  const fp = (id: string, w: string) => T.w(id, w);
  return [
    // gancho: los fajos caen en la mesa; subimos a Alain en «¿Qué haces…?»
    { en: 0, set: "of", de: { p: [0.05, 1.2, 0.82], m: [0, MESA + 0.05, 0.05], f: 38 }, a: { p: [0.04, 1.08, 0.74], m: [0, MESA + 0.02, 0.08], f: 38 }, modo: "lineal", hasta: Math.max(tp, tc + 0.9) },
    { en: Math.max(tp, tc + 0.9), set: "of", de: { p: [0.05, 1.1, 0.9], m: [0, 0.95, -0.2], f: 40 }, a: { p: [0.03, 1.32, 1.1], m: [0, 1.38, -0.62], f: 40 }, modo: "frena" },
    // nada: latigazo corto a su cara
    { en: T.s("nada") - 0.05, set: "of", de: { p: [0.55, 1.38, 0.85], m: CARA, f: 40 }, a: { p: [0.04, 1.45, 0.42], m: CARA, f: 40 }, modo: "frena" },
    // ideas: el móvil, cerca
    { en: T.s("ideas"), set: "of", de: { p: [0.12, 1.12, 0.5], m: [0.0, MESA + 0.03, 0.1], f: 40, r: -0.05 }, a: { p: [0.08, 1.04, 0.4], m: [0.0, MESA + 0.03, 0.1], f: 40, r: -0.08 }, modo: "suave" },
    // impuestos: seguimos la mano hasta la bandeja
    { en: T.s("impuestos"), set: "of", de: { p: [-0.12, 1.22, 0.78], m: [-0.25, MESA, 0.1], f: 40 }, a: { p: [-0.42, 1.18, 0.66], m: [-0.55, MESA + 0.02, 0.14], f: 40 }, modo: "suave" },
    // deuda: cenital sobre la tarjeta
    { en: T.s("deuda"), set: "of", de: { p: [0.42, 1.55, 0.37], m: [0.42, MESA, 0.33], f: 36, r: 0.15 }, a: { p: [0.43, 1.42, 0.36], m: [0.43, MESA, 0.34], f: 36, r: 0.05 }, modo: "lineal" },
    // colchón: bajamos al cajón
    { en: T.s("colchon"), set: "of", de: { p: [0.45, 1.4, 0.75], m: [0.6, 0.88, -0.15], f: 40 }, a: { p: [0.62, 1.36, 0.42], m: [0.68, 0.82, -0.08], f: 38 }, modo: "suave" },
    // resto: rodeamos despacio los dos fajos y a Alain
    { en: T.s("resto"), set: "of", de: { p: [-0.5, 1.28, 1.05], m: [0, 1.05, -0.3], f: 40 }, a: { p: [0.45, 1.28, 1.0], m: [0, 1.08, -0.3], f: 40 }, modo: "lineal", hasta: fp("resto", "poco") - 0.1 },
    { en: fp("resto", "poco") - 0.1, set: "of", de: { p: [0.12, 1.08, 0.6], m: [0.02, MESA, 0.14], f: 40 }, a: { p: [0.06, 1.02, 0.5], m: [0.02, MESA, 0.14], f: 40 }, modo: "suave" },
    // hoy: desde arriba, la libreta viene hacia ti
    { en: T.s("hoy"), set: "of", de: { p: [-0.05, 1.75, 0.8], m: [-0.08, MESA, 0.2], f: 40 }, a: { p: [-0.1, 1.62, 0.72], m: [-0.12, MESA, 0.3], f: 40 }, modo: "suave" },
    // cierre: Alain en confidencia; nos acercamos; suena el teléfono
    { en: T.s("cierre"), set: "of", de: { p: [0.08, 1.42, 1.3], m: [0, 1.4, -0.62], f: 42 }, a: { p: [-0.05, 1.32, 1.2], m: [-0.08, 1.2, -0.5], f: 40 }, modo: "suave", hasta: fin },
  ];
};

const Escena: React.FC<{ t: number; T: T; set: string }> = ({ t, T }) => {
  const tex = usarTexturas();
  return <Oficina t={t} T={T} tex={tex} />;
};

const S = "herencia/";
const Musica: React.FC<{ en: number; dur: number; vol: number }> = ({ en, dur, vol }) => (
  <Sequence from={Math.round(en * 30)} durationInFrames={Math.round(dur * 30)} layout="none">
    <Audio src={staticFile("musica/quiet-courtyard.mp3")} volume={(f) => vol * Math.min(1, f / 20)} />
  </Sequence>
);
const efectos = (T: T) => {
  const tc = 0.05;
  const ti = T.s("ideas");
  const tg = T.w("colchon", "guardado");
  const tt = T.w("cierre", "tío");
  const pasos: [string, string, number][] = [["impuestos", "separa", 3], ["deuda", "cada", 2], ["colchon", "lo", 3], ["resto", "poco", 2]];
  return (
    <>
      <Son f={`${S}golpe.wav`} en={tc + 0.25} vol={0.5} dur={2.5} />
      {[0, 3, 6, 9].map((i) => <Son key={i} f={`${S}fajo.wav`} en={tc + 0.3 + i * 0.07} vol={0.3} dur={0.6} />)}
      {/* «Nada»: silencio; la música entra con las ideas */}
      <Musica en={ti} dur={80} vol={0.26} />
      {[ti + 0.15, T.w("ideas", "idea") - 0.1, T.w("ideas", "dos") - 0.15].map((v) => <Son key={v} f={`${S}vibra.wav`} en={v} vol={0.5} dur={0.45} />)}
      {pasos.map(([id, w, n]) => (
        <React.Fragment key={id}>
          <Son f={`${S}desliza.wav`} en={T.w(id, w) - 0.05} vol={0.4} dur={0.9} />
          {Array.from({ length: n }, (_, k) => <Son key={k} f={`${S}fajo.wav`} en={T.w(id, w) + 0.85 + k * 0.12} vol={0.35} dur={0.6} />)}
        </React.Fragment>
      ))}
      <Son f="extra/plano.wav" en={T.w("deuda", "cada") + 0.9} vol={0.18} dur={0.5} />
      <Son f={`${S}cajon.wav`} en={T.s("colchon") - 0.1} vol={0.45} dur={1} rate={1.1} />
      <Son f={`${S}cajon.wav`} en={tg + 1.05} vol={0.4} dur={1} rate={0.8} />
      <Son f={`${S}desliza.wav`} en={T.w("hoy", "apunta") - 0.15} vol={0.45} dur={1.1} />
      <Son f="extra/telefono.wav" en={tt - 0.05} vol={0.55} dur={1.4} />
      <Son f="extra/telefono.wav" en={tt + 1.9} vol={0.45} dur={1.4} />
    </>
  );
};
const capas = (T: T) => ({
  oscuro: [[0, 999]] as [number, number][],
  pie: "Contenido informativo, no es asesoramiento financiero",
  pieDesde: T.s("hoy"),
});

export const W0104: React.FC<PropsReel> = (p) => <Reel {...p} extra={EXTRA_W0104} planos={planosDe} Escena={Escena} efectos={efectos} capas={capas} />;
