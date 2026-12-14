// W51-08 · «Tu dinero en una montaña rusa: 100 dólares, 30 años, 3 caídas» · narrado por Alain (H64 + H48 + H63 + H65)
// Encargo E-15 (pedido de Andrés, buzón 11 dic). Estilo `3d` low-poly en plano continuo: la cámara sigue a la
// vagoneta por una sola vía con 5 estaciones numeradas (1995 · 2000 · 2008 · 2020 · 2026).
// Cifras: 100 $ a inicios de 1995 → ≈2.824,86 $ a finales de 2026 con dividendos (officialdata.org, «S&P 500 since
// 1995»); caídas de pico a valle −49,1 % (2000–02), −56,8 % (2007–09), −33,9 % en 33 días (2020) (Motley Fool; Nasdaq
// con Yardeni). La altura de la vía es ilustrativa: en la vagoneta no hay cifras intermedias (notas del guion).
import React from "react";
import { ThreeCanvas } from "@remotion/three";
import * as THREE from "three";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz, type Palabra } from "../kit";
import { Aviso, clamp, en, entrada, F, useSeg } from "../estilos";
import { CamaraLibre, Muneco, PALETA_3D, poseEnCurva, proyectar, Via } from "../estilos/tres-d";
import { Alain, type PoseAlain } from "../estilos/alain";

export const EXTRA_W5108: Record<string, number> = { cierre: 0.7 };

const CIELO = "#BFE4F7";
const NOCHE = "#0B1026";
const ROJO = "#EF4444";
const ORO = "#F2B705";
const BILLETE = "#4ADE80";

/* ---------- la vía ---------- */
const PUNTOS: [number, number, number][] = [
  [-5, 2, 0], [0, 2, 0], [3, 2.2, 0], [6, 3.8, -0.4], [9, 6.2, -0.6], [11, 7, -0.4], [12.5, 6.4, 0], [14.5, 4.2, 0.4],
  [16.5, 3.5, 0.4], [18, 3.5, 0.2], [21, 3.5, 0], [24, 4.6, -0.3], [27, 6.6, -0.6], [30, 8.2, -0.4], [31.5, 8.4, 0],
  [33, 7.2, 0.4], [35, 4.4, 0.6], [36.5, 3.5, 0.4], [37.5, 3.5, 0.2], [40, 3.8, 0], [43, 6.5, -0.4], [46, 9.6, -0.6],
  [47.6, 10.4, -0.3], [48.6, 9.6, 0], [49.4, 7.6, 0.2], [50.2, 7, 0.3], [51, 7, 0.3], [53, 7.4, 0.6], [55, 8.4, 2],
  [56.5, 9.8, 3], [57.5, 11.2, 2], [57.8, 12.2, 0.5], [59, 13, -0.6], [61, 13.6, -0.6], [64, 14, 0], [66, 14, 0], [70, 14, 0],
];
const CURVA = new THREE.CatmullRomCurve3(PUNTOS.map((p) => new THREE.Vector3(...p)), false, "centripetal");
const MUESTRAS = Array.from({ length: 3001 }, (_, i) => CURVA.getPointAt(i / 3000).x);
const uDeX = (x: number) => {
  const i = MUESTRAS.findIndex((v) => v >= x);
  return i < 0 ? 1 : i / 3000;
};
const ESTACIONES = [
  { x: 0, anio: "1995" },
  { x: 18, anio: "2000" },
  { x: 37.5, anio: "2008" },
  { x: 51, anio: "2020" },
  { x: 66, anio: "2026" },
];
const ARRIBA = new THREE.Vector3(0, 1, 0);

