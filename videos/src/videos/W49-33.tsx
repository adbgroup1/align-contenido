import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { COLORS } from "../brand";
import { Bocadillo, Chispas, DefEscena, Inicios, Montaje, Personaje, PropsVoz, Sfx } from "../kit";
import { Aviso, clamp, ContadorMitad, en, F, Mitad, MITAD, Divisor, pesos, useSeg } from "../estilos";

// W49-33 · «Mismo sueldo, diez años de diferencia» · Reel · ESTILO split (variante A/B, construida hoy) ·
// FORMATO A/B con dos personajes · CIERRE pregunta · CTA comentar. H18 + H5 + H27.
// Cálculo hipotético: $1,000/mes al 7 % anual, capitalización mensual. 35 años → $1,801,055 (aportó $420,000);
// 25 años → $810,072 (aportó $300,000).

export const EXTRA_W4933: Record<string, number> = { hook: 0.2, lalo: 0.6, wow: 0.7, leccion: 0.4, cierre: 2.0 };

const r = 0.07 / 12;
const fv = (anios: number) => (anios <= 0 ? 0 : 1000 * ((1 + r) ** (12 * anios) - 1) / r);
const VERDE = "#16A34A";
const NARANJA = "#F97316";

/* ---------- decorado común (el mismo en las dos mitades) ---------- */
const Oficina: React.FC<{ suelo: number }> = ({ suelo }) => (
  <>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #E6EEF9, #CFDDF0)" }} />
    <div style={{ position: "absolute", left: 90, top: suelo - 520, width: 200, height: 170, borderRadius: 14, background: "linear-gradient(180deg, #9CC9F5, #CFE6FB)", border: "10px solid #fff" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: suelo, height: 400, background: "linear-gradient(180deg, #A7B6CC, #8EA0BA)" }} />
    {/* escritorio y monitor */}
    <div style={{ position: "absolute", left: 560, top: suelo - 150, width: 460, height: 26, borderRadius: 8, background: "#8B5E3C" }} />
    <div style={{ position: "absolute", left: 590, top: suelo - 124, width: 22, height: 124, background: "#6E4A2A" }} />
    <div style={{ position: "absolute", left: 970, top: suelo - 124, width: 22, height: 124, background: "#6E4A2A" }} />
    <div style={{ position: "absolute", left: 610, top: suelo - 300, width: 200, height: 130, borderRadius: 10, background: "#1E293B", border: "8px solid #334155" }} />
    <div style={{ position: "absolute", left: 694, top: suelo - 172, width: 32, height: 24, background: "#334155" }} />
  </>
);

/** Alcancía de vidrio de Lalo que se llena. */
const Frasco: React.FC<{ x: number; y: number; lleno: number }> = ({ x, y, lleno }) => (
  <svg width={130} height={160} viewBox="0 0 130 160" style={{ position: "absolute", left: x - 65, top: y - 160 }}>
    <rect x={10} y={30} width={110} height={128} rx={22} fill="rgba(255,255,255,0.35)" stroke="#64748B" strokeWidth={4} />
    <clipPath id="frascoW4933">
      <rect x={14} y={34} width={102} height={120} rx={18} />
    </clipPath>
    <g clipPath="url(#frascoW4933)">
      <rect x={14} y={154 - 120 * lleno} width={102} height={120 * lleno} fill={COLORS.gold} />
      {Array.from({ length: 10 }).map((_, i) => (
        <circle key={i} cx={24 + (i % 5) * 20} cy={150 - Math.floor(i / 5) * 18} r={8} fill="#F59E0B" opacity={lleno > i / 12 ? 1 : 0} />
      ))}
    </g>
    <rect x={30} y={14} width={70} height={20} rx={6} fill="#94A3B8" />
    <rect x={20} y={46} width={8} height={80} rx={4} fill="rgba(255,255,255,0.7)" />
  </svg>
);

/** Audífonos naranjas de Beto (encima del Personaje del kit; mismo encuadre de 200×260). */
const Audifonos: React.FC<{ x: number; y: number; escala: number }> = ({ x, y, escala }) => (
  <svg style={{ position: "absolute", left: x - 100 * escala, top: y - 260 * escala, width: 200 * escala, height: 260 * escala, overflow: "visible" }} viewBox="0 0 200 260">
    <path d="M40 96 Q40 18 100 18 Q160 18 160 96" stroke={NARANJA} strokeWidth={12} fill="none" />
    <rect x={24} y={80} width={30} height={50} rx={12} fill={NARANJA} stroke={COLORS.navy} strokeWidth={4} />
    <rect x={146} y={80} width={30} height={50} rx={12} fill={NARANJA} stroke={COLORS.navy} strokeWidth={4} />
  </svg>
);

