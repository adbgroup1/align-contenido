// W50-22 · «Cien dólares en el S&P 500: ¿cuánto le toca a cada empresa?» · PRIMER VÍDEO NARRADO POR ALAIN (prueba)
// Encargo E-2 (P1, inversión) · Patrón RADAR #5 («¿Cuánto…?», niveles hasta una cifra absurda; ficha MIpStNcaNVs).
// Una sola metáfora en todo el vídeo: el billete de US$100 hecho de 100 cuadritos de un dólar que se reparte en
// 3 partes (progreso visible arriba: chapas 1·2·3). Alain abajo a la izquierda, con su bocadillo a la derecha
// (es el subtítulo). Cifras: J.P. Morgan, «S&P 500 biggest stocks over time» (1 dic 2026, datos al 23 nov 2026):
// Nvidia ≈ 6,4 % del índice; las 10 mayores ≈ 39 %. Derivada: (100 − 39) / 490 ≈ 0,12 dólares por empresa (media).
import React from "react";
import { interpolate, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz, type Palabra } from "../kit";
import { Aviso, clamp, en, entrada, F, useSeg } from "../estilos";
import { Alain, type PoseAlain } from "../estilos/alain";

export const EXTRA_W5022: Record<string, number> = { nvidia: 0.2, top10: 0.3, cierre: 1.2 };

const ORO = "#FBBF24";
const VERDE = "#22C55E";
const AZUL = "#60A5FA";
const GRIS = "rgba(255,255,255,0.10)";

// Momento (absoluto) en que suena una palabra de una escena
const usaPalabra = (voz: Voz, inicios: Inicios) => (id: string, pre: string, def = 0) => {
  const p = voz.escenas
    .find((e) => e.id === id)
    ?.palabras.find((x) => x.t.replace(/[¡¿«»…!?:.,]/g, "").toLowerCase().startsWith(pre.toLowerCase()));
  return en(inicios, id, p?.inicio ?? def);
};

/* ---------- Chapas de progreso: PARTE 1 · 2 · 3 ---------- */
const Chapas: React.FC<{ t: number; t1: number; t2: number; t3: number; tPromesa: number }> = ({ t, t1, t2, t3, tPromesa }) => {
  const k = entrada(t, tPromesa, 0.4);
  const activas = [t1, t2, t3];
  return (
    <div style={{ position: "absolute", top: 150, width: "100%", display: "flex", justifyContent: "center", gap: 26, opacity: Math.max(0.35, k) }}>
      {activas.map((ta, i) => {
        const on = t >= ta;
        const pulso = on ? 1 + 0.18 * Math.max(0, 1 - (t - ta) * 3) : 1;
        return (
          <div
            key={i}
            style={{
              width: 190,
              height: 74,
              borderRadius: 40,
              background: on ? ORO : "rgba(255,255,255,0.08)",
              border: `4px solid ${on ? ORO : "rgba(255,255,255,0.35)"}`,
              color: on ? "#0B1224" : "rgba(255,255,255,0.7)",
              fontFamily: F.anton,
              fontSize: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              scale: String(pulso * (0.8 + 0.2 * k)),
              letterSpacing: 2,
            }}
          >
            PARTE {i + 1}
          </div>
        );
      })}
    </div>
  );
};

/* ---------- El billete de 100 cuadritos ---------- */
const CEL = 58;
const GAP = 6;
const PASO = CEL + GAP;
const ANCHO = PASO * 10 - GAP;
const X0 = (1080 - ANCHO) / 2;
const Y0 = 300;

