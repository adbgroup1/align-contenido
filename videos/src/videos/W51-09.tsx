// W51-09 · «Lo que GTA VI ganó mientras ves este vídeo» · La Calcu ESCALAR (H57, variación 1 de 2) + H38 (escala física) + H61.
// HUD protagonista arriba que corre a 43.866 $/s desde el fotograma 0 y cambia de unidad (s → 24 h → 3 s → 13 años →
// 1 minuto). Abajo: mando genérico (sin logos), pila de billetes que crece, La Calcu (de W50-20) y el Godín con su
// barra de sueldo quieta. Cierre: pregunta a comentarios.
// Cifras: 3.790 M $ el primer día, según Take-Two (20 nov 2026) [Forbes Chile; Emol, 20 nov 2026]; Sensor Tower estimó
// menos (≈2.360 M $): por eso «según la empresa». GTA V salió en 2013. 3.790.000.000 / 86.400 = 43.866 $/s;
// × 3 = 131.598 $; × 60 = 2.631.944 $.
import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, clamp, en, entrada, F, useSeg } from "../estilos";
import type { Gesto } from "../estilos/objetos";
import { Calcu, Godin } from "./W50-20";

export const EXTRA_W5109: Record<string, number> = { dia: 0.2, anos: 0.3, empresa: 0.3, cierre: 1.4 };

const SfxX: React.FC<{ s: string; en?: number; volumen?: number }> = ({ s, en: e = 0, volumen = 0.4 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(e * fps))} layout="none" durationInFrames={Math.round(2.5 * fps)}>
      <Audio src={staticFile(s)} volume={volumen} />
    </Sequence>
  );
};

const VERDE = "#22C55E";
const AMARILLO = "#FACC15";
const NARANJA = "#FB923C";
const MORADO = "#A78BFA";
const MESA_Y = 1390;
const POR_SEG = 43866;
const miles = (n: number) => Math.round(n).toLocaleString("de-DE");

/* ---------- Mando de consola genérico ---------- */
const Mando: React.FC<{ x: number; y: number; t: number; k: number }> = ({ x, y, t, k }) =>
  k <= 0.01 ? null : (
    <svg width={420} height={260} viewBox="0 0 420 260" style={{ position: "absolute", left: x - 210, top: y - 130, overflow: "visible", scale: String(k), rotate: `${4 * Math.sin(t * 3)}deg`, filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.35))" }}>
      <path d="M90 40 L330 40 Q400 40 410 130 Q420 230 350 240 Q310 245 280 190 L140 190 Q110 245 70 240 Q0 230 10 130 Q20 40 90 40 Z" fill="#1F2937" stroke="#111" strokeWidth={8} />
      <rect x={70} y={95} width={70} height={22} rx={6} fill="#9CA3AF" />
      <rect x={94} y={71} width={22} height={70} rx={6} fill="#9CA3AF" />
      {[
        [320, 80, AMARILLO],
        [350, 110, "#EF4444"],
        [290, 110, "#3B82F6"],
        [320, 140, VERDE],
      ].map(([cx, cy, c], i) => (
        <circle key={i} cx={cx as number} cy={cy as number} r={16} fill={c as string} stroke="#111" strokeWidth={4} opacity={Math.floor(t * 6 + i) % 4 === 0 ? 1 : 0.75} />
      ))}
      <circle cx={170} cy={160} r={24} fill="#374151" stroke="#111" strokeWidth={4} />
      <circle cx={250} cy={160} r={24} fill="#374151" stroke="#111" strokeWidth={4} />
    </svg>
  );

/* ---------- Pila de billetes (escala física) ---------- */
const Pila: React.FC<{ x: number; base: number; n: number; techo?: number }> = ({ x, base, n, techo }) => (
  <>
    {Array.from({ length: Math.floor(n) }, (_, i) => {
      const y = base - (i + 1) * 30;
      if (techo !== undefined && y < techo) return null;
      return (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x - 120 + Math.sin(i * 2.3) * 10,
            top: y,
            width: 240,
            height: 28,
            borderRadius: 6,
            background: "linear-gradient(180deg,#4ADE80,#15803D)",
            border: "3px solid #111",
          }}
        >
          <div style={{ position: "absolute", left: 100, top: 3, width: 36, height: 16, borderRadius: 8, border: "3px solid rgba(255,255,255,0.6)" }} />
        </div>
      );
    })}
  </>
);

