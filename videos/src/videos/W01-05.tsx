/* «La cafetería por un euro», parte 1 (W01-05, serie 2). Cafetería de barrio al cerrar: tú detrás de la barra, Rosa en la caja, el asesor (Alain) al otro lado, Leo en la cocina.
   La amenaza está debajo: la trampilla del sótano, y el teléfono que suena bajo el suelo justo cuando vas a firmar.
   Modelo: EJ-herencia.tsx. Dirección: semanas/2027-W01/guiones.md, «W01-05». Sitio: Cafeteria (sets.tsx). */
import React, { useMemo } from "react";
import { Easing } from "remotion";
import { Son } from "../estilos/cine";
import { Bola, Caja, Cil, Halo, Lamina, lim, Mano, mezcla, paso, Plano, V3 } from "../estilos/escenario";
import { Fajo, hablando, letra, maq, opcionEn, papel, PropsReel, Reel, T, usarBase, usarImagenes, usarLienzo } from "../estilos/serie";
import { BARRA_Y, CAFE, Cafeteria } from "../estilos/sets";

// segundos de silencio DESPUÉS de cada escena
export const EXTRA_W0105: Record<string, number> = { hook: 0.35, anos: 0.15, caja: 0.25, cuaderno: 0.3, cafetera: 0.25, llave: 0.35, contrato: 0.3, cocinero: 0.1, leo: 0.35, boli: 0.55, rosa: 0.45, blanca: 0.3, eliges: 0.25, sigue: 1.3 };
const D = "img/W01-05/";
const B = BARRA_Y + 0.001;

/* ---------- papeles ---------- */
const CW = 0.21, CH = 0.297; // contrato, A4
const pintaContrato = (x: CanvasRenderingContext2D) => {
  papel(x, 840, 1188, "#F4EEDF");
  x.fillStyle = "#2A1C12";
  x.textAlign = "center";
  x.font = `58px ${maq.fontFamily}`;
  x.fillText("CONTRATO DE VENTA", 420, 140);
  x.fillRect(150, 165, 540, 4);
  x.textAlign = "left";
  x.font = `40px ${maq.fontFamily}`;
  x.fillText("Vende: Rosa", 90, 280);
  x.fillText("Compra: tú", 90, 350);
  x.fillText("Negocio: la cafetería,", 90, 450);
  x.fillText("con todo lo que tiene.", 90, 510);
  x.font = `64px ${maq.fontFamily}`;
  x.fillStyle = "#B3161B";
  x.fillText("Precio: 1 €", 90, 650);
  x.fillStyle = "rgba(42,28,18,.35)";
  for (let i = 0; i < 5; i++) x.fillRect(90, 730 + i * 46, 660 - (i % 3) * 90, 9);
  x.fillStyle = "#2A1C12";
  x.font = `38px ${maq.fontFamily}`;
  x.fillText("Firma:", 90, 1040);
  x.fillRect(240, 1045, 480, 4);
};
const pintaCuaderno = (x: CanvasRenderingContext2D) => {
  papel(x, 1000, 700, "#F3EEE0");
  x.strokeStyle = "rgba(70,110,170,.35)";
  x.lineWidth = 3;
  for (let y = 80; y < 700; y += 58) { x.beginPath(); x.moveTo(0, y); x.lineTo(1000, y); x.stroke(); }
  x.strokeStyle = "rgba(0,0,0,.18)";
  x.lineWidth = 6;
  x.beginPath(); x.moveTo(500, 0); x.lineTo(500, 700); x.stroke();
  // página izquierda: cuentas viejas, tachadas
  x.fillStyle = "rgba(29,44,102,.55)";
  x.font = `700 44px ${letra.fontFamily}`;
  ["lunes  ✓", "martes  ✓", "miérc.  ✓", "jueves  ✓"].forEach((l, i) => x.fillText(l, 50, 125 + i * 58));
  // página derecha: la frase
  x.save();
  x.translate(545, 250);
  x.rotate(-0.04);
  x.fillStyle = "#1D2C66";
  x.font = `700 74px ${letra.fontFamily}`;
  x.fillText("Gana 3.000 €", 0, 0);
  x.fillText("al mes", 60, 90);
  x.font = `700 96px ${letra.fontFamily}`;
  x.fillStyle = "#1D2C66";
  x.fillText("LIMPIOS", 20, 240);
  x.strokeStyle = "#B3161B";
  x.lineWidth = 8;
  x.lineCap = "round";
  x.beginPath(); x.moveTo(10, 262); x.lineTo(390, 252); x.moveTo(20, 288); x.lineTo(385, 280); x.stroke();
  x.restore();
};

