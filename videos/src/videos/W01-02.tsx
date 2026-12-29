/* «La herencia», parte 2 (29 dic 2026). La casa de la parte 1, de noche: abres la puerta y está tu primo Dani con un sobre igual que el tuyo.
   Modelo: EJ-herencia.tsx. Dirección escena a escena: semanas/2027-W01/guiones.md. */
import React, { useMemo } from "react";
import { Easing } from "remotion";
import { Son } from "../estilos/cine";
import { Caja, Lamina, lim, Mano, mezcla, paso, Plano, V3 } from "../estilos/escenario";
import { fig, Fajo, hablando, maq, Movil, nota, opcionEn, papel, PropsReel, Reel, T, usarBase, usarImagenes, usarLienzo } from "../estilos/serie";
import { Casa, PUERTA_Z } from "../estilos/sets";

// segundos de silencio DESPUÉS de cada escena
export const EXTRA_W0102: Record<string, number> = { hook: 0.15, abre: 0.25, sobre: 0.2, tio: 0.15, vacio: 0.75, callo: 0.2, foto: 0.3, caso: 0.2, deuda: 0.35, luz: 0.7, pareja: 0.35, eliges: 0.3, sigue: 1.2 };
const DIR = "img/W01-02/";

/* ---------- papeles ---------- */
const AW = 0.21, AH = 0.297; // aviso de pago, A4
const pintaAviso = (x: CanvasRenderingContext2D) => {
  papel(x, 840, 1188, "#F1ECE2");
  x.fillStyle = "#2A1C12";
  x.textAlign = "left";
  x.font = `64px ${maq.fontFamily}`;
  x.fillText("AVISO DE PAGO", 80, 150);
  x.fillRect(80, 172, 520, 5);
  x.font = `40px ${maq.fontFamily}`;
  x.fillText("Plazo vencido.", 80, 270);
  x.fillText("Importe pendiente:", 80, 380);
  x.fillStyle = "#B3161B";
  x.font = `126px ${maq.fontFamily}`;
  x.fillText("50.000 €", 70, 530);
  x.fillStyle = "#2A1C12";
  x.font = `36px ${maq.fontFamily}`;
  ["Ref.: herencia", "Le visitaremos para", "el cobro."].forEach((l, i) => x.fillText(l, 80, 660 + i * 58));
  x.save();
  x.translate(560, 960);
  x.rotate(-0.22);
  x.strokeStyle = "rgba(179,22,27,.85)";
  x.lineWidth = 10;
  x.strokeRect(-200, -70, 400, 140);
  x.fillStyle = "rgba(179,22,27,.85)";
  x.font = `82px ${maq.fontFamily}`;
  x.textAlign = "center";
  x.fillText("IMPAGO", 0, 28);
  x.restore();
};
const pintaAvisoMovil = (x: CanvasRenderingContext2D) => {
  const g = x.createLinearGradient(0, 0, 0, 1280);
  g.addColorStop(0, "#1B2A44");
  g.addColorStop(1, "#0A0F1A");
  x.fillStyle = g;
  x.fillRect(0, 0, 600, 1280);
  x.textAlign = "center";
  x.fillStyle = "#fff";
  x.font = `600 150px ${fig.fontFamily}`;
  x.fillText("23:48", 300, 300);
  x.fillStyle = "rgba(255,255,255,.92)";
  x.beginPath();
  x.roundRect(36, 470, 528, 250, 40);
  x.fill();
  x.textAlign = "left";
  x.fillStyle = "#16324F";
  x.font = `900 60px ${fig.fontFamily}`;
  x.fillText("Notario", 80, 560);
  x.fillStyle = "#1F2937";
  x.font = `600 50px ${fig.fontFamily}`;
  x.fillText("Mañana, a las nueve.", 80, 650);
};

const usarTexturas = () => {
  const base = usarBase();
  const [pa, pb, pc, foto, ma, mb] = usarImagenes(["primo-a-verde.jpg", "primo-b-verde.jpg", "primo-c-verde.jpg", "foto-primo.jpg", "pareja-a-verde.jpg", "pareja-b-verde.jpg"].map((n) => DIR + n));
  const aviso = usarLienzo(840, 1188, pintaAviso, []);
  return useMemo(() => ({ ...base, pa, pb, pc, foto, ma, mb, aviso, detras: nota(["Díselo a tu", "pareja, o se", "lo digo yo."]) }), [base, pa, pb, pc, foto, ma, mb, aviso]);
};
type Tex = ReturnType<typeof usarTexturas>;