/* ---------- utilidades de tiempo ---------- */
const usaPalabra = (voz: Voz, inicios: Inicios) => (id: string, pre: string, def = 0) => {
  const p = voz.escenas
    .find((e) => e.id === id)
    ?.palabras.find((x) => x.t.replace(/[¡¿«»…!?:.,]/g, "").toLowerCase().startsWith(pre.toLowerCase()));
  return en(inicios, id, p?.inicio ?? def);
};
const ventana = (t: number, a: number, b: number, f = 0.3) => Math.min(entrada(t, a, f), interpolate(t, [b - 0.2, b], [1, 0], clamp));
const suave = (x: number) => x * x * (3 - 2 * x);
type Clave = [number, number, "lineal" | "cae" | "suave"];
const xEn = (t: number, claves: Clave[]) => {
  if (t <= claves[0][0]) return claves[0][1];
  for (let i = 1; i < claves.length; i++) {
    const [t1, x1, tipo] = claves[i];
    const [t0, x0] = claves[i - 1];
    if (t <= t1) {
      const k = (t - t0) / Math.max(0.001, t1 - t0);
      const e = tipo === "cae" ? k * k : tipo === "suave" ? suave(k) : k;
      return x0 + (x1 - x0) * e;
    }
  }
  return claves[claves.length - 1][1];
};
type Cam = { pos: [number, number, number]; mira: [number, number, number]; fov: number };
const mezcla = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as [number, number, number],
  mira: a.mira.map((v, i) => v + (b.mira[i] - v) * k) as [number, number, number],
  fov: a.fov + (b.fov - a.fov) * k,
});
const camPersigue = (u: number, atras = 6, alto = 2.8, lado = 2.2, delante = 5): Cam => {
  const p = CURVA.getPointAt(Math.min(0.999, u));
  const tg = CURVA.getTangentAt(Math.max(0, u - 0.006)).add(CURVA.getTangentAt(Math.min(0.999, u + 0.006))).normalize();
  const lat = new THREE.Vector3().crossVectors(tg, ARRIBA).normalize();
  const pos = p.clone().sub(tg.clone().multiplyScalar(atras)).add(new THREE.Vector3(0, alto, 0)).add(lat.multiplyScalar(-lado));
  const mira = p.clone().add(tg.clone().multiplyScalar(delante)).add(new THREE.Vector3(0, 0.4, 0));
  return { pos: [pos.x, pos.y, pos.z], mira: [mira.x, mira.y, mira.z], fov: 52 };
};

/* ---------- pasajeros ---------- */
const PASAJEROS = [
  { color: "#F97316", asiento: [0.3, 0, 0] },
  { color: "#A855F7", asiento: [-0.3, 0, 0] },
  { color: "#06B6D4", asiento: [0.3, 0, -0.85] },
  { color: "#EC4899", asiento: [-0.3, 0, -0.85] },
] as const;
const SUELO_BAJADOS: [number, number, number][] = [
  [18.5, 0, 3.4],
  [36.2, 0, 3.6],
  [37.6, 0, 4.4],
  [39, 0, 3.5],
];

/* ---------- el mundo 3D ---------- */
const Arboles: React.FC = () => {
  const arboles = React.useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => {
        const x = -8 + ((i * 37) % 84);
        const z = (i % 2 ? 1 : -1) * (6 + ((i * 13) % 9));
        return { x, z, s: 0.8 + ((i * 7) % 5) * 0.15 };
      }),
    [],
  );
  return (
    <>
      {arboles.map((a, i) => (
        <group key={i} position={[a.x, 0, a.z]} scale={a.s}>
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.12, 0.16, 0.8, 5]} />
            <meshStandardMaterial color={PALETA_3D.madera} flatShading />
          </mesh>
          <mesh position={[0, 1.4, 0]}>
            <coneGeometry args={[0.7, 1.6, 6]} />
            <meshStandardMaterial color={i % 3 ? "#3F9D4F" : "#2F7D3F"} flatShading />
          </mesh>
        </group>
      ))}
    </>
  );
};

const Estacion: React.FC<{ x: number; n: number; activa: boolean; cam: [number, number, number] }> = ({ x, n, activa, cam }) => {
  const p = CURVA.getPointAt(uDeX(x));
  const lejos = Math.hypot(cam[0] - p.x, cam[1] - (p.y + 1.6), cam[2] - (p.z + 1.5)) > 3.2;
  return (
    <group position={[p.x, 0, p.z]}>
      <mesh position={[0, p.y - 0.45, 1.5]}>
        <boxGeometry args={[3.2, 0.25, 1.8]} />
        <meshStandardMaterial color="#E2E8F0" flatShading />
      </mesh>
      {[-1.4, 1.4].map((dx) => (
        <mesh key={dx} position={[dx, (p.y - 0.45) / 2, 2.2]}>
          <boxGeometry args={[0.18, p.y - 0.45, 0.18]} />
          <meshStandardMaterial color="#94A3B8" flatShading />
        </mesh>
      ))}
      {lejos ? (
      <mesh position={[0, p.y + 1.6, 1.5]}>
        <boxGeometry args={[3.6, 0.18, 2.2]} />
        <meshStandardMaterial color={activa ? ORO : PALETA_3D.azul} flatShading />
      </mesh>
      ) : null}
      {[-1.5, 1.5].map((dx) => (
        <mesh key={`c${dx}`} position={[dx, p.y + 0.6, 2.4]}>
          <boxGeometry args={[0.12, 2, 0.12]} />
          <meshStandardMaterial color="#64748B" flatShading />
        </mesh>
      ))}
      <mesh position={[0, p.y + 2.3, 1.5]}>
        <cylinderGeometry args={[0.55, 0.55, 0.15, 16]} />
        <meshStandardMaterial color={activa ? ORO : "white"} />
      </mesh>
      {n === 5 ? null : null}
    </group>
  );
};

