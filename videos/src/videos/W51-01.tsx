import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { euros } from "../brand";
import { Bocadillo, Chispas, DefEscena, Inicios, Montaje, Personaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, clamp, ContadorMitad, Divisor, en, entrada, F, Mitad, useSeg } from "../estilos";

// W51-01 · «Misma paga extra, dos eneros» · Reel · ESTILO split (A/B: Lucía arriba, Marta abajo; el kit parte la
// pantalla en horizontal) · CIERRE remate («FONDO MARTA») · público ESPAÑA (euros, paga extra, décimo, rebajas).
// H54 + H49 + H18. Esqueleto de «Ana y Pablo +200 €». Cifras de la historia: 90+45+20+380+300+565 = 1.400 €.

export const EXTRA_W5101: Record<string, number> = { hook: 0.1, cena: 0.1, amigo: 1.8, lucia: 0.1, enero: 0.9, presta: 0.1, remate: 2.0 };

const SfxX: React.FC<{ s: string; en?: number; volumen?: number }> = ({ s, en: e = 0, volumen = 0.4 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(e * fps))} layout="none" durationInFrames={Math.round(2.5 * fps)}>
      <Audio src={staticFile(s)} volume={volumen} />
    </Sequence>
  );
};

const VERDE = "#16A34A";
const ROJO = "#DC2626";
const S_ARR = 860; // suelo de la mitad de arriba (local)
const S_ABA = 520; // suelo de la mitad de abajo (local): por encima de la zona segura inferior

/* ---------- objetos ---------- */
const Sobre: React.FC<{ x: number; y: number; esc?: number; rot?: number; tiembla?: number; vacio?: boolean }> = ({ x, y, esc = 1, rot = -6, tiembla = 0, vacio = false }) => {
  const t = useSeg();
  return (
    <div style={{ position: "absolute", left: x - 130 * esc + Math.sin(t * 50) * tiembla, top: y - 85 * esc, width: 260 * esc, height: 170 * esc, rotate: `${rot + Math.sin(t * 40) * tiembla}deg` }}>
      <svg viewBox="0 0 260 170" width="100%" height="100%" style={{ overflow: "visible", filter: "drop-shadow(0 10px 14px rgba(0,0,0,0.3))" }}>
        <rect x={0} y={0} width={260} height={170} rx={12} fill="#FFFBEB" stroke="#0F172A" strokeWidth={5} />
        <path d="M0 6 L130 92 L260 6" stroke="#0F172A" strokeWidth={5} fill="none" />
        <rect x={34} y={106} width={192} height={48} rx={8} fill={vacio ? "#94A3B8" : "#0F172A"} />
        <text x={130} y={140} textAnchor="middle" fontFamily={F.anton} fontSize={30} fill="#FBBF24">
          PAGA EXTRA
        </text>
      </svg>
    </div>
  );
};

const Billete: React.FC<{ x: number; y: number; rot: number; esc?: number }> = ({ x, y, rot, esc = 1 }) => (
  <div style={{ position: "absolute", left: x - 55 * esc, top: y - 28 * esc, width: 110 * esc, height: 56 * esc, rotate: `${rot}deg`, background: "#86EFAC", border: "4px solid #15803D", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.anton, fontSize: 28 * esc, color: "#15803D" }}>
    €
  </div>
);

const Monton: React.FC<{ x: number; y: number; k: number; tapado?: number; etiqueta?: number }> = ({ x, y, k, tapado = 0, etiqueta = 0 }) => {
  if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - 80, top: y - 120, width: 160, height: 120, scale: String(Math.min(1.1, k)), transformOrigin: "50% 100%" }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} style={{ position: "absolute", left: 10 + (i % 2) * 6, bottom: i * 16, width: 140, height: 22, background: "#86EFAC", border: "4px solid #15803D", borderRadius: 4 }} />
      ))}
      {tapado > 0 ? (
        <div style={{ position: "absolute", left: -12, bottom: -6, width: 184, height: 112, background: "#FFFFFF", border: "4px solid #CBD5E1", borderRadius: 10, opacity: tapado, translate: `${(1 - tapado) * 0}px ${-(1 - tapado) * 30}px`, rotate: `${(1 - tapado) * -40}deg` }}>
          <div style={{ position: "absolute", inset: 14, border: "3px dashed #E2E8F0", borderRadius: 6 }} />
        </div>
      ) : null}
      {etiqueta > 0 ? (
        <div style={{ position: "absolute", left: -60, top: -78, width: 280, textAlign: "center", scale: String(etiqueta) }}>
          <span style={{ background: "#FBBF24", color: "#0F172A", fontFamily: F.anton, fontSize: 44, padding: "6px 16px", borderRadius: 10, border: "4px solid #0F172A", rotate: "-4deg", display: "inline-block" }}>FONDO «MARTA»</span>
        </div>
      ) : null}
    </div>
  );
};

