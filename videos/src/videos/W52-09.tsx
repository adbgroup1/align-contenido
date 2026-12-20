import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Bocadillo, Chispas, DefEscena, Inicios, Montaje, Personaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, clamp, en, entrada, F, useSeg } from "../estilos";
import { FT, Ticket, TICKET } from "../estilos/ticket";
import type { LineaTicket } from "../estilos/ticket";

// W52-09 · «Tu verdadero amor te regaló 52.983 $» (los doce días de Navidad) · Reel · ESTILO ticket.
// FORMATO: el coste que suma por pieza. HUD arriba (TOTAL + 12 chapas, PROGRESO 1→12) + impresora térmica en el
// salón. El Novio (suéter rojo con reno) persigue el tique; los gaiteros piden aguinaldo; los tamborileros fichan.
// Cifras SOLO del guion (PNC Christmas Price Index 2026): 52.983,24 US$, +2,7 % vs 2025; cosas +1,6 %, personas
// +3,3 %; tamborileros +8,4 % (4.450 US$). Sin precio inventado por regalo: el tique solo lista los regalos.
// Sin logotipo de PNC; letra tradicional (dominio público), sin grabaciones.

export const EXTRA_W5209: Record<string, number> = { hook: -0.1, cancion: -0.15, perdiz: -0.1, pero: 0.1, cosas: 0, doce: 0.25, tambores: 0.2, cta: 1.3 };

const SfxX: React.FC<{ s: string; en?: number; volumen?: number }> = ({ s, en: e = 0, volumen = 0.4 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(e * fps))} layout="none" durationInFrames={Math.round(2.5 * fps)}>
      <Audio src={staticFile(s)} volume={volumen} />
    </Sequence>
  );
};

const ORO = "#FACC15";
const ROJO = "#DC2626";
const CREMA = "#FFF7E6";
const NOCHE = "#0B1220";

const miles = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const REGALOS = [
  "PERDIZ EN UN PERAL",
  "TÓRTOLAS",
  "GALLINAS FRANCESAS",
  "PÁJAROS CANTORES",
  "ANILLOS DE ORO",
  "OCAS PONIENDO",
  "CISNES NADANDO",
  "LECHERAS",
  "DAMAS BAILANDO",
  "SEÑORES SALTANDO",
  "GAITEROS",
  "TAMBORILEROS",
];

/* ---------- dibujos pequeños ---------- */
const Reno: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <svg width={70 * s} height={70 * s} viewBox="-35 -35 70 70" style={{ position: "absolute", left: x - 35 * s, top: y - 35 * s, overflow: "visible" }}>
    <path d="M -12 -14 l -10 -16 m 4 6 l -10 -2 M 12 -14 l 10 -16 m -4 6 l 10 -2" stroke="#FDE68A" strokeWidth={4} strokeLinecap="round" fill="none" />
    <ellipse cx={0} cy={2} rx={15} ry={18} fill="#92400E" />
    <circle cx={-6} cy={-2} r={2.6} fill="#111" />
    <circle cx={6} cy={-2} r={2.6} fill="#111" />
    <circle cx={0} cy={14} r={6} fill="#EF4444" />
  </svg>
);