const Vagoneta: React.FC<{ u: number; quedan: boolean[]; fajo: number; t: number; tSacude: number[] }> = ({ u, quedan, fajo, t }) => {
  const { p, q } = poseEnCurva(CURVA, u);
  const vaiven = Math.sin(t * 9) * 0.02;
  return (
    <group position={[p.x, p.y + 0.12, p.z]} quaternion={q}>
      <group rotation={[0, 0, vaiven]}>
        {/* chasis */}
        <mesh position={[0, 0.32, -0.2]}>
          <boxGeometry args={[1.25, 0.5, 2.9]} />
          <meshStandardMaterial color={PALETA_3D.azul} flatShading />
        </mesh>
        <mesh position={[0, 0.42, 1.35]} rotation={[0.5, 0, 0]}>
          <boxGeometry args={[1.25, 0.45, 0.5]} />
          <meshStandardMaterial color={ORO} flatShading />
        </mesh>
        {[-0.7, 0.3].map((z) => (
          <mesh key={z} position={[0, 0.7, z - 0.25]}>
            <boxGeometry args={[1.15, 0.4, 0.12]} />
            <meshStandardMaterial color="#1E3A8A" flatShading />
          </mesh>
        ))}
        {/* el billete de 100 $ con cinturón (y el fajo al final) */}
        <group position={[0, 0.62, 0.75]}>
          {Array.from({ length: Math.max(1, Math.round(1 + fajo * 11)) }, (_, i) => (
            <mesh key={i} position={[Math.sin(i * 2.1) * 0.03, i * 0.07, Math.cos(i * 1.7) * 0.03]} rotation={[0, i * 0.08, 0]}>
              <boxGeometry args={[0.9, 0.06, 0.45]} />
              <meshStandardMaterial color={i % 2 ? BILLETE : "#22C55E"} flatShading />
            </mesh>
          ))}
          <mesh position={[0, 0.05 + fajo * 0.4, 0]}>
            <boxGeometry args={[0.16, 0.1 + fajo * 0.8, 0.5]} />
            <meshStandardMaterial color={fajo > 0.05 ? ORO : "#111827"} flatShading />
          </mesh>
        </group>
        {PASAJEROS.map((ps, i) =>
          quedan[i] ? (
            <Muneco
              key={i}
              color={ps.color}
              pos={[ps.asiento[0], 0.45, ps.asiento[2] - 0.2]}
              escala={0.62}
              brazosArriba={0.5 + 0.5 * Math.sin(t * 6 + i)}
            />
          ) : null,
        )}
      </group>
    </group>
  );
};

/* ---------- textos 2D ---------- */
const Rotulo: React.FC<{ t: number; desde: number; hasta: number; y: number; tam?: number; color?: string; fondo?: string; children: React.ReactNode; ya?: boolean }> = ({
  t,
  desde,
  hasta,
  y,
  tam = 90,
  color = "white",
  fondo = "rgba(11,16,38,0.82)",
  children,
  ya = false,
}) => {
  const k = ya ? interpolate(t, [hasta - 0.2, hasta], [1, 0], clamp) : ventana(t, desde, hasta, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", top: y, left: 90, right: 120, textAlign: "center", opacity: Math.min(1, k), scale: String(0.8 + 0.2 * Math.min(1.05, k)) }}>
      <span style={{ display: "inline-block", fontFamily: F.anton, fontSize: tam, color, background: fondo, padding: "6px 28px", borderRadius: 24, lineHeight: 1.1, boxShadow: "0 12px 30px rgba(0,0,0,0.35)" }}>
        {children}
      </span>
    </div>
  );
};

