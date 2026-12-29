/* MODELO DE HISTORIA (29 dic 2026) · «La herencia», parte 1. Escenario 3D recorrido por la cámara, desde tus ojos. */
import React, { useMemo } from "react";
import { Easing } from "remotion";
import { Son } from "../estilos/cine";
import { azar, Bola, Caja, Cap, Cil, Lamina, lim, Mano, mezcla, paso, Plano, V3 } from "../estilos/escenario";
import { Fajo, hablando as suenaVoz, letra, maq, Movil, nota, papel, pintaMovil, PropsReel, Reel, T, usarBase, usarImagenes, usarLienzo } from "../estilos/serie";
import { Casa, Despacho, PUERTA_Z } from "../estilos/sets";

export const EXTRA_EJHERENCIA: Record<string, number> = { hook: 0, clausula: 0.05, tio: 0.15, regla: 0.2, firma: 0.75, nombres: 0.3, contaron: 0.45, cajon: 0.25, movil: 0.1, primo: 0.1, justo: 0.25, puerta: 0.45, foto: 0.45, detras: 0.4, eliges: 0.2, sigue: 1.3 };
const DIR = "img/EJ-herencia/";

/* ---------- el documento ---------- */
const NOMBRES = ["Teresa Montiel", "Julián Ferrer", "Marta Ferrer", "Óscar Montiel"];
const DW = 0.36, DH = 0.51, PW = 1200, PH = 1700; // documento: metros y píxeles
const firmaPt = (u: number): [number, number] => {
  const a = u * Math.PI * 9;
  return [330 + u * 500 + Math.sin(a) * 38, 1525 - Math.sin(a * 0.5 + 0.6) * 52 * (1 - u * 0.45) - Math.cos(a) * 26];
};
const pintaDoc = (x: CanvasRenderingContext2D) => {
  papel(x, PW, PH);
  x.fillStyle = "#2A1C12";
  x.textAlign = "center";
  x.font = `74px ${maq.fontFamily}`;
  x.fillText("HERENCIA", PW / 2, 170);
  x.fillRect(PW / 2 - 230, 200, 460, 5);
  x.textAlign = "left";
  x.font = `58px ${maq.fontFamily}`;
  x.fillText("Recibes: 50.000 €", 130, 330);
  x.font = `54px ${maq.fontFamily}`;
  x.fillText("Condición única:", 130, 470);
  x.fillStyle = "#B3161B";
  x.font = `92px ${maq.fontFamily}`;
  x.fillText("SILENCIO TOTAL", 130, 580);
  x.fillRect(130, 600, 800, 7);
  x.fillStyle = "#2A1C12";
  x.font = `52px ${maq.fontFamily}`;
  x.fillText("Pareja, familia, amigos: nadie.", 130, 700);
  x.fillText("Plazo: 12 meses.", 130, 780);
  x.font = `50px ${maq.fontFamily}`;
  x.fillText("Firma de los herederos", 130, 930);
  NOMBRES.forEach((n, i) => {
    const y = 1035 + i * 105;
    x.save();
    x.translate(170, y);
    x.rotate(-0.02 + azar(i) * 0.03);
    x.fillStyle = "#1D2C66";
    x.font = `700 92px ${letra.fontFamily}`;
    x.fillText(n, 0, 0);
    const an = x.measureText(n).width;
    x.strokeStyle = "#B3161B";
    x.lineWidth = 10;
    x.lineCap = "round";
    x.beginPath();
    x.moveTo(-25, -20 + azar(i + 9) * 10);
    x.lineTo(an + 35, -34 + azar(i + 5) * 14);
    x.moveTo(-10, -38);
    x.lineTo(an + 20, -14);
    x.stroke();
    x.restore();
  });
  x.fillStyle = "#2A1C12";
  x.fillRect(250, 1585, 700, 4);
  x.font = `40px ${maq.fontFamily}`;
  x.fillText("Tú", 170, 1585);
};
const usarTexturas = () => {
  const base = usarBase();
  const [retrato, na, nb, foto] = usarImagenes(["retrato.jpg", "notario-a.webp", "notario-b.webp", "foto.jpg"].map((n) => DIR + n));
  return useMemo(() => ({ ...base, retrato, na, nb, foto, detras: nota(["Díselo a tu", "pareja, o se", "lo digo yo."]) }), [base, retrato, na, nb, foto]);
};
type Tex = ReturnType<typeof usarTexturas>;