/** Muñequito de oficio (gaitero, bailarina, tamborilero), cara simple; `tambor` añade tambor y baquetas. */
const Mini: React.FC<{ x: number; y: number; color: string; s?: number; tambor?: boolean; gaita?: boolean; t: number; fase?: number; boca?: boolean }> = ({ x, y, color, s = 1, tambor, gaita, t, fase = 0, boca }) => {
  const b = Math.sin(t * 9 + fase);
  return (
    <svg width={90 * s} height={150 * s} viewBox="-45 -130 90 150" style={{ position: "absolute", left: x - 45 * s, top: y - 130 * s, overflow: "visible" }}>
      <ellipse cx={0} cy={16} rx={30} ry={6} fill="#000" opacity={0.25} />
      <rect x={-20} y={-60} width={40} height={70} rx={18} fill={color} />
      <circle cx={0} cy={-84} r={26} fill="#FCD9B6" />
      <rect x={-24} y={-118} width={48} height={18} rx={6} fill={tambor ? "#1E3A8A" : color} />
      <circle cx={-9} cy={-86} r={3.5} fill="#111" />
      <circle cx={9} cy={-86} r={3.5} fill="#111" />
      {boca ? <ellipse cx={0} cy={-72} rx={6} ry={3 + 3 * Math.abs(b)} fill="#111" /> : <path d="M -7 -74 q 7 6 14 0" stroke="#111" strokeWidth={3} fill="none" />}
      {tambor ? (
        <g>
          <rect x={-26} y={-22} width={52} height={30} rx={6} fill="#F8FAFC" stroke={ROJO} strokeWidth={5} />
          <path d="M -26 -16 L 26 2 M -26 2 L 26 -16" stroke={ROJO} strokeWidth={3} />
          <line x1={-30} y1={-48} x2={-10} y2={-24 - 8 * b} stroke="#78350F" strokeWidth={5} strokeLinecap="round" />
          <line x1={30} y1={-48} x2={10} y2={-24 + 8 * b} stroke="#78350F" strokeWidth={5} strokeLinecap="round" />
        </g>
      ) : null}
      {gaita ? (
        <g>
          <ellipse cx={18} cy={-38} rx={20} ry={14} fill="#7C2D12" />
          <line x1={18} y1={-50} x2={34} y2={-96} stroke="#111" strokeWidth={5} />
          <line x1={26} y1={-46} x2={46} y2={-84} stroke="#111" strokeWidth={5} />
        </g>
      ) : null}
    </svg>
  );
};

/* ---------- reloj de fichar ---------- */
const RelojFichar: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <div style={{ position: "absolute", left: x - 110, top: y - 150, width: 220, height: 300 }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: 24, background: "linear-gradient(180deg,#475569,#1E293B)", boxShadow: "0 12px 30px rgba(0,0,0,0.5)" }} />
    <svg width={220} height={180} viewBox="-110 -90 220 180" style={{ position: "absolute", left: 0, top: 10 }}>
      <circle r={72} fill={CREMA} stroke="#111" strokeWidth={6} />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1={0} y1={-60} x2={0} y2={-50} stroke="#111" strokeWidth={4} transform={`rotate(${i * 30})`} />
      ))}
      <line x1={0} y1={0} x2={0} y2={-46} stroke="#111" strokeWidth={6} strokeLinecap="round" transform={`rotate(${t * 240})`} />
      <line x1={0} y1={0} x2={0} y2={-30} stroke="#111" strokeWidth={8} strokeLinecap="round" transform={`rotate(${t * 20})`} />
      <circle r={6} fill={ROJO} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, bottom: 34, height: 26, borderRadius: 6, background: "#0B0B0E" }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 70, textAlign: "center", fontFamily: F.anton, fontSize: 34, color: CREMA }}>ENTRADA</div>
  </div>
);

/* ---------- celular ---------- */
const Cel: React.FC<{ x: number; y: number; etiqueta: string; color: string; brillo?: number }> = ({ x, y, etiqueta, color, brillo = 0 }) => (
  <div style={{ position: "absolute", left: x - 130, top: y - 230, width: 260, height: 460, borderRadius: 40, background: "#111827", border: `8px solid ${color}`, boxShadow: `0 0 ${20 + 60 * brillo}px ${color}aa` }}>
    <div style={{ position: "absolute", left: 18, right: 18, top: 30, bottom: 30, borderRadius: 22, background: "#1F2937", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: F.anton, fontSize: 64, color }}>{etiqueta}</div>
    </div>
  </div>
);

