/* «La herencia», parte 3 (30 dic 2026). De día: se lo cuentas a tu pareja y vuelves al despacho a devolver el dinero. El notario tacha tu nombre…
   y empuja los billetes hacia ti: los tachados eran los que lo cobraron. Modelo: EJ-herencia.tsx. Dirección: semanas/2027-W01/guiones.md. */
import { Audio } from "@remotion/media";
import React, { useMemo } from "react";
import { Easing, Sequence, staticFile } from "remotion";
import { Son } from "../estilos/cine";
import { azar, Bola, Caja, Cil, Halo, Lamina, lienzo, lim, Mano, mezcla, paso, Plano, V3 } from "../estilos/escenario";
import { Fajo, letra, maq, Movil, nota, opcionEn, papel, pintaMovil, PropsReel, Reel, T, usarBase, usarImagenes, usarLienzo } from "../estilos/serie";
import { Casa, Despacho } from "../estilos/sets";

// segundos de silencio DESPUÉS de cada escena
export const EXTRA_W0103: Record<string, number> = { hook: 0.2, cuentas: 0.35, pregunta: 0.9, vuelves: 0.3, tacha: 0.55, empuja: 0.45, cobraron: 0.6, tio: 0.3, prueba: 0.55, fotos: 0.7, primo: 0.45, eliges: 0.3, sigue: 1.2 };
const H = "img/EJ-herencia/", D2 = "img/W01-02/", D3 = "img/W01-03/";

/* ---------- el libro de la herencia: el de la parte 1, firmado; tu nombre se tacha en rojo ---------- */
const NOMBRES = ["Teresa Montiel", "Julián Ferrer", "Marta Ferrer", "Óscar Montiel"];
const DW = 0.36, DH = 0.51, PW = 1200, PH = 1700;
const firmaPt = (u: number): [number, number] => {
  const a = u * Math.PI * 9;
  return [330 + u * 500 + Math.sin(a) * 38, 1525 - Math.sin(a * 0.5 + 0.6) * 52 * (1 - u * 0.45) - Math.cos(a) * 26];
};
const raya = (x: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, u: number) => {
  if (u <= 0) return;
  x.strokeStyle = "#B3161B";
  x.lineWidth = 10;
  x.lineCap = "round";
  x.beginPath();
  x.moveTo(x0, y0);
  x.lineTo(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u);
  x.stroke();
};
const pintaDoc = (x: CanvasRenderingContext2D, tachado: number) => {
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
    raya(x, -25, -20 + azar(i + 9) * 10, an + 35, -34 + azar(i + 5) * 14, 1);
    raya(x, -10, -38, an + 20, -14, 1);
    x.restore();
  });
  // tu firma, entera
  x.strokeStyle = "#1D2C66";
  x.lineWidth = 9;
  x.lineCap = "round";
  x.lineJoin = "round";
  x.beginPath();
  for (let i = 0; i <= 220; i++) x.lineTo(...firmaPt((i / 220) * 0.7));
  x.stroke();
  x.fillStyle = "#2A1C12";
  x.fillRect(250, 1585, 700, 4);
  x.font = `40px ${maq.fontFamily}`;
  x.fillText("Tú", 170, 1585);
  // y la raya roja que la cruza, de izquierda a derecha
  raya(x, 150, 1530, 900, 1500, lim(tachado * 1.15));
  raya(x, 170, 1490, 880, 1545, lim(tachado * 1.15 - 0.15));
};