/* ---------- escena 1: la notaría ---------- */
const DOC: V3 = [0, 0.792, 0.2];
const docAMundo = (px: number, py: number): V3 => [DOC[0] + (px / PW - 0.5) * DW, DOC[1], DOC[2] + (py / PH - 0.5) * DH];

const Oficina: React.FC<{ t: number; T: T; tex: Tex; posado?: boolean }> = ({ t, T, tex, posado }) => {
  // la luz parpadea cuando dice «Lo contaron»
  const tl = T.w("contaron", "contaron");
  const k = t > tl - 0.12 && t < tl + 0.75 ? (Math.sin(t * 61) > 0.1 ? 0.25 : 1) : 1;
  const u = posado ? 0.7 : paso(t, T.s("firma") + 0.12, T.f("firma") - 0.25);
  const doc = usarLienzo(PW, PH, (x) => {
    pintaDoc(x);
    if (u <= 0) return;
    x.strokeStyle = "#1D2C66";
    x.lineWidth = 9;
    x.lineCap = "round";
    x.lineJoin = "round";
    x.beginPath();
    const n = Math.max(2, Math.round(u * 220));
    for (let i = 0; i <= n; i++) x.lineTo(...firmaPt((i / n) * u));
    x.stroke();
  }, [u]);
  const cae = (en: number) => (t < en ? 9 : (1 - Easing.out(Easing.quad)(lim((t - en) / 0.16))) * 0.5);
  const aparta = posado ? 0 : paso(t, T.w("nombres", "encima") - 0.1, T.w("nombres", "encima") + 0.55);
  const [px, py] = firmaPt(u);
  const pluma = docAMundo(px, py);
  const conMano = posado || (t > T.s("firma") - 0.05 && t < T.f("firma") + 0.02);
  const boca = (suenaVoz(T, t, "regla", "si") || suenaVoz(T, t, "contaron", "lo")) && Math.floor(t * 9) % 2 === 0;
  const h0 = T.w("hook", "cincuenta");
  return (
    <Despacho t={t} tex={tex} k={k} quien={boca ? tex.nb : tex.na}>
      <Lamina p={[DOC[0], DOC[1] + 0.0035, DOC[2]]} r={[-Math.PI / 2, 0, 0]} an={DW} al={DH} map={doc} />
      {/* el sobre tapa las firmas hasta que se nombran */}
      {posado || aparta < 1 ? <Lamina p={[mezcla(-0.005, 0.62, aparta), 0.7995, mezcla(0.303, 0.36, aparta)]} r={[-Math.PI / 2, 0, mezcla(0.03, -0.5, aparta)]} an={0.37} al={0.155} map={tex.sobre} /> : null}
      {/* dinero: cae al ritmo de «cincuenta mil euros» */}
      {([[0.56, 0.1, 5, 0.12, 0], [0.75, 0.12, 5, -0.1, 0.17], [0.6, 0.23, 4, -0.2, 0.34], [0.8, 0.25, 3, 0.25, 0.5], [0.66, 0.36, 3, 0.05, 0.66]] as const).map(([x, z, n, ry, d], i) => (
        <Fajo key={i} p={[x, 0.79 + (posado ? 0 : cae(h0 - 0.15 + d)), z]} ry={ry} n={n} tex={tex} />
      ))}
      {/* retrato del tío */}
      <group position={[-0.36, 0.955, -0.2]} rotation={[-0.16, 0.32, 0]}>
        <Caja p={[0, 0, 0]} s={[0.255, 0.33, 0.02]} b={0.008} c="#B98A2F" me={0.85} ru={0.3} />
        <Lamina p={[0, 0, 0.0115]} an={0.205} al={0.28} map={tex.retrato} />
      </group>
      {/* tu mano firmando */}
      {conMano ? (
        <group position={pluma}>
          <group rotation={[0, 0.0, 0]}>
            <Cil p={[0.022, 0.062, 0.032]} a={0.0058} b={0.0045} h={0.13} r={[0.45, 0, -0.32]} c="#14203F" ru={0.15} me={0.4} />
            <Cil p={[0.0015, 0.0055, 0.002]} a={0.0042} b={0.0006} h={0.016} r={[0.45, 0, -0.32]} c="#E7C25A" me={1} ru={0.2} />
            <Mano p={[0.05, 0.036, 0.066]} r={[0.12, 0.42, -0.5]} cierre={0.82} pulgar={0.75} />
          </group>
        </group>
      ) : null}
    </Despacho>
  );
};

