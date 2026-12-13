// W51-11 · «Nunca digas “dividimos a partes iguales” en la cena de fin de año» · H66 (cartel fijo con regla nueva y
// cerrada, no «parte N») + H70 (CTA a una persona concreta). 2D con personajes + cartel fijo arriba (RADAR #5) y
// cifra sobre la cabeza de cada uno (RADAR #6). Tía Chuy con su diseño de siempre (W51-04). Cuenta de la historia,
// no estadística: 9 + 74 + 30 = 113 $; 113 / 3 = 37,67 $; propina 1 $.
import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, Cara, clamp, en, entrada, F, useSeg } from "../estilos";
import type { Gesto } from "../estilos/objetos";
import { TiaChuy, Unas } from "./W51-04";

export const EXTRA_W5111: Record<string, number> = { hook: 1.5, ana: 0.9, tia: 0.2, bucle: 0.3, propina: 0.6, cierre: 1.4 };

const SfxX: React.FC<{ s: string; en?: number; volumen?: number }> = ({ s, en: e = 0, volumen = 0.4 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(e * fps))} layout="none" durationInFrames={Math.round(2.5 * fps)}>
      <Audio src={staticFile(s)} volume={volumen} />
    </Sequence>
  );
};

const AMARILLO = "#FACC15";
const MESA_Y = 1180;
const XS = { ana: 210, rodri: 540, tia: 870 };
const CABEZA_Y = 860;

/* ---------- Personajes de la cena ---------- */
const Ana: React.FC<{ gesto: Gesto; habla: boolean; hielo: number }> = ({ gesto, habla, hielo }) => (
  <svg width={300} height={520} viewBox="0 0 300 520" style={{ position: "absolute", left: XS.ana - 150, top: CABEZA_Y - 180, overflow: "visible", filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.3))" }}>
    <path d="M40 520 Q40 300 150 290 Q260 300 260 520 Z" fill="#9CA3AF" stroke="#111" strokeWidth={7} />
    <path d="M110 300 Q150 330 190 300" stroke="#6B7280" strokeWidth={8} fill="none" />
    {/* coleta */}
    <path d="M230 120 Q300 150 270 250 Q250 200 220 170 Z" fill="#3F2A1D" stroke="#111" strokeWidth={6} />
    <circle cx={150} cy={180} r={95} fill="#E8B48E" stroke="#111" strokeWidth={7} />
    <path d="M58 160 Q70 80 150 78 Q230 80 242 160 Q200 115 150 118 Q100 115 58 160 Z" fill="#3F2A1D" />
    <Cara x={150} y={185} escala={0.8} gesto={gesto} habla={habla} pestanas semilla={3} />
    {hielo > 0 ? <rect x={30} y={60} width={240} height={460} rx={40} fill="#BAE6FD" opacity={0.55 * hielo} stroke="#E0F2FE" strokeWidth={8} /> : null}
  </svg>
);

const Rodri: React.FC<{ gesto: Gesto; habla: boolean; t: number; mano: number }> = ({ gesto, habla, t, mano }) => (
  <svg width={320} height={540} viewBox="0 0 320 540" style={{ position: "absolute", left: XS.rodri - 160, top: CABEZA_Y - 200, overflow: "visible", filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.3))" }}>
    <defs>
      <pattern id="flores5111" width="60" height="60" patternUnits="userSpaceOnUse">
        <rect width="60" height="60" fill="#0EA5E9" />
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx={30 + Math.cos((a * Math.PI) / 180) * 9} cy={30 + Math.sin((a * Math.PI) / 180) * 9} rx={7} ry={5} fill="#FDE047" transform={`rotate(${a} ${30 + Math.cos((a * Math.PI) / 180) * 9} ${30 + Math.sin((a * Math.PI) / 180) * 9})`} />
        ))}
        <circle cx={30} cy={30} r={5} fill="#F97316" />
      </pattern>
    </defs>
    {/* brazo levantado */}
    <g transform={`rotate(${-150 * mano + 6 * Math.sin(t * 8) * mano} 270 340)`}>
      <rect x={250} y={330} width={44} height={150} rx={22} fill="url(#flores5111)" stroke="#111" strokeWidth={6} />
      <circle cx={272} cy={486} r={28} fill="#C68B59" stroke="#111" strokeWidth={6} />
    </g>
    <path d="M30 540 Q30 310 160 300 Q290 310 290 540 Z" fill="url(#flores5111)" stroke="#111" strokeWidth={7} />
    <path d="M130 304 L160 360 L190 304" fill="#F8FAFC" stroke="#111" strokeWidth={5} />
    <circle cx={160} cy={190} r={100} fill="#C68B59" stroke="#111" strokeWidth={7} />
    <path d="M62 170 Q60 86 160 82 Q262 86 258 170 Q240 120 200 128 Q160 100 120 128 Q80 120 62 170 Z" fill="#1F2937" />
    <Cara x={160} y={195} escala={0.84} gesto={gesto} habla={habla} semilla={7} />
  </svg>
);

