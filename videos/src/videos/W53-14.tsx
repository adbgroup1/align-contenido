// W53-14 · ACTUALIDAD · «Mil dólares, la misma acción: uno vendió al doblar, el otro aguantó» (H96 + H100).
// Estilo gráfica (papel milimetrado, línea viva) con dos contadores en pantalla partida arriba (Leo vendió / Sara aguantó).
// UNA metáfora: la línea del precio es una atracción y los dos amigos van montados en su punta; Leo se baja en agosto
// (al doblar) y se queda en su andén; Sara sigue montada y sale disparada con el salto del 19 de agosto.
// PROGRESO: tres contadores (Leo, Sara y, en el giro, Nico, que compró en el máximo de 2021).
// Cifras (comprobadas por Producción el 28 dic): cierre 2025 29,49 $; 18 ago 2026 62,96 $ (×2,135); 19 ago 154,48 $
// (+145 % al cierre; +177 % fue el máximo dentro del día) [CBS / Axios / AP, 19 ago 2026]; 24 dic 250,86 $ (+751 % en el año,
// la mayor subida del S&P 500 en 2026) [Yahoo Finance; 247wallst, 25 dic]; máximo de cierre 484,47 $ (9 ago 2021) → 518 $.
// La gráfica une solo esos puntos reales (simplificada). Sin logotipos ni nada de la empresa: solo su nombre en texto.
import React from "react";
import { interpolate } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, Personaje, PropsVoz, Sfx, Voz } from "../kit";
import { clamp, en, entrada, F, useSeg } from "../estilos";
import { FG, GRAF, LineaViva, puntoEn, RejillaMilimetrada, type Punto } from "../estilos/grafica";

export const EXTRA_W5314: Record<string, number> = { hook: 0, promesa: 0, eleccion: 0.15, bucle: 0.1, wow: 0.25, giro: 0.4, cierre: 0.6 };

const ORO = "#F5C542";
const TEAL = "#2DD4BF";
const ROJO = "#F87171";
const BLANCO = "#F8FAFC";

// Precios reales (cierres) y su valor por cada 1.000 $ del 1 de enero.
const P0 = 29.49;
const P_AGO18 = 62.96;
const P_AGO19 = 154.48;
const P_DIC24 = 250.86;
const v = (p: number) => (1000 * p) / P0; // 2.135 · 5.238 · 8.507
const miles = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

// Ejes de la gráfica (pantalla): enero x=150 → 24 dic x=930; precio 0 → y=1230, 260 $ → y=560.
const X0 = 150;
const X1 = 930;
const xDia = (dia: number) => X0 + ((X1 - X0) * dia) / 357; // día del año (24 dic = 357)
const yP = (p: number) => 1230 - (670 * p) / 260;
const A = { x: xDia(0), y: yP(P0) };
const B = { x: xDia(229), y: yP(P_AGO18) }; // 18 ago
const C = { x: xDia(230), y: yP(P_AGO19) }; // 19 ago
const D = { x: xDia(357), y: yP(P_DIC24) };
const TRAMO1: Punto[] = [A, B];
const TRAMO2: Punto[] = [B, C, D];
// Al alejar la cámara (escala Z, centrada en la esquina enero-2026 derecha-abajo), 2021–2025 a la izquierda.
const Z = 0.45;
const yZ = (p: number) => 1230 - (Z * 670 * p) / 260;
const XZ = X1 - (X1 - X0) * Z; // dónde empieza 2026 ya alejado
// Cierres aproximados: ene 2021 ~100 $, máximo 9 ago 2021 484,47 $, fin 2022 ~180 $, fin 2023 ~99 $, fin 2024 ~42 $, fin 2025 29,49 $.
const MONTE: [number, number][] = [[110, yZ(100)], [300, yZ(484.47)], [380, yZ(180)], [450, yZ(99)], [520, yZ(42)], [XZ, yZ(P0)]];
const PICO = { x: 300, y: yZ(484.47) };