/* ---------- la foto: tú, de espaldas, vista desde la ventana ---------- */
const TuDeEspaldas: React.FC = () => (
  <group position={[0.06, 0, 1.0]}>
    <Cap p={[0, 0.9, 0]} a={0.17} l={0.28} c="#3F6EA8" ru={0.95} />
    <Cap p={[0, 1.08, 0]} a={0.085} l={0.24} r={[0, 0, Math.PI / 2]} c="#3F6EA8" ru={0.95} />
    <Cap p={[0.2, 0.96, -0.2]} a={0.055} l={0.34} r={[1.1, 0, 0.3]} c="#3F6EA8" ru={0.95} />
    <Cap p={[-0.2, 0.95, -0.16]} a={0.055} l={0.32} r={[1.0, 0, -0.2]} c="#3F6EA8" ru={0.95} />
    <Cil p={[0, 1.2, 0]} a={0.05} h={0.12} c="#C98A63" />
    <Bola p={[0, 1.36, -0.02]} a={0.135} c="#C98A63" />
    {Array.from({ length: 34 }, (_, i) => {
      const y = 1 - (i / 33) * 1.35, q = Math.sqrt(Math.max(0, 1 - y * y)), g = i * 2.4;
      const z = Math.sin(g) * q;
      return z < -0.45 && y < 0.6 ? null : <Bola key={i} p={[Math.cos(g) * q * 0.105, 1.385 + y * 0.095, z * 0.1 + 0.02]} a={0.062} c={i % 3 ? "#2B1B14" : "#3A251A"} ru={0.95} />;
    })}
    <Caja p={[0, 0.5, 0.05]} s={[0.5, 0.08, 0.5]} c="#3A2012" />
  </group>
);

