// W52-04 · «Año 2000, 10.000 $: ¿oro o acciones?» · REHECHO el 26 dic 2026 como elección desde el segundo 0.
// Casilla «protección y gestión patrimonial» de la lista de Alain. Narra Alain (voz clonada, su modelo eleven_v4, sin acelerar).
// Estilo gráfica (papel milimetrado, líneas que se dibujan) con Alain abajo a la derecha.
// Cifras reales, con fecha y fuente (cálculo: 10.000 / precio inicial × precio final):
//   Oro: 288,75 $/oz el 19 ene 2000 (fijación de Londres, LBMA vía SD Bullion) → ≈3.636 $ el 25 dic 2026 (Macrotrends) → ≈125.900 $.
//   S&P 500, solo precio: 1.469,25 el 31 dic 1999 → 7.431 el 24 dic 2026 (TheStreet) → ≈50.600 $ (sin dividendos; con
//   dividendos sube más: ≈8 % anual 2000–2025 frente a ≈11 % del oro, MeltValue).
//   1980: 850 $/oz el 21 ene 1980 (LBMA; USGS); el récord aguantó casi 28 años (BullionVault). 2026: récord 5.379 $ el
//   29 ene 2026 → 3.636 $ (−32 %, Macrotrends). Las curvas intermedias son aproximadas (solo trazo); las cifras en
//   pantalla son las de arriba. Lo pasado no garantiza nada.
import React from "react";
import { interpolate } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { clamp, en, entrada, F, useSeg } from "../estilos";
import { Alain, type PoseAlain } from "../estilos/alain";
import { FG, GRAF, LineaViva, RejillaMilimetrada, type Punto } from "../estilos/grafica";

export const EXTRA_W5204: Record<string, number> = { hook: 0.2, oro: 0.5, giro: 0.5, cierre: 1.6 };

const ORO = "#FBBF24";
const ACC = "#7C9BFF";
const ROJO = "#F87171";

const limpia = (s: string) => s.replace(/[¡¿«»…!?:;.,\[\]]/g, "").toLowerCase();
const usaPalabra = (voz: Voz, inicios: Inicios) => (id: string, pre: string, def = 0) => {
  const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => limpia(x.t).startsWith(pre.toLowerCase()));
  return en(inicios, id, p?.inicio ?? def);
};

// gráfica: x de 110 a 980, y de 470 (arriba) a 930 (abajo)
const X0 = 110, X1 = 980, YT = 470, YB = 930;
const pts = (serie: [number, number][], a0: number, a1: number, vmax: number): Punto[] =>
  serie.map(([anio, v]) => ({ x: X0 + ((anio - a0) / (a1 - a0)) * (X1 - X0), y: YB - (v / vmax) * (YB - YT) }));
// valor de 10.000 $ (miles), curvas aproximadas; extremos exactos
const ORO_2000: [number, number][] = [[2000, 10], [2005, 17.8], [2008, 30], [2011, 54], [2015, 37], [2019, 53], [2020, 65], [2023, 71], [2024, 91], [2025.9, 150], [2026.08, 186], [2026.98, 126]];
const ACC_2000: [number, number][] = [[2000, 10], [2002.8, 6], [2007.8, 10.5], [2009.2, 4.6], [2013, 12.6], [2019, 22], [2021.9, 32.4], [2022.8, 24], [2024.9, 40], [2025.9, 46.6], [2026.98, 50.6]];
const ORO_1980: [number, number][] = [[1980.05, 10], [1982.5, 3.5], [1987.9, 5.7], [1993, 4.1], [1999.6, 3], [2002, 3.8], [2005, 6], [2007, 9.4], [2008.05, 10.6]];

