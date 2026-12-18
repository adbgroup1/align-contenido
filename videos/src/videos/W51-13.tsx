import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, Cara, clamp, en, entrada, F, useSeg } from "../estilos";
import type { Gesto } from "../estilos/objetos";

// W51-13 · «Ganó 400.000 € en la lotería… y no los va a cobrar» · EXPRÉS (caduca 22 dic) · Reel · ESTILO objetos
// (el Décimo: papel crema con borde verde, gafas y corona) + HUD arriba que se vacía en tiempo real como W50-20
// (RADAR #9: 400.000 → 328.000) con PROGRESO 1-2-3-4, y escala física al final (RADAR #4: mar de 100.000 décimos).
// CIERRE remate: zoom hacia fuera, el Décimo se pierde entre los demás y corte a negro. Sin CTA. Todo DIBUJO.
// Cifras (guion, El Plural / ENAE / Bankinter): 400.000 € por décimo, 40.000 € exentos, 20 % del resto = 72.000 €,
// neto 328.000 €; 1 entre 100.000. Dólares a EUR/USD ≈ 1,074 (15 dic): 430.000 / 77.000 / 350.000 US$.
// Sin número real de décimo, sin logos de Loterías ni del Estado; «Hacienda» solo como palabra, la mano sin cara.

export const EXTRA_W5113: Record<string, number> = { hook: 0, millonario: 0.25, libres: -0.25, quien: -0.2, hacienda: 0, setenta: -0.3, sigo: -0.1, remate: 1.3 };

const SfxX: React.FC<{ s: string; en?: number; volumen?: number }> = ({ s, en: e = 0, volumen = 0.4 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(e * fps))} layout="none" durationInFrames={Math.round(2.5 * fps)}>
      <Audio src={staticFile(s)} volume={volumen} />
    </Sequence>
  );
};

const ORO = "#FACC15";
const VERDE = "#22C55E";
const ROJO = "#EF4444";
const CREMA = "#FBF3DC";
const W = 560;
const H = 320;
const CORTE = 0.18; // 72.000 / 400.000
const LIBRE = 0.1; // 40.000 / 400.000

const miles = (n: number) => {
  const s = Math.round(n).toString();
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};

