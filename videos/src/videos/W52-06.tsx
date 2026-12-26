// W52-06 · «Dos panaderías iguales: ¿cuál compras?» (el PER, rehecho el 26 dic 2026 como elección)
// Casilla PER de la lista de Alain. El que mira elige en el segundo 0 entre dos negocios INVENTADOS que ganan lo mismo;
// la palabra PER llega al final, en una frase. Ejemplo hipotético, cuentas propias (ninguna empresa real, nada de «compra»):
//   100.000 / 10.000 = 10 años · 300.000 / 10.000 = 30 · si la cara gana 30.000: 300.000 / 30.000 = 10 ·
//   si la barata gana la mitad (5.000): 100.000 / 5.000 = 20.
// Estilo pantalla partida (split): arriba la barata (toldo naranja), abajo la cara (toldo azul), contador de años con
// panes (progreso visible) en cada mitad. Narrador neutro (Mario), sin Alain (lo lleva el vídeo del 1 ene).
import React from "react";
import { DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz, Chispas } from "../kit";
import { Aviso, clamp, en, entrada, F, useSeg } from "../estilos";
import { Audio, interpolate, Sequence, staticFile } from "remotion";

export const EXTRA_W5206: Record<string, number> = { hook: 0.2, ganan: 0.3, crece: 0.3, trampa: 0.3, per: 0.4, cierre: 1.6 };

const NARANJA = "#F97316";
const AZUL = "#3B82F6";
const ROJO = "#EF4444";
const VERDE = "#22C55E";
const TINTA = "#0F172A";
const DIV = 960;

const limpia = (s: string) => s.replace(/[¡¿«»…!?:;.,\[\]]/g, "").toLowerCase();
const usaPalabra = (voz: Voz, inicios: Inicios) => (id: string, pre: string, def = 0) => {
  const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => limpia(x.t).startsWith(pre.toLowerCase()));
  return en(inicios, id, p?.inicio ?? def);
};

/** Panadería dibujada: fachada, toldo a rayas, escaparate con panes. `apagada` 0–1 la vuelve gris (calle vacía). */
const Tienda: React.FC<{ x: number; y: number; s?: number; toldo: string; rotulo?: string; apagada?: number; cerrado?: boolean; t: number; k?: number }> = ({ x, y, s = 1, toldo, rotulo = "PAN", apagada = 0, cerrado = false, t, k = 1 }) => {
  const gris = (c: string) => (apagada > 0.5 ? "#64748B" : c);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 360 * s, height: 300 * s, scale: String(k), transformOrigin: "50% 100%", opacity: Math.min(1, k * 1.5), filter: apagada > 0 ? `grayscale(${apagada}) brightness(${1 - 0.35 * apagada})` : "none" }}>
      <svg width={360 * s} height={300 * s} viewBox="0 0 360 300" style={{ overflow: "visible" }}>
        <rect x={10} y={60} width={340} height={240} rx={10} fill="#FDE7C7" stroke={TINTA} strokeWidth={6} />
        <rect x={40} y={10} width={280} height={52} rx={10} fill={TINTA} />
        <text x={180} y={48} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={38} fill="#FDE68A">{rotulo}</text>
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} d={`M${i * 50} 66 L${i * 50 + 50} 66 L${i * 50 + 50} 104 Q${i * 50 + 25} ${120 + Math.sin(t * 3 + i) * 3} ${i * 50} 104 Z`} fill={i % 2 ? "#fff" : gris(toldo)} stroke={TINTA} strokeWidth={4} transform="translate(5 0)" />
        ))}
        <rect x={34} y={140} width={180} height={120} rx={8} fill="#BAE6FD" stroke={TINTA} strokeWidth={5} />
        {!cerrado
          ? [0, 1, 2].map((i) => <ellipse key={i} cx={74 + i * 52} cy={232} rx={24} ry={14} fill="#D97706" stroke={TINTA} strokeWidth={3} />)
          : null}
        <rect x={240} y={150} width={84} height={150} rx={6} fill={gris("#92400E")} stroke={TINTA} strokeWidth={5} />
        <circle cx={306} cy={228} r={6} fill="#FDE68A" />
        {cerrado ? (
          <g transform="rotate(-8 124 200)">
            <rect x={44} y={176} width={160} height={52} rx={6} fill={ROJO} stroke="#fff" strokeWidth={4} />
            <text x={124} y={214} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={32} fill="#fff">CERRADO</text>
          </g>
        ) : null}
      </svg>
    </div>
  );
};