const Progreso: React.FC<{ t: number; desde: number; tiempos: number[] }> = ({ t, desde, tiempos }) => {
  const k = entrada(t, desde, 0.4);
  if (k <= 0) return null;
  const n = tiempos.filter((x) => t >= x).length;
  return (
    <div style={{ position: "absolute", top: 228, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: Math.min(1, k) }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 22px", borderRadius: 60, background: "rgba(11,16,38,0.85)" }}>
        <span style={{ fontFamily: F.anton, fontSize: 40, color: "white", marginRight: 6 }}>ESTACIÓN</span>
        {tiempos.map((x, i) => {
          const on = t >= x;
          const pulso = on ? 1 + 0.25 * Math.max(0, 1 - (t - x) * 3) : 1;
          return (
            <div
              key={i}
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                background: on ? ORO : "rgba(255,255,255,0.1)",
                border: `4px solid ${on ? ORO : "rgba(255,255,255,0.35)"}`,
                color: on ? NOCHE : "rgba(255,255,255,0.7)",
                fontFamily: F.anton,
                fontSize: 36,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                scale: String(pulso),
              }}
            >
              {i + 1}
            </div>
          );
        })}
        <span style={{ fontFamily: F.anton, fontSize: 40, color: ORO, marginLeft: 6 }}>{Math.max(1, n)}/5</span>
      </div>
    </div>
  );
};

const Bocadillo: React.FC<{ t: number; palabras: Palabra[]; desde: number; hasta: number }> = ({ t, palabras, desde, hasta }) => {
  const k = entrada(t, desde, 0.25) * interpolate(t, [hasta - 0.12, hasta], [1, 0], clamp);
  if (k <= 0) return null;
  const tl = t - desde;
  const sig = palabras.findIndex((p) => p.inicio > tl);
  const pag = sig === -1 ? palabras.length - 1 : Math.max(0, sig - 1);
  const ini = Math.floor(pag / 8) * 8;
  const trozo = palabras.slice(ini, ini + 8);
  return (
    <div
      style={{
        position: "absolute",
        top: 1180,
        left: 450,
        width: 520,
        padding: "22px 28px",
        borderRadius: 34,
        background: "white",
        color: NOCHE,
        fontFamily: F.inter,
        fontSize: 46,
        fontWeight: 800,
        lineHeight: 1.18,
        boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
        opacity: Math.min(1, k),
        scale: String(0.85 + 0.15 * Math.min(1, k)),
        transformOrigin: "0% 50%",
      }}
    >
      <div style={{ position: "absolute", left: -26, top: 56, width: 0, height: 0, borderTop: "20px solid transparent", borderBottom: "20px solid transparent", borderRight: "30px solid white" }} />
      {trozo.map((p, i) => {
        const visible = tl >= p.inicio - 0.05;
        const suena = tl >= p.inicio && tl < p.fin + 0.05;
        return (
          <span key={i} style={{ opacity: visible ? 1 : 0.12, color: suena ? "#B45309" : undefined }}>
            {p.t}{" "}
          </span>
        );
      })}
    </div>
  );
};

const Globo: React.FC<{ x: number; y: number; k: number; children: React.ReactNode }> = ({ x, y, k, children }) =>
  k <= 0 ? null : (
    <div style={{ position: "absolute", left: Math.min(Math.max(x - 200, 60), 600), top: y - 150, width: 400, textAlign: "center", opacity: Math.min(1, k), scale: String(0.6 + 0.4 * Math.min(1, k)), transformOrigin: "50% 100%" }}>
      <span style={{ display: "inline-block", background: "white", color: NOCHE, fontFamily: F.bangers, fontSize: 54, padding: "10px 24px", borderRadius: 26, boxShadow: "0 10px 24px rgba(0,0,0,0.3)", border: `4px solid ${NOCHE}` }}>
        {children}
      </span>
    </div>
  );