/* ---------- Mesa con lo que pidió cada uno ---------- */
const Mesa: React.FC<{ t: number; moneda: number }> = ({ t, moneda }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    <rect x={-20} y={MESA_Y} width={1120} height={760} fill="#7F1D1D" />
    <rect x={-20} y={MESA_Y} width={1120} height={30} fill="#991B1B" />
    {Array.from({ length: 12 }, (_, i) => (
      <path key={i} d={`M${i * 100} ${MESA_Y + 30} L${i * 100 + 50} ${MESA_Y + 70} L${i * 100 + 100} ${MESA_Y + 30}`} fill="#FDE68A" opacity={0.25} />
    ))}
    {/* Ana: ensalada y vaso de agua */}
    <ellipse cx={170} cy={MESA_Y + 60} rx={90} ry={26} fill="#F8FAFC" stroke="#111" strokeWidth={5} />
    {[0, 1, 2, 3, 4].map((i) => (
      <circle key={i} cx={130 + i * 20} cy={MESA_Y + 48 - (i % 2) * 8} r={16} fill={i % 2 ? "#22C55E" : "#16A34A"} stroke="#111" strokeWidth={3} />
    ))}
    <rect x={262} y={MESA_Y - 30} width={46} height={80} rx={8} fill="#BAE6FD" opacity={0.85} stroke="#111" strokeWidth={4} />
    {/* Rodri: tres cócteles con sombrillita */}
    {[0, 1, 2].map((i) => {
      const x = 430 + i * 110;
      return (
        <g key={i} transform={`rotate(${3 * Math.sin(t * 2 + i)} ${x} ${MESA_Y + 60})`}>
          <path d={`M${x - 40} ${MESA_Y - 60} L${x + 40} ${MESA_Y - 60} L${x} ${MESA_Y} Z`} fill={["#F472B6", "#FB923C", "#A78BFA"][i]} stroke="#111" strokeWidth={5} />
          <rect x={x - 4} y={MESA_Y} width={8} height={50} fill="#111" />
          <ellipse cx={x} cy={MESA_Y + 54} rx={30} ry={8} fill="#111" />
          <line x1={x + 10} y1={MESA_Y - 50} x2={x + 40} y2={MESA_Y - 120} stroke="#111" strokeWidth={4} />
          <path d={`M${x + 10} ${MESA_Y - 120} Q${x + 40} ${MESA_Y - 160} ${x + 72} ${MESA_Y - 116} Z`} fill={["#FDE047", "#22D3EE", "#F87171"][i]} stroke="#111" strokeWidth={4} />
        </g>
      );
    })}
    {/* Tía: plato con su tamal y copa */}
    <ellipse cx={880} cy={MESA_Y + 60} rx={90} ry={26} fill="#F8FAFC" stroke="#111" strokeWidth={5} />
    <rect x={840} y={MESA_Y + 30} width={80} height={34} rx={14} fill="#FCD34D" stroke="#111" strokeWidth={4} />
    {/* guirnaldas */}
    <path d="M-20 560 Q270 660 540 580 Q810 660 1100 560" stroke="#16A34A" strokeWidth={14} fill="none" />
    {Array.from({ length: 9 }, (_, i) => (
      <circle key={i} cx={60 + i * 120} cy={600 + 30 * Math.sin(i * 1.3)} r={14} fill={["#EF4444", AMARILLO, "#3B82F6"][i % 3]} opacity={0.6 + 0.4 * Math.sin(t * 4 + i)} />
    ))}
    {/* moneda de 1 $ */}
    {moneda > 0 ? (
      <g transform={`translate(560 ${interpolate(moneda, [0, 1], [MESA_Y - 300, MESA_Y + 110])}) rotate(${moneda * 360})`}>
        <circle r={44} fill={AMARILLO} stroke="#111" strokeWidth={6} />
        <text y={18} textAnchor="middle" fontFamily={F.anton} fontSize={48} fill="#111">1$</text>
      </g>
    ) : null}
  </svg>
);