/* ---------- texturas ---------- */
const usarTexturas = () => {
  const base = usarBase();
  const [retrato, na, foto, nc, nd, ne, pa, pc] = usarImagenes([H + "retrato.jpg", H + "notario-a.webp", H + "foto.jpg", D3 + "notario-c-verde.jpg", D3 + "notario-d-verde.jpg", D3 + "notario-e-verde.jpg", D2 + "pareja-a-verde.jpg", D3 + "pareja-c-verde.jpg"]);
  const sombra = useMemo(() => lienzo(256, 256, (x) => {
    const g = x.createRadialGradient(128, 128, 10, 128, 128, 128);
    g.addColorStop(0, "rgba(0,0,0,.72)");
    g.addColorStop(0.55, "rgba(0,0,0,.45)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 256, 256);
  }), []);
  return useMemo(() => ({ ...base, retrato, na, foto, nc, nd, ne, pa, pc, sombra, detras: nota(["Díselo a tu", "pareja, o se", "lo digo yo."]) }), [base, retrato, na, foto, nc, nd, ne, pa, pc, sombra]);
};
type Tex = ReturnType<typeof usarTexturas>;

/** Una foto con su borde blanco, tumbada en una mesa. */
const Foto: React.FC<{ p: V3; ry?: number; tex: Tex; e?: number }> = ({ p, ry = 0, tex, e = 1 }) => (
  <group position={p} rotation={[-Math.PI / 2, 0, ry]} scale={e}>
    <Caja p={[0, 0, 0]} s={[0.24, 0.18, 0.002]} b={0.0005} c="#F4EFE3" />
    <Lamina p={[0, 0.006, 0.0016]} an={0.228} al={0.163} map={tex.foto} />
  </group>
);

/* ---------- la cocina, por la mañana ---------- */
const MESA = 0.7625;
const ELLA_PIE: V3 = [0.1, 0.88, -0.95]; // de pie, al otro lado de la mesa
const ELLA_SENTADA: V3 = [0.0, 0.66, -0.66]; // sentada detrás de la mesa, con su taza
const EnCasa: React.FC<{ t: number; T: T; tex: Tex }> = ({ t, T, tex }) => {
  // su sombra entra en la mesa y tapa los billetes
  const s = Easing.inOut(Easing.cubic)(lim((t - 0.05) / 1.5));
  // cuentas: tus manos ponen en la mesa el sobre, el papel y la foto, uno a uno
  const llega = (w: string) => {
    const a = T.w("cuentas", w) - 0.35;
    return { k: Easing.out(Easing.cubic)(lim((t - a) / 0.4)), mano: t > a - 0.1 && t < a + 0.75, sale: paso(t, a + 0.42, a + 0.75) };
  };
  const ts = llega("tío"), tp = llega("papel"), tf = llega("foto");
  const enMesa = t >= T.s("cuentas");
  const sentada = t >= T.s("pregunta") - 0.05;
  const Pone: React.FC<{ q: { k: number; mano: boolean; sale: number }; destino: V3; ry: number; children: React.ReactNode }> = ({ q, destino, ry, children }) => (
    <>
      {q.k > 0 ? <group position={[destino[0], destino[1] + (1 - q.k) * 0.05, destino[2] + (1 - q.k) * 0.55]} rotation={[0, ry, 0]}>{children}</group> : null}
      {q.mano ? <Mano p={[destino[0] + 0.05, destino[1] + 0.03 + q.sale * 0.06, destino[2] + 0.1 + (1 - q.k) * 0.55 + q.sale * 0.5]} r={[0.05, 0.1, 0]} cierre={0.15} pulgar={0.3} e={1.15} /> : null}
    </>
  );
  return (
    <Casa t={t} tex={tex} dia>
      {/* el sobre abierto y los fajos, encima de la mesa */}
      <Lamina p={[0.18, MESA + 0.002, 0.06]} r={[-Math.PI / 2, 0, 0.2]} an={0.34} al={0.225} map={tex.sobre} />
      <Fajo p={[0.12, MESA, -0.12]} ry={0.18} n={3} tex={tex} />
      <Fajo p={[0.32, MESA, -0.05]} ry={-0.12} n={2} tex={tex} />
      <Fajo p={[0.24, MESA + 0.075, -0.1]} ry={0.4} n={1} tex={tex} />
      {/* su sombra */}
      {!enMesa ? (
        <mesh position={[mezcla(-0.35, 0.2, s), MESA + 0.1, mezcla(-0.25, 0.0, s)]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.0, 1.3]} />
          <meshBasicMaterial map={tex.sombra} transparent depthWrite={false} opacity={0.9 * s} toneMapped={false} />
        </mesh>
      ) : null}
      {/* tus pruebas, una a una */}
      {enMesa ? (
        <>
          <Pone q={ts} destino={[-0.3, MESA + 0.003, 0.12]} ry={-0.15}><Lamina r={[-Math.PI / 2, 0, 0]} an={0.27} al={0.18} map={tex.sobre} /></Pone>
          <Pone q={tp} destino={[-0.02, MESA + 0.004, 0.2]} ry={0.05}><Lamina r={[-Math.PI / 2, 0, 0]} an={0.24} al={0.18} map={tex.detras} /></Pone>
          <Pone q={tf} destino={[0.28, MESA + 0.002, 0.24]} ry={0.12}><Foto p={[0, 0, 0]} tex={tex} /></Pone>
        </>
      ) : null}
      {/* tu pareja: de pie, después sentada con su taza */}
      {sentada ? (
        <Lamina p={[ELLA_SENTADA[0], ELLA_SENTADA[1] + Math.sin(t * 1.1) * 0.003, ELLA_SENTADA[2]]} an={0.88} al={1.32} map={tex.pc} luz={0.88} tinte="#FFE9D2" recorte />
      ) : (
        <Lamina p={[ELLA_PIE[0], ELLA_PIE[1] + Math.sin(t * 1.2) * 0.003, ELLA_PIE[2]]} an={1.17} al={1.76} map={tex.pa} luz={0.82} tinte="#FFE4C8" recorte />
      )}
    </Casa>
  );
};