const Chip: React.FC<{ t: number; desde: number; x: number; y: number; texto: string; color?: string }> = ({ t, desde, x, y, texto, color = ROJO }) => {
  if (t < desde) return null;
  const k = entrada(t, desde, 0.25);
  const sube = interpolate(t, [desde, desde + 1.6], [0, -70], clamp);
  const op = interpolate(t, [desde + 1.2, desde + 1.8], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: x - 260, top: y + sube, width: 520, textAlign: "center", scale: String(k), opacity: op }}>
      <span style={{ background: "#fff", color, fontFamily: F.roboto, fontWeight: 900, fontSize: 46, padding: "6px 18px", borderRadius: 14, border: `4px solid ${color}`, whiteSpace: "nowrap" }}>{texto}</span>
    </div>
  );
};

const Regalo: React.FC<{ x: number; y: number; esc: number }> = ({ x, y, esc }) => (
  <div style={{ position: "absolute", left: x - 70 * esc, top: y - 130 * esc, width: 140 * esc, height: 130 * esc }}>
    <svg viewBox="0 0 140 130" width="100%" height="100%" style={{ overflow: "visible" }}>
      <rect x={10} y={40} width={120} height={90} rx={8} fill="#2563EB" stroke="#0F172A" strokeWidth={5} />
      <rect x={60} y={40} width={20} height={90} fill="#FBBF24" />
      <rect x={4} y={28} width={132} height={22} rx={6} fill="#1D4ED8" stroke="#0F172A" strokeWidth={5} />
      <path d="M70 28 C40 -6 20 20 70 28 C120 20 100 -6 70 28 Z" fill="#FBBF24" stroke="#0F172A" strokeWidth={4} />
    </svg>
  </div>
);

/** Ladera (cuesta) con nieve. `sube` = true sube hacia la derecha. */
const Cuesta: React.FC<{ k: number; sube: boolean; suelo: number }> = ({ k, sube, suelo }) => {
  const tt = useSeg();
  if (k <= 0) return null;
  const y0 = sube ? suelo + 40 : suelo - 420;
  const y1 = sube ? suelo - 420 : suelo + 40;
  return (
    <svg width={1080} height={960} style={{ position: "absolute", inset: 0, opacity: k }}>
      <rect width={1080} height={960} fill="#DBEAFE" />
      {Array.from({ length: 30 }, (_, i) => (
        <circle key={i} cx={(i * 137) % 1080} cy={(i * 89 + (tt * 60 * (1 + (i % 3)))) % 960} r={5 + (i % 3) * 2} fill="#FFFFFF" />
      ))}
      <path d={`M-20 ${y0} L1100 ${y1} L1100 960 L-20 960 Z`} fill="#F8FAFC" stroke="#94A3B8" strokeWidth={6} />
      <g transform={`translate(${sube ? 760 : 300} ${(sube ? suelo - 300 : suelo - 210) - 120})`}>
        <rect x={-6} y={0} width={12} height={150} fill="#7C2D12" />
        <rect x={-150} y={-70} width={300} height={80} rx={10} fill="#FBBF24" stroke="#0F172A" strokeWidth={5} />
        <text x={0} y={-17} textAnchor="middle" fontFamily={F.anton} fontSize={42} fill="#0F172A">
          CUESTA DE ENERO
        </text>
      </g>
    </svg>
  );
};