/* ---------- dónde está cada cosa ---------- */
const DANI: V3 = [0.2, 0.9, PUERTA_Z - 0.38]; // en el rellano, al otro lado de la puerta
const ELLA: V3 = [2.86, 0.88, 0.9]; // en el hueco del pasillo, mirando a la cocina
const CAJON = 0.24; // el cajón con tu herencia se queda entreabierto toda la noche
const FOTO_W = 0.24, FOTO_H = 0.18;

const EnCasa: React.FC<{ t: number; T: T; tex: Tex }> = ({ t, T, tex }) => {
  // la puerta: el picaporte baja en «gira» y se abre en «Abres»
  const tg = T.w("hook", "gira");
  const picaporte = 0.62 * paso(t, tg, tg + 0.35) * (1 - paso(t, T.s("abre") + 0.5, T.s("abre") + 0.9));
  const puerta = Easing.inOut(Easing.cubic)(lim((t - T.s("abre") - 0.05) / 1.1));
  // Dani: escucha (a), habla (a/b), enseña el sobre vacío (c), sin sonrisa (b)
  const boca = (id: string) => hablando(T, t, id) && Math.floor(t * 7) % 2 === 0;
  let dani = tex.pa;
  if (t >= T.w("vacio", "vacío") - 0.6 && t < T.s("callo")) dani = tex.pc;
  else if (t >= T.s("caso")) dani = tex.pb;
  else if (boca("tio") || boca("callo")) dani = tex.pb;
  const respira = Math.sin(t * 1.7) * 0.004;
  // la foto: sube a tu mano en «saca», se gira en «detrás»
  const f0 = T.w("foto", "saca");
  const enMano = t >= f0 - 0.2 && t < T.s("deuda");
  const sube = Easing.out(Easing.cubic)(lim((t - f0 + 0.1) / 0.55));
  const gira = paso(t, T.w("foto", "detrás") - 0.05, T.w("foto", "detrás") + 0.5);
  // el pasillo: clic en «enciende»
  const te = T.w("luz", "enciende");
  const pasillo = t < te ? 0 : 0.35 + 0.65 * lim((t - te) / 0.12) * (t < te + 0.2 ? (Math.sin(t * 90) > 0 ? 1 : 0.4) : 1);
  const luces = mezcla(0.62, 0.12, paso(t, T.s("deuda") + 1, T.s("luz") + 0.4));
  const ella = t >= te + 0.05;
  const habla = hablando(T, t, "pareja", "qué") || t >= T.s("eliges");
  // el móvil: se enciende solo al final
  const tm = T.s("sigue") + 0.15;
  const movil = t >= tm;
  const vib = movil && (t - tm) % 1.15 < 0.62 ? Math.sin(t * 210) : 0;
  const pant = usarLienzo(600, 1280, (x) => {
    if (movil) return pintaAvisoMovil(x);
    x.fillStyle = "#07090D";
    x.fillRect(0, 0, 600, 1280);
  }, [movil]);
  return (
    <Casa
      t={t} tex={tex} puerta={puerta} picaporte={picaporte} pies={t < T.s("abre") + 0.2 ? 0.02 : null} cajon={CAJON} movil={movil} luces={luces} pasillo={pasillo}
      enCajon={
        <>
          <Fajo p={[-0.24, 0.43, -0.02]} ry={0.12} n={3} tex={tex} />
          <Fajo p={[-0.04, 0.43, 0.03]} ry={-0.08} n={3} tex={tex} />
          <Fajo p={[-0.15, 0.43 + 0.075, 0.0]} ry={0.3} n={2} tex={tex} />
          <Lamina p={[0.25, 0.437, 0.02]} r={[-Math.PI / 2, 0, -0.1]} an={0.3} al={0.2} map={tex.sobre} />
        </>
      }
    >
      {/* Dani, al otro lado de la puerta */}
      {puerta > 0.02 ? <Lamina p={[DANI[0], DANI[1] + respira, DANI[2]]} an={1.2} al={1.8} map={dani} luz={0.95} tinte="#FFE7CF" recorte /> : null}
      {/* el aviso de pago, encima del aparador, al lado de tu cajón */}
      <Lamina p={[1.66, 0.766, -2.58]} r={[-Math.PI / 2, 0, 0.32]} an={AW} al={AH} map={tex.aviso} />
      {/* la foto en tu mano, delante de Dani */}
      {enMano ? (
        <group position={[0.2, mezcla(0.82, 1.2, sube), -1.95]} rotation={[mezcla(-0.9, -0.1, sube), 0, Math.sin(t * 1.3) * 0.012]}>
          <group rotation={[0, gira * Math.PI, 0]}>
            <Caja p={[0, 0, 0]} s={[FOTO_W * 1.5, FOTO_H * 1.5, 0.002]} b={0.0005} c="#F4EFE3" />
            <Lamina p={[0, 0.004, 0.0016]} an={FOTO_W * 1.42} al={FOTO_H * 1.36} map={tex.foto} luz={0.95} />
            <Lamina p={[0, 0, -0.0016]} r={[0, Math.PI, 0]} an={FOTO_W * 1.5} al={FOTO_H * 1.5} map={tex.detras} luz={0.95} />
          </group>
          <Mano p={[0.12, -0.175, -0.035]} r={[1.15, 0.25, 0.35]} cierre={0.2} pulgar={0.25} e={1.12} />
        </group>
      ) : null}
      {/* tu pareja, a contraluz en el pasillo */}
      {ella ? <Lamina p={[ELLA[0], ELLA[1] + Math.sin(t * 1.2) * 0.003, ELLA[2]]} r={[0, -Math.PI / 2, 0]} an={1.17} al={1.76} map={habla ? tex.mb : tex.ma} luz={0.5} tinte="#E9C9A8" recorte /> : null}
      {/* tu sobre, en tu mano, mientras eliges */}
      {t >= T.s("eliges") - 0.1 && t < T.s("sigue") ? (
        <group position={[1.38, 1.0, 0.98]} rotation={[0.2, -1.2, 0.08]}>
          <Lamina p={[0, 0, 0]} an={0.27} al={0.18} map={tex.sobre} ambos />
          <Mano p={[0.1, -0.08, 0.02]} r={[0.9, 0.4, 0.5]} cierre={0.35} pulgar={0.4} e={1.05} />
        </group>
      ) : null}
      <Movil p={[0.02, 0.768, 0.1]} ry={-0.16} pantalla={pant} encendido={movil} vib={vib} />
    </Casa>
  );
};