/* ---------- el despacho, de día ---------- */
const DOC: V3 = [0, 0.792, 0.2];
const docAMundo = (px: number, py: number): V3 => [DOC[0] + (px / PW - 0.5) * DW, DOC[1], DOC[2] + (py / PH - 0.5) * DH];
const TU = docAMundo(520, 1520); // tu nombre en el libro
const CAJA: V3 = [0.66, 0.79, -0.3]; // la cajonera de la mesa, con su cajón hacia ti

/** Cámara de fotos vieja, de fuelle. */
const CamaraVieja: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0 }) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Caja p={[0, 0.045, 0]} s={[0.15, 0.085, 0.07]} b={0.008} c="#1A1A1C" ru={0.5} />
    <Caja p={[0, 0.045, 0.005]} s={[0.152, 0.03, 0.072]} b={0.004} c="#3A2A20" ru={0.8} />
    <Cil p={[0.02, 0.045, 0.06]} a={0.028} b={0.032} h={0.05} r={[Math.PI / 2, 0, 0]} c="#141416" me={0.6} ru={0.3} />
    <Cil p={[0.02, 0.045, 0.087]} a={0.021} h={0.006} r={[Math.PI / 2, 0, 0]} c="#6FA0C8" me={0.9} ru={0.05} />
    <Caja p={[-0.045, 0.097, 0]} s={[0.035, 0.022, 0.03]} b={0.004} c="#BFC3C8" me={0.9} ru={0.25} />
    <Cil p={[0.05, 0.095, 0]} a={0.009} h={0.016} c="#BFC3C8" me={0.9} ru={0.25} />
  </group>
);