/** Rejilla de panes = años de ganancias que pagas (progreso visible). */
const Panes: React.FC<{ x: number; y: number; n: number; rojos?: number; t: number }> = ({ x, y, n, rojos = 0, t }) => (
  <>
    {Array.from({ length: Math.round(n) }, (_, i) => {
      const col = i % 6;
      const fila = Math.floor(i / 6);
      const rojo = i >= Math.round(n) - rojos;
      return (
        <svg key={i} width={60} height={36} viewBox="0 0 60 36" style={{ position: "absolute", left: x + col * 66, top: y + fila * 42, rotate: `${Math.sin(t * 2 + i) * 3}deg` }}>
          <ellipse cx={30} cy={18} rx={27} ry={15} fill={rojo ? ROJO : "#D97706"} stroke={TINTA} strokeWidth={3} />
          <path d="M16 12 L22 22 M28 10 L34 22 M40 12 L46 22" stroke={rojo ? "#FECACA" : "#FDE68A"} strokeWidth={3} strokeLinecap="round" />
        </svg>
      );
    })}
  </>
);

const Etq: React.FC<{ x: number; y: number; txt: string; sub?: string; color: string; k: number; w?: number; size?: number }> = ({ x, y, txt, sub, color, k, w = 400, size = 62 }) =>
  k <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: "center", scale: String(Math.min(1, k) * (1 + 0.12 * Math.max(0, 1 - k))), opacity: Math.min(1, k * 2), background: "#fff", border: `6px solid ${color}`, borderRadius: 22, padding: "6px 10px", boxShadow: "0 8px 0 rgba(15,23,42,0.25)" }}>
      <div style={{ fontFamily: F.anton, fontSize: size, color: TINTA, lineHeight: 1.05 }}>{txt}</div>
      {sub ? <div style={{ fontFamily: F.roboto, fontWeight: 900, fontSize: 26, color: "#334155" }}>{sub}</div> : null}
    </div>
  );