const usarTexturas = () => {
  const base = usarBase();
  const [ra, rb, rc, leo, aa, ab] = usarImagenes(["rosa-a", "rosa-b", "rosa-c", "leo-a", "alain-asesor-a", "alain-asesor-b"].map((n) => `${D}${n}-verde.jpg`));
  return useMemo(() => ({ ...base, ra, rb, rc, leo, aa, ab }), [base, ra, rb, rc, leo, aa, ab]);
};
type Tex = ReturnType<typeof usarTexturas>;

/** Moneda de un euro: cae girando y da vueltas sobre el canto hasta pararse (`u` de 0 a 1 desde que toca). */
const MONEDA: V3 = [0.12, B, 0.06];
const Moneda: React.FC<{ t: number; t0: number }> = ({ t, t0 }) => {
  const cae = lim((t - t0) / 0.55);
  const y = cae < 1 ? MONEDA[1] + 0.55 * (1 - Easing.in(Easing.quad)(cae)) : MONEDA[1];
  const u = lim((t - t0 - 0.55) / 2.6);
  // al tocar, va tumbándose (φ de 1,1 rad a 0) y la precesión se acelera
  const fi = cae < 1 ? 0 : 1.1 * (1 - u) ** 1.5;
  const prec = cae < 1 ? 0 : (t - t0 - 0.55) * mezcla(8, 26, u);
  const r = 0.0116;
  return (
    <group position={[MONEDA[0], y + (cae < 1 ? 0.01 : Math.sin(fi) * r) + 0.0012, MONEDA[2]]} rotation={[0, prec, 0]}>
      <group rotation={[cae < 1 ? t * 11 : fi, 0, 0]}>
        <Cil p={[0, 0, 0]} a={r} h={0.0023} c="#C9A24A" me={0.95} ru={0.25} />
        <Cil p={[0, 0.0002, 0]} a={r * 0.72} h={0.0024} c="#CFCFD4" me={0.95} ru={0.22} />
      </group>
    </group>
  );
};

/** Bolígrafo tumbado (o en tu mano). */
const Boli: React.FC<{ p: V3; r?: V3 }> = ({ p, r = [0, 0, 0] }) => (
  <group position={p} rotation={r}>
    <Cil p={[0, 0, 0]} a={0.0048} b={0.0042} h={0.14} r={[Math.PI / 2, 0, 0]} c="#13204F" ru={0.3} me={0.3} />
    <Cil p={[0, 0, -0.075]} a={0.002} b={0.0042} h={0.012} r={[-Math.PI / 2, 0, 0]} c="#C9C9C9" me={0.9} ru={0.2} />
    <Caja p={[0, 0.006, 0.04]} s={[0.002, 0.004, 0.04]} b={0.0005} c="#C9C9C9" me={0.9} ru={0.2} />
  </group>
);