const Oficina: React.FC<{ t: number; T: T; tex: Tex }> = ({ t, T, tex }) => {
  // el bolígrafo rojo cruza tu nombre en «tacha»
  const tt = T.w("tacha", "tacha");
  const u = paso(t, tt - 0.05, tt + 0.75);
  const doc = usarLienzo(PW, PH, (x) => pintaDoc(x, u), [u]);
  // los billetes cruzan la mesa hacia ti en «empuja»
  const te = T.w("empuja", "empuja");
  const em = Easing.inOut(Easing.cubic)(lim((t - te + 0.05) / 1.2));
  // el cajón se cierra muy despacio en «cierra»
  const tc = T.w("fotos", "cierra");
  const tcam = T.w("fotos", "cámara");
  const cajon = mezcla(0.2, 0.12, Easing.inOut(Easing.sin)(lim((t - tc + 0.1) / (T.w("fotos", "despacio") + 0.7 - tc)))) * (1 - Easing.in(Easing.quad)(lim((t - tcam - 0.55) / 0.22)));
  const flash = t > tcam - 0.05 && t < tcam + 0.45 ? Math.max(0, 1 - (t - tcam + 0.05) / 0.5) : 0;
  // el notario: atiende (a), tacha (c), te empuja el dinero y sonríe (d), disimula con el cajón (e)
  let quien = tex.na;
  if (t >= T.s("tacha") && t < te - 0.1) quien = tex.nc;
  else if (t >= te - 0.1 && t < T.s("tio")) quien = tex.nd;
  else if (t >= T.s("fotos") && t < T.s("eliges")) quien = tex.ne;
  else if (t >= T.s("sigue")) quien = tex.nd;
  // el móvil: tu primo llama, tumbado sobre los billetes
  const tm = T.s("primo") - 0.45;
  const llama = t >= tm && t < T.s("eliges");
  const enLinea = t >= T.s("primo") - 0.05;
  const vib = llama && !enLinea ? Math.sin(t * 210) : 0;
  const pant = usarLienzo(600, 1280, (x) => {
    if (llama) return pintaMovil(x, enLinea, t);
    x.fillStyle = "#07090D";
    x.fillRect(0, 0, 600, 1280);
  }, [llama, enLinea, enLinea && llama ? t : 0]);
  // eliges: los billetes se parten en dos montones
  const pa = Easing.inOut(Easing.cubic)(lim((t - T.s("eliges") - 0.1) / 0.9));
  const empA = paso(t, opcionEn(T, "eliges", "a") - 0.05, opcionEn(T, "eliges", "a") + 0.25) * (1 - paso(t, opcionEn(T, "eliges", "b") - 0.05, opcionEn(T, "eliges", "b") + 0.25));
  const empB = paso(t, opcionEn(T, "eliges", "b") - 0.05, opcionEn(T, "eliges", "b") + 0.25);
  const FAJOS: [number, number, number, number, number][] = [[0.34, -0.2, 4, 0.1, -1], [0.52, -0.16, 3, -0.12, 1], [0.42, -0.04, 3, 0.25, -1], [0.6, -0.02, 2, -0.05, 1], [0.48, -0.3, 2, 0.35, 1]];
  return (
    <Despacho t={t} tex={tex} quien={quien} dia>
      <Lamina p={[DOC[0], DOC[1] + 0.0035, DOC[2]]} r={[-Math.PI / 2, 0, 0]} an={DW} al={DH} map={doc} />
      {/* el bolígrafo rojo, en la mano del notario mientras tacha */}
      {t > tt - 0.6 && t < tt + 1.2 ? (() => {
        const k = paso(t, tt - 0.05, tt + 0.75);
        const pt = docAMundo(150 + 750 * k, 1530 - 30 * k);
        const sube = 1 - paso(t, tt - 0.6, tt - 0.1) + paso(t, tt + 0.8, tt + 1.2);
        return (
          <group position={[pt[0], pt[1] + 0.004 + sube * 0.08, pt[2]]} rotation={[0, 0, 0]}>
            <Cil p={[0.025, 0.06, -0.035]} a={0.006} b={0.005} h={0.13} r={[-0.5, 0, -0.35]} c="#B3161B" ru={0.3} me={0.2} />
            <Cil p={[0.002, 0.005, -0.002]} a={0.0045} b={0.0008} h={0.014} r={[-0.5, 0, -0.35]} c="#D9D9D9" me={0.9} ru={0.2} />
          </group>
        );
      })() : null}
      {/* el sobre y la foto, que has traído de vuelta */}
      <Lamina p={[-0.4, 0.7935, 0.3]} r={[-Math.PI / 2, 0, 0.18]} an={0.27} al={0.18} map={tex.sobre} />
      <Foto p={[-0.32, 0.795, 0.44]} ry={-0.1} tex={tex} e={0.85} />
      {/* los billetes: de tu lado del notario, cruzan hacia ti; al final, dos montones */}
      {FAJOS.map(([x, z, n, ry, lado], i) => {
        const z1 = z + 0.5 * em;
        const xa = mezcla(x, lado < 0 ? 0.39 : 0.64, pa), za = mezcla(z1, 0.28 + (i % 2) * 0.06 - (lado < 0 ? 0 : 0.03), pa);
        const alza = lado < 0 ? empA : empB;
        return <Fajo key={i} p={[xa, 0.79 + alza * 0.025 * Math.abs(Math.sin(t * 9 + i)), za]} ry={ry + em * 0.15 * lado} n={n} tex={tex} />;
      })}
      {/* el móvil, encima de los billetes */}
      {t >= tm - 0.2 && t < T.s("eliges") ? <Movil p={[0.5, 0.905, 0.32]} ry={0.25} pantalla={pant} encendido={llama} vib={vib} /> : null}
      {/* retrato del tío, por fin al sol */}
      <group position={[-0.36, 0.955, -0.2]} rotation={[-0.16, 0.32, 0]}>
        <Caja p={[0, 0, 0]} s={[0.255, 0.33, 0.02]} b={0.008} c="#B98A2F" me={0.85} ru={0.3} />
        <Lamina p={[0, 0, 0.0115]} an={0.205} al={0.28} map={tex.retrato} />
      </group>
      {/* la cajonera con la cámara de fotos */}
      <group position={CAJA}>
        <Caja p={[0, 0.11, -0.02]} s={[0.34, 0.22, 0.3]} b={0.006} c="#4A2A17" ru={0.45} />
        <Caja p={[0, 0.06, 0.135]} s={[0.3, 0.09, 0.012]} b={0.002} c="#2E1A0E" ru={0.6} />
        <group position={[0, 0, cajon]}>
          <Caja p={[0, 0.022, 0]} s={[0.28, 0.01, 0.26]} c="#9A6A40" />
          {[-0.14, 0.14].map((x) => <Caja key={x} p={[x, 0.06, 0]} s={[0.01, 0.075, 0.26]} c="#9A6A40" />)}
          <Caja p={[0, 0.06, 0.135]} s={[0.32, 0.098, 0.016]} b={0.005} c="#6B3F24" ru={0.4} />
          <Bola p={[0, 0.062, 0.15]} a={0.013} c="#C99B3B" me={0.95} ru={0.2} />
          {/* la cámara, boca arriba: el objetivo te mira… y dispara */}
          <group position={[0, 0.06, 0.09]} rotation={[-Math.PI / 2, 0, 0.2]}>
            <CamaraVieja p={[0, -0.045, 0]} />
            {flash > 0 ? <Halo p={[0.02, 0.0, 0.1]} a={0.05 + 0.3 * flash} c="#FFFFFF" op={flash} /> : null}
          </group>
        </group>
        <Caja p={[0, 0.226, -0.02]} s={[0.36, 0.014, 0.32]} b={0.004} c="#5A341B" ru={0.4} />
      </group>
    </Despacho>
  );
};