/* ---------- poses de Alain ---------- */
type Ancla = number | `${"ini" | "fin"}:${string}`;
type Tramo = { id: string; poses: [Ancla, PoseAlain][] };
const TRAMOS: Tramo[] = [
  { id: "hook", poses: [[0, "sentado"]] },
  { id: "promesa", poses: [[0, "habla"], ["ini:tres", "senala"], ["ini:mira", "habla"]] },
  { id: "caida1", poses: [[0, "habla"], ["ini:se", "sorpresa"], ["ini:casi", "habla"]] },
  { id: "bucle1", poses: [[0, "piensa"]] },
  { id: "caida2", poses: [[0, "habla"], ["ini:menos", "sorpresa"], ["ini:aquí", "habla"]] },
  { id: "caida3", poses: [[0, "habla"], ["ini:treinta", "panico"], ["ini:y", "habla"]] },
  { id: "wow", poses: [[0, "habla"], ["fin:dólares", "celebra"], ["ini:los", "habla"]] },
  { id: "cierre", poses: [[0, "pulgar"]] },
];
const segAncla = (a: Ancla, palabras: Palabra[]) => {
  if (typeof a === "number") return a;
  const [lado, pre] = a.split(":");
  const p = palabras.find((x) => x.t.replace(/[¡¿«»…!?:.,]/g, "").toLowerCase().startsWith(pre));
  return p ? (lado === "ini" ? p.inicio : p.fin) : 0;
};