const Contador: React.FC<{ x: number; y: number; n: number; color: string; golpe: number; t: number }> = ({ x, y, n, color, golpe, t }) => {
  const g = t >= golpe ? Math.exp(-(t - golpe) * 7) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 420, textAlign: "center", scale: String(1 + 0.2 * g) }}>
      <div style={{ fontFamily: F.anton, fontSize: 118, color, lineHeight: 1, textShadow: "0 5px 0 rgba(15,23,42,0.35)" }}>{Math.round(n)} AÑOS</div>
      <div style={{ fontFamily: F.roboto, fontWeight: 900, fontSize: 27, color: "#E2E8F0", letterSpacing: 1 }}>DE GANANCIAS PARA RECUPERARLA</div>
    </div>
  );
};

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = usaPalabra(voz, inicios);
  const ini = (id: string) => inicios[id].escena / 30;

  const tCien = w("hook", "cien", 2.3);
  const tTres = w("hook", "trescientos", 4.2);
  const tProm = ini("promesa");
  const tGanan = ini("ganan");
  const tDiez = w("ganan", "diez", 2.9);
  const tTreinta = w("ganan", "treinta", 4.2);
  const tBucle = ini("bucle");
  const tEspera = w("bucle", "espera", 1.6);
  const tCrece = ini("crece");
  const tGanar = w("crece", "treinta", 2.4);
  const tVuelven = w("crece", "vuelven", 3.3);
  const tB2 = ini("bucle2");
  const tTrampa = ini("trampa");
  const tMitad = w("trampa", "mitad", 2.2);
  const tVeinte = w("trampa", "veinte", 3.9);
  const tPer = ini("per");
  const tPerW = w("per", "per", 1.4);
  const tGanga = w("per", "ganga", 3.3);
  const tTrampaW = w("per", "trampa", 4.2);
  const tCierre = ini("cierre");

  // tiendas
  const kA = entrada(t, -0.2, 0.35);
  const kB = entrada(t, -0.1, 0.35);
  const sucursales = interpolate(t, [tCrece + 0.6, tGanar + 0.2], [0, 2], clamp);
  const vacia = interpolate(t, [tTrampa + 0.2, tTrampa + 1.2], [0, 1], clamp);

  // ganancias y años
  const ganB = t < tCrece ? 10000 : interpolate(t, [tGanar - 0.6, tGanar + 0.3], [10000, 30000], clamp);
  const ganA = t < tTrampa ? 10000 : interpolate(t, [tMitad - 0.3, tMitad + 0.3], [10000, 5000], clamp);
  const aniosA = 100000 / ganA;
  const aniosB = 300000 / ganB;
  const verAnios = t >= tDiez - 0.1;
  const panesA = verAnios ? Math.min(aniosA, interpolate(t, [tDiez - 0.1, tDiez + 0.5], [0, 10], clamp) + (aniosA - 10)) : 0;
  const panesB = t >= tTreinta - 0.1 ? Math.min(aniosB, interpolate(t, [tTreinta - 0.1, tTreinta + 0.9], [0, 30], clamp)) : 0;

  const enPer = t >= tPer && t < tCierre;
  const kPer = entrada(t, tPer, 0.3);
  const resaltaA = t >= tBucle && t < tCrece ? 1 : 0;

  const fmt = (n: number) => `${Math.round(n / 1000)}.000 $`;
  const sac = [tTres, tEspera, tVeinte].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 8 * sac;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", translate: `${dx}px 0` }}>
      {/* ===== Mitad de arriba: la barata ===== */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: DIV, background: `linear-gradient(180deg, ${vacia > 0 ? "#1E293B" : "#7C2D12"} 0%, #431407 100%)` }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 830, height: 130, background: "#292524" }} />
        {resaltaA ? <div style={{ position: "absolute", inset: 0, boxShadow: `inset 0 0 0 14px ${NARANJA}`, opacity: 0.6 + 0.4 * Math.sin(t * 8) }} /> : null}
        {/* vecinos que cierran */}
        <Tienda x={-150} y={560} s={0.75} toldo="#A855F7" rotulo="ROPA" t={t} apagada={vacia} cerrado={vacia > 0.5} k={kA} />
        <Tienda x={90} y={520} s={0.95} toldo={NARANJA} rotulo="PAN" t={t} k={kA} apagada={vacia * 0.4} />
        <Tienda x={440} y={590} s={0.7} toldo="#14B8A6" rotulo="CAFÉ" t={t} apagada={vacia} cerrado={vacia > 0.5} k={kA} />
        <Etq x={60} y={250} txt="100.000 $" sub="LA BARATA" color={NARANJA} k={entrada(t, -0.2, 0.3)} w={380} />
        {t >= tGanan ? <Etq x={60} y={400} txt={`GANA ${fmt(ganA)}/AÑO`} color={ganA < 10000 ? ROJO : VERDE} k={entrada(t, tGanan + 0.3, 0.3)} w={380} size={38} /> : null}
        {verAnios ? (
          <>
            <Contador x={600} y={250} n={aniosA} color={aniosA > 10.5 ? ROJO : "#FDE68A"} golpe={t >= tVeinte ? tVeinte : tDiez} t={t} />
            <Panes x={620} y={430} n={panesA} rojos={Math.max(0, Math.round(aniosA) - 10)} t={t} />
          </>
        ) : null}
        {vacia > 0 && t < tPer ? (
          <svg width={230} height={230} viewBox="-75 -75 150 150" style={{ position: "absolute", left: interpolate(t, [tTrampa + 0.4, tTrampa + 4], [-160, 1100], clamp), top: 720 - Math.abs(Math.sin(t * 5)) * 60, rotate: `${t * 400}deg` }}>
            {Array.from({ length: 9 }, (_, i) => (
              <ellipse key={i} rx={60} ry={22 + (i % 3) * 8} transform={`rotate(${i * 20})`} fill="none" stroke="#A16207" strokeWidth={5} />
            ))}
          </svg>
        ) : null}
        {vacia > 0.5 && t < tPer ? <div style={{ position: "absolute", left: 640, top: 690, fontFamily: F.anton, fontSize: 44, color: "#CBD5E1", rotate: "-4deg", opacity: entrada(t, tTrampa + 1.2, 0.3) }}>SE TRASPASA</div> : null}
        {t >= tB2 && t < tTrampa + 0.4 ? (
          <div style={{ position: "absolute", left: 500, top: 660, fontFamily: F.anton, fontSize: 60, color: "#fff", background: ROJO, padding: "6px 22px", borderRadius: 16, rotate: "4deg", scale: String(entrada(t, tB2, 0.25)) }}>¿POR QUÉ TAN BARATA?</div>
        ) : null}
      </div>

      {/* ===== Mitad de abajo: la cara (contenido entre 1130 y 1500) ===== */}
      <div style={{ position: "absolute", left: 0, top: DIV, width: 1080, height: DIV, background: "linear-gradient(180deg, #1E3A8A 0%, #0B1226 100%)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 520, height: 440, background: "#111827" }} />
        <Tienda x={70} y={150} s={0.8} toldo={AZUL} rotulo="PAN" t={t} k={kB} />
        {sucursales > 0 ? <Tienda x={-60} y={210} s={0.5} toldo={AZUL} rotulo="PAN 2" t={t} k={Math.min(1, sucursales)} /> : null}
        {sucursales > 1 ? <Tienda x={330} y={210} s={0.5} toldo={AZUL} rotulo="PAN 3" t={t} k={Math.min(1, sucursales - 1)} /> : null}
        <Etq x={60} y={40} txt="300.000 $" sub="LA CARA" color={AZUL} k={entrada(t, -0.1, 0.3)} w={360} size={54} />
        {t >= tGanan ? <Etq x={620} y={62} txt={`GANA ${fmt(ganB)}/AÑO`} color={VERDE} k={entrada(t, tGanan + 0.3, 0.3)} w={380} size={36} /> : null}
        {t >= tTreinta - 0.1 ? (
          <>
            <Contador x={600} y={130} n={aniosB} color={aniosB > 10.5 ? "#FDE68A" : VERDE} golpe={t >= tVuelven ? tVuelven : tTreinta} t={t} />
            <Panes x={620} y={305} n={Math.min(panesB, 18)} t={t} />
            {panesB > 18 ? <div style={{ position: "absolute", left: 640, top: 425, fontFamily: F.anton, fontSize: 34, color: "#FDE68A" }}>+{Math.round(panesB - 18)} panes más</div> : null}
          </>
        ) : null}
        {t >= tCrece && t < tPer ? (
          <div style={{ position: "absolute", left: 90, top: 408 }}>
            <span style={{ background: "rgba(251,191,36,0.2)", color: "#FDE68A", fontFamily: F.roboto, fontWeight: 900, fontSize: 28, padding: "6px 16px", borderRadius: 999, border: "2px solid #FDE68A" }}>Ejemplo hipotético</span>
          </div>
        ) : null}
      </div>

      {/* ===== Divisor con la pregunta ===== */}
      <div style={{ position: "absolute", left: 0, right: 0, top: DIV - 6, height: 12, background: "#F8FAFC" }} />
      {t < tPer ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: DIV - 52, display: "flex", justifyContent: "center" }}>
          <div style={{ background: t >= tEspera && t < tCrece ? ROJO : "#F8FAFC", color: t >= tEspera && t < tCrece ? "#fff" : TINTA, fontFamily: F.anton, fontSize: 64, padding: "4px 34px", borderRadius: 999, boxShadow: "0 8px 24px rgba(0,0,0,0.4)", rotate: t >= tEspera && t < tCrece ? "-3deg" : "0deg" }}>
            {t < tProm ? "¿CUÁL COMPRAS?" : t < tGanan ? "ELIGE · AL FINAL, ¿ACERTASTE?" : t >= tEspera && t < tCrece ? "✋ ESPERA" : t >= tBucle && t < tEspera ? "¿LA BARATA?" : "¿CUÁL COMPRAS?"}
          </div>
        </div>
      ) : null}

      {/* ===== El concepto: tarjeta del PER ===== */}
      {enPer ? (
        <div style={{ position: "absolute", inset: 0, background: `rgba(15,23,42,${0.86 * Math.min(1, kPer)})` }}>
          <div style={{ position: "absolute", left: 100, right: 130, top: 330, background: "#F8FAFC", borderRadius: 34, padding: "30px 30px 36px", textAlign: "center", scale: String(Math.min(1, kPer)), boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}>
            <div style={{ fontFamily: F.roboto, fontWeight: 900, fontSize: 40, color: "#334155" }}>AÑOS DE GANANCIAS QUE PAGAS</div>
            <div style={{ fontFamily: F.anton, fontSize: 200, color: TINTA, lineHeight: 1.05, opacity: entrada(t, tPerW - 0.1, 0.25) }}>= PER</div>
            <div style={{ fontFamily: F.roboto, fontWeight: 700, fontSize: 36, color: "#475569" }}>precio ÷ ganancia de un año</div>
          </div>
          <div style={{ position: "absolute", left: 100, right: 130, top: 870, display: "flex", justifyContent: "space-between" }}>
            <div style={{ width: 380, textAlign: "center", fontFamily: F.anton, fontSize: 66, color: "#0B1226", background: VERDE, borderRadius: 22, padding: "8px 0", scale: String(entrada(t, tGanga - 0.1, 0.25)) }}>¿GANGA?</div>
            <div style={{ width: 380, textAlign: "center", fontFamily: F.anton, fontSize: 66, color: "#fff", background: ROJO, borderRadius: 22, padding: "8px 0", scale: String(entrada(t, tTrampaW - 0.1, 0.25)) }}>¿TRAMPA?</div>
          </div>
          <div style={{ position: "absolute", left: 100, right: 130, top: 1010, textAlign: "center", fontFamily: F.roboto, fontWeight: 700, fontSize: 30, color: "#CBD5E1", opacity: entrada(t, tGanga, 0.3) }}>
            Un PER bajo no dice «compra». Un PER alto no dice «vende».
          </div>
        </div>
      ) : null}

      {/* ===== Cierre ===== */}
      {t >= tCierre ? (
        <>
          <div style={{ position: "absolute", left: 0, right: 0, top: DIV - 60, display: "flex", justifyContent: "center", scale: String(entrada(t, tCierre, 0.3)) }}>
            <div style={{ background: "#FDE68A", color: TINTA, fontFamily: F.anton, fontSize: 70, padding: "4px 34px", borderRadius: 999, boxShadow: "0 8px 24px rgba(0,0,0,0.4)" }}>¿CUÁL COMPRASTE TÚ? 👇</div>
          </div>
          <Aviso y={770} caja texto="Ejemplo hipotético con negocios inventados. Esto no es una recomendación de inversión. Contenido informativo, no es asesoramiento financiero." />
        </>
      ) : null}

      {/* efectos */}
      <Sfx s="impacto" volumen={0.4} en={0.05} />
      <Sfx s="pop" volumen={0.4} en={tCien} />
      <Sfx s="impacto" volumen={0.45} en={tTres} />
      <Sfx s="swoosh" volumen={0.3} en={tProm} />
      <Sfx s="pop" volumen={0.35} en={tGanan + 0.3} />
      <Sfx s="ding" volumen={0.35} en={tDiez} />
      <Sfx s="ding" volumen={0.35} en={tTreinta} />
      <Sfx s="impacto" volumen={0.45} en={tEspera} />
      <Sfx s="pop" volumen={0.35} en={tCrece + 0.6} />
      <Sfx s="pop" volumen={0.35} en={tCrece + 1.3} />
      <Sfx s="ding" volumen={0.4} en={tVuelven} />
      <Chispas en={tVuelven} x={800} y={1250} color={VERDE} n={12} />
      <Sfx s="whoosh" volumen={0.3} en={tB2} />
      <Sequence from={Math.round((tTrampa + 0.4) * 30)} durationInFrames={110} layout="none">
        <Audio src={staticFile("sfx/extra/grillos.wav")} volume={0.35} />
      </Sequence>
      <Sfx s="impacto" volumen={0.5} en={tVeinte} />
      <Sfx s="riser" volumen={0.3} en={tPer - 0.6} />
      <Sfx s="ding" volumen={0.45} en={tPerW} />
      <Sfx s="pop" volumen={0.35} en={tGanga} />
      <Sfx s="pop" volumen={0.35} en={tTrampaW} />
      <Sfx s="click" volumen={0.4} en={tCierre + 0.1} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "promesa", "ganan", "bucle", "crece", "bucle2", "trampa", "per", "cierre"].map((id) => ({ id, render: () => null }));

export const W5206: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje videoId={videoId} voz={voz} escenas={ESCENAS} extra={EXTRA_W5206} pista="sunlight.mp3" subtitulos="caja" subY={430} fondoFijo={({ inicios }) => <Escenario inicios={inicios} voz={voz} />} />
  ) : null;
