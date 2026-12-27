// W53-08 · «¿Qué te quita más: 10 cafés al mes o un 2 % de comisión?» · pregunta trampa con balanza y contador ·
// narra Alain (H75 var. 2 tras W52-08, 1.464, + H64 + H65). Estilo gráfica (papel milimetrado) con UNA sola metáfora: la balanza.
// PROGRESO: contador AÑO 0 → 30. Bucle visible: un «?» sobre el plato del 2 % hasta el año 9 (EMPATE).
// Cifras (ejemplo hipotético, cálculo del guion): 300 $/mes, 30 años, 7 % bruto. Neto 5 % (comisión 2 %) → 249.678 $;
// neto 6,8 % (comisión 0,2 %) → 351.871 $; diferencia 102.193 $; aportado 108.000 $; cafés 10 × 3 $ × 12 × 30 = 10.800 $.
// Cruce en el año 9 (3.707 frente a 3.240). Comisión de gestión máxima en España 2,25 % (Reglamento de IIC; CNMV).
// Ningún fondo, banco ni gestora con nombre; nada de «cámbiate».
import React from "react";
import { interpolate } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { clamp, en, entrada, F, useSeg } from "../estilos";
import { Alain, type PoseAlain } from "../estilos/alain";
import { FG, GRAF, RejillaMilimetrada } from "../estilos/grafica";

export const EXTRA_W5308: Record<string, number> = { hook: 0.15, contador: 1.3, bucle2: 0.9, wow: 0.9, cierre: 1.6 };

const CAFE = "#D6A15F";
const CAFE_O = "#7C4A1E";
const ROJO = "#F87171";
const AZUL = "#7C9BFF";
const AMARILLO = "#FDE68A";

const limpia = (s: string) => s.replace(/[¡¿«»…!?:;.,\[\]]/g, "").toLowerCase();
const usaPalabra = (voz: Voz, inicios: Inicios) => (id: string, pre: string, def = 0, n = 0) => {
  const ps = voz.escenas.find((e) => e.id === id)?.palabras.filter((x) => limpia(x.t).startsWith(pre.toLowerCase())) ?? [];
  return en(inicios, id, ps[n]?.inicio ?? def);
};
const miles = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const fv = (r: number, m: number) => 300 * ((1 + r / 12) ** m - 1) / (r / 12);
const comision = (y: number) => (y <= 0 ? 0 : fv(0.068, 12 * y) - fv(0.05, 12 * y));
const cafes = (y: number) => 360 * y;

/* ---------- Taza (con cara y manitas opcionales) ---------- */
const Taza: React.FC<{ x: number; y: number; s?: number; rot?: number; cara?: boolean; manos?: number; guino?: number; op?: number }> = ({ x, y, s = 1, rot = 0, cara = false, manos = 0, guino = 0, op = 1 }) => (
  <svg width={120} height={120} viewBox="-60 -70 120 120" style={{ position: "absolute", left: x - 60 * s, top: y - 70 * s, width: 120 * s, height: 120 * s, rotate: `${rot}deg`, opacity: op, overflow: "visible" }}>
    {manos > 0 ? (
      <g stroke={CAFE_O} strokeWidth={6} strokeLinecap="round" fill="none">
        <path d={`M -30 -10 L ${-46 - 6 * manos} ${-10 - 34 * manos}`} />
        <path d={`M 30 -10 L ${46 + 6 * manos} ${-10 - 34 * manos}`} />
      </g>
    ) : null}
    <ellipse cx={0} cy={36} rx={46} ry={9} fill="#E5E7EB" />
    <path d="M -34 -26 L 34 -26 L 28 30 Q 0 40 -28 30 Z" fill="#F9FAFB" />
    <path d="M 33 -14 Q 54 -12 50 6 Q 46 20 29 18" stroke="#F9FAFB" strokeWidth={8} fill="none" />
    <ellipse cx={0} cy={-26} rx={34} ry={8} fill={CAFE_O} />
    {cara ? (
      <g fill="#111827">
        <circle cx={-12} cy={2} r={4.5} />
        {guino > 0.5 ? <path d="M 6 2 L 18 2" stroke="#111827" strokeWidth={4} strokeLinecap="round" /> : <circle cx={12} cy={2} r={4.5} />}
        <path d="M -9 14 Q 0 21 9 14" stroke="#111827" strokeWidth={3.5} fill="none" strokeLinecap="round" />
      </g>
    ) : null}
  </svg>
);

