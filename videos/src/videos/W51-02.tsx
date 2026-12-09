import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, Personaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, clamp, en, entrada, F, FT, pesos, TICKET, useSeg } from "../estilos";

// W51-02 · «Debía $20,000 y pagó $900 al mes: el ticket que nunca se acaba» · Reel · ESTILO ticket (objeto absurdo
// que crece: el ticket cruza la tienda, baja la escalera y sale a la calle) · CIERRE guardar. H52 + H3.
// Ejemplo hipotético calculado con script: deuda $20,000, tasa anual 50 % + 16 % de IVA sobre intereses, pago fijo.
// $900/mes: interés del primer mes $966.67; a 60 meses pagó $54,000 y debe $42,043. $1,000/mes: 73 meses y $72,058.

export const EXTRA_W5102: Record<string, number> = { hook: 0.2, primo: 0.3, problema: 0.9, viejo: 0.9, giro: 0.6, cierre: 2.4 };

const SfxX: React.FC<{ s: string; en?: number; volumen?: number }> = ({ s, en: e = 0, volumen = 0.4 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(e * fps))} layout="none" durationInFrames={Math.round(2.5 * fps)}>
      <Audio src={staticFile(s)} volume={volumen} />
    </Sequence>
  );
};

// saldo al final de cada año con $900/mes (mismo cálculo que la ficha)
const saldoAnio = (() => {
  const out: number[] = [];
  let d = 20000;
  for (let m = 1; m <= 60; m++) {
    d = d + d * (0.5 / 12) * 1.16 - 900;
    if (m % 12 === 0) out.push(d);
  }
  return out; // 2027…2031
})();

const ROJO = "#DC2626";
const SLOT = 610; // ranura de la caja (y de mundo)
const PAPEL_X = 540;
const PAPEL_W = 380;
const LARGO_MAX = 4900;
const MARCAS = [1500, 2350, 3050, 3850, 4550]; // y de mundo donde va cada año

const Caja: React.FC<{ luz: boolean }> = ({ luz }) => (
  <svg width={1080} height={700} style={{ position: "absolute", left: 0, top: 0 }}>
    <rect x={330} y={430} width={420} height={190} rx={22} fill="#374151" stroke="#111827" strokeWidth={6} />
    <rect x={360} y={455} width={220} height={80} rx={8} fill="#111827" />
    <text x={470} y={510} textAnchor="middle" fontFamily={FT.mono} fontSize={40} fill={luz ? "#4ADE80" : "#166534"}>
      $900.00
    </text>
    {Array.from({ length: 6 }, (_, i) => (
      <rect key={i} x={600 + (i % 3) * 44} y={455 + Math.floor(i / 3) * 44} width={36} height={36} rx={6} fill="#9CA3AF" />
    ))}
    <rect x={PAPEL_X - PAPEL_W / 2 - 20} y={SLOT - 16} width={PAPEL_W + 40} height={20} rx={6} fill="#0B0B0E" />
  </svg>
);