const limpia = (s: string) => s.replace(/[¡¿«»…!?:;.,\[\]]/g, "").toLowerCase();
const usaPalabra = (voz: Voz, inicios: Inicios) => (id: string, pre: string, def = 0, n = 0) => {
  const ps = voz.escenas.find((e) => e.id === id)?.palabras.filter((x) => limpia(x.t).startsWith(pre.toLowerCase())) ?? [];
  return en(inicios, id, ps[n]?.inicio ?? def);
};

const Boton: React.FC<{ x: number; y: number; w: number; txt: string; color: string; k: number; brilla: number; pulsado?: boolean }> = ({ x, y, w, txt, color, k, brilla, pulsado }) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: w, padding: "12px 0", borderRadius: 26, background: pulsado ? color : "#0F172A", border: `6px solid ${color}`, textAlign: "center", scale: String(Math.min(1, k) * (pulsado ? 0.94 : 1) + 0.07 * brilla), opacity: Math.min(1, k), boxShadow: `0 0 ${16 + 40 * brilla}px ${color}88`, fontFamily: F.anton, fontSize: 64, color: pulsado ? "#0F172A" : BLANCO }}>{txt}</div>
  );

/** Hoja de calendario que se arranca. */
const Calendario: React.FC<{ x: number; y: number; t: number; arranca: number; k: number }> = ({ x, y, t, arranca, k }) => {
  const a = interpolate(t, [arranca, arranca + 0.5], [0, 1], { ...clamp, easing: (z) => z * z });
  const hoja = (dia: string, pregunta: boolean) => (
    <div style={{ position: "absolute", inset: 0, borderRadius: 18, background: BLANCO, overflow: "hidden", boxShadow: "0 16px 40px rgba(0,0,0,0.5)" }}>
      <div style={{ height: 62, background: ROJO, color: BLANCO, fontFamily: F.anton, fontSize: 44, textAlign: "center", lineHeight: "62px" }}>AGOSTO</div>
      <div style={{ fontFamily: F.anton, fontSize: 150, lineHeight: "190px", textAlign: "center", color: "#0F172A" }}>{dia}</div>
      {pregunta ? <div style={{ position: "absolute", right: 14, top: 70, fontFamily: F.anton, fontSize: 96, color: ROJO, rotate: `${Math.sin(t * 6) * 10}deg` }}>?</div> : null}
    </div>
  );
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 250, height: 270, scale: String(k), opacity: Math.min(1, k) }}>
      {hoja("19", true)}
      {a < 1 ? (
        <div style={{ position: "absolute", inset: 0, translate: `${a * 260}px ${a * a * 500}px`, rotate: `${a * 50}deg`, opacity: 1 - a * 0.6 }}>{hoja("18", false)}</div>
      ) : null}
    </div>
  );
};

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = usaPalabra(voz, inicios);
  const ini = (id: string) => inicios[id].escena / 30;

  const tDos = w("hook", "hoy", 2.5);
  const tOcho = w("hook", "cuatro", 4.4);
  const tProm = ini("promesa");
  const tDecision = w("promesa", "clic", 1.0);
  const tEle = ini("eleccion");
  const tDoblado = w("eleccion", "doblado", 1.0);
  const tVendio = w("eleccion", "vende", 1.8);
  const tTu = w("eleccion", "tú", 2.6);
  const tBucle = ini("bucle");
  const tWow = ini("wow");
  const tDia = w("wow", "día", 2.0);
  const tModerna = w("wow", "moderna", 2.8);
  const tAnio = w("wow", "año", 4.3);
  const tGiro = ini("giro");
  const tMaximo = w("giro", "alto", 2.5);
  const tMitad = w("giro", "mitad", 4.0);
  const tCierre = ini("cierre");

  // --- línea: tramo 1 (ene → 18 ago) en la elección; tramo 2 (salto + hasta dic) en el wow
  const p1 = interpolate(t, [tEle + 0.1, tDoblado + 0.5], [0, 1], { ...clamp, easing: (z) => 1 - (1 - z) ** 2 });
  const pSalto = interpolate(t, [tWow + 0.15, tWow + 0.75], [0, 1], { ...clamp, easing: (z) => z * z });
  const pResto = interpolate(t, [tDia + 0.2, tAnio], [0, 1], clamp);
  // progreso sobre TRAMO2 (longitudes: B→C vertical, C→D)
  const lBC = Math.hypot(C.x - B.x, C.y - B.y);
  const lCD = Math.hypot(D.x - C.x, D.y - C.y);
  const p2 = (pSalto * lBC + pResto * lCD) / (lBC + lCD);
  const punta = t < tWow ? puntoEn(TRAMO1, p1) : puntoEn(TRAMO2, p2);
  const precio = t < tWow ? P0 + (P_AGO18 - P0) * p1 : pResto <= 0 ? P_AGO18 + (P_AGO19 - P_AGO18) * pSalto : P_AGO19 + (P_DIC24 - P_AGO19) * pResto;

  // --- contadores
  const enHook = t < tProm;
  let vLeo: number;
  let vSara: number;
  if (enHook) {
    vLeo = interpolate(t, [0.3, tDos + 0.3], [1000, v(P_AGO18)], clamp);
    vSara = interpolate(t, [0.3, tDos + 0.3, tOcho - 0.2, tOcho + 0.5], [1000, v(P_AGO18), v(P_AGO18), v(P_DIC24)], clamp);
  } else if (t < tEle + 0.1) {
    vLeo = 1000;
    vSara = 1000;
  } else {
    const vv = v(precio);
    vSara = vv;
    vLeo = t >= tVendio ? v(P_AGO18) : vv;
  }
  const leoVendido = !enHook && t >= tVendio;
  const golpe = (g: number) => (t >= g ? Math.exp(-(t - g) * 5) : 0);

  // --- personajes montados en la punta
  const enGrafica = t >= tEle;
  const bajada = interpolate(t, [tVendio, tVendio + 0.55], [0, 1], clamp);
  const leoPos = !leoVendido ? { x: punta.x - 70, y: punta.y } : { x: interpolate(bajada, [0, 1], [B.x - 70, B.x - 140]), y: B.y + 4 - Math.sin(bajada * Math.PI) * 70 };
  const saraPos = { x: punta.x + 30, y: punta.y };

  const sac = [tDos, tOcho, tWow + 0.75, tMitad].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 9) : 0), 0);
  const dx = Math.sin(t * 90) * 6 * sac;
  const enCierre = t >= tCierre;

  // Nico (el giro)
  const vNico = interpolate(t, [tMaximo, tMitad], [1000, (1000 * P_DIC24) / 484.47], clamp);
  // SORPRESA: la cámara se aleja y aparece el pico de 2021 (todo el subidón de Sara se queda pequeño)
  const zoom = interpolate(t, [tGiro + 0.05, tGiro + 0.75], [1, Z], { ...clamp, easing: (z) => 1 - (1 - z) ** 3 });
  const pMonte = interpolate(t, [tGiro + 0.4, tMaximo + 0.2], [0, 1], clamp);
  const kPico = entrada(t, tMaximo - 0.1, 0.35);
  // Leo y su banderín «¡DOBLÉ!»: lo celebra en su andén y se le cae con el salto del 19
  const caida = interpolate(t, [tWow + 0.75, tWow + 1.6], [0, 1], { ...clamp, easing: (z) => z * z });

  const Contador: React.FC<{ x: number; nombre: string; sub: string; valor: number; color: string; activo: boolean; candado?: boolean; g: number }> = ({ x, nombre, sub, valor, color, activo, candado, g }) => (
    <div style={{ position: "absolute", left: x, width: 430, top: 236, textAlign: "center" }}>
      <div style={{ fontFamily: F.anton, fontSize: 46, color }}>{candado ? "🔒 " : ""}{nombre}</div>
      <div style={{ fontFamily: F.roboto, fontWeight: 900, fontSize: 24, letterSpacing: 2, color: "#CBD5E1", height: 30 }}>{sub}</div>
      <div style={{ fontFamily: FG.mono, fontWeight: 800, fontSize: activo ? 88 : 76, lineHeight: 1.1, color: activo ? color : "#94A3B8", textShadow: activo ? `0 0 26px ${color}66` : "none", scale: String(1 + 0.15 * g) }}>
        {miles(valor)} $
      </div>
    </div>
  );

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <RejillaMilimetrada desplaza={t * 6} />
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px 0` }}>
        {/* ===== contadores arriba (pantalla partida) ===== */}
        {!enCierre ? (
          <>
            <div style={{ position: "absolute", left: 535, top: 236, width: 6, height: 190, background: "#334155" }} />
            <Contador x={90} nombre="LEO" sub={leoVendido ? "VENDIÓ EN AGOSTO" : "1.000 $ EN ENERO"} valor={vLeo} color={ORO} activo={!leoVendido || enHook} candado={leoVendido} g={golpe(tDos) + golpe(tVendio)} />
            <Contador x={555} nombre="SARA" sub={t >= tVendio && !enHook ? "AGUANTÓ" : "1.000 $ EN ENERO"} valor={vSara} color={TEAL} activo g={golpe(tOcho) + golpe(tWow + 0.75)} />
          </>
        ) : null}

        {/* ===== gancho: título grande ===== */}
        {t < tProm + 0.4 ? (
          <div style={{ position: "absolute", left: 90, right: 120, top: 560, textAlign: "center", opacity: interpolate(t, [tProm, tProm + 0.35], [1, 0], clamp) }}>
            <div style={{ fontFamily: F.anton, fontSize: 96, lineHeight: 1, color: BLANCO }}>ENERO → HOY</div>
            <div style={{ fontFamily: F.anton, fontSize: 56, lineHeight: 1.2, color: "#FDE68A", marginTop: 10 }}>MISMO DÍA · MISMO PRECIO</div>
            <div style={{ display: "flex", justifyContent: "center", gap: 60, marginTop: 40 }}>
              <span style={{ fontFamily: FG.mono, fontWeight: 800, fontSize: 80, color: ORO, opacity: entrada(t, tDos, 0.2), scale: String(1 + 0.2 * golpe(tDos)) }}>×2,1</span>
              <span style={{ fontFamily: FG.mono, fontWeight: 800, fontSize: 80, color: TEAL, opacity: entrada(t, tOcho, 0.2), scale: String(1 + 0.25 * golpe(tOcho)) }}>×8,5</span>
            </div>
          </div>
        ) : null}

        {/* ===== gancho y promesa: los dos amigos con su billete ===== */}
        {t < tEle + 0.3 ? (
          <div style={{ position: "absolute", inset: 0, opacity: interpolate(t, [tEle, tEle + 0.3], [1, 0], clamp) }}>
            {[{ x: 300, c: ORO, s: 1, g: tDos, acc: null as null | "lazo" }, { x: 780, c: TEAL, s: 3, g: tOcho, acc: "lazo" as const }].map((p) => (
              <React.Fragment key={p.x}>
                <Personaje x={p.x} y={1240} escala={1.05} color={p.c} expresion={enHook && t >= p.g ? "sorpresa" : "neutral"} pose={enHook && t >= p.g ? "brazos-arriba" : "quieto"} mirar={p.x < 540 ? "der" : "izq"} accesorio={p.acc} colorAccesorio={ORO} semilla={p.s} salto={p.g} />
                <div style={{ position: "absolute", left: p.x - 95, top: 880 - 12 * Math.sin(t * 3 + p.s), width: 190, padding: "10px 0", borderRadius: 12, background: "#166534", border: "5px solid #4ADE80", textAlign: "center", fontFamily: FG.mono, fontWeight: 800, fontSize: 38, color: "#DCFCE7", rotate: `${p.x < 540 ? -6 : 6}deg` }}>1.000 $</div>
              </React.Fragment>
            ))}
            {t >= tProm ? <div style={{ position: "absolute", left: 537, top: 860, width: 6, height: interpolate(t, [tProm, tProm + 0.4], [0, 400], clamp), background: "#FDE68A", boxShadow: "0 0 20px #FDE68A" }} /> : null}
          </div>
        ) : null}

        {/* ===== promesa: una decisión ===== */}
        {t >= tProm && t < tEle + 0.3 ? (
          <div style={{ position: "absolute", left: 90, right: 120, top: 640, textAlign: "center", opacity: interpolate(t, [tEle, tEle + 0.3], [1, 0], clamp) }}>
            <div style={{ display: "inline-block", padding: "18px 70px", borderRadius: 34, border: `8px solid ${ORO}`, background: t >= tDecision ? ORO : "#0F172A", fontFamily: F.anton, fontSize: 110, lineHeight: 1, color: t >= tDecision ? "#0F172A" : BLANCO, scale: String(entrada(t, tProm, 0.3) * (t >= tDecision && t < tDecision + 0.2 ? 0.92 : 1)), boxShadow: `0 0 50px ${ORO}88` }}>VENDER</div>
            <div style={{ fontSize: 120, lineHeight: 1, marginTop: -10, marginLeft: 260, translate: `${interpolate(t, [tProm, tDecision], [140, 0], clamp)}px ${interpolate(t, [tProm, tDecision], [160, 0], clamp)}px` }}>👆</div>
          </div>
        ) : null}

        {/* ===== la gráfica ===== */}
        {enGrafica && !enCierre ? (
          <div style={{ position: "absolute", inset: 0, opacity: entrada(t, tEle, 0.3), scale: String(zoom), transformOrigin: `${X1}px 1230px` }}>
            {/* ejes y meses */}
            <div style={{ position: "absolute", left: X0, top: 1232, width: X1 - X0, height: 4, background: "#475569" }} />
            {[["ENE", 0], ["AGO", 229], ["DIC", 357]].map(([m, d]) => (
              <div key={m as string} style={{ position: "absolute", left: xDia(d as number) - 50, width: 100, top: 1244, textAlign: "center", fontFamily: FG.mono, fontWeight: 800, fontSize: 26, color: GRAF.etiqueta }}>{m}</div>
            ))}
            {/* línea ×2 de referencia */}
            <div style={{ position: "absolute", left: X0, width: X1 - X0, top: yP(2 * P0), borderTop: "3px dashed #475569" }} />
            <div style={{ position: "absolute", left: X0 - 6, top: yP(2 * P0) - 40, fontFamily: FG.mono, fontWeight: 800, fontSize: 26, color: GRAF.etiqueta }}>×2</div>
            <LineaViva puntos={TRAMO1} progreso={Math.max(0.001, p1)} color={GRAF.verde} grosor={11} punta={t < tWow} />
            {t >= tWow ? <LineaViva puntos={TRAMO2} progreso={Math.max(0.001, p2)} color={GRAF.verde} grosor={11} /> : null}
            {/* andén de Leo */}
            {leoVendido ? (
              <div style={{ position: "absolute", left: B.x - 250, top: B.y + 6, width: 260, opacity: entrada(t, tVendio, 0.3) }}>
                <div style={{ height: 14, borderRadius: 7, background: ORO }} />
                <div style={{ marginTop: 8, textAlign: "center", fontFamily: F.anton, fontSize: 36, color: ORO }}>VENDIÓ: 2.135 $</div>
              </div>
            ) : null}
            {/* banderín de Leo */}
            {leoVendido ? (
              <div style={{ position: "absolute", left: leoPos.x - 150, top: leoPos.y - 250 + caida * 900, rotate: `${-8 + caida * 200}deg`, opacity: entrada(t, tVendio + 0.2, 0.25) * (1 - caida), padding: "6px 16px", borderRadius: 10, background: ORO, fontFamily: F.anton, fontSize: 40, color: "#0F172A", whiteSpace: "nowrap" }}>¡DOBLÉ! 🎉</div>
            ) : null}
            {leoVendido && t < tWow + 0.75 ? <Chispas en={tVendio + 0.2} x={leoPos.x} y={leoPos.y - 200} color={ORO} n={12} /> : null}
            <Personaje x={leoPos.x} y={leoPos.y} escala={0.75} color={ORO} expresion={t >= tWow + 0.7 ? "sorpresa" : leoVendido ? "feliz" : "neutral"} pose={leoVendido && t < tWow + 0.7 ? "brazos-arriba" : t >= tWow + 0.7 ? "encoge" : "quieto"} mirar="der" semilla={1} />
            <Personaje x={saraPos.x} y={saraPos.y} escala={0.75} color={TEAL} expresion={t >= tWow + 0.5 ? "feliz" : t >= tBucle ? "preocupado" : "neutral"} pose={t >= tWow + 0.5 ? "brazos-arriba" : "quieto"} mirar="der" accesorio="lazo" colorAccesorio={ORO} semilla={3} />
          </div>
        ) : null}

        {/* elección: SÍ / NO */}
        {t >= tDoblado && t < tBucle + 0.2 ? (
          <div style={{ position: "absolute", inset: 0, opacity: interpolate(t, [tBucle, tBucle + 0.2], [1, 0], clamp) }}>
            <div style={{ position: "absolute", left: 90, right: 120, top: 470, textAlign: "center", fontFamily: F.anton, fontSize: 76, color: BLANCO, scale: String(entrada(t, tDoblado, 0.25)) }}>
              YA ES <span style={{ color: GRAF.verde }}>×2</span>: ¿VENDES?
            </div>
            <Boton x={210} y={590} w={300} txt="VENDER" color={ORO} k={entrada(t, tDoblado + 0.2, 0.3)} brilla={Math.max(0, Math.sin(t * 6)) * 0.6} pulsado={t >= tVendio && t < tVendio + 0.25} />
            <Boton x={570} y={590} w={300} txt="AGUANTAR" color={TEAL} k={entrada(t, tDoblado + 0.3, 0.3)} brilla={Math.max(0, Math.sin(t * 6 + Math.PI)) * 0.6} />
            <div style={{ position: "absolute", left: 90, right: 120, top: 740, textAlign: "center", fontFamily: F.anton, fontSize: 50, color: "#FDE68A", opacity: entrada(t, tTu, 0.25) }}>👇 ¿Y TÚ?</div>
          </div>
        ) : null}

        {/* bucle: el calendario */}
        {t >= tBucle - 0.1 && t < tWow + 0.9 ? (
          <div style={{ position: "absolute", inset: 0, opacity: interpolate(t, [tWow + 0.5, tWow + 0.9], [1, 0], clamp) }}>
            <Calendario x={560} y={500} t={t} arranca={tBucle + 0.4} k={entrada(t, tBucle - 0.1, 0.3)} />
            
          </div>
        ) : null}

        {/* wow: el salto */}
        {t >= tWow + 0.6 && t < tGiro ? (
          <div style={{ position: "absolute", inset: 0 }}>
            <div style={{ position: "absolute", left: 150, top: 470, padding: "4px 22px", border: `7px solid ${GRAF.verde}`, borderRadius: 18, fontFamily: F.anton, fontSize: 60, color: GRAF.verde, rotate: "-5deg", scale: String(entrada(t, tWow + 0.6, 0.2)), background: "#04120899" }}>19 AGO: +145 % EN UN DÍA</div>
            {t >= tModerna - 0.1 ? (
              <div style={{ position: "absolute", left: 120, top: 640, width: 520, opacity: entrada(t, tModerna - 0.1, 0.25) }}>
                <div style={{ fontFamily: F.roboto, fontWeight: 900, fontSize: 30, color: "#CBD5E1", marginTop: 6 }}>N.º 1 DEL S&P 500 EN 2026</div>
                <div style={{ fontFamily: FG.mono, fontWeight: 800, fontSize: 64, color: GRAF.verde, marginTop: 4, scale: String(entrada(t, tAnio - 0.2, 0.25)), transformOrigin: "left center" }}>+751 %</div>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* bucle 2: alguien asoma por la izquierda mientras Sara sube (es Nico; se le ve entero en el giro) */}
        {t >= tWow + 1.4 && t < tGiro + 0.1 ? (
          <div style={{ position: "absolute", inset: 0, translate: `${interpolate(t, [tWow + 1.4, tWow + 1.9], [-160, 0], clamp)}px 0` }}>
            <Personaje x={70} y={1225} escala={0.6} color={ROJO} expresion="preocupado" mirar="der" semilla={5} />
            <div style={{ position: "absolute", left: 30, top: 1010, fontFamily: F.anton, fontSize: 64, color: ROJO, rotate: `${Math.sin(t * 6) * 10}deg` }}>?</div>
          </div>
        ) : null}
        {/* giro: la cámara se aleja y aparece el pico de 2021 con Nico arriba */}
        {t >= tGiro && !enCierre ? (
          <div style={{ position: "absolute", inset: 0 }}>
            <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
              <polyline points={MONTE.map(([x, y]) => `${x},${y}`).join(" ")} fill="none" stroke={ROJO} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pMonte} />
              <line x1={PICO.x} y1={PICO.y} x2={X1} y2={PICO.y} stroke={ROJO} strokeWidth={4} strokeDasharray="14 12" opacity={kPico} />
            </svg>
            {[["2021", 200], ["2023", 450], ["2026", (XZ + X1) / 2]].map(([a, x]) => (
              <div key={a as string} style={{ position: "absolute", left: (x as number) - 60, width: 120, top: 1244, textAlign: "center", fontFamily: FG.mono, fontWeight: 800, fontSize: 28, color: GRAF.etiqueta, opacity: zoom < 0.7 ? 1 : 0 }}>{a}</div>
            ))}
            <Personaje x={PICO.x} y={PICO.y - 4 + (1 - kPico) * 60} escala={0.6} color={ROJO} expresion={t >= tMitad - 0.1 ? "triste" : "preocupado"} pose={t >= tMitad - 0.1 ? "encoge" : "quieto"} mirar="der" semilla={5} />
            <div style={{ position: "absolute", left: 560, width: 400, top: 470, textAlign: "center", opacity: kPico, translate: `0 ${(1 - kPico) * 40}px` }}>
              <div style={{ fontFamily: F.anton, fontSize: 46, color: ROJO }}>NICO</div>
              <div style={{ fontFamily: F.roboto, fontWeight: 900, fontSize: 24, color: "#FECACA", letterSpacing: 2 }}>1.000 $ EL 9 AGO 2021</div>
              <div style={{ fontFamily: FG.mono, fontWeight: 800, fontSize: 84, color: ROJO, lineHeight: 1.1, scale: String(1 + 0.15 * golpe(tMitad)) }}>{miles(vNico)} $</div>
              <div style={{ fontFamily: F.anton, fontSize: 50, color: BLANCO, opacity: entrada(t, tMitad - 0.1, 0.25) }}>−48 %</div>
            </div>
          </div>
        ) : null}

        {/* ===== cierre ===== */}
        {enCierre ? (
          <div style={{ position: "absolute", inset: 0, opacity: entrada(t, tCierre, 0.3) }}>
            <div style={{ position: "absolute", left: 90, right: 120, top: 250, textAlign: "center", fontFamily: F.anton, fontSize: 92, lineHeight: 1.05, color: BLANCO }}>¿VENDÍAS<br />O AGUANTABAS?</div>
            {[{ n: "LEO", v: "2.135 $", c: ORO }, { n: "SARA", v: "8.507 $", c: TEAL }, { n: "NICO", v: "518 $", c: ROJO }].map((b, i) => (
              <div key={b.n} style={{ position: "absolute", left: 90 + i * 300, width: 280, top: 520, textAlign: "center", scale: String(entrada(t, tCierre + 0.15 * i, 0.3)) }}>
                <div style={{ fontFamily: F.anton, fontSize: 44, color: b.c }}>{b.n}</div>
                <div style={{ fontFamily: FG.mono, fontWeight: 800, fontSize: 62, color: b.c }}>{b.v}</div>
              </div>
            ))}
            <Boton x={150} y={720} w={330} txt="VENDÍA" color={ORO} k={entrada(t, tCierre + 0.4, 0.3)} brilla={Math.max(0, Math.sin(t * 6)) * 0.6} />
            <Boton x={510} y={720} w={420} txt="AGUANTABA" color={TEAL} k={entrada(t, tCierre + 0.5, 0.3)} brilla={Math.max(0, Math.sin(t * 6 + Math.PI)) * 0.6} />
            <div style={{ position: "absolute", left: 90, right: 120, top: 900, textAlign: "center", fontFamily: F.roboto, fontWeight: 500, fontSize: 28, lineHeight: 1.35, color: "#E2E8F0", background: "rgba(17,24,39,0.85)", padding: "12px 18px", borderRadius: 12 }}>
              <b style={{ color: "#FDE68A" }}>Rentabilidad pasada, no garantiza nada.</b> Esto no es una recomendación de inversión. Contenido informativo, no es asesoramiento financiero.
            </div>
          </div>
        ) : null}

        {/* pie fijo con fuente */}
        <div style={{ position: "absolute", left: 90, right: 120, top: 1300, fontFamily: FG.mono, fontWeight: 500, fontSize: 22, lineHeight: 1.3, color: GRAF.etiqueta }}>
          Cierres reales a 24 dic 2026 · gráfica simplificada · rentabilidad pasada, no garantiza nada
        </div>
      </div>

      {/* efectos */}
      <Sfx s="impacto" volumen={0.24} en={0.05} />
      <Sfx s="pop" volumen={0.21} en={tDos} />
      <Sfx s="ding" volumen={0.24} en={tOcho} />
      <Sfx s="swoosh" volumen={0.18} en={tDecision} />
      <Sfx s="pop" volumen={0.21} en={tDoblado + 0.2} />
      <Sfx s="click" volumen={0.27} en={tVendio} />
      <Sfx s="riser" volumen={0.18} en={tBucle + 0.2} />
      <Sfx s="impacto" volumen={0.3} en={tWow + 0.75} />
      <Chispas en={tWow + 0.75} x={C.x} y={C.y + 40} color={GRAF.verde} n={18} />
      <Sfx s="ding" volumen={0.24} en={tAnio} />
      <Sfx s="whoosh" volumen={0.27} en={tGiro + 0.05} />
      <Sfx s="riser" volumen={0.15} en={tGiro + 0.4} />
      <Sfx s="pop" volumen={0.18} en={tWow + 0.8} />
      <Sfx s="impacto" volumen={0.21} en={tMitad} />
      <Sfx s="pop" volumen={0.21} en={tCierre + 0.4} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "promesa", "eleccion", "bucle", "wow", "giro", "cierre"].map((id) => ({ id, render: () => null }));

export const W5314: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje videoId={videoId} voz={voz} escenas={ESCENAS} extra={EXTRA_W5314} pista="long-day.mp3" subtitulos="caja" subY={430} nivelVoz={0.78} fondoFijo={({ inicios }) => <Escenario inicios={inicios} voz={voz} />} />
  ) : null;