/* ---------- los planos ---------- */
const NOT: V3 = [0, 1.45, -0.62]; // la cara del notario
const planosDe = (T: T, fin: number): Plano[] => {
  const pre = 0.06;
  const tf = T.w("hook", "cincuenta") - pre;
  return [
    // gancho: los billetes en tu mesa; su sombra los tapa y subimos a ella
    { en: 0, set: "ca", de: { p: [0.35, 0.98, 0.45], m: [0.2, MESA, -0.06], f: 40 }, a: { p: [0.33, 0.96, 0.38], m: [0.2, MESA + 0.02, -0.08], f: 38 }, modo: "lineal", hasta: tf },
    { en: tf, set: "ca", de: { p: [0.35, 1.0, 0.5], m: [0.18, 0.95, -0.6], f: 40 }, a: { p: [0.25, 1.38, 0.8], m: [0.1, 1.5, -0.95], f: 36 }, modo: "frena" },
    // cuentas: desde arriba, tus manos ponen las pruebas
    { en: T.s("cuentas"), set: "ca", de: { p: [0.0, 1.75, 0.42], m: [0.0, MESA, 0.1], f: 42, r: 0.04 }, a: { p: [0.0, 1.62, 0.38], m: [0.0, MESA, 0.12], f: 40, r: 0.0 }, modo: "suave" },
    // pregunta: ella, sentada con su taza; muy despacio
    { en: T.s("pregunta"), set: "ca", de: { p: [0.05, 1.12, 0.95], m: [0.0, 1.05, -0.66], f: 40 }, a: { p: [0.03, 1.12, 0.55], m: [0.0, 1.08, -0.66], f: 38 }, modo: "lineal" },
    // vuelves: el despacho, de día, desde donde lo viste la primera vez
    { en: T.s("vuelves"), set: "of", de: { p: [1.0, 1.34, 1.55], m: [0.3, 1.13, 0], f: 44 }, a: { p: [0.98, 1.24, 1.3], m: [0.3, 1.18, 0.0], f: 44 }, modo: "frena" },
    // tacha: del notario al libro
    { en: T.s("tacha"), set: "of", de: { p: [0.05, 1.35, 0.95], m: NOT, f: 40 }, a: { p: [0.0, 1.3, 0.75], m: [0, 1.3, -0.62], f: 40 }, modo: "suave", hasta: T.w("tacha", "y") - 0.15 },
    { en: T.w("tacha", "y") - 0.15, set: "of", de: { p: [TU[0] + 0.02, 1.08, TU[2] + 0.3], m: TU, f: 40 }, a: { p: [TU[0] + 0.02, 1.02, TU[2] + 0.24], m: TU, f: 40 }, modo: "lineal" },
    // empuja: cámara baja y quieta; los billetes vienen hacia ti
    { en: T.s("empuja"), set: "of", de: { p: [0.42, 1.02, 1.18], m: [0.2, 1.3, -0.62], f: 44 }, a: { p: [0.41, 1.01, 1.13], m: [0.2, 1.31, -0.62], f: 44 }, modo: "lineal" },
    // cobraron: recorre los nombres tachados, hasta el tuyo
    { en: T.s("cobraron"), set: "of", de: { p: [-0.02, 1.12, 0.38], m: docAMundo(560, 1040), f: 40, r: -0.03 }, a: { p: [-0.02, 1.08, 0.56], m: docAMundo(560, 1500), f: 40, r: 0.02 }, modo: "suave" },
    // tio: el retrato, por primera vez con sol
    { en: T.s("tio"), set: "of", de: { p: [-0.05, 1.1, 0.5], m: [-0.36, 0.96, -0.2], f: 40 }, a: { p: [-0.22, 1.0, 0.2], m: [-0.36, 0.965, -0.2], f: 40 }, modo: "suave" },
    // prueba: el sobre, el papel y la foto juntos; la cámara se retira
    { en: T.s("prueba"), set: "of", de: { p: [-0.2, 1.05, 0.75], m: [-0.2, 0.79, 0.3], f: 40 }, a: { p: [-0.15, 1.35, 1.15], m: [-0.12, 0.8, 0.2], f: 42 }, modo: "suave" },
    // fotos: el notario disimula; bajamos al cajón
    { en: T.s("fotos"), set: "of", de: { p: [0.35, 1.4, 1.0], m: [0.15, 1.35, -0.62], f: 42 }, a: { p: [0.45, 1.3, 0.9], m: [0.15, 1.3, -0.62], f: 42 }, modo: "suave", hasta: T.w("fotos", "el") - 0.1 },
    { en: T.w("fotos", "el") - 0.1, set: "of", de: { p: [0.55, 1.2, 0.6], m: [CAJA[0], 0.95, CAJA[2] + 0.1], f: 40 }, a: { p: [CAJA[0] - 0.05, 0.98, 0.25], m: [CAJA[0], 0.86, CAJA[2] + 0.12], f: 38 }, modo: "suave", hasta: T.w("fotos", "dentro") - 0.1 },
    { en: T.w("fotos", "dentro") - 0.1, set: "of", de: { p: [CAJA[0] - 0.03, 1.36, 0.2], m: [CAJA[0], 0.85, CAJA[2] + 0.17], f: 38 }, a: { p: [CAJA[0] - 0.02, 1.28, 0.14], m: [CAJA[0], 0.85, CAJA[2] + 0.17], f: 36 }, modo: "lineal" },
    // primo: el móvil sobre los billetes
    { en: T.s("primo") - 0.45, set: "of", de: { p: [0.62, 1.2, 0.62], m: [0.5, 0.9, 0.32], f: 40, r: -0.06 }, a: { p: [0.56, 1.12, 0.52], m: [0.5, 0.9, 0.32], f: 40, r: -0.1 }, modo: "suave" },
    // eliges: cenital sobre los dos montones
    { en: T.s("eliges"), set: "of", de: { p: [0.515, 2.1, 0.58], m: [0.515, 0.79, 0.36], f: 34 }, a: { p: [0.515, 2.02, 0.57], m: [0.515, 0.79, 0.36], f: 34 }, modo: "lineal" },
    // sigue: el notario sonríe; nos acercamos
    { en: T.s("sigue"), set: "of", de: { p: [0.1, 1.45, 1.45], m: [0, 1.6, -0.62], f: 42 }, a: { p: [0.05, 1.46, 1.05], m: [0, 1.62, -0.62], f: 40 }, modo: "suave", hasta: fin },
  ];
};