/* ---------- la cafetería ---------- */
const Cafe: React.FC<{ t: number; T: T; tex: Tex }> = ({ t, T, tex }) => {
  const contrato = usarLienzo(840, 1188, pintaContrato, []);
  const cuaderno = usarLienzo(1000, 700, pintaCuaderno, []);
  // gancho: la moneda cae sobre el contrato, junto al bolígrafo
  const tm = 0.1;
  // caja: se abre con el «ding» en «llena»
  const tl = T.w("caja", "llena") - 0.25;
  const cajon = 0.2 * paso(t, tl, tl + 0.35) * (1 - paso(t, T.s("cuaderno") - 0.3, T.s("cuaderno")));
  // contrato: cae la carpeta en «deja»
  const tc = T.w("contrato", "deja") - 0.1;
  const enHook = t < T.s("anos");
  const contratoVisible = enHook || t >= tc + 0.25;
  const cae = Easing.out(Easing.cubic)(lim((t - tc) / 0.45));
  // cocina: la puerta se entreabre (sombra) y se abre del todo con Leo
  const cocina = t < T.s("cocinero") ? 0 : t < T.s("leo") - 0.2 ? 0.18 + 0.05 * Math.sin(t * 3) : mezcla(0.23, 1, Easing.out(Easing.back(1.4))(lim((t - T.s("leo") + 0.2) / 0.35)));
  // el teléfono de abajo: timbra a tramos desde «suena»
  const ts = T.w("boli", "suena") - 0.15;
  const fs = T.s("sigue") + 1.2;
  const timbra = t > ts && t < fs && ((t - ts) % 2.6) < 1.3;
  const sacude = timbra ? Math.sin(t * 95) : 0;
  // tu mano coge el boli (boli) y se queda quieta encima de la firma
  const tb = T.s("boli");
  const coge = Easing.inOut(Easing.cubic)(lim((t - tb - 0.1) / 0.9));
  const alza = Easing.inOut(Easing.cubic)(lim((t - (tb + 1.0)) / 0.5));
  const congela = t >= ts ? Easing.out(Easing.cubic)(lim((t - ts) / 0.3)) : 0;
  // sigue: la argolla se mueve sola
  const argolla = t > T.s("sigue") + 0.3 ? Math.sin((t - T.s("sigue")) * 9) * Math.exp(-(t - T.s("sigue") - 0.3) * 1.1) : 0;
  // luz: cuando suena, solo queda la lámpara de la barra
  const luz = 1 - 0.65 * paso(t, ts, ts + 0.5);

  // Rosa: cuenta (a) en la caja; b junto a la sábana; c, blanca, desde «No contestes»
  const rosaEn: { map: typeof tex.ra; p: V3 } | null = (() => {
    if (t < T.s("anos")) return null;
    if (t >= T.s("cafetera") && t < T.s("llave")) return { map: tex.rb, p: [0.66, CAFE.rosa[1], -0.5] };
    if (t >= T.s("rosa")) return { map: tex.rc, p: CAFE.rosa };
    return { map: tex.ra, p: CAFE.rosa };
  })();
  // el asesor, al otro lado de la barra: desde «contrato»; guiña en «guiña»
  const asesor = t >= T.s("contrato") - 0.3 && t < T.s("eliges") ? (t >= T.w("contrato", "guiña") - 0.15 ? tex.ab : tex.aa) : null;
  const asesorHabla = asesor && hablando(T, t, "contrato");
  // billetes dentro del cajón de la caja
  const enCajon = (
    <>
      {[-0.1, 0.0, 0.1].map((x, i) => <Fajo key={x} p={[x, 0.08, -0.02 + (i % 2) * 0.03]} ry={Math.PI / 2 + (i - 1) * 0.08} tex={tex} n={2} />)}
    </>
  );
  return (
    <Cafeteria t={t} tex={tex} cajon={cajon} enCajon={enCajon} sacude={sacude} luz={luz} cocina={cocina} rendija={timbra ? 0.75 + 0.25 * Math.sin(t * 40) : 0.3}>
      {/* el contrato y el bolígrafo en la barra (en el gancho, el futuro; después, cuando lo deja el asesor) */}
      {contratoVisible ? (
        <group position={[0.1, B + 0.001 + (enHook ? 0 : (1 - cae) * 0.2), 0.04]} rotation={[0, Math.PI + 0.12, 0]}>
          <Lamina r={[-Math.PI / 2, 0, 0]} an={CW} al={CH} map={contrato} />
        </group>
      ) : null}
      {t >= T.s("contrato") - 0.2 && t < tc + 0.5 ? (
        <Caja p={[0.18, B + 0.008 + Math.max(0, 0.45 * (1 - cae)), 0.32 - cae * 0.2]} s={[0.24, 0.012, 0.32]} b={0.003} r={[0.0, 0.3 - cae * 0.2, 0]} c="#2B4C9A" ru={0.7} />
      ) : null}
      {t >= tc + 0.5 && !enHook ? <Caja p={[0.42, B + 0.008, 0.17]} s={[0.24, 0.012, 0.32]} b={0.003} r={[0, 0.1, 0]} c="#2B4C9A" ru={0.7} /> : null}
      {contratoVisible && coge < 0.02 ? <Boli p={[-0.04, B + 0.005, 0.02]} r={[0, 0.5, 0]} /> : null}
      {enHook || t >= T.s("contrato") ? <Moneda t={t} t0={enHook ? tm : T.w("contrato", "euro") - 0.2} /> : null}
      {/* tus manos: secas una taza (anos) */}
      {t >= T.s("anos") - 0.1 && t < T.s("caja") + 0.2 ? (() => {
        const g = (t - T.s("anos")) * 2.2;
        return (
          <group position={[0.24, 1.3, -0.5]} rotation={[0.55, 0, 0]}>
            <group rotation={[0, g, 0]}>
              <Cil p={[0, 0, 0]} a={0.045} b={0.036} h={0.09} c="#F2EDE3" ru={0.2} />
            </group>
            <Mano p={[-0.07, -0.02, 0.03]} r={[0.2, -0.6 + Math.sin(g) * 0.15, 0.9]} cierre={0.55} pulgar={0.5} manga="#E9E4DA" e={1.05} />
            <Mano p={[0.07, 0.02, 0.02]} r={[0.2, 0.6, -0.9 + Math.sin(g * 1.3) * 0.2]} cierre={0.6} pulgar={0.4} izq manga="#E9E4DA" e={1.05} />
            <Caja p={[0.05, 0.03, 0.03]} s={[0.12, 0.004, 0.16]} b={0.001} r={[0.4, 0.2, 0.9]} c="#C9D6E6" ru={1} />
          </group>
        );
      })() : null}
      {/* el cuaderno verde, abierto en la barra; el dedo de Rosa encima */}
      {t >= T.s("caja") ? (
        <group position={[-1.0, B, 0.1]} rotation={[0, 0.08, 0]}>
          <Caja p={[0, 0.004, 0]} s={[0.34, 0.008, 0.24]} b={0.002} c="#2F5A3A" ru={0.7} />
          <Lamina p={[0, 0.0095, 0]} r={[-Math.PI / 2, 0, 0]} an={0.32} al={0.224} map={cuaderno} />
          {t >= T.s("cuaderno") + 0.2 && t < T.s("cafetera") ? (
            <Mano p={[0.1, 0.03 - paso(t, T.w("cuaderno", "limpios") - 0.2, T.w("cuaderno", "limpios")) * 0.012, -0.2 + paso(t, T.s("cuaderno") + 0.2, T.s("cuaderno") + 0.8) * 0.14]} r={[0.15, 0.5, 0]} cierre={0.35} pulgar={0.5} manga="#D9A227" e={0.95} />
          ) : null}
        </group>
      ) : null}
      {/* tu mano coge el bolígrafo y se para encima de la firma */}
      {t >= tb - 0.2 && t < T.s("sigue") ? (
        <group position={[mezcla(-0.04, 0.12, alza), B + 0.03 + (1 - coge) * 0.12 + alza * 0.03 - congela * 0.01, mezcla(-0.2, 0.08, coge)]}>
          <Mano p={[0, 0.02, -0.08]} r={[0.35, Math.PI - 0.3, 0]} cierre={0.55} pulgar={0.55} e={1.1} />
          {coge > 0.6 ? <Boli p={[-0.01, 0.0, 0.0]} r={[0.6, 0.5 + Math.PI, 0]} /> : null}
        </group>
      ) : null}
      {/* Rosa, detrás de la barra */}
      {rosaEn ? <Lamina p={[rosaEn.p[0], rosaEn.p[1] + Math.sin(t * 1.7) * 0.003, rosaEn.p[2]]} r={[0, 0, Math.sin(t * 0.7) * 0.005]} an={0.62} al={0.93} map={rosaEn.map} luz={0.9 - 0.15 * (1 - luz)} recorte /> : null}
      {/* el asesor, al otro lado (mira hacia ti) */}
      {asesor ? <Lamina p={[0.42, 1.27 + (asesorHabla ? Math.sin(t * 9) * 0.002 : 0), 0.55]} r={[0, Math.PI, 0]} an={0.64} al={0.96} map={asesor} luz={0.92} recorte /> : null}
      {/* Leo, asomado a la puerta de la cocina */}
      {t >= T.s("leo") - 0.1 ? <Lamina p={[mezcla(-1.9, -1.5, Easing.out(Easing.cubic)(lim((t - T.s("leo")) / 0.4))), 0.92, -1.42]} an={1.2} al={1.8} map={tex.leo} luz={0.95} recorte /> : null}
      {t >= T.s("cocinero") && t < T.s("leo") ? <Lamina p={[-1.55, 1.1, -1.75]} an={0.6} al={1.6} map={tex.leo} luz={0.04} tinte="#000000" recorte /> : null}
      {/* el timbre, un brillo leve en las rendijas de la trampilla */}
      {timbra ? <Halo p={[CAFE.trampilla[0], 0.02, CAFE.trampilla[2]]} a={0.9} c="#FFE2B0" op={0.18} /> : null}
      {argolla !== 0 ? <Bola p={[CAFE.trampilla[0], 0.035, CAFE.trampilla[2] + 0.2 + argolla * 0.01]} a={0.004} c="#3A3A3A" /> : null}
    </Cafeteria>
  );
};