/* ---------- escena 2: tu casa ---------- */
const FOTO_W = 0.24, FOTO_H = 0.18;
const EnCasa: React.FC<{ t: number; T: T; tex: Tex }> = ({ t, T, tex }) => {
  const tm = T.s("movil");
  const suena = t > tm && t < T.s("primo");
  const hablando = t >= T.s("primo") && t < T.s("justo");
  const vib = suena && (t - tm) % 1.15 < 0.62 ? Math.sin(t * 210) : 0;
  const encendido = suena || hablando;
  const pant = usarLienzo(600, 1280, (x) => {
    if (encendido) return pintaMovil(x, hablando, t);
    x.fillStyle = "#07090D";
    x.fillRect(0, 0, 600, 1280);
  }, [encendido, hablando, hablando ? t : 0]);
  // cajón: abierto, entra el sobre, se cierra
  const c0 = T.s("cajon"), c1 = T.f("cajon");
  const abre = 0.3 * (1 - paso(t, c1 - 0.62, c1 - 0.2));
  const mete = paso(t, c0 + 0.1, c0 + 1.25);
  const suelta = paso(t, c0 + 1.3, c0 + 1.7);
  // la sombra tras la puerta y la foto que se cuela
  const p0 = T.s("puerta"), f0 = T.s("foto"), d0 = T.s("detras"), e0 = T.s("eliges");
  const llega = paso(t, p0 + 0.05, p0 + 0.7);
  const desliza = Easing.out(Easing.cubic)(lim((t - T.w("puerta", "pasa")) / 0.85));
  const pies = t > p0 ? mezcla(0.75, 0.03, llega) : 0.9;
  const sombra = t > p0 && t < e0 + 40;
  const enMano = t >= f0 && t < e0;
  const gira = paso(t, d0 - 0.02, d0 + 0.55);
  const sube = Easing.out(Easing.cubic)(lim((t - f0) / 0.5));
  return (
    <Casa
      t={t} tex={tex} movil={encendido} pies={sombra ? pies : null}
      picaporte={0.62 * paso(t, T.s("sigue") + 1.85, T.s("sigue") + 2.5)}
      cajon={t < c1 + 0.05 && t > c0 - 1 ? abre : 0}
      enCajon={t > c0 - 1 ? <Lamina p={[0.05, mezcla(1.02, 0.45, paso(mete, 0.45, 1)), mezcla(0.42, 0.0, paso(mete, 0, 0.6))]} r={[-Math.PI / 2 + (1 - mete) * 0.35, 0, 0.12]} an={0.34} al={0.225} map={tex.sobre} ambos /> : null}
    >
      {t > c0 - 0.5 && t < c1 ? <Mano p={[1.66, mezcla(1.045, 0.5, paso(mete, 0.45, 1)) + suelta * 0.6, mezcla(-2.08, -2.5, paso(mete, 0, 0.6)) + abre - 0.18 + suelta * 0.4]} r={[-0.5, 0.05, 0]} cierre={0.32} pulgar={0.8} e={1.15} /> : null}
      {t >= T.w("puerta", "pasa") && !enMano && t < f0 ? (
        <Lamina p={[mezcla(0.24, 0.3, desliza), 0.009, mezcla(PUERTA_Z - 0.12, PUERTA_Z + 0.62, desliza)]} r={[-Math.PI / 2, 0, mezcla(0, 0.5, desliza)]} an={FOTO_W} al={FOTO_H} map={tex.foto} tinte="#C9C9C9" />
      ) : null}
      <Movil p={[0.02, 0.768, 0.1]} ry={-0.16} pantalla={pant} encendido={encendido} vib={vib} />
      {/* la foto en tu mano (delante de la puerta) */}
      {enMano ? (
        <group position={[0.2, mezcla(0.75, 1.14, sube), -1.35]} rotation={[mezcla(-0.9, -0.12, sube), 0, Math.sin(t * 1.3) * 0.012]}>
          <group rotation={[0, gira * Math.PI, 0]}>
            <Caja p={[0, 0, 0]} s={[FOTO_W * 1.5, FOTO_H * 1.5, 0.002]} b={0.0005} c="#F4EFE3" />
            <Lamina p={[0, 0.004, 0.0016]} an={FOTO_W * 1.42} al={FOTO_H * 1.36} map={tex.foto} luz={0.92} />
            <Lamina p={[0, 0, -0.0016]} r={[0, Math.PI, 0]} an={FOTO_W * 1.5} al={FOTO_H * 1.5} map={tex.detras} />
          </group>
          <Mano p={[0.12, -0.175, -0.035]} r={[1.15, 0.25, 0.35]} cierre={0.2} pulgar={0.25} e={1.12} />
        </group>
      ) : null}
    </Casa>
  );
};