/* ---------- los planos ---------- */
const PIC: V3 = [0.53, 1.03, PUERTA_Z + 0.09]; // el picaporte
const CARA: V3 = [DANI[0], 1.56, DANI[2]];
const planosDe = (T: T, fin: number): Plano[] => {
  const pre = 0.06;
  const tc = T.w("hook", "cincuenta") - pre, ty = T.w("hook", "y") - pre;
  return [
    // gancho: el picaporte, con dos sombras debajo de la puerta → tu herencia en el cajón → el picaporte gira
    { en: 0, set: "ca", de: { p: [0.16, 0.3, -1.55], m: [0.22, 0.12, -2.95], f: 44 }, a: { p: [0.17, 0.28, -1.75], m: [0.22, 0.12, -2.95], f: 42 }, modo: "lineal" },
    { en: tc, set: "ca", de: { p: [1.5, 1.3, -1.6], m: [1.5, 0.45, -2.32], f: 38, r: 0.05 }, a: { p: [1.55, 1.12, -1.76], m: [1.5, 0.46, -2.35], f: 38, r: 0.0 }, modo: "suave" },
    { en: ty, set: "ca", de: { p: [0.2, 1.05, -1.3], m: [0.3, 0.6, -3.0], f: 46 }, a: { p: [0.4, 1.1, -2.5], m: PIC, f: 32 }, modo: "suave" },
    // abres: retrocedes medio paso mientras la puerta se abre; es tu primo
    { en: T.s("abre"), set: "ca", de: { p: [0.2, 1.6, -1.55], m: [0.2, 1.4, -3.3], f: 44 }, a: { p: [0.2, 1.6, -1.25], m: [0.2, 1.42, -3.3], f: 44 }, modo: "suave", hasta: T.w("abre", "es") },
    { en: T.w("abre", "es") - pre, set: "ca", de: { p: [0.2, 1.6, -2.25], m: CARA, f: 38 }, a: { p: [0.19, 1.6, -2.4], m: CARA, f: 36 }, modo: "suave" },
    // el sobre en su pecho… igual que el tuyo
    { en: T.s("sobre"), set: "ca", de: { p: [0.2, 1.3, -2.55], m: [0.2, 1.24, DANI[2]], f: 30 }, a: { p: [0.2, 1.27, -2.75], m: [0.2, 1.23, DANI[2]], f: 26 }, modo: "suave", hasta: T.w("sobre", "igual") },
    { en: T.w("sobre", "igual") - pre, set: "ca", de: { p: [1.55, 1.0, -1.95], m: [1.82, 0.44, -2.34], f: 34 }, a: { p: [1.62, 0.95, -2.02], m: [1.82, 0.44, -2.36], f: 32 }, modo: "lineal" },
    // Dani habla
    { en: T.s("tio"), set: "ca", de: { p: [0.12, 1.5, -1.75], m: [0.2, 1.35, DANI[2]], f: 40 }, a: { p: [0.16, 1.52, -1.95], m: [0.2, 1.36, DANI[2]], f: 40 }, modo: "suave" },
    { en: T.s("vacio"), set: "ca", de: { p: [0.26, 1.35, -2.2], m: [0.24, 1.2, DANI[2]], f: 38 }, a: { p: [0.26, 1.34, -2.3], m: [0.24, 1.2, DANI[2]], f: 38 }, modo: "lineal" },
    { en: T.s("callo"), set: "ca", de: { p: [0.28, 1.55, -1.5], m: [0.2, 1.45, DANI[2]], f: 40 }, a: { p: [0.22, 1.58, -2.1], m: [0.2, 1.5, DANI[2]], f: 38 }, modo: "suave" },
    // la foto: él, firmando; detrás, la misma frase
    { en: T.s("foto"), set: "ca", de: { p: [0.2, 1.3, -1.0], m: [0.2, 1.14, -1.95], f: 44 }, a: { p: [0.2, 1.24, -1.18], m: [0.2, 1.19, -1.95], f: 42 }, modo: "suave" },
    // «No hice caso»: de cerca, sin sonrisa
    { en: T.s("caso"), set: "ca", de: { p: [0.2, 1.6, -2.35], m: CARA, f: 34 }, a: { p: [0.2, 1.59, -2.55], m: CARA, f: 32 }, modo: "lineal" },
    // la deuda: el aviso de pago, al lado de tu cajón abierto
    { en: T.s("deuda"), set: "ca", de: { p: [1.5, 1.28, -2.05], m: [1.66, 0.77, -2.58], f: 36 }, a: { p: [1.52, 1.12, -1.72], m: [1.55, 0.5, -2.35], f: 40 }, modo: "suave" },
    // el pasillo se enciende: giro rápido hacia la luz
    { en: T.s("luz"), set: "ca", de: { p: [0.35, 1.2, 0.55], m: [0.0, 0.78, 0.05], f: 42 }, a: { p: [0.4, 1.18, 0.6], m: [0.1, 0.78, 0.1], f: 42 }, modo: "lineal", hasta: T.w("luz", "enciende") - 0.15 },
    { en: T.w("luz", "enciende") - 0.15, set: "ca", de: { p: [0.4, 1.18, 0.6], m: [0.4, 0.9, 0.2], f: 42 }, a: { p: [0.55, 1.15, 0.65], m: [2.8, 1.2, 0.9], f: 40 }, modo: "frena", hasta: T.w("luz", "enciende") + 0.6 },
    { en: T.w("luz", "enciende") + 0.6, set: "ca", de: { p: [0.55, 1.15, 0.65], m: [2.8, 1.2, 0.9], f: 40 }, a: { p: [0.62, 1.12, 0.66], m: [2.8, 1.22, 0.9], f: 39 }, modo: "lineal" },
    // tu pareja: quieta, un poco desde abajo (te han pillado)
    { en: T.s("pareja"), set: "ca", de: { p: [1.05, 0.95, 0.85], m: [2.86, 1.32, 0.9], f: 40 }, a: { p: [1.15, 0.95, 0.86], m: [2.86, 1.34, 0.9], f: 39 }, modo: "lineal" },
    // eliges: tu sobre delante, tu pareja detrás
    { en: T.s("eliges"), set: "ca", de: { p: [0.7, 1.16, 1.12], m: [2.86, 1.45, 0.86], f: 44 }, a: { p: [0.78, 1.16, 1.1], m: [2.86, 1.45, 0.86], f: 43 }, modo: "lineal" },
    // el móvil se enciende solo
    { en: T.s("sigue"), set: "ca", de: { p: [0.3, 1.2, 0.55], m: [0.02, 0.77, 0.1], f: 42 }, a: { p: [0.08, 1.02, 0.3], m: [0.02, 0.77, 0.1], f: 40 }, modo: "suave", hasta: fin },
  ];
};