/* ---------- los planos ---------- */
const OJOS = 1.56;
const planosDe = (T: T, fin: number): Plano[] => {
  const pre = 0.06;
  const ts = T.w("boli", "suena") - 0.15;
  const ROSA = CAFE.rosa;
  return [
    // gancho: bajamos con la moneda que gira sobre el contrato; en «sótano», al suelo: la trampilla
    { en: 0, set: "c", de: { p: [0.02, 1.62, -0.38], m: [0.12, 1.22, 0.06], f: 40 }, a: { p: [0.05, 1.3, -0.22], m: [0.12, B, 0.05], f: 40 }, modo: "frena", hasta: T.w("hook", "sótano") - pre },
    { en: T.w("hook", "sótano") - pre, set: "c", de: { p: [0.75, 0.95, -0.25], m: [0.3, 0.05, -0.85], f: 38, r: 0.06 }, a: { p: [0.62, 0.72, -0.38], m: [0.3, 0.02, -0.88], f: 38, r: 0.02 }, modo: "suave" },
    // años: tus ojos, tras la barra; la sala vacía con las sillas del revés
    { en: T.s("anos"), set: "c", de: { p: [0.3, OJOS, -0.95], m: [0.15, 0.95, 1.6], f: 36 }, a: { p: [0.24, OJOS - 0.03, -0.9], m: [-0.1, 0.92, 1.6], f: 36 }, modo: "lineal" },
    // caja: de la caja que se abre a Rosa contando
    { en: T.s("caja"), set: "c", de: { p: [-0.3, 1.9, 0.6], m: [-0.42, 1.05, -0.3], f: 40 }, a: { p: [-0.55, 1.5, 1.05], m: [ROSA[0], 1.33, ROSA[2]], f: 40 }, modo: "suave" },
    // cuaderno: cenital
    { en: T.s("cuaderno"), set: "c", de: { p: [-1.0, 1.62, 0.42], m: [-1.0, B, 0.1], f: 36, r: 0.06 }, a: { p: [-1.0, 1.52, 0.38], m: [-0.99, B, 0.09], f: 34, r: 0.0 }, modo: "suave" },
    // cafetera: nos acercamos al bulto; Rosa le da una palmadita
    { en: T.s("cafetera"), set: "c", de: { p: [0.6, 1.5, 1.35], m: [1.05, 1.15, -0.8], f: 40 }, a: { p: [0.82, 1.45, 0.85], m: [1.0, 1.2, -0.8], f: 40 }, modo: "suave" },
    // llave: primer plano lento de la llave en el cuello de Rosa
    { en: T.s("llave"), set: "c", de: { p: [ROSA[0] + 0.08, 1.28, 0.35], m: [ROSA[0] + 0.01, 1.2, ROSA[2]], f: 44 }, a: { p: [ROSA[0] + 0.03, 1.24, 0.12], m: [ROSA[0] + 0.01, 1.2, ROSA[2]], f: 44 }, modo: "lineal" },
    // contrato: desde tus ojos, el asesor deja la carpeta; en «guiña», a su cara
    { en: T.s("contrato"), set: "c", de: { p: [0.05, OJOS, -0.75], m: [0.3, 1.2, 0.5], f: 38 }, a: { p: [0.12, OJOS - 0.04, -0.6], m: [0.35, 1.22, 0.5], f: 38 }, modo: "suave", hasta: T.w("contrato", "guiña") - pre - 0.3 },
    { en: T.w("contrato", "guiña") - pre - 0.3, set: "c", de: { p: [0.3, 1.52, -0.25], m: [0.42, 1.5, 0.55], f: 40 }, a: { p: [0.36, 1.52, -0.05], m: [0.42, 1.52, 0.55], f: 40 }, modo: "frena" },
    // cocinero: la puerta de la cocina entreabierta; una sombra
    { en: T.s("cocinero"), set: "c", de: { p: [-0.55, 1.5, 1.2], m: [-1.6, 1.15, -1.6], f: 40 }, a: { p: [-0.9, 1.45, 0.95], m: [-1.62, 1.15, -1.6], f: 40 }, modo: "suave" },
    // leo: rápido hacia él
    { en: T.s("leo") - pre, set: "c", de: { p: [-1.0, 1.5, 0.9], m: [-1.5, 1.35, -1.42], f: 40 }, a: { p: [-1.3, 1.5, 0.15], m: [-1.5, 1.45, -1.42], f: 40 }, modo: "frena" },
    // boli: tu mano, el contrato; al sonar el teléfono, bajamos a ras de la trampilla
    { en: T.s("boli"), set: "c", de: { p: [0.0, 1.62, -0.62], m: [0.08, B, 0.05], f: 38 }, a: { p: [0.03, 1.52, -0.5], m: [0.1, B, 0.05], f: 38 }, modo: "suave", hasta: ts },
    { en: ts, set: "c", de: { p: [0.95, 1.5, -0.4], m: [0.3, 0.02, -0.9], f: 36, r: 0.08 }, a: { p: [0.9, 1.2, -0.45], m: [0.3, 0.0, -0.9], f: 34 }, modo: "frena", mano: 1.4 },
    // rosa: quieta, de frente
    { en: T.s("rosa") - pre, set: "c", de: { p: [ROSA[0], 1.5, 0.75], m: [ROSA[0], 1.42, ROSA[2]], f: 42 }, a: { p: [ROSA[0], 1.5, 0.7], m: [ROSA[0], 1.42, ROSA[2]], f: 42 }, modo: "lineal" },
    // blanca: el candado tiembla con cada timbre
    { en: T.s("blanca"), set: "c", de: { p: [0.78, 0.8, -0.5], m: [0.4, 0.02, -0.75], f: 38 }, a: { p: [0.72, 0.7, -0.52], m: [0.42, 0.02, -0.75], f: 38 }, modo: "lineal", mano: 0.8 },
    // eliges: el contrato y la moneda delante; la trampilla detrás, al fondo
    { en: T.s("eliges"), set: "c", de: { p: [0.02, 1.6, -0.55], m: [0.1, B, 0.12], f: 38 }, a: { p: [0.04, 1.5, -0.42], m: [0.1, B, 0.1], f: 38 }, modo: "lineal" },
    // sigue: nos acercamos a la argolla
    { en: T.s("sigue"), set: "c", de: { p: [0.9, 1.25, -0.4], m: [0.3, 0.02, -0.85], f: 36 }, a: { p: [0.6, 0.6, -0.55], m: [0.3, 0.02, -0.82], f: 36 }, modo: "suave", hasta: fin },
  ];
};