/* ---------- Cifra sobre la cabeza ---------- */
const Cifra: React.FC<{ x: number; y: number; valor: string; color: string; k: number; golpe: number }> = ({ x, y, valor, color, k, golpe }) =>
  k <= 0 ? null : (
    <div style={{ position: "absolute", left: x - 160, top: y, width: 320, textAlign: "center", scale: String(Math.min(1.1, k) * (1 + 0.25 * golpe)) }}>
      <span style={{ background: "#0F172A", color, fontFamily: F.anton, fontSize: 76, padding: "2px 22px", borderRadius: 20, border: `5px solid ${color}`, boxShadow: "0 10px 24px rgba(0,0,0,0.35)" }}>{valor}</span>
    </div>
  );

const Cena: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const ini = (id: string) => en(inicios, id, 0);
  const w = (id: string, pre: string, def = 0) => {
    const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => x.t.replace(/[¡¿«…!?:.,]/g, "").toLowerCase().startsWith(pre.toLowerCase()));
    return en(inicios, id, p?.inicio ?? def);
  };
  const dur = (id: string) => voz.escenas.find((e) => e.id === id)!.segundos;
  const habla = (id: string) => t >= ini(id) && t < ini(id) + dur(id) - 0.1;
  const tFinHook = ini("hook") + dur("hook");
  const tCuenta = tFinHook + 0.15; // impresora
  const tAna = ini("ana");
  const tJunta = tAna - 0.55; // las cifras vuelan al centro
  const tVuelven = tAna - 0.05;
  const tTia = ini("tia");
  const tDividir = w("tia", "dividir", 3);
  const tBucle = ini("bucle");
  const tProp = ini("propina");
  const tYo = w("propina", "yo", 2.9);
  const tCierre = ini("cierre");

  // cifras
  const kCifras = entrada(t, tCuenta + 0.2, 0.3) * interpolate(t, [tCierre - 0.1, tCierre + 0.2], [1, 0], clamp);
  const vuelo = interpolate(t, [tJunta, tJunta + 0.35, tVuelven, tVuelven + 0.35], [0, 1, 1, 0], clamp);
  const iguales = t >= tVuelven;
  const golpeAna = iguales ? Math.exp(-(t - tVuelven) * 6) : 0;
  const pos = (x: number) => x + (540 - x) * vuelo;
  const yC = 560;
  // ticket de la impresora
  const kTicket = interpolate(t, [tCuenta, tCuenta + 1.0], [0, 1], clamp) * interpolate(t, [tTia - 0.2, tTia + 0.2], [1, 0], clamp);
  // zoom a Rodri en el bucle
  const zoom = interpolate(t, [tBucle, tProp + 0.2, tProp + 0.6], [1, 1.35, 1], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  const moneda = interpolate(t, [tYo + 0.1, tYo + 0.5], [0, 1], clamp);
  const hielo = interpolate(t, [tYo + 0.5, tYo + 0.8], [0, 1], clamp) * interpolate(t, [tCierre + 0.6, tCierre + 0.9], [1, 0], clamp);
  const unaRota = t >= tYo + 0.6;
  // gestos
  const gAna: Gesto = t < tCuenta ? "neutral" : t < tVuelven ? "feliz" : t < tTia + 1 ? "sorpresa" : t < tYo + 0.5 ? "triste" : "sorpresa";
  const gRodri: Gesto = t < tAna ? "feliz" : t < tBucle ? "coqueta" : t < tCierre ? "malvada" : "feliz";
  const gTia: Gesto = t < tTia ? "neutral" : t < tYo + 0.5 ? "malvada" : t < tCierre ? "enojo" : "malvada";
  // calculadora de las uñas
  const kCalc = interpolate(t, [tTia + 0.2, tTia + 0.6, tBucle, tBucle + 0.3], [0, 1, 1, 0], clamp);
  // brazo que señala a cámara en el cierre
  const kSenala = interpolate(t, [tCierre, tCierre + 0.4], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const sac = [0.02, tVuelven, tYo + 0.5].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 11) : 0), 0);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#1E1B4B" }}>
      <div style={{ position: "absolute", inset: 0, transformOrigin: "540px 700px", scale: "1.2" }}>
      <div style={{ position: "absolute", inset: 0, transformOrigin: `${XS.rodri}px 900px`, scale: String(zoom), translate: `${Math.sin(t * 90) * 12 * sac}px ${Math.cos(t * 70) * 8 * sac}px` }}>
        {/* pared con ventana de noche y luces */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <rect width={1080} height={1920} fill="#312E81" />
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={i} x={i * 110} y={0} width={55} height={MESA_Y} fill="#2E2A78" />
          ))}
          <rect x={360} y={250} width={360} height={260} rx={14} fill="#0B1026" stroke="#F8FAFC" strokeWidth={12} opacity={0.8} />
          {Array.from({ length: 12 }, (_, i) => (
            <circle key={i} cx={380 + ((i * 97) % 320)} cy={270 + ((i * 53) % 220)} r={3} fill="white" opacity={0.4 + 0.4 * Math.sin(t * 2 + i)} />
          ))}
        </svg>
        <Ana gesto={gAna} habla={habla("ana")} hielo={hielo} />
        <Rodri gesto={gRodri} habla={habla("hook") || habla("propina")} t={t} mano={interpolate(t, [0, 0.3, tFinHook, tFinHook + 0.3], [1, 1, 1, 0], clamp)} />
        <div style={{ position: "absolute", left: XS.tia - 210, top: CABEZA_Y - 120, width: 420, height: 600 }}>
          <svg width={420} height={600} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <path d="M60 600 Q60 330 210 320 Q360 330 360 600 Z" fill="#7C3AED" stroke="#111" strokeWidth={7} />
          </svg>
        </div>
        <TiaChuy x={XS.tia} y={CABEZA_Y + 60} escala={1.05} gesto={gTia} />
        <Mesa t={t} moneda={moneda} />
        {/* ticket */}
        {kTicket > 0 ? (
          <div style={{ position: "absolute", left: 360, top: MESA_Y + 100 - 300 * Math.min(1, kTicket), width: 360, height: 300 * Math.min(1, kTicket), whiteSpace: "nowrap", overflow: "hidden", background: "#F8FAFC", border: "4px solid #111", borderBottom: "none", fontFamily: "'Courier New', monospace", fontWeight: 900, fontSize: 28, color: "#111", padding: "10px 16px", boxSizing: "border-box" }}>
            <div>CUENTA · MESA 3</div>
            <div>ENSALADA ... 9</div>
            <div>CÓCTEL x3 . 74</div>
            <div>CENA ...... 30</div>
            <div style={{ borderTop: "3px dashed #111", marginTop: 6, fontSize: 40 }}>TOTAL  113 $</div>
          </div>
        ) : null}
        {/* calculadora que sale de las uñas */}
        {kCalc > 0 ? (
          <Unas desde={[1120, 1100]} hasta={[870, 1000]} k={kCalc}>
            <g transform="translate(60 -120) rotate(20)">
              <rect x={-60} y={-80} width={120} height={160} rx={14} fill="#9CA3AF" stroke="#111" strokeWidth={6} />
              <rect x={-46} y={-66} width={92} height={40} rx={6} fill="#A7C4A0" stroke="#111" strokeWidth={4} />
              <text x={40} y={-36} textAnchor="end" fontFamily="'Courier New', monospace" fontWeight={900} fontSize={26} fill="#111">÷3</text>
            </g>
          </Unas>
        ) : null}
        {/* uña rota */}
        {unaRota && t < tCierre ? (
          <div style={{ position: "absolute", left: 960, top: interpolate(t, [tYo + 0.6, tYo + 1.4], [900, 1500], clamp), rotate: `${(t - tYo) * 400}deg`, width: 0, height: 0, borderLeft: "22px solid transparent", borderRight: "22px solid transparent", borderTop: "60px solid #7C3AED" }} />
        ) : null}
        {/* cifras sobre las cabezas */}
        <Cifra x={pos(XS.ana)} y={yC} valor={iguales ? "37,67 $" : "9 $"} color={iguales ? "#EF4444" : "#22C55E"} k={kCifras} golpe={golpeAna} />
        <Cifra x={pos(XS.rodri)} y={yC - 40} valor={iguales ? "37,67 $" : "74 $"} color={iguales ? "#22C55E" : "#EF4444"} k={kCifras} golpe={0} />
        <Cifra x={pos(XS.tia)} y={yC} valor={iguales ? "37,67 $" : "30 $"} color={AMARILLO} k={kCifras} golpe={0} />
        {vuelo > 0.5 ? (
          <div style={{ position: "absolute", top: 650, width: "100%", textAlign: "center", fontFamily: F.anton, fontSize: 70, color: "white", textShadow: "0 6px 20px rgba(0,0,0,0.6)" }}>113 $ ÷ 3 = 37,67 $</div>
        ) : null}
        {/* propina */}
        {t >= tYo + 0.4 && t < tCierre + 0.2 ? (
          <div style={{ position: "absolute", left: 380, top: MESA_Y + 170, scale: String(entrada(t, tYo + 0.4, 0.3)), rotate: "-4deg" }}>
            <span style={{ background: AMARILLO, color: "#111", fontFamily: F.anton, fontSize: 70, padding: "2px 22px", borderRadius: 18, border: "5px solid #111" }}>PROPINA: 1 $</span>
          </div>
        ) : null}
        {t >= tBucle + 0.2 && t < tProp ? (
          <div style={{ position: "absolute", left: XS.rodri + 60, top: 700, fontFamily: F.anton, fontSize: 110, color: AMARILLO, scale: String(entrada(t, tBucle + 0.2, 0.3)), rotate: `${8 * Math.sin(t * 6)}deg` }}>⏳</div>
        ) : null}
      </div>
      </div>

      {/* cartel fijo (plantilla de la serie «Nunca digas») */}
      <div style={{ position: "absolute", top: 228, left: 90, right: 120, display: "flex", justifyContent: "center" }}>
        <div style={{ background: AMARILLO, color: "#111", border: "7px solid #111", borderRadius: 24, padding: "12px 22px", textAlign: "center", boxShadow: "0 12px 0 #111", rotate: "-1.5deg" }}>
          <div style={{ fontFamily: F.anton, fontSize: 54, letterSpacing: 2, color: "#DC2626" }}>NUNCA DIGAS:</div>
          <div style={{ fontFamily: F.anton, fontSize: 64, lineHeight: 1.05 }}>«DIVIDIMOS A PARTES IGUALES»</div>
        </div>
      </div>

      {/* cierre: brazo de la Tía a cámara + frase */}
      {kSenala > 0 ? (
        <>
          <Unas desde={[1120, 1500]} hasta={[700, 1020]} k={kSenala} />
          <div style={{ position: "absolute", top: 520, left: 90, right: 120, textAlign: "center", scale: String(entrada(t, tCierre + 0.1, 0.3)) }}>
            <div style={{ display: "inline-block", background: "white", color: "#111", fontFamily: F.anton, fontSize: 64, lineHeight: 1.1, padding: "10px 24px", borderRadius: 20, border: "6px solid #111", rotate: "-2deg" }}>
              ENVÍASELO AL QUE
              <br />
              PIDIÓ TRES CÓCTELES
            </div>
          </div>
        </>
      ) : null}
      {t > tCierre + 0.5 ? <Aviso y={730} caja texto="Contenido informativo, no es asesoramiento financiero." /> : null}

      <Sfx s="impacto" volumen={0.45} en={0.02} />
      <SfxX s="sfx/papel.mp3" volumen={0.5} en={tCuenta} />
      <Sfx s="pop" volumen={0.35} en={tCuenta + 0.2} />
      <Sfx s="whoosh" volumen={0.35} en={tJunta} />
      <SfxX s="sfx/caja-registradora.mp3" volumen={0.5} en={tVuelven} />
      <Chispas en={tVuelven} x={XS.ana} y={600} color="#EF4444" n={20} />
      <Sfx s="pop" volumen={0.4} en={tTia + 0.4} />
      <Sfx s="ding" volumen={0.3} en={tDividir} />
      <Sfx s="riser" volumen={0.3} en={tBucle} />
      <Sfx s="ding" volumen={0.45} en={tYo + 0.5} />
      <Sfx s="impacto" volumen={0.35} en={tYo + 0.6} />
      <Sfx s="swoosh" volumen={0.35} en={tCierre} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "ana", "tia", "bucle", "propina", "cierre"].map((id) => ({ id, render: () => null }));

export const W5111: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5111}
      pista="lay-back.mp3"
      nivelMusica={0.8}
      subtitulos="caja"
      subY={440}
      fondoFijo={({ inicios }) => <Cena inicios={inicios} voz={voz} />}
    />
  ) : null;