/* ---------- los planos ---------- */
const planosDe = (T: T, fin: number): Plano[] => {
  const pre = 0.06;
  return [
    // gancho: el dinero cae delante de ti con el notario detrás; al decir la condición, salto al papel
    { en: 0, set: "of", de: { p: [1.0, 1.34, 1.55], m: [0.3, 1.13, 0], f: 44 }, a: { p: [0.98, 1.2, 1.2], m: [0.4, 1.03, 0.02], f: 44 }, modo: "frena" },
    { en: T.w("hook", "con") - pre, set: "of", de: { p: [0.1, 1.85, 0.62], m: [0.0, 0.79, 0.12], f: 42, r: 0.07 }, a: { p: [-0.01, 1.5, 0.38], m: [-0.02, 0.79, 0.08], f: 38 }, modo: "suave" },
    { en: T.s("clausula"), set: "of", de: { p: [-0.12, 1.2, 0.68], m: [-0.02, 0.79, 0.12], f: 40, r: 0.06 }, a: { p: [0.07, 1.2, 0.7], m: [0.0, 0.79, 0.14], f: 40, r: -0.03 }, modo: "lineal" },
    { en: T.s("tio"), set: "of", de: { p: [-0.02, 1.08, 0.55], m: [-0.34, 0.97, -0.2], f: 40 }, a: { p: [-0.24, 1.0, 0.24], m: [-0.36, 0.975, -0.2], f: 40 }, modo: "suave" },
    { en: T.s("regla"), set: "of", de: { p: [0.42, 1.28, 1.42], m: [0.05, 1.24, -0.6], f: 46 }, a: { p: [0.12, 1.36, 0.62], m: [0.0, 1.47, -0.62], f: 42 }, modo: "suave" },
    { en: T.s("firma"), set: "of", de: { p: [-0.12, 1.12, 0.86], m: [0.0, 0.81, 0.4], f: 42 }, a: { p: [-0.03, 1.08, 0.8], m: [0.03, 0.81, 0.4], f: 40 }, modo: "suave" },
    { en: T.s("nombres"), set: "of", de: { p: [0.02, 1.3, 0.72], m: [0.0, 0.79, 0.38], f: 40 }, a: { p: [-0.04, 1.28, 0.56], m: [-0.035, 0.79, 0.25], f: 38, r: -0.03 }, modo: "suave", hasta: T.w("nombres", "los") },
    { en: T.w("nombres", "los") - pre, set: "of", de: { p: [-0.34, 0.95, 0.66], m: [-0.03, 0.79, 0.25], f: 34, r: 0.1 }, a: { p: [-0.2, 0.97, 0.66], m: [-0.03, 0.79, 0.25], f: 32, r: 0.05 } },
    { en: T.s("contaron"), set: "of", de: { p: [0, 1.36, 0.7], m: [0, 1.45, -0.62], f: 40 }, a: { p: [0.02, 1.44, 0.2], m: [0, 1.53, -0.62], f: 38 }, modo: "suave" },
    // casa
    { en: T.s("cajon"), set: "ca", de: { p: [1.2, 1.75, -0.95], m: [1.55, 0.78, -2.4], f: 48 }, a: { p: [1.35, 1.6, -1.2], m: [1.57, 0.74, -2.4], f: 44 }, modo: "suave" },
    { en: T.s("movil"), set: "ca", de: { p: [-0.5, 0.98, 0.78], m: [0.12, 0.84, -0.1], f: 44 }, a: { p: [-0.22, 1.02, 0.52], m: [0.02, 0.8, 0.06], f: 42 }, modo: "suave", hasta: T.w("movil", "es") },
    { en: T.w("movil", "es") - pre, set: "ca", de: { p: [0.0, 1.12, 0.33], m: [0.02, 0.78, 0.085], f: 40, r: -0.1 }, a: { p: [0.015, 1.06, 0.28], m: [0.02, 0.775, 0.085], f: 40, r: -0.16 }, modo: "lineal" },
    { en: T.s("primo"), set: "ca", de: { p: [0.18, 0.97, 0.46], m: [0.02, 0.79, 0.07], f: 38, r: 0.1 }, a: { p: [0.07, 1.04, 0.42], m: [0.03, 0.785, 0.075], f: 38, r: 0.0 }, modo: "suave" },
    { en: T.s("justo"), set: "ca", de: { p: [0.45, 1.3, 0.2], m: [1.4, 0.85, -2.4], f: 44 }, a: { p: [1.15, 1.05, -1.0], m: [1.57, 0.7, -2.4], f: 38 }, modo: "suave" },
    { en: T.s("puerta"), set: "ca", de: { p: [0.05, 0.95, -0.3], m: [0.2, 0.7, -3], f: 48 }, a: { p: [0.14, 0.32, -1.35], m: [0.24, 0.17, -2.85], f: 42 }, modo: "suave", hasta: T.w("puerta", "pasa") + 0.5 },
    { en: T.s("foto"), set: "ca", de: { p: [0.2, 1.24, -0.28], m: [0.2, 1.15, -1.35], f: 44 }, a: { p: [0.2, 1.2, -0.5], m: [0.2, 1.17, -1.35], f: 42 }, modo: "suave" },
    { en: T.s("detras"), set: "ca", de: { p: [0.2, 1.22, -0.4], m: [0.2, 1.17, -1.35], f: 44 }, a: { p: [0.2, 1.19, -0.55], m: [0.2, 1.175, -1.35], f: 42 }, modo: "suave" },
    { en: T.s("eliges"), set: "ca", de: { p: [-0.05, 1.35, 0.1], m: [0.2, 0.42, -3], f: 50 }, a: { p: [0.18, 0.85, -0.95], m: [0.22, 0.02, -3], f: 46 }, modo: "lineal" },
    { en: T.s("sigue"), set: "ca", de: { p: [0.3, 1.2, -1.75], m: [0.47, 0.98, -3], f: 42 }, a: { p: [0.42, 1.12, -2.2], m: [0.49, 0.99, -3], f: 40 }, modo: "suave", hasta: fin },
  ];
};
const POSADO: Plano[] = [{ en: 0, set: "of", de: { p: [-1.25, 1.95, 2.45], m: [0.02, 1.12, -0.05], f: 36, r: -0.07 }, mano: 0 }];
const planosPosado = () => POSADO;