/** Fondo del mundo (alto LARGO_MAX + 1600): tienda → escalera → calle. */
const Mundo: React.FC = () => (
  <svg width={1080} height={6800} style={{ position: "absolute", left: 0, top: 0 }}>
    {/* tienda */}
    <rect y={0} width={1080} height={2400} fill="#FEF3C7" />
    {[150, 300].map((y) => (
      <g key={y}>
        <rect x={40} y={y + 60} width={1000} height={16} fill="#B45309" />
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={60 + i * 82} y={y + 6} width={56} height={54} rx={6} fill={["#F87171", "#60A5FA", "#FBBF24", "#34D399"][(i + y) % 4]} opacity={0.75} />
        ))}
      </g>
    ))}
    {Array.from({ length: 30 }, (_, r) =>
      Array.from({ length: 8 }, (_, c) => ((r + c) % 2 ? <rect key={`${r}-${c}`} x={c * 135} y={1160 + r * 42} width={135} height={42} fill="#E5E7EB" /> : null)),
    )}
    <rect y={1160} width={1080} height={8} fill="#9CA3AF" />
    {/* escalera */}
    <rect y={2400} width={1080} height={1300} fill="#CBD5E1" />
    {Array.from({ length: 13 }, (_, i) => (
      <g key={i}>
        <rect x={0} y={2400 + i * 100} width={1080} height={100} fill={i % 2 ? "#94A3B8" : "#CBD5E1"} />
        <rect x={0} y={2400 + i * 100} width={1080} height={10} fill="#64748B" />
      </g>
    ))}
    <rect x={40} y={2380} width={20} height={1320} fill="#475569" />
    <rect x={1020} y={2380} width={20} height={1320} fill="#475569" />
    <text x={880} y={2480} textAnchor="middle" fontFamily={F.anton} fontSize={50} fill="#334155">
      ↓ SALIDA
    </text>
    {/* calle */}
    <rect y={3700} width={1080} height={3100} fill="#374151" />
    <rect x={0} y={3700} width={180} height={3100} fill="#9CA3AF" />
    <rect x={900} y={3700} width={180} height={3100} fill="#9CA3AF" />
    {Array.from({ length: 20 }, (_, i) => (
      <rect key={i} x={300} y={3760 + i * 160} width={16} height={90} fill="#FDE047" />
    ))}
    {[4000, 4700].map((y, i) => (
      <g key={y} transform={`translate(${i ? 760 : 200} ${y})`}>
        <rect x={-70} y={0} width={140} height={240} rx={30} fill={i ? "#2563EB" : "#DC2626"} />
        <rect x={-55} y={30} width={110} height={60} rx={10} fill="#BFDBFE" />
        <rect x={-55} y={150} width={110} height={50} rx={10} fill="#BFDBFE" />
      </g>
    ))}
    <rect x={20} y={3740} width={140} height={60} rx={8} fill="#16A34A" />
    <text x={90} y={3782} textAnchor="middle" fontFamily={F.anton} fontSize={34} fill="#fff">
      CALLE
    </text>
  </svg>
);

/** Montón de papel de ticket (k 0→1 crece). */
const Monton: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => {
  if (k <= 0) return null;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <g transform={`translate(${x} ${y}) scale(${k})`}>
        <path d="M-280 0 Q-300 -150 -180 -230 Q-60 -330 60 -280 Q200 -330 260 -180 Q320 -80 290 0 Z" fill={TICKET.papel} stroke="#A8A29E" strokeWidth={6} />
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} d={`M${-240 + (i % 5) * 100} ${-30 - Math.floor(i / 5) * 70} q 40 -40 80 0 q 40 40 80 0`} stroke="#A8A29E" strokeWidth={5} fill="none" />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <text key={i} x={-200 + i * 70} y={-60 - (i % 3) * 60} fontFamily={FT.mono} fontSize={22} fill="#78716C" transform={`rotate(${(i % 2 ? 1 : -1) * 15} ${-200 + i * 70} ${-60 - (i % 3) * 60})`}>
              $900
          </text>
        ))}
      </g>
    </svg>
  );
};