const Escena: React.FC<{ t: number; T: T; set: string }> = ({ t, T, set }) => {
  const tex = usarTexturas();
  return set === "ca" ? <EnCasa t={t} T={T} tex={tex} /> : <Oficina t={t} T={T} tex={tex} />;
};

const S = "herencia/";
const Musica: React.FC<{ en: number; dur: number; vol: number }> = ({ en, dur, vol }) => (
  <Sequence from={Math.round(en * 30)} durationInFrames={Math.round(dur * 30)} layout="none">
    <Audio src={staticFile("musica/piano-strings-light.mp3")} volume={(f) => vol * Math.min(1, f / 45)} />
  </Sequence>
);
const efectos = (T: T) => {
  const te = T.w("empuja", "empuja");
  return (
    <>
      <Son f={`${S}tension.mp3`} vol={0.45} dur={T.w("empuja", "entonces") + 0.3} />
      <Son f={`${S}golpe.wav`} en={T.w("hook", "cincuenta") - 0.06} vol={0.45} dur={2.5} />
      {["tío", "papel", "foto"].map((w) => <Son key={w} f={`${S}desliza.wav`} en={T.w("cuentas", w) - 0.1} vol={0.45} dur={0.8} />)}
      {["tío", "papel", "foto"].map((w) => <Son key={w + "g"} f={`${S}golpe.wav`} en={T.w("cuentas", w) + 0.02} vol={0.22} dur={1.5} />)}
      <Son f={`${S}pasos.wav`} en={T.s("vuelves") + 0.1} vol={0.35} dur={1.4} />
      <Son f={`${S}pluma.wav`} en={T.w("tacha", "tacha") - 0.05} vol={0.6} dur={0.85} />
      <Son f={`${S}golpe.wav`} en={T.w("tacha", "nombre") - 0.05} vol={0.5} dur={2.5} />
      <Son f={`${S}fajo.wav`} en={te + 0.05} vol={0.5} dur={1} />
      <Son f={`${S}desliza.wav`} en={te + 0.1} vol={0.55} dur={1.2} />
      <Musica en={te} dur={90} vol={0.32} />
      <Son f={`${S}chispa.wav`} en={T.w("cobraron", "cobraron") - 0.08} vol={0.35} dur={1} />
      <Son f={`${S}cajon.wav`} en={T.w("fotos", "cierra") - 0.05} vol={0.4} dur={1.2} rate={0.6} />
      <Son f="click.wav" en={T.w("fotos", "cámara") - 0.04} vol={0.9} dur={0.1} />
      <Son f="extra/plano.wav" en={T.w("fotos", "cámara") - 0.02} vol={0.25} dur={0.6} />
      <Son f={`${S}cajon.wav`} en={T.w("fotos", "cámara") + 0.5} vol={0.55} dur={0.8} rate={1.3} />
      {[0, 0.42].map((d) => <Son key={d} f={`${S}vibra.wav`} en={T.s("primo") - 0.45 + d} vol={0.5} dur={0.4} />)}
      <Son f="tictac.mp3" en={T.s("eliges")} vol={0.3} dur={T.s("sigue") - T.s("eliges")} />
      <Son f="extra/bombo.wav" en={opcionEn(T, "eliges", "a") - 0.1} vol={0.3} />
      <Son f="extra/bombo.wav" en={opcionEn(T, "eliges", "b") - 0.1} vol={0.3} />
    </>
  );
};
const capas = (T: T) => ({
  elige: { escena: "eliges", hasta: "sigue", A: ["Pagas lo que debes", "Duermes tranquilo"] as [string, string], B: ["Lo inviertes todo", "Y sigues debiendo"] as [string, string] },
  cortes: [T.s("vuelves")],
  oscuro: [[0, T.s("vuelves")], [T.s("tacha"), T.s("sigue")]] as [number, number][],
  pie: "Parte 3 · Historia inventada",
  pieDesde: T.s("eliges"),
});

export const W0103: React.FC<PropsReel> = (p) => <Reel {...p} extra={EXTRA_W0103} planos={planosDe} Escena={Escena} efectos={efectos} capas={capas} />;