/** Tenis de Beto: blancos y brillantes → sucios y con la suela despegada (`uso` 0–1). */
const Tenis: React.FC<{ x: number; y: number; uso: number; brillo: boolean }> = ({ x, y, uso, brillo }) => {
  const t = useSeg();
  const color = `rgb(${255 - 110 * uso}, ${255 - 125 * uso}, ${255 - 140 * uso})`;
  const suela = 28 * uso + (uso > 0.5 ? Math.sin(t * 10) * 6 * uso : 0);
  return (
    <svg width={200} height={60} viewBox="0 0 200 60" style={{ position: "absolute", left: x - 100, top: y - 30, overflow: "visible" }}>
      {[62, 138].map((cx, i) => (
        <g key={cx}>
          <path d={`M${cx - 30} 34 Q${cx - 28} 12 ${cx} 14 Q${cx + 22} 16 ${cx + 32} 34 Z`} fill={color} stroke={COLORS.navy} strokeWidth={4} />
          <g transform={i === 1 ? `rotate(${suela} ${cx - 30} 34)` : undefined}>
            <rect x={cx - 32} y={32} width={66} height={10} rx={5} fill="#E2E8F0" stroke={COLORS.navy} strokeWidth={3} />
          </g>
          {uso > 0.3 ? <circle cx={cx + 4} cy={26} r={5 * uso} fill="#7C5E3C" opacity={0.7} /> : null}
        </g>
      ))}
      {brillo ? (
        <g opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 8))}>
          <path d="M40 0 L44 10 L54 14 L44 18 L40 28 L36 18 L26 14 L36 10 Z" fill="#FDE68A" />
          <path d="M160 -6 L163 2 L171 5 L163 8 L160 16 L157 8 L149 5 L157 2 Z" fill="#FDE68A" />
        </g>
      ) : null}
    </svg>
  );
};