/* ---------- Botón de voto ---------- */
const Boton: React.FC<{ x: number; y: number; w: number; letra: string; txt: string; sub?: string; color: string; k: number; brilla: number; chico?: boolean }> = ({ x, y, w, letra, txt, sub, color, k, brilla, chico }) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 300, borderRadius: 34, background: "#111827", border: `7px solid ${color}`, textAlign: "center", scale: String(Math.min(1, k) + 0.07 * brilla), opacity: Math.min(1, k), boxShadow: `0 0 ${20 + 50 * brilla}px ${color}99` }}>
      <div style={{ fontFamily: FG.mono, fontWeight: 800, fontSize: 40, color, marginTop: 14 }}>{letra}</div>
      <div style={{ fontFamily: F.anton, fontSize: chico ? 70 : 76, lineHeight: 1.0, color: "#fff", marginTop: 8 }}>{txt}</div>
      {sub ? <div style={{ fontFamily: FG.mono, fontWeight: 800, fontSize: 34, color: "#E5E7EB", marginTop: 6 }}>{sub}</div> : null}
    </div>
  );

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = usaPalabra(voz, inicios);
  const ini = (id: string) => inicios[id].escena / 30;
  const fin = (id: string) => (inicios[id].escena + inicios[id].dur) / 30;

  const tDiez = w("hook", "diez", 1.44);
  const tDos = w("hook", "dos", 3.52);
  const tProm = ini("promesa");
  const tElige = w("promesa", "elige", 0);
  const tCafesE = ini("cafes");
  const tTres = w("cafes", "trescientos", 0.64);
  const tCaen = w("cafes", "diez", 2.56, 0);
  const tTreinta = w("cafes", "treinta", 4.0);
  const tDiezMil = w("cafes", "diez", 5.12, 1);
  const tBucle = ini("bucle");
  const tNada = w("bucle", "nada", 1.92);
  const tCont = ini("contador");
  const tCero = w("contador", "cero", 3.68);
  const tMira = w("contador", "mira", 4.96);
  const tB2 = ini("bucle2");
  const tWow = ini("wow");
  const tCiento = w("wow", "ciento", 2.64);
  const tCasi = w("wow", "casi", 4.67);
  const tCierre = ini("cierre");
  const tSabes = w("cierre", "sabes", 1.88);

  // contador de años: 0 → 9 (contador), 9 → 20 (bucle2), 20 → 30 (wow)
  const tEmpate = tMira + 1.9;
  const anioF = interpolate(t, [tMira, tEmpate, tB2 + 0.1, fin("bucle2") - 0.1, tWow + 0.2, tCiento - 0.1], [0, 9, 9, 20, 20, 30], clamp);
  const anio = Math.floor(anioF + 1e-6);
  const contando = t >= tMira;

  // pesos de la balanza
  const nCafes = Math.round(interpolate(t, [tCaen, tCaen + 1.2], [0, 10], clamp));
  const dosEn = interpolate(t, [tBucle + 0.25, tBucle + 0.7], [0, 1], clamp); // el «2 %» cae
  const ratio = contando ? Math.max(0.12, comision(Math.max(anioF, 0.4)) / cafes(Math.max(anioF, 0.4))) : 0.12;
  const objetivo = nCafes === 0 ? 0 : 14 * Math.tanh(1.3 * Math.log(ratio));
  const tiltBase = nCafes === 0 ? 0 : objetivo;
  const tilt = tiltBase + Math.sin(t * 7) * 0.6 * (nCafes > 0 ? 1 : 0);
  const rad = (tilt * Math.PI) / 180;

  // balanza: pivote y brazos
  const PX = 500, PY = 520, L = 320, CU = 170;
  const izq = { x: PX - L * Math.cos(rad), y: PY - L * Math.sin(rad) };
  const der = { x: PX + L * Math.cos(rad), y: PY + L * Math.sin(rad) };
  const kBal = entrada(t, tProm + 0.05, 0.45);
  const caidaBal = (1 - Math.min(1, kBal)) * -700;
  const balVisible = t >= tProm && t < tWow + 0.5;
  const opBal = balVisible ? interpolate(t, [tWow + 0.1, tWow + 0.5], [1, 0], clamp) : 0;
  const vuelan = interpolate(t, [tB2 + 0.2, tB2 + 1.3], [0, 1], clamp); // las tazas salen volando

  // Alain
  let pose: PoseAlain = "presenta";
  if (t >= tProm) pose = "senala";
  if (t >= tCafesE) pose = "habla";
  if (t >= tBucle) pose = "encoge";
  if (t >= tCont) pose = "habla";
  if (t >= tMira) pose = "sorpresa";
  if (t >= tB2) pose = "panico";
  if (t >= tWow) pose = "habla";
  if (t >= tCasi) pose = "brazos-cruzados";
  if (t >= tCierre) pose = "habla";
  if (t >= tSabes + 0.6) pose = "pulgar";
  const escena = voz.escenas.find((e) => t >= ini(e.id) && t < ini(e.id) + inicios[e.id].dur / 30);
  const palabrasAbs = escena ? escena.palabras.map((p) => ({ ...p, inicio: p.inicio + inicios[escena.id].voz / 30, fin: p.fin + inicios[escena.id].voz / 30 })) : [];

  const sac = [tDos, tProm + 0.45, tEmpate, tCiento].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 8 * sac;

  // barras del final
  const kBarras = interpolate(t, [tWow + 0.4, tCiento + 0.3], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const kTu = interpolate(t, [tCasi + 0.6, tCasi + 1.3], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const HMAX = 400, BASE = 930;
  const barras = [
    { x: 110, c: CAFE, nom: "CAFÉS", v: 10800, k: kBarras },
    { x: 390, c: ROJO, nom: "COMISIÓN", v: 102193, k: kBarras, txt: "102.000 $" },
    { x: 670, c: AZUL, nom: "TÚ PUSISTE", v: 108000, k: kTu },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <RejillaMilimetrada desplaza={t * 12} />
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px 0` }}>
        {/* ===== Gancho: el voto ===== */}
        {t < tProm + 0.5 ? (
          <div style={{ position: "absolute", inset: 0, opacity: interpolate(t, [tProm + 0.05, tProm + 0.45], [1, 0], clamp) }}>
            <div style={{ position: "absolute", left: 90, right: 120, top: 250, textAlign: "center", fontFamily: F.anton, fontSize: 98, lineHeight: 1, color: "#fff", textShadow: "0 0 30px #ffffff33" }}>¿QUÉ TE QUITA MÁS?</div>
            <Boton x={90} y={470} w={420} letra="A" txt="10 CAFÉS" sub="AL MES" color={CAFE} k={entrada(t, -0.2, 0.3)} brilla={t >= tDiez ? Math.exp(-(t - tDiez) * 3) : 0} />
            <Boton x={560} y={470} w={400} letra="B" txt="UN 2 %" sub="(y ya)" color={ROJO} chico k={entrada(t, -0.1, 0.3)} brilla={t >= tDos ? Math.exp(-(t - tDos) * 3) : 0} />
            {[0, 1, 2].map((i) => (
              <Taza key={i} x={190 + i * 110} y={830} s={0.9} rot={Math.sin(t * 5 + i) * 6} />
            ))}
            <div style={{ position: "absolute", left: 700, top: 790, fontFamily: FG.mono, fontWeight: 800, fontSize: 34, color: ROJO, rotate: `${Math.sin(t * 6) * 6}deg` }}>2 %</div>
            <div style={{ position: "absolute", left: 470, top: 560, width: 120, textAlign: "center", fontFamily: F.anton, fontSize: 90, color: "#fff", rotate: `${Math.sin(t * 6) * 8}deg` }}>?</div>
          </div>
        ) : null}

        {/* ===== Cabecera: contador y etiquetas ===== */}
        {t >= tProm && t < tCierre ? (
          <div style={{ position: "absolute", inset: 0, opacity: entrada(t, tProm, 0.3) }}>
            <div style={{ position: "absolute", left: 90, top: 250, fontFamily: F.anton, fontSize: 84, color: AMARILLO, rotate: "-4deg", opacity: interpolate(t, [tCafesE, tCafesE + 0.3], [1, 0], clamp), scale: String(entrada(t, tElige, 0.25)) }}>ELIGE YA 👆</div>
            {t >= tCafesE ? (
              <div style={{ position: "absolute", left: 90, top: 262, background: "#111827", border: `4px solid ${AZUL}`, borderRadius: 999, padding: "8px 24px", fontFamily: FG.mono, fontWeight: 800, fontSize: 36, color: AZUL, scale: String(entrada(t, tTres, 0.25)), transformOrigin: "0 50%" }}>INVIERTES 300 $/MES</div>
            ) : null}
            <div style={{ position: "absolute", right: 120, top: 236, textAlign: "right", fontFamily: FG.mono, fontWeight: 800 }}>
              <div style={{ fontSize: 30, color: GRAF.etiqueta }}>{contando ? "AÑO" : "PLAZO"}</div>
              <div style={{ fontSize: contando ? 96 : 60, lineHeight: 1, color: contando ? "#fff" : "#E5E7EB", scale: String(1 + 0.15 * (contando ? Math.exp(-((anioF % 1) * 4)) * 0.4 : 0)), transformOrigin: "100% 50%" }}>{contando ? anio : "30 AÑOS"}</div>
            </div>
            {/* barra de progreso del contador */}
            <div style={{ position: "absolute", left: 90, right: 120, top: 370, height: 12, borderRadius: 6, background: "#1F2937" }}>
              <div style={{ width: `${(anioF / 30) * 100}%`, height: "100%", borderRadius: 6, background: anioF >= 9 ? ROJO : AMARILLO }} />
            </div>
          </div>
        ) : null}

        {/* ===== La balanza ===== */}
        {balVisible ? (
          <div style={{ position: "absolute", inset: 0, opacity: opBal, translate: `0 ${caidaBal}px` }}>
            <svg width={1080} height={1100} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              {/* poste y base */}
              <rect x={PX - 10} y={PY} width={20} height={400} rx={8} fill="#CBD5E1" />
              <path d={`M ${PX - 120} 940 L ${PX + 120} 940 L ${PX + 80} 905 L ${PX - 80} 905 Z`} fill="#CBD5E1" />
              {/* cuerdas */}
              {[izq, der].map((p, i) => (
                <g key={i} stroke="#94A3B8" strokeWidth={4}>
                  <line x1={p.x} y1={p.y} x2={p.x - 120} y2={p.y + CU} />
                  <line x1={p.x} y1={p.y} x2={p.x + 120} y2={p.y + CU} />
                </g>
              ))}
              {/* brazo */}
              <line x1={izq.x} y1={izq.y} x2={der.x} y2={der.y} stroke="#E2E8F0" strokeWidth={18} strokeLinecap="round" />
              <circle cx={PX} cy={PY} r={22} fill={AMARILLO} />
              {/* platos */}
              {[izq, der].map((p, i) => (
                <path key={i} d={`M ${p.x - 140} ${p.y + CU} Q ${p.x} ${p.y + CU + 60} ${p.x + 140} ${p.y + CU} Z`} fill={i === 0 ? "#475569" : "#475569"} stroke="#CBD5E1" strokeWidth={4} />
              ))}
            </svg>
            {/* tazas en el plato izquierdo */}
            {Array.from({ length: 10 }, (_, i) => {
              const caeEn = tCaen + i * 0.12;
              const k = interpolate(t, [caeEn, caeEn + 0.3], [0, 1], { ...clamp, easing: (x) => x * x });
              if (k <= 0) return null;
              const fila = i < 5 ? 0 : 1;
              const col = i % 5;
              const bx = izq.x - 100 + col * 50;
              const by = izq.y + CU - 8 - fila * 46;
              const vx = vuelan * (-200 - i * 40);
              const vy = vuelan * (-500 - (i % 3) * 120) + vuelan * vuelan * 300;
              return <Taza key={i} x={bx + vx} y={by - (1 - k) * 500 + vy} s={0.55} rot={tilt + vuelan * (i % 2 ? 260 : -220)} op={1 - vuelan * 0.9} />;
            })}
            {/* el 2 % diminuto en el plato derecho */}
            {t >= tBucle + 0.2 ? (
              <div style={{ position: "absolute", left: der.x - 60, width: 120, top: der.y + CU - 52 - (1 - dosEn) * 400, textAlign: "center", fontFamily: FG.mono, fontWeight: 800, fontSize: 40 + 30 * interpolate(anioF, [0, 30], [0, 1], clamp), color: ROJO, textShadow: "0 0 18px #F8717166" }}>2 %</div>
            ) : null}
            {/* ¿NADA? — el bucle abierto que se queda en pantalla */}
            {t >= tNada - 0.1 && !contando ? (
              <div style={{ position: "absolute", left: der.x - 170, width: 340, top: der.y + CU + 40, textAlign: "center", fontFamily: F.anton, fontSize: 92, color: "#fff", scale: String(entrada(t, tNada - 0.1, 0.25)), rotate: `${Math.sin(t * 5) * 5}deg` }}>¿NADA?</div>
            ) : null}
            {/* valores bajo cada plato */}
            {nCafes > 0 ? (
              <div style={{ position: "absolute", left: izq.x - 170, width: 340, top: izq.y + CU + 50, textAlign: "center", fontFamily: FG.mono, fontWeight: 800 }}>
                <div style={{ fontSize: 28, color: CAFE }}>{contando ? "CAFÉS" : "10 × 3 $ = 30 $/MES"}</div>
                <div style={{ fontSize: contando ? 52 : 46, color: "#fff", opacity: contando ? 1 : entrada(t, tTreinta, 0.25) }}>{contando ? `${miles(cafes(anioF))} $` : "30 años: 10.800 $"}</div>
              </div>
            ) : null}
            {contando ? (
              <div style={{ position: "absolute", left: der.x - 170, width: 340, top: der.y + CU + 50, textAlign: "center", fontFamily: FG.mono, fontWeight: 800 }}>
                {t < tEmpate ? <div style={{ fontFamily: F.anton, fontSize: 56, lineHeight: 1, color: "#fff", rotate: `${Math.sin(t * 5) * 5}deg` }}>¿NADA?</div> : <div style={{ fontSize: 28, color: ROJO }}>COMISIÓN</div>}
                <div style={{ fontSize: 52, color: "#fff" }}>{miles(comision(anioF))} $</div>
              </div>
            ) : null}
            {/* 2 % frente a 0,2 % */}
            {t >= tCont && t < tB2 + 0.4 ? (
              <div style={{ position: "absolute", left: 90, width: 540, top: 1060, fontFamily: FG.mono, fontWeight: 800, fontSize: 44, lineHeight: 1.2, color: "#E5E7EB", opacity: entrada(t, tCont, 0.3) }}>
                COMISIÓN <span style={{ color: ROJO }}>2 %</span><br />frente a <span style={{ color: "#86EFAC", opacity: entrada(t, tCero, 0.25) }}>0,2 %</span>
              </div>
            ) : null}
            {/* sello del empate */}
            {t >= tEmpate - 0.05 && t < tB2 + 0.6 ? (
              <div style={{ position: "absolute", left: 200, top: 450, padding: "6px 30px", border: `8px solid ${AMARILLO}`, borderRadius: 20, fontFamily: F.anton, fontSize: 92, color: AMARILLO, rotate: "-7deg", scale: String(entrada(t, tEmpate - 0.05, 0.2)), background: "#0D1117CC" }}>AÑO 9: EMPATE</div>
            ) : null}
          </div>
        ) : null}

        {/* ===== Ejemplo hipotético (fijo mientras hay cifras) ===== */}
        {t >= tCafesE && t < tCierre ? (
          <div style={{ position: "absolute", left: 90, width: 520, top: 1240, fontFamily: FG.mono, fontWeight: 800, fontSize: 26, lineHeight: 1.3, color: GRAF.hipotetico, opacity: entrada(t, tCafesE, 0.3) }}>
            Ejemplo hipotético: 300 $/mes, 7 % bruto al año, comisión 2 % o 0,2 %. No garantiza nada.
          </div>
        ) : null}

        {/* ===== Wow: tres barras ===== */}
        {t >= tWow + 0.2 && t < tCierre + 0.3 ? (
          <div style={{ position: "absolute", inset: 0, opacity: Math.min(entrada(t, tWow + 0.2, 0.3), interpolate(t, [tCierre, tCierre + 0.3], [1, 0], clamp)) }}>
            <div style={{ position: "absolute", left: 90, top: 410, fontFamily: FG.mono, fontWeight: 800, fontSize: 40, color: "#E5E7EB" }}>AÑO 30</div>
            {barras.map((b) => {
              const h = (b.v / 108000) * HMAX * b.k;
              return b.k <= 0 ? null : (
                <div key={b.nom}>
                  <div style={{ position: "absolute", left: b.x, width: 230, top: BASE - h, height: h, borderRadius: "16px 16px 0 0", background: b.c, boxShadow: `0 0 30px ${b.c}55` }} />
                  <div style={{ position: "absolute", left: b.x - 30, width: 290, top: BASE - h - 96, textAlign: "center", fontFamily: FG.mono, fontWeight: 800 }}>
                    <div style={{ fontSize: 26, color: b.c }}>{b.nom}</div>
                    <div style={{ fontSize: b.nom === "COMISIÓN" ? 50 : 44, color: "#fff", scale: String(b.nom === "COMISIÓN" ? 1 + 0.25 * (t >= tCiento ? Math.exp(-(t - tCiento) * 5) : 0) : 1) }}>{b.k >= 1 && b.txt ? b.txt : `${miles(b.v * Math.min(1, b.k))} $`}</div>
                  </div>
                </div>
              );
            })}
            <div style={{ position: "absolute", left: 90, right: 120, top: BASE, height: 6, background: "#CBD5E1" }} />
            {/* la taza levanta las manitas */}
            {t >= tCasi - 0.2 ? (
              <>
                <Taza x={225} y={720} s={1.1} cara manos={entrada(t, tCasi - 0.2, 0.3)} rot={Math.sin(t * 8) * 5} />
                <div style={{ position: "absolute", left: 90, top: 480, background: "#fff", color: "#111827", borderRadius: 26, padding: "10px 22px", fontFamily: F.anton, fontSize: 46, lineHeight: 1.05, rotate: "-3deg", scale: String(entrada(t, tCasi, 0.25)), transformOrigin: "30% 100%" }}>YO SOLO ERA<br />UN CAFÉ 😅</div>
              </>
            ) : null}
          </div>
        ) : null}

        {/* ===== Cierre ===== */}
        {t >= tCierre ? (
          <div style={{ position: "absolute", inset: 0, opacity: entrada(t, tCierre, 0.3) }}>
            <div style={{ position: "absolute", left: 90, right: 120, top: 260, textAlign: "center", fontFamily: F.anton, fontSize: 96, color: "#fff", lineHeight: 1.05 }}>EL CAFÉ NO ERA<br />EL PROBLEMA</div>
            <Taza x={500} y={640} s={2.1} cara guino={Math.floor(t * 1.6) % 3 === 0 && t > tSabes ? 1 : 0} rot={Math.sin(t * 3) * 4} />
            <div style={{ position: "absolute", left: 90, top: 820, background: AMARILLO, color: "#0B1026", fontFamily: F.anton, fontSize: 56, padding: "6px 26px", borderRadius: 999, scale: String(entrada(t, tSabes - 0.1, 0.3)), transformOrigin: "0 50%" }}>¿SABES CUÁNTO COBRA EL TUYO? 👇</div>
            <div style={{ position: "absolute", left: 90, width: 540, top: 1000, background: "rgba(17,24,39,0.85)", color: "#fff", fontFamily: F.roboto, fontWeight: 500, fontSize: 27, lineHeight: 1.3, padding: "8px 16px", borderRadius: 10 }}>
              <b style={{ color: AMARILLO }}>Ejemplo hipotético.</b> Esto no es una recomendación de inversión. Contenido informativo, no es asesoramiento financiero.
            </div>
          </div>
        ) : null}
      </div>

      <Alain pose={pose} palabras={pose === "habla" ? palabrasAbs : undefined} alto={470} x={650} bottom={500} entrada={false} />

      {/* efectos */}
      <Sfx s="impacto" volumen={0.4} en={0.05} />
      <Sfx s="pop" volumen={0.4} en={tDiez} />
      <Sfx s="pop" volumen={0.4} en={tDos} />
      <Sfx s="impacto" volumen={0.4} en={tProm + 0.45} />
      <Sfx s="swoosh" volumen={0.3} en={tTres} />
      <Sfx s="pop" volumen={0.35} en={tCaen + 0.3} />
      <Sfx s="pop" volumen={0.35} en={tCaen + 1.0} />
      <Sfx s="pop" volumen={0.3} en={tBucle + 0.7} />
      <Sfx s="ding" volumen={0.3} en={tDiezMil} />
      <Sfx s="riser" volumen={0.3} en={tMira} />
      <Sfx s="ding" volumen={0.4} en={tEmpate} />
      <Sfx s="whoosh" volumen={0.4} en={tB2 + 0.2} />
      <Sfx s="riser" volumen={0.3} en={tCiento - 1.4} />
      <Sfx s="ding" volumen={0.45} en={tCiento + 0.1} />
      <Chispas en={tCiento + 0.1} x={505} y={460} color={ROJO} n={16} />
      <Sfx s="impacto" volumen={0.45} en={tCasi + 0.6} />
      <Sfx s="click" volumen={0.4} en={tSabes} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "promesa", "cafes", "bucle", "contador", "bucle2", "wow", "cierre"].map((id) => ({ id, render: () => null }));

export const W5308: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje videoId={videoId} voz={voz} escenas={ESCENAS} extra={EXTRA_W5308} pista="minimal-ambient-tech.mp3" subtitulos="caja" subY={430} fondoFijo={({ inicios }) => <Escenario inicios={inicios} voz={voz} />} />
  ) : null;