/* ---------- la escena continua ---------- */
const Salon: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = (id: string, pre: string, def = 0) => {
    const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => x.t.replace(/[¡¿«…!?:.,]/g, "").toLowerCase().startsWith(pre.toLowerCase()));
    return en(inicios, id, p?.inicio ?? def);
  };
  const ini = (id: string) => en(inicios, id, 0);
  const fin = (inicios.cta.escena + inicios.cta.dur) / 30;

  const tCan = ini("cancion");
  const tNavidena = w("cancion", "navideña", 2.06);
  const tSorp = w("cancion", "más", 3.64);
  const tPer = ini("perdiz");
  const tDos = w("perdiz", "dos", 1.0);
  const tCinco = w("perdiz", "cinco", 1.96);
  const tCabe = w("perdiz", "tique", 3.88);
  const tPero = ini("pero");
  const tNing = w("pero", "ningún", 1.82);
  const tCosas = ini("cosas");
  const tUno = w("cosas", "uno", 1.88);
  const tPers = w("cosas", "personas", 4.38);
  const tTresP = w("cosas", "tres", 5.3);
  const tDoce = ini("doce");
  const tDia12 = w("doce", "doce", 1.92);
  const tTam = ini("tambores");
  const tOcho = w("tambores", "ocho", 1.76);
  const tAbar = w("tambores", "abaratan", 5.41);
  const tHora = w("tambores", "hora", 6.77);
  const tCta = ini("cta");
  const tAmor = w("cta", "amor", 1.52);
  const tCuenta = w("cta", "cuenta", 3.27);

  // ---- progreso: día encendido
  const dia = t < tCan + 0.4 ? 0 : t < tDos ? 1 : t < tCinco ? 2 + Math.floor(interpolate(t, [tDos, tCinco], [0, 2.99], clamp)) : t < tDoce ? 5 : t < tDia12 ? 5 + Math.floor(interpolate(t, [tDoce, tDia12], [0, 6.99], clamp)) : t < tOcho - 0.15 ? 11 : 12;
  const diaHud = Math.max(dia, t < tCan + 0.4 ? 0 : 1);

  // ---- total: corre en el gancho, salta con los tamborileros
  const total = t < tTam ? interpolate(t, [0, 3.9], [48530, 52983], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 }) : 52983;
  const saltoTotal = t >= tOcho ? Math.exp(-(t - tOcho) * 6) : 0;

  // ---- tique
  const lineas: LineaTicket[] = [];
  const impr = (i: number, s: number) => lineas.push({ en: s, concepto: `${i + 1} ${REGALOS[i]}`, tipo: "linea" });
  impr(0, -1);
  impr(1, -1);
  impr(2, 0.6);
  impr(3, 1.2);
  impr(4, 1.8);
  const largoExtra = interpolate(t, [tCinco, tCabe + 0.6], [0, 1500], { ...clamp, easing: (x) => x * x });
  const tiqueFuera = interpolate(t, [tPero - 0.1, tPero + 0.2], [1, 0], clamp);
  // tira de papel que cruza el suelo hacia la puerta
  const tira = interpolate(t, [tCabe - 0.3, tCabe + 1.0], [0, 1], clamp);

  // ---- el Novio
  const persigue = t >= tCabe - 0.2 && t < tPero;
  const novioX = persigue ? interpolate(t, [tCabe - 0.2, tPero], [250, 1180], clamp) : 250;
  const novioOn = t < tPero || (t >= tCta - 0.05);

  // ---- escena 4: línea tapada
  const kTapa = entrada(t, tPero + 0.05, 0.35);
  const tapaFuera = interpolate(t, [tCosas - 0.1, tCosas + 0.15], [1, 0], clamp);
  // ---- escena 5: montones
  const kMont = t >= tCosas - 0.05 && t < tDoce ? 1 : 0;
  const hCosas = interpolate(t, [tUno, tUno + 0.8], [0, 1.6], clamp);
  const hPers = interpolate(t, [tTresP, tTresP + 0.8], [0, 3.3], clamp);
  // ---- escena 6/7: chapa 12 tiembla, tamborileros
  const tiembla = t >= tDoce && t < tOcho - 0.15 ? Math.sin(t * 60) * 7 : 0;
  const kTam = t >= tTam - 0.05 && t < tCta ? 1 : 0;
  // ---- cierre
  const kCta = t >= tCta - 0.05 ? 1 : 0;
  const vuelo = interpolate(t, [tAmor - 0.2, tAmor + 0.6], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });

  // rótulo central
  let rot: { txt: string; sub?: string; color: string; desde: number } | null = null;
  if (t < tCan) rot = { txt: "TU VERDADERO AMOR TE REGALÓ", color: CREMA, desde: -1 };
  else if (t < tPer) rot = { txt: "«LOS DOCE DÍAS DE NAVIDAD»", sub: t >= tSorp ? "¿QUÉ SUBIÓ MÁS?" : undefined, color: ORO, desde: tCan };
  else if (t < tPero) rot = { txt: "+2,7 % FRENTE A 2025", color: ORO, desde: tPer + 0.3 };
  else if (t < tCosas) rot = null;
  else if (t < tDoce) rot = null;
  else if (t < tTam) rot = { txt: "EL GANADOR DEL AÑO…", color: ORO, desde: tDoce };
  else rot = null;

  const sac = [0.02, tOcho, tDia12].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 11) : 0), 0);
  const dx = Math.sin(t * 90) * 12 * sac;
  const dy = Math.cos(t * 77) * 9 * sac;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: `linear-gradient(180deg, #4A2E1F 0%, ${TICKET.fondo} 55%, #22160F 100%)` }}>
      {/* papel pintado y suelo */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={i * 90} y={0} width={45} height={1250} fill="#FFFFFF" opacity={0.03} />
        ))}
        <rect x={0} y={1250} width={1080} height={670} fill="#2A1A10" />
        {Array.from({ length: 8 }, (_, i) => (
          <line key={i} x1={0} y1={1270 + i * 60} x2={1080} y2={1270 + i * 60} stroke="#3B2618" strokeWidth={4} />
        ))}
        {/* puerta a la derecha */}
        <rect x={930} y={820} width={170} height={430} rx={8} fill="#1A0F08" opacity={t >= tCabe - 0.5 && t < tPero ? 1 : 0} />
        {/* guirnalda */}
        <path d="M -20 205 Q 270 275 540 205 Q 810 135 1100 205" stroke="#14532D" strokeWidth={14} fill="none" />
        {Array.from({ length: 13 }, (_, i) => {
          const x = i * 90;
          const y = 205 + Math.sin((i / 12) * Math.PI * 2) * -36 + 14;
          const on = Math.floor(t * 3 + i) % 2 === 0;
          return <circle key={i} cx={x} cy={y} r={11} fill={[ROJO, ORO, "#60A5FA", "#4ADE80"][i % 4]} opacity={on ? 1 : 0.35} />;
        })}
      </svg>

      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        {/* tique en la impresora (escenas 1-3) */}
        {tiqueFuera > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: tiqueFuera }}>
            <Ticket x={470} y={700} ancho={560} desde={-1} cabecera={["LOS 12 DÍAS", "DE NAVIDAD · 2026"]} lineas={lineas} largoExtra={largoExtra} />
            {tira > 0 ? (
              <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
                <path d={`M 470 1240 Q 620 ${1300} ${470 + 640 * tira} 1290`} stroke={TICKET.papel} strokeWidth={70} fill="none" strokeLinecap="butt" opacity={0.95} />
              </svg>
            ) : null}
          </div>
        ) : null}

        {/* el Novio */}
        {novioOn ? (
          <div style={{ position: "absolute", inset: 0, opacity: kCta ? 1 : 1 }}>
            <Personaje
              x={kCta ? 300 : novioX}
              y={1250}
              escala={1.25}
              color="#B91C1C"
              expresion={kCta ? "feliz" : persigue ? "sorpresa" : "feliz"}
              pose={kCta ? "senala" : persigue ? "brazos-arriba" : "brazos-arriba"}
              mirar={persigue ? "der" : "frente"}
              anda={persigue}
              accesorio="santa"
              colorAccesorio={ROJO}
              semilla={3}
            />
            <Reno x={kCta ? 300 : novioX} y={1250 - 75 * 1.25} s={1.05} />
          </div>
        ) : null}
        {t >= tCabe - 0.1 && t < tPero ? <div style={{ fontFamily: F.inter }}><Bocadillo texto="¿Y dónde guardo once gaiteros?" x={600} y={720} ancho={500} size={44} delay={tCabe - 0.1} colaX={-140} /></div> : null}

        {/* escena 4: la línea tapada */}
        {t >= tPero && tapaFuera > 0 ? (
          <div style={{ position: "absolute", left: 140, right: 140, top: 640, opacity: tapaFuera, scale: String(0.6 + 0.4 * kTapa), rotate: "-3deg" }}>
            <div style={{ background: TICKET.papel, padding: "30px 40px", boxShadow: "0 18px 40px rgba(0,0,0,0.5)", fontFamily: FT.mono, color: TICKET.tinta }}>
              <div style={{ fontSize: 36, opacity: 0.55 }}>5 ANILLOS DE ORO</div>
              <div style={{ fontSize: 36, opacity: 0.55 }}>9 DAMAS BAILANDO</div>
              <div style={{ position: "relative", fontSize: 44, fontWeight: 700, margin: "12px 0" }}>
                LO QUE MÁS SUBIÓ
                <div style={{ position: "absolute", left: -20, right: -20, top: -10, bottom: -10, background: "#E5D9A8", opacity: interpolate(t, [tNing - 0.2, tNing + 0.1], [0, 0.97], clamp), rotate: "2deg", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.anton, fontSize: 80, color: ROJO }}>
                  ¿ ? ¿ ?
                </div>
              </div>
              <div style={{ fontSize: 36, opacity: 0.55 }}>11 GAITEROS</div>
            </div>
          </div>
        ) : null}

        {/* escena 5: cosas contra personas */}
        {kMont ? (
          <div style={{ position: "absolute", inset: 0 }}>
            {/* barras-montón */}
            {[
              { x: 290, h: hCosas, etq: "COSAS", val: "+1,6 %", color: "#60A5FA", t0: tUno },
              { x: 790, h: hPers, etq: "PERSONAS", val: "+3,3 %", color: ORO, t0: tTresP },
            ].map((m) => (
              <div key={m.etq}>
                <div style={{ position: "absolute", left: m.x - 170, width: 340, top: 1240 - m.h * 130, height: m.h * 130, borderRadius: "24px 24px 0 0", background: m.color, boxShadow: "0 0 40px rgba(0,0,0,0.4)" }} />
                <div style={{ position: "absolute", left: m.x - 220, width: 440, top: 560, textAlign: "center", opacity: entrada(t, m.etq === "COSAS" ? tCosas : tPers - 0.1, 0.3) }}>
                  <div style={{ fontFamily: F.anton, fontSize: 72, color: CREMA, lineHeight: 1 }}>{m.etq}</div>
                  <div style={{ fontFamily: F.anton, fontSize: 130, color: m.color, lineHeight: 1.05, scale: String(t >= m.t0 ? 1 + 0.25 * Math.exp(-(t - m.t0) * 6) : 0) }}>{m.val}</div>
                </div>
              </div>
            ))}
            {/* encima: pájaros y anillos / bailarinas y gaiteros */}
            {hCosas > 0.3 ? (
              <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
                {[0, 1, 2].map((i) => (
                  <g key={i} transform={`translate(${220 + i * 70} ${1240 - hCosas * 130 - 22 - (i === 1 ? 20 : 0)})`}>
                    <ellipse rx={26} ry={18} fill={i === 1 ? "#A3A3A3" : "#B45309"} />
                    <circle cx={20} cy={-14} r={11} fill={i === 1 ? "#A3A3A3" : "#B45309"} />
                    <path d="M 30 -14 l 10 3 l -10 3 z" fill={ORO} />
                    <circle cx={22} cy={-16} r={2.5} fill="#111" />
                  </g>
                ))}
                <circle cx={290} cy={1240 - hCosas * 130 - 80} r={22} fill="none" stroke={ORO} strokeWidth={8} />
              </svg>
            ) : null}
            {hPers > 0.3 ? (
              <>
                {[0, 1, 2, 3].map((i) => (
                  <Mini key={i} x={680 + i * 72} y={1240 - hPers * 130 + 2} color={i % 2 ? "#7C3AED" : "#15803D"} s={0.85} gaita={i % 2 === 0} t={t} fase={i} boca={i === 1 && t >= tTresP + 0.6} />
                ))}
                {t >= tTresP + 0.5 ? <div style={{ fontFamily: F.inter }}><Bocadillo texto="¿Y nuestro aguinaldo?" x={470} y={830} ancho={380} size={42} delay={tTresP + 0.5} colaX={150} /></div> : null}
              </>
            ) : null}
          </div>
        ) : null}

        {/* escena 6/7: los tamborileros fichan */}
        {kTam ? (
          <div style={{ position: "absolute", inset: 0 }}>
            <RelojFichar x={170} y={1080} t={t} />
            {Array.from({ length: 12 }, (_, i) => {
              const sale = tTam + 0.15 + i * 0.32;
              const x = interpolate(t, [sale, sale + 1.2], [1180 + i * 20, 370 + (i % 6) * 118], { ...clamp, easing: (k) => 1 - (1 - k) ** 2 });
              const y = i < 6 ? 1150 : 1260;
              return <Mini key={i} x={x} y={y} color={ROJO} s={1.15} tambor t={t} fase={i * 0.7} />;
            })}
            <div style={{ position: "absolute", left: 90, right: 120, top: 540, textAlign: "center" }}>
              <div style={{ fontFamily: F.anton, fontSize: 84, color: CREMA, lineHeight: 1, opacity: entrada(t, tTam + 0.1, 0.3) }}>12 TAMBORILEROS</div>
              <div style={{ fontFamily: F.anton, fontSize: 190, color: ORO, lineHeight: 1.05, scale: String(t >= tOcho ? 1 + 0.3 * Math.exp(-(t - tOcho) * 5) : 0), textShadow: "0 8px 0 #7C2D12" }}>+8,4 %</div>
              <div style={{ display: "inline-block", fontFamily: FT.mono, fontWeight: 700, fontSize: 46, background: TICKET.papel, color: TICKET.tinta, padding: "4px 24px", rotate: "-2deg", opacity: entrada(t, tOcho + 1.0, 0.3) }}>4.450 $</div>
              <div style={{ marginTop: 18, fontFamily: F.inter, fontWeight: 900, fontSize: 40, color: CREMA, opacity: entrada(t, tAbar, 0.3) }}>
                LAS COSAS SE ABARATAN · <span style={{ color: ORO, opacity: t >= tHora ? 1 : 0 }}>UNA HORA DE ALGUIEN, NO</span>
              </div>
            </div>
          </div>
        ) : null}

        {/* escena 8: CTA */}
        {kCta ? (
          <div style={{ position: "absolute", inset: 0 }}>
            <div style={{ position: "absolute", left: 90, right: 120, top: 480, textAlign: "center", scale: String(entrada(t, tCta, 0.35)) }}>
              <div style={{ display: "inline-block", fontFamily: F.anton, fontSize: 92, lineHeight: 1.05, color: NOCHE, background: ORO, padding: "8px 30px", borderRadius: 22, border: "6px solid #111", rotate: "-2deg" }}>
                ENVÍASELO A TU
                <br />
                VERDADERO AMOR
              </div>
            </div>
            <Cel x={560} y={950} etiqueta="TÚ" color="#60A5FA" brillo={vuelo < 0.1 ? 1 : 0} />
            <Cel x={870} y={950} etiqueta="AMOR" color={ROJO} brillo={vuelo > 0.9 ? 1 : 0} />
            <div style={{ position: "absolute", left: interpolate(vuelo, [0, 1], [480, 790]), top: 900 - Math.sin(vuelo * Math.PI) * 180, width: 150, height: 90, background: TICKET.papel, rotate: `${vuelo * 360}deg`, boxShadow: "0 8px 20px rgba(0,0,0,0.5)", fontFamily: FT.mono, fontWeight: 700, fontSize: 22, color: TICKET.tinta, display: "flex", alignItems: "center", justifyContent: "center", opacity: t >= tAmor - 0.2 ? 1 : 0 }}>
              52.983 $
            </div>
            {t >= tCuenta ? (
              <div style={{ position: "absolute", left: 120, right: 120, top: 1230, textAlign: "center", fontFamily: F.inter, fontWeight: 700, fontSize: 26, color: "#E7D8C9", opacity: entrada(t, tCuenta, 0.3) }}>
                Según el índice de Navidad de PNC (un juego anual de un banco de EE. UU.)
              </div>
            ) : null}
            {t >= tCuenta ? <Aviso y={1300} texto="Contenido informativo, no es asesoramiento financiero." /> : null}
          </div>
        ) : null}
      </div>

      {/* rótulo central */}
      {rot ? (
        <div style={{ position: "absolute", top: 540, left: 90, right: 120, textAlign: "center", scale: String(rot.desde < 0 ? 1 : entrada(t, rot.desde, 0.3)) }}>
          <div style={{ display: "inline-block", fontFamily: F.anton, fontSize: rot.txt.length > 22 ? 70 : 84, lineHeight: 1.05, color: rot.color, background: "rgba(11,18,32,0.82)", padding: "6px 26px", borderRadius: 18 }}>{rot.txt}</div>
          {rot.sub ? <div style={{ fontFamily: F.anton, fontSize: 64, color: ROJO, marginTop: 6, scale: String(entrada(t, tSorp, 0.25)) }}>{rot.sub}</div> : null}
        </div>
      ) : null}

      {/* HUD: total + 12 chapas */}
      <div style={{ position: "absolute", top: 232, left: 90, right: 120, display: "flex", flexDirection: "column", alignItems: "center", opacity: 1 - interpolate(t, [tCta - 0.1, tCta + 0.2], [0, 0.0], clamp) }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18, background: NOCHE, border: `6px solid ${t >= tOcho ? ORO : CREMA}`, borderRadius: 26, padding: "2px 26px", scale: String(1 + 0.12 * saltoTotal) }}>
          <span style={{ fontFamily: F.inter, fontWeight: 900, fontSize: 34, color: CREMA }}>TOTAL</span>
          <span style={{ fontFamily: F.anton, fontSize: 104, color: ORO, fontVariantNumeric: "tabular-nums", lineHeight: 1.1 }}>{miles(total)} $</span>
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
          {Array.from({ length: 12 }, (_, i) => {
            const on = i < dia;
            const es12 = i === 11;
            return (
              <div
                key={i}
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: 31,
                  background: on ? (es12 ? ROJO : ORO) : "#1E293B",
                  border: `4px solid ${on ? "#111" : "#334155"}`,
                  color: on ? "#111" : "#64748B",
                  fontFamily: F.anton,
                  fontSize: 32,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  translate: es12 ? `${tiembla}px 0` : undefined,
                  scale: on && i === dia - 1 ? "1.15" : "1",
                }}
              >
                {es12 && !on && t >= tDoce ? "?" : i + 1}
              </div>
            );
          })}
        </div>
        {diaHud > 0 && t < tCta ? (
          <div style={{ marginTop: 10, fontFamily: F.inter, fontWeight: 900, fontSize: 30, color: CREMA, background: "rgba(0,0,0,0.45)", padding: "2px 16px", borderRadius: 999 }}>
            DÍA {diaHud} DE 12{dia < 12 && t >= tDoce ? " · ¿?" : ""}
          </div>
        ) : null}
      </div>

      {t < 0.9 ? <Chispas en={0.05} x={540} y={330} color={ORO} n={30} /> : null}
      {t >= tOcho && t < tOcho + 0.9 ? <Chispas en={tOcho} x={540} y={620} color={ORO} n={34} /> : null}
      {t >= fin - 0.3 ? <div style={{ position: "absolute", inset: 0, background: "#000", opacity: interpolate(t, [fin - 0.3, fin], [0, 1], clamp) }} /> : null}

      {/* sonido */}
      <SfxX s="sfx/caja-registradora.mp3" volumen={0.4} en={0.05} />
      <Sfx s="pop" volumen={0.35} en={tCan + 0.4} />
      <Sfx s="ding" volumen={0.3} en={tNavidena} />
      <Sfx s="pop" volumen={0.3} en={tDos} />
      <Sfx s="pop" volumen={0.3} en={tCinco} />
      <SfxX s="sfx/papel.mp3" volumen={0.5} en={tCabe - 0.3} />
      <Sfx s="swoosh" volumen={0.3} en={tPero + 0.05} />
      <SfxX s="sfx/sello.mp3" volumen={0.35} en={tNing - 0.15} />
      <Sfx s="pop" volumen={0.35} en={tUno} />
      <Sfx s="impacto" volumen={0.35} en={tTresP} />
      <SfxX s="sfx/extra/bombo.wav" volumen={0.35} en={tDoce + 0.2} />
      <SfxX s="sfx/extra/bombo.wav" volumen={0.35} en={tDoce + 0.8} />
      <SfxX s="sfx/extra/bombo.wav" volumen={0.35} en={tDoce + 1.4} />
      <Sfx s="riser" volumen={0.3} en={tDia12 - 0.6} />
      <Sfx s="ding" volumen={0.4} en={tOcho} />
      <SfxX s="sfx/caja-registradora.mp3" volumen={0.35} en={tOcho + 1.0} />
      <Sfx s="whoosh" volumen={0.35} en={tAmor - 0.2} />
      <Sfx s="click" volumen={0.35} en={tAmor + 0.6} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "cancion", "perdiz", "pero", "cosas", "doce", "tambores", "cta"].map((id) => ({ id, render: () => null }));

export const W5209: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5209}
      pista="tech-synthpop.mp3"
      nivelMusica={0.8}
      subtitulos="caja"
      subY={440}
      fondoFijo={({ inicios }) => <Salon inicios={inicios} voz={voz} />}
    />
  ) : null;