const Escena: React.FC<{ t: number; T: T; set: string }> = ({ t, T, set }) => {
  const tex = usarTexturas();
  return set === "of" ? <Oficina t={t} T={T} tex={tex} /> : <EnCasa t={t} T={T} tex={tex} />;
};
const EscenaPosada: React.FC<{ t: number; T: T }> = ({ t, T }) => {
  const tex = usarTexturas();
  return <><Oficina t={t} T={T} tex={tex} posado /><TuDeEspaldas /></>;
};

const S = "herencia/";
const efectos = (T: T) => {
  const h = T.w("hook", "cincuenta") - 0.15, tm = T.s("movil");
  return (
    <>
      <Son f={`${S}tension.mp3`} vol={0.55} dur={90} />
      <Son f="lluvia.wav" vol={0.14} dur={T.f("contaron")} />
      {[0, 0.17, 0.34, 0.5, 0.66].map((d) => <Son key={d} f={`${S}fajo.wav`} en={h + d + 0.13} vol={0.55} dur={1} />)}
      <Son f={`${S}golpe.wav`} en={T.w("hook", "con") - 0.06} vol={0.6} dur={2.5} />
      <Son f={`${S}golpe.wav`} en={T.s("tio")} vol={0.35} dur={2.5} />
      <Son f={`${S}pluma.wav`} en={T.s("firma") + 0.12} vol={0.55} dur={T.f("firma") - T.s("firma") - 0.35} />
      <Son f={`${S}desliza.wav`} en={T.w("nombres", "encima") - 0.1} vol={0.5} dur={0.8} />
      <Son f={`${S}golpe.wav`} en={T.w("nombres", "los") - 0.06} vol={0.7} dur={2.5} />
      <Son f={`${S}chispa.wav`} en={T.w("contaron", "contaron") - 0.1} vol={0.45} dur={1} />
      <Son f={`${S}cajon.wav`} en={T.f("cajon") - 0.62} vol={0.6} dur={1} />
      {[0, 1.15, 2.3, 3.45, 4.6].filter((d) => tm + d + 0.3 < T.s("primo")).map((d) => <Son key={d} f={`${S}vibra.wav`} en={tm + d} vol={0.5} dur={0.7} />)}
      <Son f={`${S}golpe.wav`} en={T.s("justo")} vol={0.6} dur={2.5} />
      <Son f={`${S}pasos.wav`} en={T.s("puerta") - 0.1} vol={0.6} dur={1.4} />
      <Son f={`${S}desliza.wav`} en={T.w("puerta", "pasa")} vol={0.7} dur={1.2} />
      <Son f={`${S}golpe.wav`} en={T.w("foto", "eres")} vol={0.8} dur={2.5} />
      <Son f={`${S}desliza.wav`} en={T.s("detras")} vol={0.4} dur={0.8} />
      <Son f="extra/bombo.wav" en={T.w("eliges", "la") - 0.1} vol={0.3} />
      <Son f="extra/bombo.wav" en={T.w("eliges", "la", 1) - 0.1} vol={0.3} />
      <Son f="toc-toc.wav" en={T.s("sigue") + 1.05} vol={0.9} />
    </>
  );
};
const capas = (T: T) => ({
  elige: { escena: "eliges", hasta: "sigue", A: ["Se lo cuentas", "Adiós a los 50.000 €"] as [string, string], B: ["Te callas", "Y averiguas quién es"] as [string, string] },
  cortes: [T.s("cajon")],
  oscuro: [[T.s("firma"), T.s("contaron")]] as [number, number][],
  pie: "Parte 1 · Historia inventada",
  pieDesde: T.s("eliges"),
});

/** `posado`: la foto que entra por debajo de la puerta (composición EJ-herencia-foto). */
export const EJHerencia: React.FC<PropsReel & { posado?: boolean }> = ({ posado, ...p }) =>
  posado ? <Reel {...p} parte="imagen" extra={EXTRA_EJHERENCIA} planos={planosPosado} Escena={EscenaPosada} efectos={() => null} />
    : <Reel {...p} extra={EXTRA_EJHERENCIA} planos={planosDe} Escena={Escena} efectos={efectos} capas={capas} />;