/* ---------- todo el vídeo: dos mitades continuas, sin cortes ---------- */
const Video: React.FC<{ inicios: Inicios }> = ({ inicios }) => {
  const t = useSeg();
  const S = (id: string, s = 0) => en(inicios, id, s);
  const lin = (a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
  const finProximo = S("lalo") - 0.3;
  const edad =
    t < S("aparta", 0.6)
      ? 25
      : t < finProximo
        ? 25 + 10 * lin(S("aparta", 0.6), finProximo)
        : 35 + 25 * lin(S("lalo", 0.3), S("lalo", 7.0));
  const edadEnt = Math.floor(edad + 1e-6);
  const vLalo = fv(edad - 25);
  const vBeto = fv(edad - 35);
  const lleno = Math.min(1, 0.06 + vLalo / 1801055);
  const anios = Math.max(0, Math.min(10, Math.floor(edad - 25)));
  const usoTenis = Math.min(1, (edad - 25) / 10);
  const viejo = t >= S("cierre");
  const beto = (yLocal: number, escala: number, extra?: Partial<React.ComponentProps<typeof Personaje>>, bx = 330) => (
    <>
      <Personaje
        x={bx}
        y={yLocal}
        escala={escala}
        color="#A855F7"
        expresion={t >= S("wow") ? "triste" : t >= S("proximo") ? "pensativo" : "feliz"}
        mirar="der"
        bigote={viejo}
        semilla={2}
        {...extra}
      />
      <Audifonos x={bx} y={yLocal} escala={escala} />
    </>
  );
  const kLalo = lin(S("lalo", 3.6), S("lalo", 3.9));
  const kLalo2 = lin(S("lalo", 6.6), S("lalo", 6.9));
  const kBeto = lin(S("wow", 0.4), S("wow", 0.7));
  const kBeto2 = lin(S("wow", 2.6), S("wow", 2.9));
  const kAhorita = lin(S("wow", 3.6), S("wow", 4.0));
  const kCurva = lin(S("leccion", 0.2), S("leccion", 2.6));
  const kGrafica = lin(S("leccion", 0), S("leccion", 0.3)) * (1 - lin(S("cierre", 0), S("cierre", 0.25)));
  const asoma = lin(S("cierre", 0.1), S("cierre", 0.7));
  const billete = lin(S("chavo", 0.8), S("chavo", 1.5));

  return (
    <AbsoluteFill>
      {/* ARRIBA: Lalo */}
      <Mitad lado="arriba">
        <Oficina suelo={900} />
        <Frasco x={900} y={750} lleno={lleno} />
        {billete > 0 && billete < 1 ? (
          <div style={{ position: "absolute", left: 480 + 400 * billete, top: 600 + 60 * billete - Math.sin(billete * Math.PI) * 160, width: 70, height: 36, borderRadius: 6, background: "#4ADE80", border: "3px solid #166534", rotate: `${billete * 360}deg` }} />
        ) : null}
        <Personaje x={330} y={900} escala={1.15} color={COLORS.blue} accesorio="gorra" colorAccesorio={VERDE} mirar="der" expresion={viejo ? "sorpresa" : "feliz"} pose={t >= S("chavo", 0.6) && t < S("chavo", 1.6) ? "senala" : "quieto"} semilla={1} />
        <ContadorMitad texto={pesos(Math.round(vLalo))} x={720} y={250} color={VERDE} etiqueta={`LALO · ${edadEnt} AÑOS`} golpe={S("lalo", 6.8)} />
        {kLalo > 0 ? (
          <div style={{ position: "absolute", left: 420, right: 60, top: 400, textAlign: "center", fontFamily: F.roboto, fontWeight: 900, fontSize: 40, color: COLORS.navy, opacity: kLalo }}>
            puso {pesos(420000)} → tiene <span style={{ color: VERDE, opacity: kLalo2 }}>~{pesos(1800000)}</span>
          </div>
        ) : null}
        {/* Beto, de viejo, asoma la cabeza desde abajo */}
        {asoma > 0 ? beto(1240 - 220 * asoma, 1.15, { mirar: "izq", expresion: "preocupado" }, 560) : null}
      </Mitad>
      {/* ABAJO: Beto */}
      <Mitad lado="abajo">
        <Oficina suelo={560} />
        {asoma < 1 ? (
          <>
            {beto(560, 1.0)}
            <Tenis x={330} y={548} uso={usoTenis} brillo={t >= S("chavo") && t < S("aparta", 1.5)} />
          </>
        ) : null}
        <ContadorMitad texto={pesos(Math.round(vBeto))} x={760} y={80} color={edad >= 35 ? NARANJA : "#94A3B8"} etiqueta={`BETO · ${edadEnt} AÑOS`} golpe={S("wow", 2.8)} />
        {kBeto > 0 && t < S("cierre", 2.0) ? (
          <div style={{ position: "absolute", left: 470, right: 40, top: 240, textAlign: "center", fontFamily: F.roboto, fontWeight: 900, fontSize: 38, color: COLORS.navy, opacity: kBeto }}>
            puso {pesos(300000)} → tiene <span style={{ color: NARANJA, opacity: kBeto2 }}>~{pesos(810000)}</span>
          </div>
        ) : null}
        {kAhorita > 0 && t < S("leccion") ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 405, textAlign: "center", scale: String(0.7 + 0.3 * kAhorita), opacity: kAhorita }}>
            <span style={{ background: COLORS.red, color: "#fff", fontFamily: F.anton, fontSize: 50, padding: "6px 24px", borderRadius: 14, lineHeight: 1.3, whiteSpace: "nowrap" }}>10 años de «ahorita» = casi $1,000,000</span>
          </div>
        ) : null}
      </Mitad>
      <Divisor />
      {/* gancho: lo que se ve en el fotograma 0 */}
      {t < S("chavo") ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: MITAD.divisor - 52, textAlign: "center" }}>
          <span style={{ background: COLORS.navy, color: "#fff", fontFamily: F.anton, fontSize: 76, padding: "4px 36px", borderRadius: 999 }}>MISMO SUELDO</span>
        </div>
      ) : null}
      {/* bocadillos de Beto */}
      {t >= S("chavo") && t < S("aparta") ? <Bocadillo texto="«Ahorita estoy chavo»" x={640} y={1110} ancho={420} size={44} colaX={-140} /> : null}
      {t >= S("proximo") && t < S("lalo") ? (
        <div style={{ position: "absolute", left: 470, top: 1250, width: 520, textAlign: "center" }}>
          <span style={{ background: "#fff", color: COLORS.navy, fontFamily: F.roboto, fontWeight: 900, fontSize: 40, padding: "10px 22px", borderRadius: 22, border: `4px solid ${COLORS.navy}` }}>
            «El próximo año sí» <span style={{ color: COLORS.red }}>×{Math.max(1, anios)}</span>
          </span>
        </div>
      ) : null}
      {/* pastilla legal fija desde la escena 5 */}
      {t >= S("lalo") ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1446, textAlign: "center" }}>
          <span style={{ background: "rgba(15,23,42,0.85)", color: "#fff", fontFamily: F.roboto, fontWeight: 700, fontSize: 28, padding: "6px 18px", borderRadius: 999 }}>Ejemplo hipotético · 7 % anual · los rendimientos reales suben y bajan</span>
        </div>
      ) : null}
      {/* lección: las dos curvas juntas */}
      {kGrafica > 0 ? (
        <div style={{ position: "absolute", inset: 0, opacity: kGrafica }}>
          <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.93)" }} />
          <div style={{ position: "absolute", top: 250, left: 90, right: 120, textAlign: "center", fontFamily: F.anton, fontSize: 84, color: "#fff", lineHeight: 1.05 }}>
            Lo que más pesa: <span style={{ color: COLORS.gold }}>el tiempo</span>
          </div>
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            {(() => {
              const X = (edadX: number) => 130 + ((edadX - 25) / 35) * 800;
              const Y = (v: number) => 1300 - (v / 1801055) * 760;
              const curva = (inicio: number) => {
                const pts: string[] = [];
                const hasta = 25 + 35 * kCurva;
                for (let a = inicio; a <= hasta; a += 0.5) pts.push(`${X(a)},${Y(fv(a - inicio))}`);
                return pts.join(" ");
              };
              return (
                <>
                  <line x1={130} y1={1300} x2={950} y2={1300} stroke="#94A3B8" strokeWidth={4} />
                  {[25, 35, 60].map((a) => (
                    <text key={a} x={X(a)} y={1350} textAnchor="middle" fontFamily={F.roboto} fontWeight={700} fontSize={34} fill="#CBD5E1">
                      {a}
                    </text>
                  ))}
                  <polyline points={curva(25)} fill="none" stroke="#4ADE80" strokeWidth={12} strokeLinecap="round" />
                  {25 + 35 * kCurva > 35 ? <polyline points={curva(35)} fill="none" stroke={NARANJA} strokeWidth={12} strokeLinecap="round" /> : null}
                  <text x={X(25) + 10} y={Y(0) - 30} fontFamily={F.roboto} fontWeight={900} fontSize={38} fill="#4ADE80">LALO</text>
                  <text x={X(35) + 10} y={Y(0) - 30} fontFamily={F.roboto} fontWeight={900} fontSize={38} fill={NARANJA}>BETO</text>
                </>
              );
            })()}
          </svg>
        </div>
      ) : null}
      {/* cierre */}
      {t >= S("cierre") ? <Bocadillo texto="«Oye, Lalo… ¿me prestas mil?»" x={620} y={420} ancho={600} size={46} delay={0} colaX={-100} /> : null}
      {t >= S("cierre", 2.0) ? (
        <>
          <div style={{ position: "absolute", left: 0, right: 0, top: 1120, textAlign: "center", scale: String(0.8 + 0.2 * lin(S("cierre", 2.0), S("cierre", 2.3))) }}>
            <span style={{ background: "#fff", color: COLORS.navy, fontFamily: F.roboto, fontWeight: 900, fontSize: 62, padding: "12px 30px", borderRadius: 20, rotate: "-2deg", display: "inline-block", boxShadow: "0 12px 30px rgba(0,0,0,0.3)" }}>¿Eres Lalo o Beto? Sin mentir 👇</span>
          </div>
          <Aviso y={1290} caja hipotetico />
        </>
      ) : null}
      <Chispas en={S("lalo", 6.9)} />
      <Sfx s="impacto" volumen={0.4} en={0} />
      <Sfx s="pop" volumen={0.3} en={S("chavo", 0.2)} />
      <Sfx s="swoosh" volumen={0.25} en={S("chavo", 0.8)} />
      <Sfx s="pop" volumen={0.3} en={S("proximo", 0.1)} />
      <Sfx s="riser" volumen={0.3} en={S("lalo", 5.2)} />
      <Sfx s="ding" volumen={0.4} en={S("lalo", 6.8)} />
      <Sfx s="impacto" volumen={0.4} en={S("wow", 2.7)} />
      <Sfx s="pop" volumen={0.35} en={S("wow", 3.6)} />
      <Sfx s="swoosh" volumen={0.25} en={S("leccion", 0.1)} />
      <Sfx s="pop" volumen={0.3} en={S("cierre", 0.1)} />
      <Sfx s="click" volumen={0.4} en={S("cierre", 2.0)} />
    </AbsoluteFill>
  );
};

const ESCENAS: DefEscena[] = ["hook", "chavo", "aparta", "proximo", "lalo", "wow", "leccion", "cierre"].map((id) => ({
  id,
  subtitulos: id === "hook" || id === "leccion" ? false : undefined,
  render: () => null,
}));

export const W4933: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W4933}
      pista="sunlight.mp3"
      subtitulos="karaoke"
      subY={905}
      fondoFijo={({ inicios }) => <Video inicios={inicios} />}
    />
  ) : null;