const Boton: React.FC<{ x: number; y: number; txt: string; color: string; k: number; brilla?: number }> = ({ x, y, txt, color, k, brilla = 0 }) =>
  k <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: 400, height: 130, borderRadius: 30, background: "#111827", border: `7px solid ${color}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.anton, fontSize: 84, color, scale: String(Math.min(1, k) + 0.06 * brilla), boxShadow: `0 0 ${20 + 40 * brilla}px ${color}88` }}>{txt}</div>
  );

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = usaPalabra(voz, inicios);
  const ini = (id: string) => inicios[id].escena / 30;

  const tDiez = w("hook", "diez", 2.3);
  const tOro = w("hook", "oro", 3.7);
  const tAcc = w("hook", "acciones", 4.5);
  const tProm = ini("promesa");
  const tBucle = ini("bucle");
  const tMalas = w("bucle", "malas", 2.4);
  const tOroE = ini("oro");
  const tCiento = w("oro", "ciento", 1.3);
  const tCinc = w("oro", "cincuenta", 6.0);
  const tSin = w("oro", "sin", 7.0);
  const tB2 = ini("bucle2");
  const tMira = w("bucle2", "mira", 2.1);
  const tGiro = ini("giro");
  const tOchenta = w("giro", "ochenta", 1.8);
  const tVeinti = w("giro", "veintiocho", 3.0);
  const tEste = w("giro", "este", 5.8);
  const tTercio = w("giro", "tercio", 7.2);
  const tCierre = ini("cierre");
  const tReparte = w("cierre", "reparte", 2.5);
  const tTu = w("cierre", "tú", 3.5);

  // fases
  const fase2000 = t >= tProm && t < tB2 + 0.4;
  const fase1980 = t >= tB2 + 0.4 && t < tCierre;
  const progreso = interpolate(t, [tProm + 0.2, tBucle + 1.2, tCiento - 0.2, tCiento + 1.6], [0, 0.45, 0.45, 1], clamp);
  const prog1980 = interpolate(t, [tOchenta - 0.2, tVeinti + 1.2], [0, 1], clamp);
  const anio = Math.round(interpolate(progreso, [0, 1], [2000, 2026]));
  const sinDiv = entrada(t, tSin - 0.1, 0.3);

  // Alain
  let pose: PoseAlain = "piensa";
  if (t >= tProm) pose = "senala";
  if (t >= tBucle) pose = "habla";
  if (t >= tMalas) pose = "encoge";
  if (t >= tOroE) pose = "habla";
  if (t >= tCiento + 0.8) pose = "sorpresa";
  if (t >= tB2) pose = "piensa";
  if (t >= tGiro) pose = "habla";
  if (t >= tTercio) pose = "panico";
  if (t >= tCierre) pose = "habla";
  if (t >= tTu) pose = "presenta";
  const escena = voz.escenas.find((e) => t >= ini(e.id) && t < ini(e.id) + inicios[e.id].dur / 30);
  const palabrasAbs = escena ? escena.palabras.map((p) => ({ ...p, inicio: p.inicio + inicios[escena.id].voz / 30, fin: p.fin + inicios[escena.id].voz / 30 })) : [];

  const sac = [tOro, tMalas, tCiento + 1.6, tTercio].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 8 * sac;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <RejillaMilimetrada desplaza={t * 12} />
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px 0` }}>
        {/* ===== Gancho: la elección ===== */}
        {t < tProm + 0.4 ? (
          <div style={{ position: "absolute", inset: 0, opacity: interpolate(t, [tProm, tProm + 0.4], [1, 0], clamp) }}>
            <div style={{ position: "absolute", left: 90, right: 120, top: 250, textAlign: "center", fontFamily: FG.mono, fontWeight: 800, fontSize: 64, color: "#E5E7EB" }}>ENERO 2000</div>
            <div style={{ position: "absolute", left: 90, right: 120, top: 330, textAlign: "center", fontFamily: FG.mono, fontWeight: 800, fontSize: 150, color: "#fff", textShadow: "0 0 30px #ffffff44", scale: String(1 + 0.12 * (t >= tDiez ? Math.exp(-(t - tDiez) * 6) : 0)) }}>10.000 $</div>
            <Boton x={90} y={600} txt="ORO" color={ORO} k={entrada(t, -0.2, 0.3)} brilla={t >= tOro ? Math.exp(-(t - tOro) * 4) : 0} />
            <Boton x={560} y={600} txt="ACCIONES" color={ACC} k={entrada(t, -0.1, 0.3)} brilla={t >= tAcc ? Math.exp(-(t - tAcc) * 4) : 0} />
            <div style={{ position: "absolute", left: 470, top: 625, width: 120, textAlign: "center", fontFamily: F.anton, fontSize: 80, color: "#fff", rotate: `${Math.sin(t * 6) * 8}deg` }}>?</div>
          </div>
        ) : null}

        {/* ===== 2000 → 2026 ===== */}
        {fase2000 ? (
          <div style={{ position: "absolute", inset: 0, opacity: Math.min(entrada(t, tProm, 0.3), interpolate(t, [tB2, tB2 + 0.4], [1, 0], clamp)) }}>
            <div style={{ position: "absolute", left: 90, right: 120, top: 240, display: "flex", justifyContent: "space-between", alignItems: "baseline", fontFamily: FG.mono, fontWeight: 800 }}>
              <span style={{ fontSize: 46, color: GRAF.etiqueta }}>10.000 $ en</span>
              <span style={{ fontSize: 110, color: "#fff" }}>{anio}</span>
            </div>
            <LineaViva puntos={pts(ORO_2000, 2000, 2027, 190)} progreso={progreso} color={ORO} grosor={12} relleno />
            <LineaViva puntos={pts(ACC_2000, 2000, 2027, 190)} progreso={progreso} color={ACC} grosor={12} relleno />
            <div style={{ position: "absolute", left: X0, top: YB + 10, fontFamily: FG.mono, fontSize: 28, color: GRAF.etiqueta }}>2000</div>
            <div style={{ position: "absolute", left: X1 - 90, top: YB + 10, fontFamily: FG.mono, fontSize: 28, color: GRAF.etiqueta }}>2026</div>
            {t >= tBucle && t < tOroE ? (
              <div style={{ position: "absolute", left: 140, top: 360, fontFamily: F.anton, fontSize: 70, color: ACC, rotate: "-3deg", scale: String(entrada(t, tBucle + 0.2, 0.25)) }}>¿ELEGISTE ACCIONES? 😬</div>
            ) : null}
            {t >= tCiento - 0.1 ? (
              <div style={{ position: "absolute", left: 90, top: 990, scale: String(entrada(t, tCiento - 0.1, 0.3)), transformOrigin: "0 50%" }}>
                <div style={{ fontFamily: FG.mono, fontWeight: 800, fontSize: 30, color: ORO }}>ORO HOY</div>
                <div style={{ fontFamily: FG.mono, fontWeight: 800, fontSize: 76, color: ORO }}>≈125.900 $</div>
              </div>
            ) : null}
            {t >= tCinc - 0.1 ? (
              <div style={{ position: "absolute", left: 90, top: 1130, scale: String(entrada(t, tCinc - 0.1, 0.3)), transformOrigin: "0 50%" }}>
                <div style={{ fontFamily: FG.mono, fontWeight: 800, fontSize: 30, color: ACC }}>ACCIONES (S&P 500) HOY</div>
                <div style={{ fontFamily: FG.mono, fontWeight: 800, fontSize: 76, color: ACC }}>≈50.600 $</div>
                <div style={{ fontFamily: FG.mono, fontWeight: 500, fontSize: 26, color: "#E5E7EB", opacity: sinDiv }}>solo precio, sin dividendos (con ellos, más)</div>
              </div>
            ) : null}
            <div style={{ position: "absolute", left: 90, width: 540, top: 1265, fontFamily: FG.mono, fontSize: 21, color: GRAF.etiqueta, lineHeight: 1.3, opacity: entrada(t, tCiento, 0.3) }}>
              Oro 288,75 $/oz (19 ene 2000, LBMA) → 3.636 $ (25 dic 2026, Macrotrends) · S&P 500 1.469 → 7.431 (24 dic 2026) · curvas aproximadas · lo pasado no garantiza nada
            </div>
          </div>
        ) : null}

        {/* ===== bucle 2 ===== */}
        {t >= tB2 && t < tGiro + 0.3 ? (
          <div style={{ position: "absolute", left: 90, right: 120, top: 560, textAlign: "center", fontFamily: F.anton, fontSize: 110, color: ORO, opacity: Math.min(entrada(t, tB2 + 0.1, 0.25), interpolate(t, [tGiro, tGiro + 0.3], [1, 0], clamp)), textShadow: "0 0 40px #FBBF2466" }}>
            ¿ORO SIEMPRE?
            <div style={{ fontFamily: FG.mono, fontSize: 60, color: "#E5E7EB", opacity: entrada(t, tMira, 0.25) }}>⏪ 1980</div>
          </div>
        ) : null}

        {/* ===== 1980 → 2008 y 2026 ===== */}
        {fase1980 && t >= tGiro ? (
          <div style={{ position: "absolute", inset: 0, opacity: entrada(t, tGiro, 0.3) }}>
            <div style={{ position: "absolute", left: 90, right: 120, top: 240, fontFamily: FG.mono, fontWeight: 800, fontSize: 46, color: ORO }}>ORO COMPRADO EN ENERO DE 1980</div>
            <div style={{ position: "absolute", left: 90, right: 120, top: 300, fontFamily: FG.mono, fontWeight: 800, fontSize: 40, color: GRAF.etiqueta }}>850 $/oz · 21 ene 1980</div>
            {/* línea del precio de compra */}
            <div style={{ position: "absolute", left: X0, width: X1 - X0, top: pts([[1980, 10]], 1980, 2009, 12)[0].y, borderTop: "4px dashed #FDE68A88" }} />
            <LineaViva puntos={pts(ORO_1980, 1980, 2009, 12)} progreso={prog1980} color={ORO} grosor={12} relleno />
            <div style={{ position: "absolute", left: X0, top: YB + 10, fontFamily: FG.mono, fontSize: 28, color: GRAF.etiqueta }}>1980</div>
            <div style={{ position: "absolute", left: X1 - 90, top: YB + 10, fontFamily: FG.mono, fontSize: 28, color: GRAF.etiqueta }}>2008</div>
            {t >= tVeinti - 0.1 ? (
              <div style={{ position: "absolute", left: 300, top: 640, fontFamily: F.anton, fontSize: 120, color: "#fff", scale: String(entrada(t, tVeinti - 0.1, 0.3)), textShadow: "0 6px 0 #000" }}>CASI 28 AÑOS</div>
            ) : null}
            {t >= tEste - 0.1 ? (
              <div style={{ position: "absolute", left: 90, width: 540, top: 1000, background: "#111827", border: `6px solid ${ROJO}`, borderRadius: 26, padding: "14px 26px", scale: String(entrada(t, tEste - 0.1, 0.3)), transformOrigin: "0 50%" }}>
                <div style={{ fontFamily: FG.mono, fontWeight: 800, fontSize: 27, color: "#E5E7EB", lineHeight: 1.25 }}>Y EN 2026:<br />5.379 $ (29 ene) → 3.636 $</div>
                <div style={{ fontFamily: F.anton, fontSize: 96, color: ROJO, scale: String(1 + 0.15 * (t >= tTercio ? Math.exp(-(t - tTercio) * 6) : 0)), transformOrigin: "0 50%" }}>−32 %</div>
              </div>
            ) : null}
            <div style={{ position: "absolute", left: 90, width: 540, top: 1290, fontFamily: FG.mono, fontSize: 21, color: GRAF.etiqueta, lineHeight: 1.3 }}>LBMA · USGS · BullionVault · Macrotrends · curva aproximada · lo pasado no garantiza nada</div>
          </div>
        ) : null}

        {/* ===== Cierre ===== */}
        {t >= tCierre ? (
          <div style={{ position: "absolute", inset: 0, opacity: entrada(t, tCierre, 0.3) }}>
            <div style={{ position: "absolute", left: 90, right: 120, top: 260, textAlign: "center", fontFamily: F.anton, fontSize: 96, color: "#fff", lineHeight: 1.05 }}>NINGUNO GANA<br />SIEMPRE</div>
            {/* reparte: dos montones */}
            {[{ c: ORO, x: 180, txt: "ORO" }, { c: ACC, x: 470, txt: "ACCIONES" }].map((m, i) => {
              const k = entrada(t, tReparte - 0.2 + i * 0.25, 0.3);
              return (
                <div key={m.txt} style={{ position: "absolute", left: m.x, top: 560, width: 260, textAlign: "center", opacity: Math.min(1, k), translate: `0 ${(1 - Math.min(1, k)) * 60}px` }}>
                  {Array.from({ length: 4 }, (_, j) => (
                    <div key={j} style={{ width: 200, height: 44, margin: "0 auto 6px", borderRadius: 10, background: m.c, border: "4px solid #0B1026" }} />
                  ))}
                  <div style={{ fontFamily: FG.mono, fontWeight: 800, fontSize: 34, color: m.c }}>{m.txt}</div>
                </div>
              );
            })}
            <div style={{ position: "absolute", left: 90, top: 910, background: "#FDE68A", color: "#0B1026", fontFamily: F.anton, fontSize: 70, padding: "6px 30px", borderRadius: 999, scale: String(entrada(t, tTu - 0.1, 0.3)), transformOrigin: "0 50%" }}>¿TÚ QUÉ ELEGISTE? 👇</div>
            <div style={{ position: "absolute", left: 90, width: 540, top: 1040, background: "rgba(17,24,39,0.85)", color: "#fff", fontFamily: F.roboto, fontWeight: 500, fontSize: 27, lineHeight: 1.3, padding: "8px 16px", borderRadius: 10 }}>
              <b style={{ color: "#FDE68A" }}>Lo pasado no garantiza nada.</b> Esto no es una recomendación de inversión. Contenido informativo, no es asesoramiento financiero.
            </div>
          </div>
        ) : null}
      </div>

      <Alain pose={pose} palabras={pose === "habla" ? palabrasAbs : undefined} alto={470} x={650} bottom={500} entrada={false} />

      {/* efectos */}
      <Sfx s="impacto" volumen={0.4} en={0.05} />
      <Sfx s="pop" volumen={0.4} en={tOro} />
      <Sfx s="pop" volumen={0.4} en={tAcc} />
      <Sfx s="swoosh" volumen={0.3} en={tProm} />
      <Sfx s="impacto" volumen={0.45} en={tMalas} />
      <Sfx s="riser" volumen={0.3} en={tCiento - 1.2} />
      <Sfx s="ding" volumen={0.45} en={tCiento + 0.2} />
      <Chispas en={tCiento + 0.2} x={300} y={1040} color={ORO} n={16} />
      <Sfx s="pop" volumen={0.4} en={tCinc} />
      <Sfx s="whoosh" volumen={0.35} en={tB2 + 0.1} />
      <Sfx s="swoosh" volumen={0.3} en={tMira} />
      <Sfx s="ding" volumen={0.35} en={tVeinti} />
      <Sfx s="impacto" volumen={0.5} en={tTercio} />
      <Sfx s="pop" volumen={0.35} en={tReparte} />
      <Sfx s="click" volumen={0.4} en={tTu} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "promesa", "bucle", "oro", "bucle2", "giro", "cierre"].map((id) => ({ id, render: () => null }));

export const W5204: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje videoId={videoId} voz={voz} escenas={ESCENAS} extra={EXTRA_W5204} pista="piano-strings-light.mp3" subtitulos="caja" subY={430} fondoFijo={({ inicios }) => <Escenario inicios={inicios} voz={voz} />} />
  ) : null;