const Billete: React.FC<{ t: number; tNv: number; tTop: number; tResto: number; tPregunta: number; tFin: number }> = ({ t, tNv, tTop, tResto, tPregunta, tFin }) => {
  const aparece = entrada(t, 0.05, 0.5);
  const celdas = [];
  for (let i = 0; i < 100; i++) {
    const r = Math.floor(i / 10);
    const c = i % 10;
    // Nvidia: celdas 0..5 enteras + 40 % de la 6. Top 10: hasta la 38 (39 celdas). Resto: 39..99 (61 celdas).
    const kNv = interpolate(t, [tNv + i * 0.05, tNv + i * 0.05 + 0.2], [0, 1], clamp);
    const kTop = interpolate(t, [tTop + (i - 7) * 0.035, tTop + (i - 7) * 0.035 + 0.18], [0, 1], clamp);
    const kResto = interpolate(t, [tResto + (i - 39) * 0.012, tResto + (i - 39) * 0.012 + 0.2], [0, 1], clamp);
    const fondo = GRIS;
    const relleno = i <= 6 ? (i === 6 ? 0.4 : 1) * kNv : 0;
    const esTop = i >= 6 && i <= 38;
    const esResto = i >= 39;
    const pierde = interpolate(t, [tFin, tFin + 0.6], [1, 0.25], clamp); // al final el resto se apaga y brillan las 10
    celdas.push(
      <div
        key={i}
        style={{
          position: "absolute",
          left: X0 + c * PASO,
          top: Y0 + r * PASO,
          width: CEL,
          height: CEL,
          borderRadius: 10,
          background: fondo,
          overflow: "hidden",
          scale: String(0.6 + 0.4 * entrada(t, 0.05 + (r + c) * 0.025, 0.35)),
          opacity: esResto && kResto > 0 ? 0.55 + 0.45 * pierde : 1,
        }}
      >
        {/* top 10 (azul) debajo, Nvidia (oro) encima */}
        {esTop && kTop > 0 ? <div style={{ position: "absolute", inset: 0, background: AZUL, opacity: kTop }} /> : null}
        {relleno > 0 ? <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${relleno * 100}%`, background: ORO }} /> : null}
        {/* resto: cada dólar se desmigaja en 8 migajas (490 empresas / 61 dólares ≈ 8) */}
        {esResto && kResto > 0 ? (
          <div style={{ position: "absolute", inset: 6, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 4, opacity: kResto }}>
            {Array.from({ length: 8 }, (_, j) => (
              <div key={j} style={{ borderRadius: 4, background: VERDE, scale: String(0.4 + 0.6 * kResto) }} />
            ))}
          </div>
        ) : null}
      </div>,
    );
  }
  // «?» del bucle 2: tapa la parte gris hasta que llega la respuesta
  const kq = interpolate(t, [tPregunta, tPregunta + 0.3], [0, 1], clamp) * interpolate(t, [tResto - 0.2, tResto], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: aparece > 0 ? 1 : 0 }}>
      <div
        style={{
          position: "absolute",
          left: X0 - 22,
          top: Y0 - 22,
          width: ANCHO + 44,
          height: ANCHO + 44,
          borderRadius: 26,
          border: "4px solid rgba(34,197,94,0.55)",
          background: "rgba(6,40,24,0.55)",
          boxShadow: "0 30px 80px rgba(0,0,0,0.45)",
          scale: String(0.85 + 0.15 * aparece),
        }}
      />
      {celdas}
      {kq > 0 ? (
        <div
          style={{
            position: "absolute",
            left: X0,
            top: Y0 + 4 * PASO - 20,
            width: ANCHO,
            height: 6 * PASO,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: F.anton,
            fontSize: 260,
            color: "white",
            opacity: kq,
            scale: String(0.7 + 0.3 * kq + 0.03 * Math.sin(t * 9)),
            textShadow: "0 10px 40px rgba(0,0,0,0.8)",
          }}
        >
          ?
        </div>
      ) : null}
    </div>
  );
};

/* ---------- Cifra grande bajo el billete ---------- */
const Rotulo: React.FC<{ t: number; desde: number; hasta: number; cifra: string; quien: string; color: string }> = ({ t, desde, hasta, cifra, quien, color }) => {
  const k = entrada(t, desde, 0.35) * interpolate(t, [hasta - 0.2, hasta], [1, 0], clamp);
  if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", top: 992, width: "100%", textAlign: "center", opacity: Math.min(1, k), scale: String(0.7 + 0.3 * k) }}>
      <span style={{ fontFamily: F.anton, fontSize: 104, color, textShadow: "0 8px 30px rgba(0,0,0,0.6)" }}>{cifra}</span>
      <span style={{ fontFamily: F.inter, fontWeight: 800, fontSize: 44, color: "white", marginLeft: 22 }}>{quien}</span>
    </div>
  );
};

/* ---------- Bocadillo de Alain: es el subtítulo (palabras que aparecen al sonar; la que suena, en oro) ---------- */
const Bocadillo: React.FC<{ t: number; palabras: Palabra[]; desde: number; hasta: number }> = ({ t, palabras, desde, hasta }) => {
  const k = entrada(t, desde, 0.25) * interpolate(t, [hasta - 0.12, hasta], [1, 0], clamp);
  if (k <= 0) return null;
  const tl = t - desde;
  return (
    <div
      style={{
        position: "absolute",
        top: 1135,
        left: 500,
        width: 530,
        padding: "26px 30px",
        borderRadius: 34,
        background: "white",
        color: "#0B1224",
        fontFamily: F.inter,
        fontSize: 50,
        fontWeight: 800,
        lineHeight: 1.18,
        boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
        opacity: Math.min(1, k),
        scale: String(0.85 + 0.15 * k),
        transformOrigin: "0% 50%",
      }}
    >
      {/* piquito hacia Alain */}
      <div style={{ position: "absolute", left: -26, top: 60, width: 0, height: 0, borderTop: "20px solid transparent", borderBottom: "20px solid transparent", borderRight: "30px solid white" }} />
      {palabras.map((p, i) => {
        const visible = tl >= p.inicio - 0.05;
        const suena = tl >= p.inicio && tl < p.fin + 0.05;
        return (
          <span key={i} style={{ opacity: visible ? 1 : 0.12, color: suena ? "#B7791F" : undefined }}>
            {p.t}{" "}
          </span>
        );
      })}
    </div>
  );
};

/* ---------- Fuente / ejemplo hipotético (fija mientras hay cifras) ---------- */
const Fuente: React.FC<{ t: number; desde: number; hasta: number }> = ({ t, desde, hasta }) => {
  const k = interpolate(t, [desde, desde + 0.3, hasta - 0.3, hasta], [0, 1, 1, 0], clamp);
  if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", top: 948, width: "100%", textAlign: "center", fontFamily: F.roboto, fontSize: 26, color: "rgba(255,255,255,0.85)", opacity: k }}>
      Ejemplo hipotético · pesos del índice al 23 nov 2026 (J.P. Morgan) · cambian cada día
    </div>
  );
};

/* ---------- Toda la escena, continua ---------- */
// Poses atadas a palabras de la voz real (voz de Alain a velocidad normal, sin atempo):
// número = segundo de la voz de esa escena; "ini:x" / "fin:x" = cuando empieza / acaba la palabra que empieza por x
type Ancla = number | `${"ini" | "fin"}:${string}`;
type Tramo = { id: string; poses: [Ancla, PoseAlain][] };
const TRAMOS: Tramo[] = [
  { id: "hook", poses: [[0, "habla"]] },
  { id: "promesa", poses: [[0, "habla"], ["fin:centavos", "carcajada"], ["ini:ni", "habla"]] },
  { id: "regla", poses: [[0, "habla"]] },
  { id: "nvidia", poses: [[0, "habla"], ["fin:cuarenta", "sorpresa"]] },
  { id: "bucle1", poses: [[0, "habla"], ["fin:sola", "piensa"], ["ini:espera", "habla"]] },
  { id: "top10", poses: [[0, "habla"], ["fin:dólares", "movil"]] },
  { id: "bucle2", poses: [[0, "habla"], ["fin:noventa", "panico"]] },
  { id: "resto", poses: [[0, "habla"], ["fin:una", "carcajada"], ["ini:ni", "habla"], ["fin:chicle", "carcajada"]] },
  { id: "remate", poses: [[0, "habla"], ["fin:diez", "brazos-cruzados"]] },
  { id: "cierre", poses: [[0, "habla"], ["fin:diversificado", "pulgar"]] },
];
const segAncla = (a: Ancla, palabras: Palabra[]) => {
  if (typeof a === "number") return a;
  const [lado, pre] = a.split(":");
  const p = palabras.find((x) => x.t.replace(/[¡¿«»…!?:.,]/g, "").toLowerCase().startsWith(pre));
  return p ? (lado === "ini" ? p.inicio : p.fin) : 0;
};

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const { durationInFrames, fps } = useVideoConfig();
  const fin = durationInFrames / fps;
  const w = usaPalabra(voz, inicios);
  const ini = (id: string) => en(inicios, id, 0);

  const tPromesa = w("promesa", "tres", 5);
  const t1 = ini("regla");
  const tNv = w("nvidia", "seis", 1.6);
  const t2 = ini("top10");
  const tTop = w("top10", "treinta", 2.8);
  const t3 = ini("resto");
  const tPregunta = w("bucle2", "cuatrocientas", 0.5);
  const tResto = w("resto", "doce", 2);
  const tFin = ini("remate");

  // escena actual y su pose
  const ids = voz.escenas.map((e) => e.id);
  const actual = [...ids].reverse().find((id) => t >= inicios[id].escena / fps) ?? ids[0];
  const ev = voz.escenas.find((e) => e.id === actual)!;
  const v0 = en(inicios, actual, 0);
  const tramo = TRAMOS.find((x) => x.id === actual)!;
  // en la pausa antes de que arranque la voz de la escena, sigue la última pose de la anterior
  const previo = TRAMOS[TRAMOS.indexOf(tramo) - 1];
  const pose =
    t < v0 && previo
      ? previo.poses[previo.poses.length - 1][1]
      : [...tramo.poses].reverse().find(([a]) => t - v0 >= segAncla(a, ev.palabras))?.[1] ?? "habla";
  const palabrasAbs = ev.palabras.map((p) => ({ ...p, inicio: p.inicio + v0, fin: p.fin + v0 }));
  const siguiente = ids[ids.indexOf(actual) + 1];
  const finEscena = siguiente ? inicios[siguiente].escena / fps : fin;

  // el hook: el planteamiento «US$100 ÷ 500 = ?» encima del billete
  const kHook = entrada(t, 0.1, 0.4) * interpolate(t, [t1 - 0.3, t1], [1, 0], clamp);

  return (
    <>
      <Chapas t={t} t1={t1} t2={t2} t3={t3} tPromesa={tPromesa} />
      <Billete t={t} tNv={tNv} tTop={tTop} tResto={tResto} tPregunta={tPregunta} tFin={tFin} />
      {kHook > 0 ? (
        <div style={{ position: "absolute", top: 985, width: "100%", textAlign: "center", opacity: Math.min(1, kHook), fontFamily: F.anton, fontSize: 92, color: "white", textShadow: "0 8px 30px rgba(0,0,0,0.6)" }}>
          US$100 ÷ 500 EMPRESAS = <span style={{ color: ORO }}>?</span>
        </div>
      ) : null}
      <Rotulo t={t} desde={tNv} hasta={t2} cifra="US$6,40" quien="NVIDIA, SOLA" color={ORO} />
      <Rotulo t={t} desde={tTop} hasta={ini("bucle2")} cifra="US$39" quien="LAS 10 MÁS GRANDES" color={AZUL} />
      <Rotulo t={t} desde={tResto} hasta={tFin} cifra="≈ US$0,12" quien="CADA UNA DE LAS OTRAS 490" color={VERDE} />
      <Rotulo t={t} desde={tFin + 0.2} hasta={fin + 1} cifra="10" quien="MUEVEN CASI 40 %" color={AZUL} />
      <Fuente t={t} desde={tNv} hasta={fin - 1.2} />

      <Alain pose={pose} palabras={pose === "habla" ? palabrasAbs : undefined} alto={840} x={-60} entrada />
      <Bocadillo t={t} palabras={ev.palabras} desde={v0} hasta={finEscena} />

      {/* efectos */}
      <Sfx s="pop" en={tPromesa} volumen={0.3} />
      <Sfx s="ding" en={t1} volumen={0.3} />
      <Sfx s="impacto" en={tNv} volumen={0.35} />
      <Chispas en={tNv} x={300} y={340} color={ORO} n={24} />
      <Sfx s="ding" en={t2} volumen={0.3} />
      <Sfx s="impacto" en={tTop} volumen={0.45} />
      <Sfx s="riser" en={tPregunta} volumen={0.25} />
      <Sfx s="ding" en={t3} volumen={0.3} />
      <Sfx s="pop" en={tResto} volumen={0.35} />
      <Sfx s="swoosh" en={tFin} volumen={0.25} />
      {t > fin - 2.2 ? <Aviso texto="Contenido informativo, no es asesoramiento financiero. Esto no es una recomendación de inversión." y={1560} caja /> : null}
    </>
  );
};

const ESCENAS: DefEscena[] = TRAMOS.map(({ id }) => ({ id, render: () => null }));

export const W5022: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5022}
      pista="lofi-polaroids.mp3"
      nivelMusica={0.8}
      subtitulos="ninguno"
      fondoFijo={() => <FondoW5022 />}
      capa={({ inicios }) => <Escenario inicios={inicios} voz={voz} />}
    />
  ) : null;

const FondoW5022: React.FC = () => {
  const t = useSeg();
  return (
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(130% 90% at 50% 0%, #1A2C66 0%, #0B1224 55%, #050914 100%)" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.04) 2px, transparent 2px)",
          backgroundSize: "64px 64px",
          backgroundPosition: `0px ${(t * 12) % 64}px`,
        }}
      />
    </div>
  );
};