/* ---------- todo el vídeo ---------- */
const Viaje: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const { durationInFrames, fps } = useVideoConfig();
  const fin = durationInFrames / fps;
  const w = usaPalabra(voz, inicios);
  const ini = (id: string) => inicios[id].escena / fps;
  const tProm = ini("promesa");
  const tC1 = en(inicios, "caida1", 0);
  const tDesinfla = w("caida1", "desinflan", 2.4);
  const tB1 = en(inicios, "bucle1", 0);
  const tC2 = en(inicios, "caida2", 0);
  const tCrisis = w("caida2", "crisis", 1.3);
  const tMenos = w("caida2", "menos", 2.7);
  const tAqui = w("caida2", "aquí", 5);
  const tC3 = en(inicios, "caida3", 0);
  const tTreinta = w("caida3", "treinta", 1.9);
  const tVino = w("caida3", "vino", 3.6);
  const tCifra = w("wow", "ochocientos", 2.4);
  const tLos = w("wow", "los", 4.6);
  const tCierreV = en(inicios, "cierre", 0);
  const finC3 = ini("wow");

  // ---- la vagoneta ----
  const claves: Clave[] = [
    [0, 0, "lineal"],
    [tC1, 0, "lineal"],
    [w("caida1", "las", 1) + 0.1, 11, "suave"],
    [tDesinfla + 0.55, 18, "cae"],
    [w("caida1", "abajo", 4.8) + 0.2, 18, "lineal"],
    [tB1, 20.5, "suave"],
    [tC2 + 0.6, 30.8, "lineal"],
    [tCrisis, 31.6, "suave"],
    [tMenos + 0.2, 37.5, "cae"],
    [tAqui + 1.3, 37.5, "lineal"],
    [tC3 + 0.2, 43, "suave"],
    [tC3 + 1.3, 47.6, "suave"],
    [tTreinta + 0.25, 51, "cae"],
    [tVino - 0.4, 51, "lineal"],
    [finC3 + 0.2, 61, "suave"],
    [tCifra, 66, "suave"],
  ];
  const x = xEn(t, claves);
  const u = uDeX(x);
  const tLlega = [tProm + 0.3, tDesinfla + 0.55, tMenos + 0.2, tTreinta + 0.25, tCifra];

  // ---- pasajeros que se bajan ----
  const tSalta = [tDesinfla + 0.7, tAqui - 0.1, tAqui + 0.15, tAqui + 0.4];
  const quedan = tSalta.map((s) => t < s);
  const bajados = tSalta.map((s, i) => {
    if (t < s) return null;
    const { p, q } = poseEnCurva(CURVA, uDeX(xEn(s, claves)));
    const asiento = new THREE.Vector3(PASAJEROS[i].asiento[0], 0.45, PASAJEROS[i].asiento[2] - 0.2).applyQuaternion(q).add(p);
    const k = interpolate(t, [s, s + 0.8], [0, 1], clamp);
    const dest = SUELO_BAJADOS[i];
    const pos: [number, number, number] = [
      asiento.x + (dest[0] - asiento.x) * k,
      asiento.y + (dest[1] - asiento.y) * k + Math.sin(k * Math.PI) * 1.5,
      asiento.z + (dest[2] - asiento.z) * k,
    ];
    return { pos, k };
  });
  const fajo = interpolate(t, [tCifra - 0.2, tCifra + 0.8], [0, 1], clamp);
  const mira = interpolate(t, [tLos - 0.3, tLos + 0.5], [0, 0.5], clamp);

  // ---- cámara ----
  const persigue = camPersigue(u, 7, 3.2, 2.6, 5);
  const gancho = camPersigue(u, 4.2, 3.0, 0.4, 6);
  gancho.mira[1] += 1.2;
  const ancha: Cam = { pos: [-9, 8.5, 7], mira: [25, 5, -1], fov: 52 };
  const pc = CURVA.getPointAt(u);
  const lento: Cam = { pos: [pc.x - 2.5, 5.5, 11], mira: [pc.x + 3.5, 6.5, 0], fov: 52 };
  const final: Cam = { pos: [45, 5.5, 15], mira: [37, 2.6, 2], fov: 50 };
  const lejos: Cam = { pos: [52, 34, 70], mira: [33, 6, 0], fov: 50 };
  const k = (a: number, d = 1) => suave(interpolate(t, [a, a + d], [0, 1], clamp));
  let cam = gancho;
  cam = mezcla(cam, ancha, k(tProm - 0.1, 1.3));
  cam = mezcla(cam, persigue, k(tC1 - 0.5, 1.0));
  cam = mezcla(cam, lento, k(tB1 - 0.2, 0.8) * (1 - k(tC2 + 0.2, 0.8)));
  cam = mezcla(cam, final, k(tLos - 0.6, 1.4));
  cam = mezcla(cam, lejos, k(tCierreV + 0.2, 1.8));
  // sacudida en las caídas
  const sac = [tDesinfla, tMenos, tTreinta].reduce((acc, s) => acc + Math.max(0, 1 - Math.abs(t - s - 0.4) * 2.5), 0);
  cam.pos = [cam.pos[0] + Math.sin(t * 50) * 0.08 * sac, cam.pos[1] + Math.cos(t * 43) * 0.08 * sac, cam.pos[2]];

  // ---- Alain ----
  const ids = voz.escenas.map((e) => e.id);
  const actual = [...ids].reverse().find((id) => t >= inicios[id].escena / fps) ?? ids[0];
  const ev = voz.escenas.find((e) => e.id === actual)!;
  const v0 = en(inicios, actual, 0);
  const tramo = TRAMOS.find((x) => x.id === actual)!;
  const previo = TRAMOS[TRAMOS.indexOf(tramo) - 1];
  const pose =
    t < v0 && previo ? previo.poses[previo.poses.length - 1][1] : [...tramo.poses].reverse().find(([a]) => t - v0 >= segAncla(a, ev.palabras))?.[1] ?? "habla";
  const palabrasAbs = ev.palabras.map((p) => ({ ...p, inicio: p.inicio + v0, fin: p.fin + v0 }));
  const siguiente = ids[ids.indexOf(actual) + 1];
  const finEscena = siguiente ? inicios[siguiente].escena / fps : fin;

  // ---- móvil (cierre): el mundo se encoge dentro de una pantalla ----
  const kMovil = suave(interpolate(t, [tCierreV + 0.3, tCierreV + 1.9], [0, 1], clamp));
  const escala = 1 - 0.46 * kMovil;

  // ---- rótulos pegados al mundo ----
  const etiquetas = ESTACIONES.map((e, i) => {
    const p = CURVA.getPointAt(uDeX(e.x));
    const s = proyectar([p.x, p.y + 3.1, p.z + 1.5], cam);
    return { ...s, anio: e.anio, i };
  });
  const pIC = CURVA.getPointAt(uDeX(42.5));
  const sIC = proyectar([pIC.x, pIC.y + 1.6, pIC.z], cam);
  const globo1 = bajados[0] ? proyectar([bajados[0].pos[0], bajados[0].pos[1] + 1.6, bajados[0].pos[2]], cam) : null;
  const globo2 = bajados[2] ? proyectar([bajados[2].pos[0], bajados[2].pos[1] + 1.6, bajados[2].pos[2]], cam) : null;

  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          scale: String(escala),
          transformOrigin: "50% 64%",
          borderRadius: 70 * kMovil / escala,
          overflow: "hidden",
          boxShadow: kMovil > 0 ? `0 0 0 ${26 / escala}px #111827, 0 40px 90px rgba(0,0,0,0.6)` : undefined,
        }}
      >
        <ThreeCanvas width={1080} height={1920} style={{ backgroundColor: CIELO }} camera={{ fov: 52, position: [0, 5, 10], far: 400 }}>
          <hemisphereLight args={["#ffffff", "#7FB069", 0.9]} />
          <directionalLight position={[20, 30, 15]} intensity={1.7} />
          <directionalLight position={[-10, 8, -10]} intensity={0.35} color="#FFD9A8" />
          <CamaraLibre pos={cam.pos} mira={cam.mira} fov={cam.fov} />
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[30, 0, 0]}>
            <planeGeometry args={[700, 700]} />
            <meshStandardMaterial color="#9ED486" flatShading />
          </mesh>
          <Arboles />
          <Via curva={CURVA} />
          {ESTACIONES.map((e, i) => (
            <Estacion key={i} x={e.x} n={i + 1} activa={t >= tLlega[i]} cam={cam.pos} />
          ))}
          <Vagoneta u={u} quedan={quedan} fajo={fajo} t={t} tSacude={[]} />
          {bajados.map((b, i) =>
            b ? (
              <Muneco key={i} color={PASAJEROS[i].color} pos={b.pos} rot={b.k < 1 ? b.k * 6 : 0.4} escala={0.75} brazosArriba={b.k < 1 ? 1 : 0} mira={mira} />
            ) : null,
          )}
        </ThreeCanvas>
        {/* años de cada estación */}
        {etiquetas.map((e) => {
          const vis = t >= tProm + 0.4 + e.i * 0.12 && e.delante && e.x > 40 && e.x < 1040 && e.y > 640 && e.y < 1150;
          if (!vis) return null;
          const on = t >= tLlega[e.i];
          return (
            <div key={e.anio} style={{ position: "absolute", left: e.x - 80, top: e.y - 40, width: 160, textAlign: "center" }}>
              <span style={{ fontFamily: F.anton, fontSize: 40, padding: "4px 14px", borderRadius: 14, background: on ? ORO : "white", color: NOCHE, boxShadow: "0 6px 14px rgba(0,0,0,0.3)" }}>
                {e.i + 1} · {e.anio}
              </span>
            </div>
          );
        })}
        {/* interés compuesto escrito en la vía */}
        {sIC.delante && t > tAqui + 0.8 && t < tC3 + 1.4 ? (
          <div style={{ position: "absolute", left: sIC.x - 260, top: sIC.y - 40, width: 520, textAlign: "center", opacity: ventana(t, tAqui + 0.8, tC3 + 1.4) }}>
            <span style={{ fontFamily: F.anton, fontSize: 50, color: "white", background: "#15803D", padding: "4px 18px", borderRadius: 14 }}>INTERÉS COMPUESTO ↗</span>
          </div>
        ) : null}
        {globo1 ? (
          <Globo x={globo1.x} y={globo1.y} k={ventana(t, tSalta[0] + 0.1, tB1 + 0.6)}>
            ¡YO ME BAJO AQUÍ!
          </Globo>
        ) : null}
        {globo2 ? (
          <Globo x={globo2.x} y={globo2.y} k={ventana(t, tSalta[2], tC3 + 0.3)}>
            ¡NOSOTROS TAMBIÉN!
          </Globo>
        ) : null}
        {/* rótulos */}
        <Rotulo t={t} desde={0} hasta={tProm + 0.2} y={320} tam={130} color={BILLETE} ya>
          100 $ · 1995
        </Rotulo>
        <Rotulo t={t} desde={tProm + 0.6} hasta={tC1} y={330} tam={58}>
          ÍNDICE AMPLIO (S&amp;P 500)
          <div style={{ fontSize: 38, color: "rgba(255,255,255,0.85)" }}>con dividendos dentro</div>
        </Rotulo>
        <Rotulo t={t} desde={w("promesa", "tres", 5)} hasta={tC1} y={520} tam={84} color={ROJO} fondo="white">
          3 CAÍDAS
        </Rotulo>
        <Rotulo t={t} desde={tDesinfla + 0.4} hasta={tB1} y={340} tam={110} color={ROJO} fondo="white">
          2000 · −49 %
        </Rotulo>
        <Rotulo t={t} desde={tB1 + 0.1} hasta={tC2} y={340} tam={82}>
          LO PEOR VIENE <span style={{ color: ORO }}>?</span>
        </Rotulo>
        <Rotulo t={t} desde={tMenos} hasta={tC3} y={340} tam={110} color={ROJO} fondo="white">
          2008 · −57 %
        </Rotulo>
        <Rotulo t={t} desde={tTreinta} hasta={finC3} y={340} tam={84} color={ROJO} fondo="white">
          2020 · −34 %
          <div style={{ fontSize: 52, color: NOCHE }}>EN 33 DÍAS</div>
        </Rotulo>
        <Rotulo t={t} desde={tCifra - 0.1} hasta={fin + 1} y={330} tam={150} color={ORO}>
          2.825 $
          <div style={{ fontSize: 44, color: "white" }}>2026 · desde 100 $ en 1995</div>
        </Rotulo>
        {t >= tCifra ? (
          <div style={{ position: "absolute", top: 640, left: 90, right: 120, textAlign: "center", opacity: entrada(t, tCifra + 0.2, 0.3) }}>
            <span style={{ fontFamily: F.inter, fontWeight: 800, fontSize: 36, color: NOCHE, background: "white", padding: "8px 18px", borderRadius: 12 }}>
              Datos pasados: no garantizan nada
            </span>
          </div>
        ) : null}
      </div>
      {/* progreso */}
      {kMovil < 0.5 ? <Progreso t={t} desde={tProm + 0.3} tiempos={tLlega} /> : null}
      {kMovil > 0 ? (
        <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", opacity: kMovil }}>
          <span style={{ fontFamily: F.anton, fontSize: 96, color: ORO }}>GUÁRDALO</span>
          <div style={{ fontFamily: F.inter, fontWeight: 800, fontSize: 40, color: "white" }}>para la próxima vez que la bolsa baje</div>
        </div>
      ) : null}
      <Alain pose={pose} palabras={pose === "habla" ? palabrasAbs : undefined} alto={680} x={-80} entrada={false} />
      <Bocadillo t={t} palabras={ev.palabras} desde={v0} hasta={finEscena} />
      {t > tCierreV + 0.6 ? <Aviso texto="Contenido informativo, no es asesoramiento financiero. Rentabilidades pasadas no garantizan las futuras." y={1440} caja /> : null}
      {/* sonido */}
      <Sfx s="impacto" en={0.1} volumen={0.45} />
      <Sfx s="pop" en={tProm + 0.4} volumen={0.3} />
      <Sfx s="riser" en={tC1 - 0.2} volumen={0.3} />
      <Sfx s="whoosh" en={tDesinfla} volumen={0.5} />
      <Sfx s="impacto" en={tDesinfla + 0.55} volumen={0.4} />
      <Sfx s="pop" en={tSalta[0] + 0.1} volumen={0.35} />
      {Array.from({ length: Math.max(0, Math.floor((tC2 + 0.6 - tB1) / 0.25)) }, (_, i) => (
        <Sequence key={i} from={Math.round((tB1 + i * 0.25) * fps)} durationInFrames={10} layout="none">
          <Audio src={staticFile("sfx/tick.wav")} volume={0.35} />
        </Sequence>
      ))}
      <Sfx s="whoosh" en={tCrisis + 0.2} volumen={0.55} />
      <Sfx s="impacto" en={tMenos + 0.2} volumen={0.45} />
      <Sfx s="pop" en={tAqui} volumen={0.3} />
      <Sfx s="swoosh" en={tTreinta - 0.1} volumen={0.5} />
      <Sfx s="impacto" en={tTreinta + 0.25} volumen={0.4} />
      <Sfx s="riser" en={tVino - 0.3} volumen={0.3} />
      <Sfx s="ding" en={tCifra} volumen={0.45} />
      <Chispas en={tCifra} x={540} y={440} color={ORO} n={30} />
      <Sfx s="click" en={tCierreV + 0.3} volumen={0.35} />
    </>
  );
};

const ESCENAS: DefEscena[] = TRAMOS.map(({ id }) => ({ id, render: () => null }));

export const W5108: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5108}
      pista="sunlight.mp3"
      nivelMusica={0.85}
      subtitulos="ninguno"
      fondoFijo={() => <div style={{ position: "absolute", inset: 0, background: `radial-gradient(120% 80% at 50% 20%, #1E3A8A 0%, ${NOCHE} 70%)` }} />}
      capa={({ inicios }) => <Viaje inicios={inicios} voz={voz} />}
    />
  ) : null;