const Escena: React.FC<{ t: number; T: T; set: string }> = ({ t, T }) => {
  const tex = usarTexturas();
  return <Cafe t={t} T={T} tex={tex} />;
};

const S = "herencia/";
const efectos = (T: T) => {
  const ts = T.w("boli", "suena") - 0.15;
  const fin = T.s("sigue") + 1.2;
  const timbres: number[] = [];
  for (let a = ts; a < fin; a += 2.6) timbres.push(a);
  return (
    <>
      <Son f={`${S}tension.mp3`} vol={0.42} dur={ts} />
      <Son f="cafe/moneda.wav" en={0.62} vol={0.55} dur={3.2} />
      <Son f="cafe/persiana.wav" en={T.w("hook", "noche") - 0.2} vol={0.3} dur={1.6} />
      <Son f="cafe/cafetera.wav" en={T.s("anos") + 0.2} vol={0.22} dur={T.s("caja") - T.s("anos")} />
      <Son f="cafe/caja.wav" en={T.w("caja", "llena") - 0.25} vol={0.5} dur={1.2} />
      <Son f={`${S}fajo.wav`} en={T.w("caja", "cuenta")} vol={0.35} dur={0.8} />
      <Son f={`${S}fajo.wav`} en={T.w("caja", "billete") - 0.2} vol={0.3} dur={0.8} />
      <Son f={`${S}desliza.wav`} en={T.s("cuaderno") + 0.1} vol={0.35} dur={0.8} />
      <Son f={`${S}golpe.wav`} en={T.w("contrato", "deja") + 0.32} vol={0.45} dur={2} />
      <Son f="cafe/moneda.wav" en={T.w("contrato", "euro") + 0.35} vol={0.4} dur={3} />
      <Son f="cafe/vaiven.wav" en={T.s("cocinero") + 0.05} vol={0.3} dur={1} />
      <Son f="cafe/vaiven.wav" en={T.s("leo") - 0.2} vol={0.5} dur={1} />
      {timbres.map((a) => <Son key={a} f="cafe/telefono-abajo.wav" en={a} vol={0.7} dur={1.35} />)}
      <Son f={`${S}latido.wav`} en={T.s("blanca")} vol={0.35} dur={T.s("sigue") - T.s("blanca")} />
      <Son f="extra/bombo.wav" en={opcionEn(T, "eliges", "a") - 0.1} vol={0.3} />
      <Son f="extra/bombo.wav" en={opcionEn(T, "eliges", "b") - 0.1} vol={0.3} />
    </>
  );
};
const capas = (T: T) => ({
  elige: { escena: "eliges", hasta: "sigue", A: ["Firmas ya", "Lo de abajo, tuyo"] as [string, string], B: ["Bajas al sótano", "Se la vende a otro"] as [string, string] },
  oscuro: [[T.s("cuaderno"), T.s("cafetera")]] as [number, number][],
  pie: "Parte 1 · Historia inventada",
  pieDesde: T.s("eliges"),
});

export const W0105: React.FC<PropsReel> = (p) => <Reel {...p} extra={EXTRA_W0105} planos={planosDe} Escena={Escena} efectos={efectos} capas={capas} />;