/* ---------- El Décimo ---------- */
const Decimo: React.FC<{ gesto: Gesto; habla?: boolean; corte?: number; gris?: number; lentes?: number; corona?: number; candado?: number; brazos?: number; t: number; simple?: boolean }> = ({
  gesto,
  habla,
  corte = 0,
  gris = 0,
  lentes = 0,
  corona = 0,
  candado = 0,
  brazos = 1,
  t,
  simple,
}) => {
  const ancho = W * (1 - corte);
  const cx = ancho / 2 + 20;
  return (
    <svg width={W + 40} height={H + 220} viewBox={`0 -170 ${W + 40} ${H + 220}`} style={{ overflow: "visible" }}>
      {/* bracitos de palo */}
      {brazos > 0 ? (
        <g stroke="#111" strokeWidth={10} strokeLinecap="round" fill="none">
          <path d={`M 24 ${H * 0.55} q -70 ${-40 - 30 * Math.sin(t * 9)} -90 ${-110 - 20 * Math.sin(t * 9)}`} />
          <path d={`M ${ancho + 16} ${H * 0.55} q 70 ${-40 - 30 * Math.sin(t * 9 + 1)} 90 ${-110 - 20 * Math.sin(t * 9 + 1)}`} />
        </g>
      ) : null}
      {/* papel */}
      <rect x={20} y={0} width={ancho} height={H} rx={14} fill={CREMA} stroke="#111" strokeWidth={8} />
      <rect x={38} y={18} width={ancho - 36} height={H - 36} rx={8} fill="none" stroke="#15803D" strokeWidth={6} />
      {/* ondas */}
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M 50 ${232 + i * 18} ${Array.from({ length: 12 }, (_, k) => `q 11 ${k % 2 ? 10 : -10} 22 0`).join(" ")}`}
          stroke="#86EFAC"
          strokeWidth={4}
          fill="none"
          clipPath="url(#clipDec)"
        />
      ))}
      <defs>
        <clipPath id="clipDec">
          <rect x={30} y={10} width={Math.max(0, ancho - 20)} height={H - 20} />
        </clipPath>
      </defs>
      {!simple ? (
        <text x={60} y={70} fontFamily={F.anton} fontSize={36} fill="#15803D" letterSpacing={3}>
          DÉCIMO
        </text>
      ) : null}
      <text x={Math.min(ancho - 10, W - 60)} y={70} textAnchor="end" fontFamily="'Courier New', monospace" fontWeight={900} fontSize={40} fill="#14532D">
        · · · · ·
      </text>
      {/* franja dorada libre con candado (los primeros 40.000) */}
      {candado > 0 ? (
        <g opacity={candado}>
          <rect x={24} y={4} width={W * LIBRE + 6} height={H - 8} rx={10} fill={ORO} stroke="#111" strokeWidth={5} />
          <g transform={`translate(${24 + (W * LIBRE + 6) / 2} ${H / 2})`}>
            <path d="M -16 -6 v -16 a 16 16 0 0 1 32 0 v 16" stroke="#111" strokeWidth={7} fill="none" />
            <rect x={-24} y={-8} width={48} height={40} rx={6} fill="#A16207" stroke="#111" strokeWidth={5} />
          </g>
        </g>
      ) : null}
      {/* el resto se pone gris (sujeto a impuesto) */}
      {gris > 0 ? <rect x={24 + W * LIBRE + 8} y={4} width={Math.max(0, ancho - W * LIBRE - 12)} height={H - 8} rx={8} fill="#64748B" opacity={0.45 * gris} /> : null}
      <Cara x={cx + 30} y={150} escala={0.95} gesto={gesto} habla={habla} semilla={7} />
      {/* gafas de sol */}
      {lentes > 0 ? (
        <g transform={`translate(${cx + 30} ${150 - 260 * (1 - Math.min(1, lentes * 1.6))}) scale(${lentes})`}>
          <rect x={-82} y={-26} width={70} height={46} rx={14} fill="#111" />
          <rect x={12} y={-26} width={70} height={46} rx={14} fill="#111" />
          <line x1={-12} y1={-10} x2={12} y2={-10} stroke="#111" strokeWidth={7} />
          <path d="M -70 -16 l 20 0" stroke="#fff" strokeWidth={5} opacity={0.6} />
        </g>
      ) : null}
      {/* corona de papel */}
      {corona > 0 ? (
        <g transform={`translate(${cx + 30} ${-20 - 200 * (1 - corona)}) rotate(${-8 + 3 * Math.sin(t * 4)})`}>
          <path d="M -90 0 L -90 -70 L -50 -30 L 0 -90 L 50 -30 L 90 -70 L 90 0 Z" fill={ORO} stroke="#111" strokeWidth={6} strokeLinejoin="round" />
          <circle cx={0} cy={-90} r={10} fill={ROJO} stroke="#111" strokeWidth={4} />
        </g>
      ) : null}
    </svg>
  );
};

/* ---------- La escena ---------- */
const Escena: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = (id: string, pre: string, def = 0) => {
    const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => x.t.replace(/[¡¿«…!?:.,]/g, "").toLowerCase().startsWith(pre.toLowerCase()));
    return en(inicios, id, p?.inicio ?? def);
  };
  const ini = (id: string) => en(inicios, id, 0);
  const dur = (id: string) => voz.escenas.find((e) => e.id === id)!.segundos;
  const habla = (id: string) => t >= ini(id) && t < ini(id) + dur(id) - 0.15;

  const tMill = ini("millonario");
  const tProm = tMill + dur("millonario") - 0.7; // fila 2b quitada (el render pasaba de 30 s): la promesa queda solo en pantalla
  const tLib = ini("libres");
  const tPrimeros = w("libres", "primeros", 2.37);
  const tQuien = ini("quien");
  const tCunado = w("quien", "cuñado", 3.9);
  const tHac = ini("hacienda");
  const tSetenta = w("hacienda", "setenta", 2.78);
  const tSet = ini("setenta");
  const tSigo = ini("sigo");
  const tTres = w("sigo", "trescientos", 1.25);
  const tRico = w("sigo", "sigo", 3.0);
  const tRem = ini("remate");
  const tEs = w("remate", "es", 1.15);
  const fin = (inicios.remate.escena + inicios.remate.dur) / 30;
  const tNegro = fin - 0.35;

  // ---- HUD
  const conteo = interpolate(t, [tSetenta - 0.1, tSetenta + 1.0], [400000, 328000], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  const paso = t < tLib ? 1 : t < tHac ? 2 : t < tSigo ? 3 : 4;
  type Est = { val: string; sub: string; color: string; arriba: string };
  let e: Est;
  if (t < tLib) e = { val: "400.000 €", sub: "≈ 430.000 US$", color: ORO, arriba: "PREMIO DEL GORDO · 1 DÉCIMO" };
  else if (t < tSetenta - 0.1) e = { val: "400.000 €", sub: t >= tPrimeros ? "40.000 € libres · sujeto: 360.000 €" : "GORDO DE NAVIDAD · ESPAÑA", color: ORO, arriba: "LOS PRIMEROS 40.000, LIBRES" };
  else if (t < tSigo) e = { val: `${miles(conteo)} €`, sub: "−72.000 € (≈ 77.000 US$) · 20 % sobre 360.000", color: ROJO, arriba: "HACIENDA SE LLEVA" };
  else e = { val: "328.000 €", sub: "≈ 350.000 US$ · lo que llega", color: VERDE, arriba: "LO QUE LLEGA DE VERDAD" };
  const cambios = [0.02, tLib, tPrimeros, tSetenta, tSigo];
  const ultimo = cambios.filter((c) => t >= c).pop() ?? -9;
  const golpe = Math.exp(-(t - ultimo) * 9) * (t >= ultimo ? 1 : 0);
  const preguntas = t >= tProm && t < tLib + 0.3 ? 0.55 + 0.45 * Math.abs(Math.sin(t * 9)) : 0;
  const hudFuera = interpolate(t, [tRem + 0.45, tRem + 0.75], [1, 0], clamp);

  // ---- Décimo
  const kSalto = 0.72 + 0.28 * entrada(t, 0, 0.3) + (t < 0.01 ? 0 : 0);
  const brinco = t < tProm ? Math.abs(Math.sin(t * 6)) * 60 * (t < tMill + dur("millonario") ? 1 : 0) : 0;
  const kLentes = interpolate(t, [tMill + 0.05, tMill + 0.35], [0, 1], clamp);
  const lentesCaen = interpolate(t, [tSet, tSet + 0.3], [1, 0], clamp);
  const lentesVuelven = interpolate(t, [tRico, tRico + 0.3], [0, 0.72], clamp);
  const lentes = t < tSet ? kLentes : t < tRico ? lentesCaen : lentesVuelven;
  const corona = t < tLib ? interpolate(t, [tMill + 0.3, tMill + 0.6], [0, 1], clamp) : interpolate(t, [tQuien, tQuien + 0.3], [1, 0], clamp);
  const candado = interpolate(t, [tPrimeros + 0.2, tPrimeros + 0.6], [0, 1], clamp);
  const gris = interpolate(t, [tLib + 0.3, tLib + 0.8], [0, 1], clamp);
  const tTris = tSetenta + 0.05;
  const corte = t >= tTris ? CORTE : 0;
  const gesto: Gesto =
    t < tProm ? "feliz" : t < tQuien ? "neutral" : t < tHac ? "sorpresa" : t < tTris ? "triste" : t < tSigo ? "sorpresa" : t < tRico ? "triste" : t < tRem ? "feliz" : "neutral";
  const trago = t >= tCunado && t < tCunado + 0.6 ? Math.sin((t - tCunado) * 20) * 6 : 0;

  // ---- la mano (sombra con puño de camisa y tijeras)
  const kMano = interpolate(t, [tQuien + 0.9, tQuien + 1.6, tTris + 0.4, tTris + 1.0], [0, 1, 1, 0], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const tijera = t >= tTris - 0.35 && t < tTris + 0.2 ? Math.abs(Math.sin((t - tTris) * 24)) : 0.2;
  // tira que cae
  const caida = interpolate(t, [tTris, tTris + 1.2], [0, 1], clamp);

  // ---- remate: zoom hacia fuera al mar de décimos
  const zoom = interpolate(t, [tRem + 0.8, tNegro - 0.2], [1, 0.075], { ...clamp, easing: (x) => 1 - (1 - x) ** 2.2 });
  const kMar = interpolate(t, [tRem + 0.8, tRem + 1.1], [0, 1], clamp);
  const contador = interpolate(t, [tRem + 0.9, tNegro - 0.3], [1, 100000], { ...clamp, easing: (x) => x ** 2.5 });

  const sac = [0.02, tTris, tSet].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 11) : 0), 0);
  const dx = Math.sin(t * 90) * 14 * sac;
  const dy = Math.cos(t * 77) * 10 * sac;

  const DX = 540; // centro del décimo
  const DY = 1020;
  const anchoAct = W * (1 - corte);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "radial-gradient(circle at 50% 55%, #14532D 0%, #052E16 70%)" }}>
      {/* luces de Navidad arriba */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 1 - kMar }}>
        <path d="M -20 170 Q 270 260 540 170 Q 810 80 1100 170" stroke="#0B1F14" strokeWidth={6} fill="none" />
        {Array.from({ length: 11 }, (_, i) => {
          const x = i * 108;
          const y = 170 + Math.sin((i / 10) * Math.PI * 2) * -45;
          const on = Math.floor(t * 3 + i) % 2 === 0;
          const col = ["#EF4444", ORO, "#60A5FA", VERDE][i % 4];
          return <circle key={i} cx={x} cy={y + 18} r={13} fill={col} opacity={on ? 1 : 0.35} />;
        })}
        {Array.from({ length: 26 }, (_, i) => {
          const x = (i * 197) % 1080;
          const y = ((i * 311 + t * 60 * (0.6 + (i % 5) * 0.15)) % 1920);
          return <circle key={`n${i}`} cx={x + 10 * Math.sin(t + i)} cy={y} r={3 + (i % 3)} fill="#F8FAFC" opacity={0.35} />;
        })}
      </svg>

      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px`, scale: "1.3", transformOrigin: `${DX}px ${DY}px` }}>
        {/* mar de décimos + el nuestro, con zoom */}
        <div style={{ position: "absolute", left: DX, top: DY, width: 0, height: 0, scale: String(zoom) }}>
          {kMar > 0
            ? Array.from({ length: 17 * 25 }, (_, k) => {
                const col = (k % 17) - 8;
                const fil = Math.floor(k / 17) - 12;
                if (col === 0 && fil === 0) return null;
                return (
                  <div key={k} style={{ position: "absolute", left: col * 640 - (W + 40) / 2, top: fil * 520 - 170 - H / 2 + 80, opacity: kMar }}>
                    <Decimo gesto="neutral" t={t + k} brazos={0} simple />
                  </div>
                );
              })
            : null}
          <div style={{ position: "absolute", left: -(W + 40) / 2, top: -170 - H / 2 + 80 - brinco, scale: String(kSalto), rotate: `${trago * 0.4}deg` }}>
            <Decimo gesto={gesto} habla={habla("millonario") || habla("setenta") || habla("sigo")} corte={corte} gris={gris} lentes={lentes} corona={corona} candado={candado} t={t} brazos={1 - kMar} simple={kMar > 0.9} />
          </div>
        </div>

        {/* tira recortada que cae */}
        {caida > 0 && caida < 1 ? (
          <div style={{ position: "absolute", left: DX - (W + 40) / 2 + 20 + anchoAct + 6 + caida * 140, top: DY - H / 2 + 80 + caida * caida * 900, rotate: `${caida * 70}deg` }}>
            <svg width={W * CORTE} height={H}>
              <rect x={2} y={2} width={W * CORTE - 4} height={H - 4} rx={8} fill={CREMA} stroke="#111" strokeWidth={6} />
              <rect x={2} y={2} width={W * CORTE - 4} height={H - 4} rx={8} fill="#64748B" opacity={0.45} />
              <text x={W * CORTE / 2} y={H / 2 + 14} textAnchor="middle" fontFamily={F.anton} fontSize={40} fill={ROJO}>
                −72K
              </text>
            </svg>
          </div>
        ) : null}

        {/* la mano de Hacienda */}
        {kMano > 0 ? (
          <svg width={1080} height={420} viewBox="0 0 1080 420" style={{ position: "absolute", left: 0, top: DY + 70 - 200, overflow: "visible" }}>
            <g transform={`translate(${interpolate(kMano, [0, 1], [1500, DX - (W + 40) / 2 + 20 + W * (1 - CORTE) + 140])} 200)`}>
              {/* brazo y puño de camisa */}
              <rect x={150} y={-70} width={700} height={150} rx={30} fill="#0F172A" />
              <rect x={120} y={-80} width={70} height={170} rx={12} fill="#F8FAFC" stroke="#111" strokeWidth={6} />
              <circle cx={155} cy={5} r={9} fill={ORO} stroke="#111" strokeWidth={3} />
              <ellipse cx={80} cy={5} rx={80} ry={70} fill="#0F172A" />
              {/* tijeras */}
              <g transform="translate(10 5)">
                <g transform={`rotate(${-18 * tijera})`}>
                  <path d="M 0 0 L -130 -10 L -130 3 Z" fill="#CBD5E1" stroke="#111" strokeWidth={5} strokeLinejoin="round" />
                  <circle cx={34} cy={-30} r={26} fill="none" stroke={ROJO} strokeWidth={12} />
                </g>
                <g transform={`rotate(${18 * tijera})`}>
                  <path d="M 0 0 L -130 10 L -130 -3 Z" fill="#E2E8F0" stroke="#111" strokeWidth={5} strokeLinejoin="round" />
                  <circle cx={34} cy={30} r={26} fill="none" stroke={ROJO} strokeWidth={12} />
                </g>
                <circle r={7} fill="#111" />
              </g>
              <text x={480} y={160} textAnchor="middle" fontFamily={F.anton} fontSize={64} fill="#F8FAFC" opacity={t >= tHac ? 1 : 0}>
                HACIENDA
              </text>
            </g>
          </svg>
        ) : null}
        {t >= tTris && t < tTris + 0.8 ? <Chispas en={tTris} x={DX + W / 2 - W * CORTE} y={DY + 80} color="#F8FAFC" n={18} /> : null}
      </div>

      {/* rótulos */}
      {t >= tProm && t < tLib ? (
        <div style={{ position: "absolute", top: 650, left: 90, right: 120, display: "flex", justifyContent: "center" }}>
          <div style={{ scale: String(entrada(t, tProm, 0.25)), background: ORO, color: "#111", fontFamily: F.anton, fontSize: 96, padding: "4px 30px", borderRadius: 24, border: "6px solid #111", rotate: "-3deg" }}>¿CUÁNTO LLEGA?</div>
        </div>
      ) : null}
      {t >= tQuien + 1.0 && t < tHac ? (
        <div style={{ position: "absolute", top: 660, left: 90, right: 120, display: "flex", justifyContent: "center" }}>
          <div style={{ scale: String(entrada(t, tQuien + 1.0, 0.25)), background: "#F8FAFC", color: ROJO, fontFamily: F.anton, fontSize: 120, padding: "0 36px", borderRadius: 24, border: "6px solid #111", rotate: "3deg" }}>¿QUIÉN?</div>
        </div>
      ) : null}
      {kMar > 0 ? (
        <div style={{ position: "absolute", top: 260, left: 90, right: 120, display: "flex", flexDirection: "column", alignItems: "center", opacity: kMar }}>
          <div style={{ background: "#0B1220", border: `8px solid ${ORO}`, borderRadius: 30, padding: "10px 36px", textAlign: "center", boxShadow: "0 14px 30px rgba(0,0,0,0.5)" }}>
            <div style={{ fontFamily: F.inter, fontWeight: 900, fontSize: 44, color: "#F8FAFC", letterSpacing: 2 }}>1 ENTRE</div>
            <div style={{ fontFamily: F.anton, fontSize: 170, lineHeight: 1.05, color: ORO, fontVariantNumeric: "tabular-nums" }}>{miles(contador)}</div>
            <div style={{ fontFamily: F.inter, fontWeight: 900, fontSize: 40, color: "#F8FAFC" }}>décimos del mismo sorteo</div>
          </div>
        </div>
      ) : null}

      {/* HUD (protagonista, arriba) */}
      <div style={{ position: "absolute", top: 230, left: 90, right: 120, display: "flex", justifyContent: "center", opacity: hudFuera }}>
        <div style={{ position: "relative", width: "100%", background: "#0B1220", border: `8px solid ${e.color}`, borderRadius: 34, padding: "16px 20px 18px", textAlign: "center", scale: String(1 + 0.1 * golpe), boxShadow: `0 0 ${30 + 40 * golpe}px ${e.color}88, 0 14px 30px rgba(0,0,0,0.4)` }}>
          <div style={{ fontFamily: F.inter, fontWeight: 900, fontSize: 38, color: "#F8FAFC", letterSpacing: 2 }}>{e.arriba}</div>
          <div style={{ fontFamily: F.anton, fontSize: 176, lineHeight: 1.05, color: e.color, fontVariantNumeric: "tabular-nums" }}>{e.val}</div>
          <div style={{ fontFamily: F.inter, fontWeight: 800, fontSize: e.sub.length > 30 ? 32 : 44, color: "#E2E8F0", lineHeight: 1.2 }}>{e.sub}</div>
          {preguntas > 0 ? <div style={{ fontFamily: F.anton, fontSize: 80, color: ORO, opacity: preguntas, lineHeight: 1 }}>???</div> : null}
          {/* progreso 1-2-3-4 */}
          <div style={{ display: "flex", justifyContent: "center", gap: 18, marginTop: 10 }}>
            {["PREMIO", "LIBRES", "HACIENDA", "NETO"].map((n, i) => (
              <div key={n} style={{ fontFamily: F.inter, fontWeight: 900, fontSize: 24, padding: "4px 12px", borderRadius: 999, background: i + 1 <= paso ? e.color : "#1E293B", color: i + 1 <= paso ? "#0B1220" : "#64748B" }}>
                {i + 1} {n}
              </div>
            ))}
          </div>
        </div>
      </div>

      {t < 0.9 ? <Chispas en={0.05} x={540} y={1000} color={ORO} n={34} /> : null}
      {t < 0.9 ? <Chispas en={0.15} x={540} y={1000} color={ROJO} n={22} /> : null}
      {t >= tTres && t < tTres + 0.8 ? <Chispas en={tTres + 0.3} x={540} y={420} color={VERDE} n={24} /> : null}
      {t > tEs - 0.2 && t < tNegro ? <Aviso y={720} caja texto="Contenido informativo, no es asesoramiento financiero." /> : null}
      {t >= tNegro ? <div style={{ position: "absolute", inset: 0, background: "#000" }} /> : null}

      {/* sonido */}
      <Sfx s="impacto" volumen={0.45} en={0.02} />
      <Sfx s="pop" volumen={0.4} en={tMill + 0.05} />
      <Sfx s="ding" volumen={0.35} en={tMill + 0.35} />
      <Sfx s="whoosh" volumen={0.3} en={tProm} />
      <SfxX s="sfx/sello.mp3" volumen={0.4} en={tPrimeros + 0.2} />
      <Sfx s="swoosh" volumen={0.35} en={tQuien + 0.9} />
      <SfxX s="sfx/papel.mp3" volumen={0.55} en={tTris - 0.05} />
      <SfxX s="sfx/resta.mp3" volumen={0.35} en={tSetenta} />
      <Sfx s="tick" volumen={0.3} en={tSetenta + 0.3} />
      <Sfx s="tick" volumen={0.3} en={tSetenta + 0.6} />
      <Sfx s="pop" volumen={0.35} en={tRico} />
      <Sfx s="whoosh" volumen={0.4} en={tRem + 0.8} />
      <Sfx s="impacto" volumen={0.4} en={tNegro} />
    </div>
  );
};

const Negro: React.FC<{ inicios: Inicios }> = ({ inicios }) => {
  const t = useSeg();
  const fin = (inicios.remate.escena + inicios.remate.dur) / 30;
  return t >= fin - 0.35 ? <div style={{ position: "absolute", inset: 0, background: "#000" }} /> : null;
};

const ESCENAS: DefEscena[] = ["hook", "millonario", "libres", "quien", "hacienda", "setenta", "sigo", "remate"].map((id) => ({
  id,
  render: () => null,
}));

export const W5113: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5113}
      pista="sunlight.mp3"
      nivelMusica={0.8}
      subtitulos="caja"
      subY={440}
      fondoFijo={({ inicios }) => <Escena inicios={inicios} voz={voz} />}
      capa={({ inicios }) => <Negro inicios={inicios} />}
    />
  ) : null;