const Escena: React.FC<{ t: number; T: T; set: string }> = ({ t, T }) => {
  const tex = usarTexturas();
  return <EnCasa t={t} T={T} tex={tex} />;
};

const S = "herencia/";
const efectos = (T: T) => {
  const te = T.w("luz", "enciende");
  return (
    <>
      <Son f={`${S}tension.mp3`} vol={0.5} dur={te} />
      <Son f="lluvia.wav" vol={0.12} dur={T.s("abre") + 0.1} />
      <Son f="lluvia.wav" en={T.s("abre") + 0.1} vol={0.26} dur={T.s("luz") - T.s("abre")} />
      <Son f={`${S}golpe.wav`} en={T.w("hook", "cincuenta") - 0.06} vol={0.5} dur={2.5} />
      <Son f={`${S}picaporte.wav`} en={T.w("hook", "gira") - 0.05} vol={0.75} dur={1} />
      <Son f={`${S}bisagra.wav`} en={T.s("abre") + 0.1} vol={0.45} dur={1.4} />
      <Son f={`${S}latido.wav`} en={T.s("sobre") + 0.1} vol={0.6} dur={1} />
      <Son f={`${S}latido.wav`} en={T.s("sobre") + 0.95} vol={0.6} dur={1} />
      <Son f={`${S}golpe.wav`} en={T.w("sobre", "igual") - 0.06} vol={0.55} dur={2.5} />
      <Son f={`${S}desliza.wav`} en={T.w("vacio", "abre") + 0.1} vol={0.45} dur={0.8} />
      <Son f={`${S}desliza.wav`} en={T.w("foto", "saca") - 0.1} vol={0.5} dur={0.8} />
      <Son f={`${S}golpe.wav`} en={T.w("foto", "es")} vol={0.6} dur={2.5} />
      <Son f={`${S}desliza.wav`} en={T.w("foto", "detrás")} vol={0.4} dur={0.8} />
      <Son f={`${S}golpe.wav`} en={T.w("deuda", "deuda") - 0.05} vol={0.65} dur={2.5} />
      <Son f={`${S}interruptor.wav`} en={te - 0.02} vol={0.9} dur={0.4} />
      <Son f="tictac.mp3" en={T.s("eliges")} vol={0.35} dur={T.s("sigue") - T.s("eliges")} />
      <Son f="extra/bombo.wav" en={opcionEn(T, "eliges", "a") - 0.1} vol={0.3} />
      <Son f="extra/bombo.wav" en={opcionEn(T, "eliges", "b") - 0.1} vol={0.3} />
      {[0, 1.15, 2.3, 3.45].map((d) => <Son key={d} f={`${S}vibra.wav`} en={T.s("sigue") + 0.15 + d} vol={0.5} dur={0.7} />)}
    </>
  );
};
const capas = (T: T) => ({
  elige: { escena: "eliges", hasta: "sigue", A: ["Se lo cuentas", "Adiós a los 50.000 €"] as [string, string], B: ["No es nada", "Un año mintiendo"] as [string, string] },
  cortes: [],
  oscuro: [[T.s("foto"), T.s("caso")], [T.s("deuda"), T.s("luz")]] as [number, number][],
  pie: "Parte 2 · Historia inventada",
  pieDesde: T.s("eliges"),
});

export const W0102: React.FC<PropsReel> = (p) => <Reel {...p} extra={EXTRA_W0102} planos={planosDe} Escena={Escena} efectos={efectos} capas={capas} />;