/* ---------- el vídeo ---------- */
const Video: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = (id: string, pre: string, def = 0, n = 0) => {
    const ps = voz.escenas.find((e) => e.id === id)?.palabras.filter((x) => x.t.replace(/[¡¿«…]/g, "").toLowerCase().startsWith(pre.toLowerCase())) ?? [];
    return en(inicios, id, ps[n]?.inicio ?? def);
  };
  const dur = (id: string) => voz.escenas.find((e) => e.id === id)!.segundos;
  const tCena = en(inicios, "cena", 0);
  const tEmpresa = w("cena", "empresa", 0.4);
  const tAmigo = en(inicios, "amigo", 0);
  const tVeinte = w("amigo", "veinte", 2);
  const tCuarenta = w("amigo", "cuarenta", 4.5);
  const tR = tCuarenta + 0.5; // ráfaga
  const tCero = tR + 1.3;
  const tPelusa = tCero + 0.45;
  const tLucia = en(inicios, "lucia", 0);
  const tEste1 = w("lucia", "este", 0.5, 0);
  const tEste2 = w("lucia", "este", 1.9, 1);
  const tEste3 = w("lucia", "este", 3.3, 2);
  const tEnero = en(inicios, "enero", 0);
  const tPresta = en(inicios, "presta", 0);
  const tRem = en(inicios, "remate", 0);
  const tEsto = w("remate", "esto", 0.9);
  const tFin = tRem + dur("remate");

  // contador de Marta
  const pasos: [number, number][] = [
    [tEmpresa, 1310],
    [tCuarenta, 1265],
    [tR + 0.35, 1245],
    [tR + 0.7, 865],
    [tR + 1.05, 565],
    [tCero, 0],
  ];
  const marta = pasos.reduce((v, [tt, val], i) => (t >= tt ? interpolate(t, [tt, tt + 0.25], [i === 0 ? 1400 : pasos[i - 1][1], val], clamp) : v), 1400);
  const golpeMarta = [...pasos].reverse().find(([tt]) => t >= tt)?.[0];

  const enEnero = interpolate(t, [tEnero - 0.15, tEnero + 0.25], [0, 1], clamp);
  const fase = t < tEnero - 0.1 ? "casa" : "cuesta";
  const faseArr = t < tEnero - 0.1 || t >= tRem - 0.1 ? "casa" : "cuesta";
  const kCuestaArr = enEnero * (1 - interpolate(t, [tRem - 0.15, tRem + 0.1], [0, 1], clamp));

  // Marta (abajo)
  const martaGesto = t < tCero ? "feliz" : t < tEnero ? "sorpresa" : "preocupado";
  const martaPose = t < tEmpresa ? "quieto" : t < tCero ? "brazos-arriba" : t < tEnero ? "encoge" : "abraza";
  const sacudeSobre = t >= tCero && t < tPelusa + 0.6 ? 6 : 0;
  // billetes que salen volando del sobre de Marta (cena y ráfaga)
  const vuelos = [tEmpresa, tR, tR + 0.35, tR + 0.7, tR + 1.05].flatMap((t0, j) =>
    Array.from({ length: 5 }, (_, i) => ({ t0: t0 + i * 0.05, dx: (i - 2) * 90 + j * 20, rot: (i * 47 + j * 31) % 360 })),
  );
  // Lucía (arriba): reparte en tres montones
  const m1 = entrada(t, tEste1, 0.3);
  const m2 = entrada(t, tEste2, 0.3);
  const m3 = entrada(t, tEste3, 0.3);
  const destapa = interpolate(t, [tEsto - 0.1, tEsto + 0.25], [1, 0], clamp);
  const tapado = t < tEste3 + 0.5 ? interpolate(t, [tEste3 + 0.25, tEste3 + 0.5], [0, 1], clamp) : destapa;
  const etiquetaFondo = entrada(t, tEsto + 0.15, 0.3);

  // posiciones en la cuesta
  const kBaja = interpolate(t, [tEnero, tEnero + 2.2], [0, 1], clamp);
  const lucX = faseArr === "casa" ? 210 : interpolate(kBaja, [0, 1], [160, 820]);
  const lucY = faseArr === "casa" ? S_ARR : interpolate(lucX, [-20, 1100], [S_ARR - 420, S_ARR + 40]) + 10;
  const kSube = interpolate(t, [tEnero, tEnero + 6], [0, 1], clamp);
  const marX = fase === "casa" ? 200 : interpolate(kSube, [0, 1], [180, 330]);
  const marY = fase === "casa" ? S_ABA : interpolate(marX, [-20, 1100], [S_ABA + 40, S_ABA - 420]) + 10;
  const angArr = (Math.atan2(460, 1120) * 180) / Math.PI;

  // Marta asoma por la línea (escena «presta»)
  const asoma = interpolate(t, [tPresta - 0.1, tPresta + 0.35], [0, 1], clamp);

  return (
    <div style={{ position: "absolute", inset: 0, background: "#0F172A" }}>
      {/* ---------- ARRIBA: Lucía ---------- */}
      <Mitad lado="arriba">
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #ECFDF5, #BBF7D0)" }} />
        <svg width={1080} height={960} style={{ position: "absolute", inset: 0 }}>
          <rect y={S_ARR} width={1080} height={200} fill="#86EFAC" />
                    <path d="M40 330 Q300 380 560 330" stroke="#15803D" strokeWidth={4} fill="none" />
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={80 + i * 110} cy={340 + Math.sin(i) * 12} r={13} fill={["#EF4444", "#FBBF24", "#22C55E", "#3B82F6", "#EC4899"][i]} opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 3 + i))} />
          ))}
          {/* mesa */}
          <rect x={430} y={S_ARR - 150} width={560} height={24} rx={8} fill="#92400E" />
          <rect x={460} y={S_ARR - 126} width={20} height={126} fill="#78350F" />
          <rect x={940} y={S_ARR - 126} width={20} height={126} fill="#78350F" />
        </svg>
        <Monton x={540} y={S_ARR - 150} k={m1} />
        <Monton x={710} y={S_ARR - 150} k={m2} />
        <Monton x={880} y={S_ARR - 150} k={m3} tapado={tapado} etiqueta={etiquetaFondo} />
        {t < tEste1 + 0.2 ? <Sobre x={600} y={S_ARR - 250} esc={1.1} rot={-4} /> : null}
        <Cuesta k={kCuestaArr} sube={false} suelo={S_ARR} />
        <div style={{ position: "absolute", inset: 0, rotate: faseArr === "cuesta" ? `${angArr}deg` : "0deg", transformOrigin: `${lucX}px ${lucY}px` }}>
          {faseArr === "cuesta" ? <div style={{ position: "absolute", left: lucX - 140, top: lucY - 20, width: 280, height: 34, background: "#B45309", borderRadius: "0 0 40px 40px", border: "5px solid #0F172A" }} /> : null}
          <Personaje x={lucX} y={lucY - (faseArr === "cuesta" ? 20 : 0)} escala={1.75} color={VERDE} expresion={faseArr === "cuesta" ? "feliz" : t > tEsto ? "feliz" : "pensativo"} pose={faseArr === "cuesta" ? "brazos-arriba" : t > tEste1 - 0.2 && t < tEste3 + 0.8 ? "senala" : "quieto"} mirar="der" accesorio="gafas" colorAccesorio="#0F172A" semilla={2} />
        </div>
        {/* remate: Lucía vuelve a casa y destapa el montón */}
        <ContadorMitad texto={euros(1400)} x={780} y={230} color={VERDE} etiqueta="LUCÍA" />
        {t >= tLucia && t < tEnero - 0.1 ? <Chip t={t} desde={tEste1} x={540} y={S_ARR - 360} texto="3 montones" color={VERDE} /> : null}
      </Mitad>

      {/* ---------- ABAJO: Marta ---------- */}
      <Mitad lado="abajo">
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #FEF2F2, #FECACA)" }} />
        <svg width={1080} height={960} style={{ position: "absolute", inset: 0 }}>
          <rect y={S_ABA} width={1080} height={500} fill="#FCA5A5" />
          {Array.from({ length: 10 }, (_, i) => (
            <line key={i} x1={i * 130 - 100} y1={S_ABA} x2={i * 130 - 300} y2={960} stroke="#F87171" strokeWidth={5} />
          ))}
          {Array.from({ length: 8 }, (_, i) => (
            <circle key={i} cx={60 + i * 140} cy={60 + (i % 2) * 20} r={14} fill={["#EF4444", "#FBBF24", "#22C55E", "#3B82F6"][i % 4]} opacity={0.6 + 0.4 * Math.abs(Math.sin(t * 4 + i))} />
          ))}
        </svg>
        <Cuesta k={enEnero} sube suelo={S_ABA} />
        {/* carrito vacío en la cuesta */}
        {fase === "cuesta" ? (
          <div style={{ position: "absolute", inset: 0, rotate: `${-angArr}deg`, transformOrigin: `${marX + 200}px ${marY - 70}px` }}>
            <svg width={1080} height={960} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
              <g transform={`translate(${marX + 130} ${marY - 170})`}>
                <path d="M0 0 L160 0 L140 100 L20 100 Z" fill="none" stroke="#0F172A" strokeWidth={8} />
                {[30, 60, 90, 120].map((x) => (
                  <line key={x} x1={x} y1={0} x2={x - 4} y2={100} stroke="#0F172A" strokeWidth={3} />
                ))}
                <circle cx={35} cy={125} r={16} fill="#0F172A" />
                <circle cx={130} cy={125} r={16} fill="#0F172A" />
              </g>
            </svg>
          </div>
        ) : null}
        {t < tPresta - 0.1 || fase === "casa" ? (
          <div style={{ position: "absolute", inset: 0, rotate: fase === "cuesta" ? `${-angArr}deg` : "0deg", transformOrigin: `${marX}px ${marY}px` }}>
            <Personaje x={marX} y={marY} escala={1.55} color={ROJO} expresion={martaGesto} pose={martaPose} mirar="der" anda={fase === "cuesta"} accesorio="santa" colorAccesorio="#FFFFFF" semilla={5} />
          </div>
        ) : null}
        {fase === "casa" ? <Sobre x={420} y={S_ABA - 250} esc={1.05} rot={12} tiembla={sacudeSobre} vacio={t > tCero} /> : null}
        {/* el regalo del amigo invisible crece */}
        {t >= tAmigo && t < tR + 0.4 ? <Regalo x={700} y={S_ABA} esc={interpolate(t, [tAmigo, tVeinte, tCuarenta - 0.6, tCuarenta + 0.3], [0, 1.3, 1.3, 2.6], clamp)} /> : null}
        {vuelos.map((v, i) =>
          t >= v.t0 && t < v.t0 + 1.0 ? (
            <Billete key={i} x={420 + v.dx * interpolate(t, [v.t0, v.t0 + 1], [0, 2.2], clamp)} y={S_ABA - 250 - interpolate(t, [v.t0, v.t0 + 1], [0, 1], clamp) * 260 + interpolate(t, [v.t0, v.t0 + 1], [0, 1], clamp) ** 2 * 300} rot={v.rot + t * 300} esc={0.8} />
          ) : null,
        )}
        {/* pelusa */}
        {t >= tPelusa && fase === "casa" ? (
          <div style={{ position: "absolute", left: 405 + Math.sin(t * 4) * 20, top: interpolate(t, [tPelusa, tPelusa + 1.2], [S_ABA - 160, S_ABA - 20], clamp), width: 36, height: 36, borderRadius: 18, background: "radial-gradient(#E5E7EB, #9CA3AF)", boxShadow: "0 0 10px #CBD5E1" }} />
        ) : null}
        {fase === "casa" ? <ContadorMitad texto={euros(marta)} x={780} y={40} color={marta > 600 ? ROJO : "#7F1D1D"} etiqueta="MARTA" golpe={golpeMarta} /> : null}
        {fase === "casa"
          ? (
              [
                [tEmpresa, "−90 € cena"],
                [tCuarenta, "−45 € amigo invisible"],
                [tR + 0.35, "−20 € décimo"],
                [tR + 0.7, "−380 € regalos"],
                [tR + 1.05, "−300 € rebajas"],
                [tCero, "−565 € «y lo demás»"],
              ] as [number, string][]
            ).map(([d, tx], i) =>
              t >= d ? (
                <div key={i} style={{ position: "absolute", left: 520, width: 520, top: 205 + i * 50, textAlign: "center", scale: String(entrada(t, d, 0.25)) }}>
                  <span style={{ background: "#fff", color: ROJO, fontFamily: F.roboto, fontWeight: 900, fontSize: 36, padding: "2px 14px", borderRadius: 10, border: `3px solid ${ROJO}`, whiteSpace: "nowrap" }}>{tx}</span>
                </div>
              ) : null,
            )
          : null}
      </Mitad>

      <Divisor color="#0F172A" />
      {t >= tEnero - 0.05 && t < tPresta ? (
        <div style={{ position: "absolute", top: 640, left: 90, right: 120, display: "flex", justifyContent: "center", scale: String(entrada(t, tEnero - 0.05, 0.3)) }}>
          <div style={{ background: "#0F172A", color: "#FBBF24", fontFamily: F.anton, fontSize: 96, padding: "6px 36px", borderRadius: 18, rotate: "-3deg", border: "6px solid #FBBF24" }}>7 DE ENERO</div>
        </div>
      ) : null}

      {/* Marta asoma por la línea */}
      {asoma > 0 ? (
        <div style={{ position: "absolute", inset: 0 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 960 - 5, height: 10, background: "#0F172A" }} />
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, clipPath: "inset(0 0 0 0)" }}>
            <div style={{ position: "absolute", inset: 0, translate: `0px ${(1 - asoma) * 420}px` }}>
              <Personaje x={540} y={1180} escala={1.7} color={ROJO} expresion="preocupado" pose="saluda" mirar="der" accesorio="santa" colorAccesorio="#FFFFFF" semilla={5} />
            </div>
          </div>
          {t < tRem + 0.2 ? <Bocadillo texto="¿Me prestas?" x={340} y={420} ancho={460} colaX={120} delay={tPresta + 0.3} /> : null}
        </div>
      ) : null}

      {/* rótulo del gancho (fotograma 0) */}
      {t < tCena - 0.1 ? (
        <div style={{ position: "absolute", top: 250, left: 90, right: 120, display: "flex", justifyContent: "flex-start" }}>
          <div style={{ background: "#0F172A", color: "#fff", fontFamily: F.anton, fontSize: 58, lineHeight: 1.1, padding: "14px 26px", borderRadius: 20, rotate: "-2deg", boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>
            Misma paga extra.
            <br />
            <span style={{ color: "#FBBF24" }}>Mira su enero.</span>
          </div>
        </div>
      ) : null}
      {/* sobres del gancho con la cifra */}
      {t > tFin - 0.2 ? (
        <div style={{ position: "absolute", top: 1330, left: 90, right: 120, display: "flex", justifyContent: "center", scale: String(entrada(t, tFin - 0.2, 0.35)) }}>
          <div style={{ background: "#FBBF24", color: "#0F172A", fontFamily: F.roboto, fontWeight: 900, fontSize: 46, padding: "12px 26px", borderRadius: 16, textAlign: "center", border: "5px solid #0F172A" }}>Separa la paga el día que llega.</div>
        </div>
      ) : null}
      {t > tFin - 0.2 ? <Aviso y={1490} caja /> : null}
      {t >= tEsto + 0.1 && t < tEsto + 1 ? <Chispas en={tEsto + 0.1} x={880} y={700} color="#FBBF24" n={26} /> : null}

      {/* sonido */}
      <Sfx s="impacto" volumen={0.45} en={0.02} />
      <Sfx s="whoosh" volumen={0.35} en={tEmpresa - 0.05} />
      <Sfx s="pop" volumen={0.35} en={tCuarenta} />
      <Sfx s="pop" volumen={0.3} en={tR + 0.35} />
      <Sfx s="pop" volumen={0.3} en={tR + 0.7} />
      <Sfx s="pop" volumen={0.3} en={tR + 1.05} />
      <SfxX s="sfx/caja-registradora.mp3" volumen={0.45} en={tCero} />
      <SfxX s="sfx/extra/grillos.wav" volumen={0.3} en={tPelusa} />
      <Sfx s="pop" volumen={0.35} en={tEste1} />
      <Sfx s="pop" volumen={0.35} en={tEste2} />
      <Sfx s="pop" volumen={0.35} en={tEste3} />
      <Sfx s="impacto" volumen={0.4} en={tEnero} />
      <Sfx s="whoosh" volumen={0.4} en={tEnero + 0.2} />
      <Sfx s="swoosh" volumen={0.35} en={tPresta - 0.1} />
      <Sfx s="swoosh" volumen={0.35} en={tEsto - 0.1} />
      <Sfx s="ding" volumen={0.4} en={tEsto + 0.15} />
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "cena", "amigo", "lucia", "enero", "presta", "remate"].map((id) => ({ id, render: () => null }));

export const W5101: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5101}
      pista="tech-synthpop.mp3"
      nivelMusica={0.8}
      subtitulos="karaoke"
      subY={905}
      fondoFijo={({ inicios }) => <Video inicios={inicios} voz={voz} />}
    />
  ) : null;