const Video: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = (id: string, pre: string, def = 0) => {
    const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => x.t.replace(/[¡¿«…,:.]/g, "").toLowerCase().startsWith(pre.toLowerCase()));
    return en(inicios, id, p?.inicio ?? def);
  };
  const dur = (id: string) => voz.escenas.find((e) => e.id === id)!.segundos;
  const tVeinte = w("hook", "veinte", 0.8);
  const tNove = w("hook", "novecientos", 3.7);
  const tPrimo = en(inicios, "primo", 0);
  const tPagar = w("primo", "pagar", 2.2);
  const tProb = en(inicios, "problema", 0);
  const tInter = w("problema", "intereses", 1.2);
  const tViejo = en(inicios, "viejo", 0);
  const tGiro = en(inicios, "giro", 0);
  const tAcaba = w("giro", "acaba", 1.5);
  const tSeis = w("giro", "seis", 2.4);
  const tSetenta = w("giro", "setenta", 4.4);
  const tCierre = en(inicios, "cierre", 0);
  const tGuarda = w("cierre", "guardalo", 2.2);

  // largo del papel (desde la ranura)
  const largo = interpolate(t, [0, tVeinte, tNove + 0.5, tPrimo + 0.3, tPagar + 0.5, tProb + 0.4, tViejo + 0.1], [60, 200, 300, 330, 420, 520, LARGO_MAX], clamp);
  const punta = SLOT + largo;
  // cámara: sigue la punta en «problema»; vuelve arriba en «viejo»
  const camSigue = Math.max(0, punta - 1250);
  const kVuelve = interpolate(t, [tViejo - 0.05, tViejo + 0.35], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const camY = camSigue * (1 - kVuelve);
  // corte con tijeras
  const kCorte = interpolate(t, [tAcaba - 0.2, tAcaba + 0.05], [0, 1], clamp);
  const cortado = t >= tAcaba + 0.05;
  const kMonton = interpolate(t, [tAcaba + 0.05, tAcaba + 0.6], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const viejo = t >= tViejo - 0.05;
  const primoX = cortado ? interpolate(t, [tCierre - 0.2, tCierre + 0.6], [850, 660], clamp) : 850;

  // parpadeo del interés
  const parpadeo = t > tPagar && t < tViejo ? 0.55 + 0.45 * Math.abs(Math.sin(t * 9)) : 1;
  const golpes = [0.03, tPagar + 0.2, tInter, tAcaba];
  const sac = golpes.reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 11) : 0), 0);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#111827" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 6800, translate: `${Math.sin(t * 90) * 16 * sac}px ${-camY + Math.cos(t * 70) * 10 * sac}px` }}>
        <Mundo />
        {/* cajero que se jubila (detrás del mostrador) */}
        <div style={{ position: "absolute", inset: 0 }}>
          <Personaje x={190} y={780} escala={1.3} color="#3B82F6" expresion={viejo && !cortado ? "feliz" : "neutral"} pose={viejo && t < tGiro + 0.3 ? "brazos-arriba" : "quieto"} mirar="der" bigote={viejo} semilla={8} />
        </div>
        <svg width={1080} height={1200} style={{ position: "absolute", left: 0, top: 0 }}>
          <rect x={60} y={620} width={960} height={540} rx={18} fill="#B45309" />
          <rect x={60} y={620} width={960} height={30} fill="#78350F" />
        </svg>
        <Caja luz={t % 0.6 < 0.3} />
        {viejo && t < tGiro + 1 ? (
          <>
            <div style={{ position: "absolute", left: 90, top: 560, scale: String(entrada(t, tViejo + 0.2, 0.3)) }}>
              <div style={{ background: "#F472B6", color: "#fff", fontFamily: F.inter, fontWeight: 900, fontSize: 30, padding: "6px 14px", borderRadius: 10, rotate: "-4deg" }}>¡FELIZ JUBILACIÓN! 🎂</div>
            </div>
          </>
        ) : null}
        {/* el papel */}
        <div style={{ position: "absolute", left: PAPEL_X - PAPEL_W / 2, top: SLOT, width: PAPEL_W, height: cortado ? 90 : largo, background: `linear-gradient(90deg, #E9E3D3, ${TICKET.papel} 8%, ${TICKET.papel} 92%, #E9E3D3)`, boxShadow: "0 14px 30px rgba(0,0,0,0.35)", overflow: "hidden", fontFamily: FT.mono, color: TICKET.tinta }}>
          <div style={{ position: "absolute", top: 20, left: 22, right: 22, fontSize: 28, lineHeight: "44px" }}>
            <div style={{ textAlign: "center", fontWeight: 700 }}>TARJETA DE CRÉDITO</div>
            <div style={{ display: "flex", justifyContent: "space-between" }}><span>DEUDA</span><b>$20,000</b></div>
            <div style={{ display: "flex", justifyContent: "space-between" }}><span>PAGO/MES</span><b>$900</b></div>
            <div style={{ letterSpacing: 3, overflow: "hidden", whiteSpace: "nowrap" }}>- - - - - - - - - - - -</div>
            <div style={{ display: "flex", justifyContent: "space-between", color: ROJO, opacity: t < tPagar - 0.15 ? 0 : parpadeo }}><span>INTERÉS+IVA</span><b>$967</b></div>
          </div>
          {MARCAS.map((y, i) => (
            <div key={i} style={{ position: "absolute", top: y - SLOT, left: 0, right: 0, textAlign: "center" }}>
              <div style={{ fontFamily: F.anton, fontSize: 92, color: "#111827" }}>{2027 + i}</div>
              <div style={{ fontSize: 30, color: ROJO, fontWeight: 700 }}>DEBE {pesos(saldoAnio[i])}</div>
              <div style={{ fontSize: 24 }}>PAGADO {pesos(900 * 12 * (i + 1))}</div>
            </div>
          ))}
          {Array.from({ length: 60 }, (_, i) => (
            <div key={`l${i}`} style={{ position: "absolute", top: 520 + i * 75, left: 22, right: 22, fontSize: 22, color: "#57534E", display: "flex", justifyContent: "space-between", opacity: 0.8 }}>
              <span>MES {i + 1}</span>
              <span>-$900</span>
            </div>
          ))}
        </div>
        {/* punta del ticket (dientes) */}
        {!cortado ? (
          <svg width={PAPEL_W} height={16} style={{ position: "absolute", left: PAPEL_X - PAPEL_W / 2, top: punta - 1 }}>
            <path d={`M0 0 ${Array.from({ length: 16 }, (_, i) => `L${i * 24 + 12} 14 L${(i + 1) * 24} 0`).join(" ")} Z`} fill={TICKET.papel} />
          </svg>
        ) : null}
        {/* montón de papel (tras el corte), en el suelo a la izquierda */}
        <Monton x={300} y={1250} k={kMonton} />
        {/* el primo */}
        <div style={{ position: "absolute", inset: 0 }}>
          <Personaje x={primoX} y={1250} escala={1.55} color="#FACC15" expresion={viejo ? (cortado ? "feliz" : "preocupado") : t > tInter ? "sorpresa" : "feliz"} pose={t >= tCierre + 0.6 ? "abraza" : t < tPrimo + dur("primo") && t > tPrimo ? "saluda" : "quieto"} mirar={t >= tCierre ? "izq" : "izq"} accesorio={viejo ? "gafas" : "gorra"} colorAccesorio={viejo ? "#111827" : "#DC2626"} bigote anda={t > tCierre - 0.2 && t < tCierre + 0.6} semilla={3} />
          {viejo ? (
            <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
              {/* canas y bastón */}
              <path d={`M${primoX - 95} 965 Q${primoX} 885 ${primoX + 95} 965`} stroke="#F3F4F6" strokeWidth={28} fill="none" strokeLinecap="round" />
              <path d={`M${primoX - 150} 1250 L${primoX - 150} 1070 q 0 -30 30 -30`} stroke="#78350F" strokeWidth={14} fill="none" strokeLinecap="round" />
            </svg>
          ) : null}
        </div>
        {/* tijeras */}
        {kCorte > 0 && t < tAcaba + 0.8 ? (
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <g transform={`translate(${interpolate(kCorte, [0, 1], [1000, PAPEL_X + 20])} ${SLOT + 70})`}>
              <g transform={`rotate(${-25 * (1 - kCorte) - 4})`}>
                <path d="M0 0 L-260 -14 L-260 0 Z" fill="#CBD5E1" stroke="#111" strokeWidth={4} />
                <circle cx={60} cy={-30} r={34} fill="none" stroke={ROJO} strokeWidth={14} />
              </g>
              <g transform={`rotate(${25 * (1 - kCorte) + 4})`}>
                <path d="M0 0 L-260 14 L-260 0 Z" fill="#E2E8F0" stroke="#111" strokeWidth={4} />
                <circle cx={60} cy={30} r={34} fill="none" stroke={ROJO} strokeWidth={14} />
              </g>
            </g>
          </svg>
        ) : null}
        {t >= tAcaba && t < tAcaba + 0.8 ? <Chispas en={tAcaba} x={PAPEL_X} y={SLOT + 70} color="#FDE047" n={24} /> : null}
      </div>

      {/* rótulos fijos de arriba */}
      {(() => {
        const caja = (desde: number, hasta: number, contenido: React.ReactNode, fondo = "#111827", color = "#fff", tam = 60) =>
          t >= desde - 0.01 && t < hasta ? (
            <div style={{ position: "absolute", top: 240, left: 90, right: 120, display: "flex", justifyContent: "center" }}>
              <div style={{ scale: String(desde <= 0 ? 1 : entrada(t, desde, 0.3)), background: fondo, color, fontFamily: F.anton, fontSize: tam, lineHeight: 1.12, padding: "12px 28px", borderRadius: 18, textAlign: "center", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>{contenido}</div>
            </div>
          ) : null;
        return (
          <>
            {caja(0, tPagar + 0.1, <>Debía <span style={{ color: "#FDE047" }}>$20,000</span>. Pagó <span style={{ color: "#FDE047" }}>$900</span> al mes.</>)}
            {caja(tPagar + 0.1, tProb, <>Pago: $900 · <span style={{ color: "#F87171" }}>Intereses + IVA: $967</span></>, "#111827", "#fff", 50)}
            {caja(tProb, tViejo - 0.05, <>La deuda <span style={{ color: "#F87171" }}>SUBE</span> 📈</>, ROJO, "#fff", 72)}
            {caja(tViejo, tGiro - 0.05, <>5 años: pagó $54,000<br /><span style={{ color: "#F87171" }}>debe $42,043</span></>, "#111827", "#fff", 60)}
            {caja(tSeis - 0.3, tCierre - 0.05, <>$1,000/mes → 6 años<br />y <span style={{ color: "#FDE047" }}>{t > tSetenta ? "$72,058" : "…"}</span></>, "#111827", "#fff", 64)}
            {caja(tGuarda - 0.1, 99, <>🔖 GUÁRDALO</>, "#FDE047", "#111827", 76)}
          </>
        );
      })()}
      {t >= tPrimo + 0.2 ? (
        <div style={{ position: "absolute", top: 1300, left: 90, right: 120, display: "flex", justifyContent: "center" }}>
          <div style={{ background: "rgba(17,24,39,0.85)", color: "#FDE047", fontFamily: F.inter, fontWeight: 800, fontSize: 28, padding: "6px 16px", borderRadius: 10, textAlign: "center" }}>
            EJEMPLO HIPOTÉTICO · deuda $20,000, tasa anual 50 % + IVA, pago fijo
          </div>
        </div>
      ) : null}
      {t > tCierre + 0.3 ? <Aviso y={1490} caja /> : null}

      {/* sonido */}
      <SfxX s="sfx/caja-registradora.mp3" volumen={0.45} en={0.02} />
      <Sfx s="tick" volumen={0.25} en={tVeinte} />
      <Sfx s="tick" volumen={0.25} en={tNove} />
      <Sfx s="impacto" volumen={0.45} en={tPagar + 0.2} />
      <Sfx s="riser" volumen={0.3} en={tProb} />
      <SfxX s="sfx/extra/sirena.wav" volumen={0.18} en={tInter} />
      <Sfx s="whoosh" volumen={0.45} en={tViejo - 0.05} />
      <SfxX s="sfx/extra/trompetas.wav" volumen={0.22} en={tViejo + 0.3} />
      <Sfx s="swoosh" volumen={0.35} en={tAcaba - 0.2} />
      <Sfx s="impacto" volumen={0.45} en={tAcaba} />
      <Sfx s="ding" volumen={0.4} en={tSetenta} />
      <Sfx s="click" volumen={0.4} en={tGuarda - 0.1} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "primo", "problema", "viejo", "giro", "cierre"].map((id) => ({ id, render: () => null }));

export const W5102: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5102}
      pista="minimal-ambient-tech.mp3"
      nivelMusica={0.8}
      subtitulos="caja"
      subY={440}
      fondoFijo={({ inicios }) => <Video inicios={inicios} voz={voz} />}
    />
  ) : null;