/* ---------- Edificio de la empresa (genérico) ---------- */
const Edificio: React.FC<{ x: number; base: number; alto: number; t: number; roto: number }> = ({ x, base, alto, t, roto }) => (
  <svg width={360} height={alto + 120} viewBox={`0 0 360 ${alto + 120}`} style={{ position: "absolute", left: x - 180, top: base - alto - 120, overflow: "visible" }}>
    <rect x={30} y={120} width={300} height={alto} rx={10} fill="#334155" stroke="#111" strokeWidth={8} />
    {Array.from({ length: Math.floor(alto / 70) }, (_, r) =>
      [0, 1, 2].map((c) => (
        <rect key={`${r}-${c}`} x={62 + c * 90} y={150 + r * 70} width={56} height={40} rx={6} fill={Math.floor(t * 3 + r + c * 2) % 5 === 0 ? "#FDE68A" : "#93C5FD"} />
      )),
    )}
    {/* tejado que salta */}
    <g transform={`translate(${roto * 120} ${-roto * 260}) rotate(${roto * 35} 180 120)`}>
      <rect x={14} y={96} width={332} height={30} rx={8} fill="#1E293B" stroke="#111" strokeWidth={6} />
    </g>
  </svg>
);

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const w = (id: string, pre: string, def = 0) => {
    const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => x.t.replace(/[¡¿«…!?:.,]/g, "").toLowerCase().startsWith(pre.toLowerCase()));
    return en(inicios, id, p?.inicio ?? def);
  };
  const ini = (id: string) => en(inicios, id, 0);
  const dur = (id: string) => voz.escenas.find((e) => e.id === id)!.segundos;
  const habla = (id: string) => t >= ini(id) && t < ini(id) + dur(id) - 0.15;
  const tPorSeg = w("hook", "por", 3.2);
  const tProm = ini("promesa");
  const tDia = ini("dia");
  const tTres = w("dia", "tres", 3.8) + (voz.escenas.find((e) => e.id === "dia")!.palabras.findIndex((p) => p.t.startsWith("Tres")) >= 0 ? 0 : 0);
  const tTresSeg = w("dia", "segundos", 4);
  const tBucle = ini("bucle");
  const tAnos = ini("anos");
  const tTrece = w("anos", "trece", 2.4);
  const tUnDia = w("anos", "todo", 5.8);
  const tEmp = ini("empresa");
  const tCierre = ini("cierre");
  const fin = (inicios.cierre.escena + inicios.cierre.dur) / 30;

  // HUD: el contador corre siempre
  const total = POR_SEG * t;
  type Est = { sub: string; color: string; nota?: string };
  let e: Est;
  if (t < tPorSeg) e = { sub: "GTA VI GANÓ MIENTRAS VES ESTO", color: VERDE };
  else if (t < tDia + 1.0) e = { sub: "+43.866 $ POR SEGUNDO", color: VERDE, nota: "según la empresa" };
  else if (t < tTresSeg) e = { sub: "24 H = 3.790.000.000 $", color: AMARILLO, nota: "según la empresa" };
  else if (t < tAnos) e = { sub: "3 s = 131.598 $", color: NARANJA, nota: "según la empresa" };
  else if (t < tEmp) e = { sub: "2013 → 2026 · 13 AÑOS", color: MORADO };
  else if (t < tCierre) e = { sub: "1 MINUTO = 2.631.944 $", color: AMARILLO, nota: "según la empresa" };
  else e = { sub: "¿CUÁNTOS SEGUNDOS ES TU SUELDO?", color: VERDE };
  const cambios = [tPorSeg, tDia + 1.0, tTresSeg, tAnos, tEmp, tCierre];
  const ultimo = cambios.filter((c) => t >= c).pop() ?? -9;
  const golpe = t >= ultimo ? Math.exp(-(t - ultimo) * 9) : 0;

  // personajes
  const kMando = interpolate(t, [0, 0.01, tDia, tDia + 0.4], [1, 1, 1, 0], clamp);
  const kCalcu = interpolate(t, [tProm - 0.05, tProm + 0.3], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const salto = t >= tProm && t < tProm + 1.4 ? Math.abs(Math.sin((t - tProm) * 7)) * 100 * (1 - (t - tProm) / 1.4) : 0;
  const gCalcu: Gesto = t < tDia ? "feliz" : t < tBucle ? "sorpresa" : t < tAnos ? "malvada" : t < tCierre ? "sorpresa" : "enojo";
  const kGodin = interpolate(t, [tDia + 2.8, tDia + 3.3, tAnos - 0.2, tAnos + 0.2], [0, 1, 1, 0], clamp);
  const pantalla = t < tDia ? "43866" : t < tTresSeg ? "3.79E9" : t < tAnos ? "131598" : t < tEmp ? "13 AÑOS" : t < tCierre ? "2631944" : "ERROR";
  // pila
  const nPila = t < tAnos ? Math.min(24, 2 + t * 1.6) : 24;
  const kPila = interpolate(t, [tAnos - 0.2, tAnos + 0.2], [1, 0], clamp);
  // años: calendario 2013 → 2026, edificio que gasta y luego revienta
  const kAnos = interpolate(t, [tAnos, tAnos + 0.35, tCierre - 0.2, tCierre + 0.1], [0, 1, 1, 0], clamp);
  const anio = Math.round(interpolate(t, [tAnos + 0.3, tTrece + 0.4], [2013, 2026], clamp));
  const roto = interpolate(t, [tUnDia, tUnDia + 0.5], [0, 1], clamp);
  const altoEd = 420 + interpolate(t, [tEmp + 0.2, tEmp + 1.8], [0, 300], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const nBillEd = roto > 0 ? 6 + roto * 30 : 0;
  // bucle: mano de Calcu tapa «¿AÑOS?»
  const kTapa = interpolate(t, [tBucle, tBucle + 0.3, tAnos - 0.1, tAnos + 0.15], [0, 1, 1, 0], clamp);
  // sudor
  const suda = t >= tTresSeg && t < tAnos;
  // humo al final
  const humo = t >= tCierre;
  // sacudida
  const sac = [0.02, tPorSeg, tDia + 1.0, tTresSeg, tUnDia, tEmp + 1.6].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 11) : 0), 0);
  const dx = Math.sin(t * 90) * 12 * sac;
  const dy = Math.cos(t * 77) * 9 * sac;
  const calcuX = interpolate(kAnos, [0, 1], [290, 220]);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#1E293B" }}>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <rect width={1080} height={1920} fill="#0F2A3D" />
          {Array.from({ length: 14 }, (_, i) => (
            <rect key={i} x={0} y={600 + i * 56} width={1080} height={3} fill="#173B55" />
          ))}
          <rect x={-20} y={MESA_Y} width={1120} height={40} fill="#A16207" />
          <rect x={-20} y={MESA_Y + 40} width={1120} height={700} fill="#713F12" />
          <rect x={-20} y={MESA_Y + 40} width={1120} height={14} fill="#000" opacity={0.25} />
        </svg>

        {/* pila de billetes a la derecha */}
        <div style={{ position: "absolute", inset: 0, opacity: kPila }}>
          <Pila x={800} base={MESA_Y} n={nPila} />
        </div>
        <Mando x={540} y={980} t={t} k={kMando} />

        {/* el Godín con su sueldo quieto */}
        {kGodin > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: kGodin }}>
            <Godin x={560} y={MESA_Y + 8} escala={0.95} gesto={"triste"} t={t} />
            <div style={{ position: "absolute", left: 440, top: 960, width: 240, textAlign: "center", fontFamily: F.inter, fontWeight: 900, fontSize: 30, color: "white" }}>
              TU SUELDO
              <div style={{ marginTop: 8, height: 26, borderRadius: 13, background: "rgba(255,255,255,0.15)", border: "3px solid #fff", overflow: "hidden" }}>
                <div style={{ width: `${3 + Math.sin(t * 0.5) * 0.5}%`, height: "100%", background: NARANJA }} />
              </div>
            </div>
          </div>
        ) : null}

        {/* años: calendario + edificio */}
        {kAnos > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: kAnos }}>
            <Edificio x={760} base={MESA_Y} alto={altoEd} t={t} roto={roto} />
            <Pila x={760} base={MESA_Y - altoEd - 20} n={nBillEd} techo={250} />
            {t < tEmp ? (
              <div style={{ position: "absolute", left: 420, top: 640, width: 200, height: 210, borderRadius: 14, background: "white", border: "6px solid #111", textAlign: "center", rotate: `${-6 + 3 * Math.sin(t * 20) * (t < tTrece + 0.4 ? 1 : 0)}deg` }}>
                <div style={{ background: "#DC2626", color: "white", fontFamily: F.anton, fontSize: 40, padding: "4px 0" }}>AÑO</div>
                <div style={{ fontFamily: F.anton, fontSize: 84, color: "#111", marginTop: 20 }}>{anio}</div>
              </div>
            ) : (
              <div style={{ position: "absolute", left: 470, top: 640, fontFamily: F.anton, fontSize: 200, color: AMARILLO, scale: String(entrada(t, tEmp + 0.2, 0.4)), textShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>↑</div>
            )}
            {roto > 0 && t < tEmp ? (
              <div style={{ position: "absolute", left: 560, top: 560, fontFamily: F.anton, fontSize: 64, color: VERDE, rotate: "8deg", scale: String(entrada(t, tUnDia + 0.2, 0.3)), textShadow: "0 6px 20px rgba(0,0,0,0.6)" }}>¡1 DÍA!</div>
            ) : null}
            {t >= tEmp + 0.3 ? (
              <div style={{ position: "absolute", left: 90, right: 120, top: 1240, textAlign: "center", opacity: entrada(t, tEmp + 0.3, 0.3) }}>
                <span style={{ background: "white", color: "#111", fontFamily: F.anton, fontSize: 56, padding: "4px 20px", borderRadius: 16, border: "5px solid #111" }}>1 PRODUCTO = LA EMPRESA</span>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* la Calcu */}
        {kCalcu > 0 ? (
          <Calcu x={calcuX} y={MESA_Y + 8 - salto} escala={1.25 * kCalcu} gesto={gCalcu} habla={habla("promesa") || habla("bucle") || habla("cierre")} pantalla={pantalla} teclea={habla("dia") || habla("anos") || habla("empresa")} t={t} />
        ) : null}
        {suda ? (
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            {[0, 1, 2].map((i) => {
              const f = ((t * 1.6 + i / 3) % 1);
              return <path key={i} d={`M${calcuX + 120 + i * 20} ${880 + f * 120} q 10 18 0 26 q -10 -8 0 -26 Z`} fill="#7DD3FC" opacity={1 - f} />;
            })}
          </svg>
        ) : null}
        {humo ? (
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            {[0, 1, 2, 3].map((i) => {
              const f = (t * 0.8 + i / 4) % 1;
              return <circle key={i} cx={calcuX - 40 + i * 30 + Math.sin(t * 3 + i) * 20} cy={830 - f * 260} r={30 + f * 40} fill="#94A3B8" opacity={0.6 * (1 - f)} />;
            })}
          </svg>
        ) : null}
        {/* mano que tapa «¿AÑOS?» */}
        {kTapa > 0 ? (
          <div style={{ position: "absolute", left: 470, top: 720, opacity: Math.min(1, kTapa) }}>
            <div style={{ fontFamily: F.anton, fontSize: 130, color: MORADO, background: "white", border: "6px solid #111", borderRadius: 24, padding: "0 30px", rotate: "-4deg" }}>¿AÑOS?</div>
            <div style={{ position: "absolute", left: interpolate(kTapa, [0, 1], [-260, 40]), top: 20, width: 300, height: 130, borderRadius: 65, background: "#9CA3AF", border: "7px solid #111" }} />
          </div>
        ) : null}
      </div>

      {/* HUD */}
      <div style={{ position: "absolute", top: 230, left: 90, right: 120 }}>
        <div style={{ position: "relative", background: "#0B1220", border: `8px solid ${e.color}`, borderRadius: 34, padding: "16px 20px 20px", textAlign: "center", scale: String(1 + 0.1 * golpe), boxShadow: `0 0 ${30 + 40 * golpe}px ${e.color}88, 0 14px 30px rgba(0,0,0,0.4)` }}>
          <div style={{ fontFamily: F.inter, fontWeight: 900, fontSize: 38, color: "#F8FAFC", letterSpacing: 1 }}>{e.sub}</div>
          <div style={{ fontFamily: F.anton, fontSize: total > 9999999 ? 150 : 170, lineHeight: 1.05, color: e.color, fontVariantNumeric: "tabular-nums" }}>{miles(total)} $</div>
          <div style={{ fontFamily: F.inter, fontWeight: 700, fontSize: 28, color: "rgba(248,250,252,0.8)" }}>GANADO DESDE QUE EMPEZÓ ESTE VÍDEO · {e.nota ?? "según la empresa"}</div>
        </div>
      </div>
      {/* tarjeta 3 s */}
      {t >= tTresSeg && t < tAnos ? (
        <div style={{ position: "absolute", left: 470, top: 640, scale: String(entrada(t, tTresSeg, 0.3)), rotate: "5deg" }}>
          <span style={{ background: NARANJA, color: "#111", fontFamily: F.anton, fontSize: 72, padding: "4px 22px", borderRadius: 18, border: "5px solid #111" }}>3 s = 131.598 $</span>
        </div>
      ) : null}
      {t >= tCierre ? (
        <div style={{ position: "absolute", left: 420, right: 120, top: 700, textAlign: "center", scale: String(entrada(t, tCierre + 0.2, 0.3)) }}>
          <div style={{ background: "white", color: "#111", fontFamily: F.anton, fontSize: 66, lineHeight: 1.1, padding: "14px 20px", borderRadius: 26, border: "6px solid #111", rotate: "3deg" }}>
            ¿CUÁNTOS SEGUNDOS DE GTA ES TU SUELDO?
          </div>
        </div>
      ) : null}
      {t > tCierre + 0.4 ? <Aviso y={1240} caja texto="Contenido informativo, no es asesoramiento financiero." /> : null}

      <Sfx s="impacto" volumen={0.45} en={0.02} />
      <Sfx s="ding" volumen={0.35} en={tPorSeg} />
      <Sfx s="pop" volumen={0.4} en={tProm} />
      <SfxX s="sfx/caja-registradora.mp3" volumen={0.4} en={tDia + 1.0} />
      <SfxX s="sfx/caja-registradora.mp3" volumen={0.4} en={tTresSeg} />
      <Sfx s="riser" volumen={0.3} en={tBucle} />
      <SfxX s="sfx/papel.mp3" volumen={0.4} en={tAnos + 0.3} />
      <Sfx s="impacto" volumen={0.45} en={tUnDia} />
      <Chispas en={tUnDia} x={760} y={600} color={VERDE} n={28} />
      <Sfx s="swoosh" volumen={0.3} en={tEmp + 0.2} />
      <Sfx s="ding" volumen={0.35} en={tEmp + 1.6} />
      <Sfx s="pop" volumen={0.4} en={tCierre + 0.2} />
      {fin < 0 ? <span>{tTres}</span> : null}
    </div>
  );
};

const ESCENAS: DefEscena[] = ["hook", "promesa", "dia", "bucle", "anos", "empresa", "cierre"].map((id) => ({ id, render: () => null }));

export const W5109: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5109}
      pista="tech-synthpop.mp3"
      nivelMusica={0.8}
      subtitulos="caja"
      subY={440}
      fondoFijo={({ inicios }) => <Escenario inicios={inicios} voz={voz} />}
    />
  ) : null;
