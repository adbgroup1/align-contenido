// W51-14 · «12 cofres, 2 millones de pesos… y un truco que el reality no te deja usar» · EXPRÉS (H43 + H48 + H61).
// Tema caliente: el reality «Secreto millonario» (estreno 18 dic 2026): 12 cofres y solo uno con 2.000.000 MXN.
// Estilo `tres-d` low-poly en plano continuo: fila de 12 cofres con cara en un patio de hacienda genérico al
// atardecer → los cofres se vuelven barras de bolsa → se abre uno al azar (polilla) → cartel PROHIBIDO → zoom hacia
// fuera a un mar de cofres (contador 12 → 26.000; brillan ≈4 de cada 100) → una bolsita recoge una moneda de cada uno.
// Cifras: 2.000.000 / 20,13 (cierre del 18 dic 2026) ≈ 99.400 US$ → «≈ 99.000 US$». ≈4 % de ≈26.000 acciones de
// EE. UU. explican toda la ganancia neta sobre las letras del Tesoro, 1926–2016 [Bessembinder, JFE 129(3), 2018].
// Sin famosos, sin logos, sin nombres de fondos. La fila 3b (broma del cofre) se quitó de la voz por duración (nota
// del guion); el cofre vacío hace la broma solo con la cara.
import React from "react";
import { ThreeCanvas } from "@remotion/three";
import * as THREE from "three";
import { interpolate, random } from "remotion";
import { DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { Aviso, clamp, en, entrada, F, useSeg } from "../estilos";
import { CamaraLibre } from "../estilos/tres-d";

export const EXTRA_W5114: Record<string, number> = { giro: 0.3, remate: 0.6 };

const ORO = "#F2B705";
const ROJO = "#EF4444";
const MADERA = "#9A5B2E";
const MADERA_OSC = "#6B3B1C";
const HIERRO = "#3F3F46";
const PATIO = "#C97B4A";
const MURO = "#E9B48A";

const N = 12;
const PASO = 1.05;
const xCofre = (i: number) => (i - (N - 1) / 2) * PASO;
const PREMIO = 7; // el que brilla en el fotograma 0
const VACIO = 3; // el que se abre al azar (y hace la broma)

const ventana = (t: number, a: number, b: number, f = 0.3) => Math.min(entrada(t, a, f), interpolate(t, [b - 0.25, b], [1, 0], clamp));
const suave = (x: number) => x * x * (3 - 2 * x);
const mezcla = (a: [number, number, number], b: [number, number, number], k: number): [number, number, number] => [
  a[0] + (b[0] - a[0]) * k,
  a[1] + (b[1] - a[1]) * k,
  a[2] + (b[2] - a[2]) * k,
];

/* ---------- el cofre con cara ---------- */
type Cara = "normal" | "nervioso" | "enfadado" | "feliz";
const Cofre: React.FC<{
  pos: [number, number, number];
  tapa?: number; // 0 cerrado … 1 abierto
  brillo?: number; // 0–1 luz dorada por la rendija
  cara?: Cara;
  mira?: number; // -1…1 pupilas a un lado
  escala?: [number, number, number];
  brazos?: number; // 0 sin brazos, 1 brazos cruzados
  t: number;
  fase?: number;
}> = ({ pos, tapa = 0, brillo = 0, cara = "normal", mira = 0, escala = [1, 1, 1], brazos = 0, t, fase = 0 }) => {
  const W = 0.82;
  const D = 0.56;
  const H = 0.46;
  const parpadea = Math.floor((t + fase) * 10) % 41 === 0;
  const temblor = cara === "nervioso" ? Math.sin(t * 40) * 0.015 : 0;
  const ang = -tapa * 1.9;
  return (
    <group position={[pos[0] + temblor, pos[1], pos[2]]} scale={escala}>
      {/* caja */}
      <mesh position={[0, H / 2, 0]}>
        <boxGeometry args={[W, H, D]} />
        <meshStandardMaterial color={MADERA} flatShading />
      </mesh>
      {/* flejes */}
      {[-0.3, 0.3].map((x) => (
        <mesh key={x} position={[x, H / 2, 0]}>
          <boxGeometry args={[0.07, H + 0.01, D + 0.02]} />
          <meshStandardMaterial color={HIERRO} flatShading metalness={0.5} roughness={0.5} />
        </mesh>
      ))}
      {/* tapa (bisagra detrás) */}
      <group position={[0, H, -D / 2]} rotation={[ang, 0, 0]}>
        <mesh position={[0, 0, D / 2]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[D / 2, D / 2, W, 7, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color={MADERA_OSC} flatShading side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.01, D / 2]}>
          <boxGeometry args={[W, 0.02, D]} />
          <meshStandardMaterial color={MADERA_OSC} flatShading />
        </mesh>
      </group>
      {/* cerradura */}
      <mesh position={[0, H - 0.04, D / 2 + 0.01]}>
        <boxGeometry args={[0.1, 0.12, 0.03]} />
        <meshStandardMaterial color={ORO} metalness={0.6} roughness={0.3} />
      </mesh>
      {/* luz por la rendija */}
      {brillo > 0.01 ? (
        <>
          <mesh position={[0, H + 0.02 + tapa * 0.1, 0]}>
            <boxGeometry args={[W * 0.96, 0.03 + tapa * 0.25, D * 0.96]} />
            <meshBasicMaterial color="#FFE27A" transparent opacity={0.9 * brillo} />
          </mesh>
          <mesh position={[0, H + 0.6, 0]}>
            <coneGeometry args={[0.55, 1.2, 8, 1, true]} />
            <meshBasicMaterial color="#FFD84D" transparent opacity={0.28 * brillo} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
          <pointLight position={[0, H + 0.4, 0.3]} intensity={6 * brillo} distance={3} color="#FFC94D" />
        </>
      ) : null}
      {/* cara */}
      <group position={[0, 0.22, D / 2 + 0.005]}>
        {[-0.15, 0.15].map((x) => (
          <group key={x} position={[x, 0.04, 0]}>
            {parpadea ? (
              <mesh>
                <boxGeometry args={[0.12, 0.02, 0.02]} />
                <meshBasicMaterial color="#111" />
              </mesh>
            ) : (
              <>
                <mesh scale={[1, cara === "enfadado" ? 0.6 : 1, 0.4]}>
                  <sphereGeometry args={[0.075, 10, 8]} />
                  <meshBasicMaterial color="white" />
                </mesh>
                <mesh position={[mira * 0.03, cara === "enfadado" ? -0.01 : 0, 0.03]}>
                  <sphereGeometry args={[0.035, 8, 6]} />
                  <meshBasicMaterial color="#111" />
                </mesh>
              </>
            )}
            {cara === "enfadado" ? (
              <mesh position={[0, 0.07, 0.02]} rotation={[0, 0, x < 0 ? -0.5 : 0.5]}>
                <boxGeometry args={[0.13, 0.025, 0.02]} />
                <meshBasicMaterial color="#111" />
              </mesh>
            ) : null}
          </group>
        ))}
        {/* boca */}
        {cara === "enfadado" ? (
          <mesh position={[0, -0.11, 0.01]} rotation={[0, 0, 0]}>
            <torusGeometry args={[0.06, 0.013, 4, 12, Math.PI]} />
            <meshBasicMaterial color="#111" />
          </mesh>
        ) : cara === "nervioso" ? (
          <mesh position={[0, -0.08, 0.01]}>
            <boxGeometry args={[0.16, 0.035, 0.01]} />
            <meshBasicMaterial color="#F8FAFC" />
          </mesh>
        ) : (
          <mesh position={[0, -0.06, 0.01]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[cara === "feliz" ? 0.07 : 0.05, 0.013, 4, 12, Math.PI]} />
            <meshBasicMaterial color="#111" />
          </mesh>
        )}
        {cara === "nervioso" ? (
          <mesh position={[0.3, 0.12 - ((t * 0.6) % 0.2), 0.01]}>
            <sphereGeometry args={[0.03, 6, 5]} />
            <meshBasicMaterial color="#7DD3FC" />
          </mesh>
        ) : null}
      </group>
      {/* brazos cruzados */}
      {brazos > 0.01
        ? [-1, 1].map((s) => (
            <mesh key={s} position={[0, 0.03, D / 2 + 0.06]} rotation={[0, 0, Math.PI / 2 + s * 0.35]} scale={brazos}>
              <capsuleGeometry args={[0.04, 0.42, 3, 6]} />
              <meshStandardMaterial color={MADERA_OSC} flatShading />
            </mesh>
          ))
        : null}
    </group>
  );
};

/* ---------- la polilla ---------- */
const Polilla: React.FC<{ t: number; t0: number }> = ({ t, t0 }) => {
  const k = t - t0;
  if (k < 0 || k > 3) return null;
  const x = xCofre(VACIO) + Math.sin(k * 4) * 0.3 + k * 0.3;
  const y = 0.5 + k * 1.1;
  const z = 0.1 + k * 0.4;
  const ala = Math.sin(k * 60) * 0.9;
  return (
    <group position={[x, y, z]} scale={0.9}>
      <mesh>
        <capsuleGeometry args={[0.03, 0.1, 3, 6]} />
        <meshStandardMaterial color="#57534E" flatShading />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.08, 0, 0]} rotation={[0, s * ala, s * 0.3]}>
          <boxGeometry args={[0.14, 0.01, 0.1]} />
          <meshStandardMaterial color="#A8A29E" flatShading />
        </mesh>
      ))}
    </group>
  );
};

/* ---------- el mar de cofres (instanciado) ---------- */
const COLS = 64;
const FILAS = 46;
const MAR = (() => {
  const out: { x: number; z: number; d: number; brilla: boolean }[] = [];
  for (let c = 0; c < COLS; c++)
    for (let f = 0; f < FILAS; f++) {
      const x = (c - COLS / 2 + 0.5) * PASO;
      const z = -(f + 1) * 1.0 + (f > 0 ? 0 : 0) - 0.2;
      if (f < 2 && Math.abs(x) < 6.5) continue; // detrás de la fila original queda un hueco limpio
      out.push({ x, z, d: Math.hypot(x, z), brilla: random(`b${c}-${f}`) < 0.04 });
    }
  // también por delante y a los lados de la fila
  for (let c = 0; c < COLS; c++)
    for (let f = 1; f <= 8; f++) {
      const x = (c - COLS / 2 + 0.5) * PASO;
      const z = f * 1.0 + 0.6;
      out.push({ x, z, d: Math.hypot(x, z), brilla: random(`d${c}-${f}`) < 0.04 });
    }
  return out;
})();

const MarDeCofres: React.FC<{ k: number; t: number }> = ({ k, t }) => {
  const cajas = React.useRef<THREE.InstancedMesh>(null);
  const tapas = React.useRef<THREE.InstancedMesh>(null);
  const oro = React.useRef<THREE.InstancedMesh>(null);
  const dMax = 50;
  React.useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    let io = 0;
    MAR.forEach((p, i) => {
      const s = Math.max(0.0001, interpolate(k * dMax * 1.2, [p.d - 4, p.d], [0, 1], clamp));
      m.compose(new THREE.Vector3(p.x, 0.23 * s, p.z), q, new THREE.Vector3(0.82 * s, 0.46 * s, 0.56 * s));
      cajas.current?.setMatrixAt(i, m);
      m.compose(new THREE.Vector3(p.x, (0.46 + 0.07) * s, p.z), q, new THREE.Vector3(0.84 * s, 0.14 * s, 0.58 * s));
      tapas.current?.setMatrixAt(i, m);
      if (p.brilla) {
        const pul = 1 + 0.15 * Math.sin(t * 5 + i);
        m.compose(new THREE.Vector3(p.x, (0.75 + 0.2 * pul) * s, p.z), q, new THREE.Vector3(0.5 * s * pul, 0.9 * s * pul, 0.5 * s * pul));
        oro.current?.setMatrixAt(io++, m);
      }
    });
    if (cajas.current) cajas.current.instanceMatrix.needsUpdate = true;
    if (tapas.current) tapas.current.instanceMatrix.needsUpdate = true;
    if (oro.current) {
      oro.current.count = io;
      oro.current.instanceMatrix.needsUpdate = true;
    }
  }, [k, t]);
  const nOro = MAR.filter((p) => p.brilla).length;
  return (
    <group>
      <instancedMesh ref={cajas} args={[undefined, undefined, MAR.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={MADERA} flatShading />
      </instancedMesh>
      <instancedMesh ref={tapas} args={[undefined, undefined, MAR.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={MADERA_OSC} flatShading />
      </instancedMesh>
      <instancedMesh ref={oro} args={[undefined, undefined, nOro]}>
        <coneGeometry args={[0.6, 1, 8, 1, true]} />
        <meshBasicMaterial color="#FFD84D" transparent opacity={0.75} side={THREE.DoubleSide} depthWrite={false} />
      </instancedMesh>
    </group>
  );
};

/* ---------- la bolsita y las monedas ---------- */
const Bolsita: React.FC<{ pos: [number, number, number]; brillo: number; escala?: number }> = ({ pos, brillo, escala = 1 }) => (
  <group position={pos} scale={escala}>
    <mesh>
      <sphereGeometry args={[0.6, 9, 7]} />
      <meshStandardMaterial color="#E9D5A6" flatShading emissive="#F2B705" emissiveIntensity={0.6 * brillo} />
    </mesh>
    <mesh position={[0, 0.62, 0]}>
      <coneGeometry args={[0.28, 0.4, 7]} />
      <meshStandardMaterial color="#E9D5A6" flatShading />
    </mesh>
    <mesh position={[0, 0.46, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.2, 0.04, 5, 10]} />
      <meshStandardMaterial color={ROJO} flatShading />
    </mesh>
    {brillo > 0.01 ? <pointLight intensity={10 * brillo} distance={8} color="#FFD84D" /> : null}
  </group>
);

const MONEDAS = Array.from({ length: 70 }, (_, i) => {
  const p = MAR[Math.floor(random(`m${i}`) * MAR.length)];
  return { x: p.x, z: p.z, retraso: random(`r${i}`) * 1.6 };
});

/* ---------- cámara por claves ---------- */
type Cam = { pos: [number, number, number]; mira: [number, number, number]; fov: number };
const camEn = (t: number, claves: [number, Cam][]): Cam => {
  if (t <= claves[0][0]) return claves[0][1];
  for (let i = 1; i < claves.length; i++) {
    const [t1, c1] = claves[i];
    const [t0, c0] = claves[i - 1];
    if (t <= t1) {
      const k = suave((t - t0) / Math.max(0.001, t1 - t0));
      return { pos: mezcla(c0.pos, c1.pos, k), mira: mezcla(c0.mira, c1.mira, k), fov: c0.fov + (c1.fov - c0.fov) * k };
    }
  }
  return claves[claves.length - 1][1];
};

/* ---------- texto 2D ---------- */
const Rotulo: React.FC<{ k: number; y: number; size?: number; color?: string; fondo?: string; children: React.ReactNode }> = ({
  k,
  y,
  size = 110,
  color = "#FFFFFF",
  fondo,
  children,
}) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", top: y, left: 90, right: 120, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          fontFamily: F.anton,
          fontSize: size,
          lineHeight: 1.02,
          color,
          textAlign: "center",
          textTransform: "uppercase",
          background: fondo,
          padding: fondo ? "10px 28px" : 0,
          borderRadius: 18,
          opacity: Math.min(1, k),
          scale: String(0.6 + 0.4 * k),
          textShadow: fondo ? "none" : "0 6px 0 rgba(0,0,0,0.45), 0 0 24px rgba(0,0,0,0.5)",
        }}
      >
        {children}
      </div>
    </div>
  );

const fmt = (n: number) => Math.round(n).toLocaleString("es-ES").replace(/,/g, ".");

/* ---------- todo el plano continuo ---------- */
const Patio: React.FC<{ inicios: Inicios; voz: Voz; capa: "3d" | "hud" }> = ({ inicios, capa }) => {
  const t = useSeg();
  const T = (id: string, s = 0) => en(inicios, id, s);
  const tProm = T("promesa");
  const tAzar = T("azar");
  const tBucle = T("bucle");
  const tGiro = T("giro");
  const tCierre = T("cierre");
  const tRemate = T("remate");
  const tFin = tRemate + inicios.remate.dur / 30;

  // tiempos de acción
  const tAbre = tAzar + 1.6; // «al azar»
  const tCierraTapa = tBucle - 0.9;
  const tCartel = tBucle + 0.25;
  const tMar = tGiro + 0.1;
  const tMonedas = tCierre + 2.6;

  const cam = camEn(t, [
    [0, { pos: [1.7, 1.5, 5.2], mira: [1.4, 0.55, 0], fov: 46 }],
    [tProm - 0.2, { pos: [1.5, 1.7, 6.0], mira: [1.2, 0.6, 0], fov: 48 }],
    [tProm + 1.4, { pos: [9, 4.2, 7.5], mira: [-1.5, 1.6, 0], fov: 52 }],
    [tAzar - 0.3, { pos: [9.4, 4.4, 7.8], mira: [-1.5, 1.6, 0], fov: 52 }],
    [tAzar + 0.8, { pos: [xCofre(VACIO) + 0.4, 1.2, 3.2], mira: [xCofre(VACIO), 0.55, 0], fov: 44 }],
    [tBucle - 0.1, { pos: [xCofre(VACIO) + 0.2, 1.3, 3.4], mira: [xCofre(VACIO), 0.6, 0], fov: 44 }],
    [tBucle + 0.6, { pos: [0.4, 1.8, 6.4], mira: [0.4, 0.9, 0], fov: 50 }],
    [tGiro + 0.2, { pos: [0.4, 1.9, 6.6], mira: [0.4, 0.9, 0], fov: 50 }],
    [tGiro + 4.8, { pos: [0, 30, 26], mira: [0, 0, -12], fov: 55 }],
    [tCierre + 0.4, { pos: [0, 31, 27], mira: [0, 0, -12], fov: 55 }],
    [tRemate - 0.2, { pos: [0, 24, 20], mira: [0, 4, -8], fov: 55 }],
  ]);
  // corte seco al remate: plano del cofre vacío mirando la bolsita
  const enRemate = t >= tRemate - 0.15;
  const camF: Cam = enRemate ? { pos: [xCofre(VACIO) + 0.2, 1.05, 3.4], mira: [xCofre(VACIO) - 0.45, 0.55, 0], fov: 44 } : cam;

  // barras de bolsa en la promesa
  const kBarras = Math.min(
    interpolate(t, [tProm + 0.6, tProm + 1.4], [0, 1], clamp),
    interpolate(t, [tAzar - 0.6, tAzar], [1, 0], clamp),
  );
  const ALTURAS = [1.0, 1.6, 1.2, 2.2, 1.7, 2.6, 2.0, 3.0, 2.4, 3.4, 2.9, 3.9];

  const tapaVacio = Math.min(interpolate(t, [tAbre, tAbre + 0.35], [0, 1], clamp), interpolate(t, [tCierraTapa, tCierraTapa + 1.0], [1, 0], clamp));
  const caraVacio: Cara = t >= tRemate - 0.15 ? "enfadado" : t >= tAbre + 0.5 ? "nervioso" : "normal";

  const kMar = interpolate(t, [tMar, tMar + 4.2], [0, 1], clamp);
  const cartelY = t < tCartel ? 6 : Math.max(0, 6 - (t - tCartel) * 40);
  const cartelRebote = t >= tCartel + 0.15 ? Math.sin((t - tCartel) * 30) * Math.exp(-(t - tCartel) * 8) * 0.12 : 0;

  // bolsita: cruza el mar en el cierre; en el remate queda junto al cofre vacío
  const kBolsa = interpolate(t, [tCierre + 0.2, tMonedas], [0, 1], clamp);
  const bolsaPos: [number, number, number] = enRemate ? [xCofre(VACIO) - 1.25, 1.3 + Math.sin(t * 3) * 0.08, 0.5] : [-16 + 16 * suave(kBolsa), 9 + Math.sin(t * 2) * 0.4, -3];
  const brilloBolsa = enRemate ? 1 : interpolate(t, [tMonedas, tMonedas + 2], [0.1, 1], clamp);

  const hud = <Hud t={t} T={{ tProm, tAzar, tAbre, tBucle, tCartel, tGiro, tMar, tCierre, tRemate, tFin }} />;
  if (capa === "hud") return hud;
  return (
    <>
      <ThreeCanvas width={1080} height={1920} style={{ backgroundColor: "transparent" }} camera={{ fov: 46, position: [0, 1, 4], far: 400 }}>
        <hemisphereLight args={["#FFE2C2", "#8A4B2A", 0.85]} />
        <directionalLight position={[-12, 6, 8]} intensity={1.9} color="#FFB37A" />
        <directionalLight position={[10, 10, -6]} intensity={0.35} color="#A5B4FC" />
        <CamaraLibre pos={camF.pos} mira={camF.mira} fov={camF.fov} />
        {/* patio y muros de la hacienda (genérica) */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -10]}>
          <planeGeometry args={[160, 160]} />
          <meshStandardMaterial color={PATIO} flatShading />
        </mesh>
        {kMar < 0.5 || enRemate ? (
          <group position={[0, 0, -4.5]}>
            <mesh position={[0, 0.9, 0]}>
              <boxGeometry args={[30, 1.8, 0.5]} />
              <meshStandardMaterial color={MURO} flatShading />
            </mesh>
            {[-6, -3, 0, 3, 6].map((x) => (
              <mesh key={x} position={[x, 0.7, 0.26]}>
                <boxGeometry args={[1.0, 1.4, 0.05]} />
                <meshStandardMaterial color="#8B4A22" flatShading />
              </mesh>
            ))}
            {[-7.5, -4.5, -1.5, 1.5, 4.5, 7.5].map((x) => (
              <mesh key={x} position={[x, 1.95, 0.3]}>
                <sphereGeometry args={[0.22, 6, 5]} />
                <meshStandardMaterial color="#B45309" flatShading />
              </mesh>
            ))}
          </group>
        ) : null}
        {/* la fila de 12 */}
        {Array.from({ length: N }, (_, i) => {
          const h = ALTURAS[i] * kBarras;
          const verde = i === 0 || ALTURAS[i] >= ALTURAS[i - 1];
          return (
            <group key={i}>
              <Cofre
                pos={[xCofre(i), 0, 0]}
                t={t}
                fase={i * 0.37}
                tapa={i === VACIO ? tapaVacio : 0}
                brillo={i === PREMIO ? (kMar > 0 ? 1 : 0.6 + 0.4 * Math.sin(t * 6) ** 2) * (1 - kBarras) : 0}
                cara={i === VACIO ? caraVacio : i === PREMIO ? "feliz" : "normal"}
                mira={i === VACIO && t > tAbre + 0.5 && t < tBucle ? Math.sin(t * 5) : enRemate && i === VACIO ? -1 : 0}
                brazos={i === VACIO && enRemate ? 1 : 0}
                escala={[1, Math.max(0.05, 1 - 0.85 * kBarras), 1]}
              />
              {h > 0.02 ? (
                <mesh position={[xCofre(i), h / 2, 0]}>
                  <boxGeometry args={[0.7, h, 0.5]} />
                  <meshStandardMaterial color={verde ? "#22C55E" : ROJO} flatShading />
                </mesh>
              ) : null}
            </group>
          );
        })}
        <Polilla t={t} t0={tAbre + 0.15} />
        {/* cartel PROHIBIDO */}
        {t >= tCartel - 0.2 && t < tGiro + 1.5 ? (
          <group position={[1.6, cartelY, 1.6]} rotation={[0, -0.15, cartelRebote]}>
            <mesh position={[0, 0.6, 0]}>
              <boxGeometry args={[0.12, 1.2, 0.12]} />
              <meshStandardMaterial color={MADERA_OSC} flatShading />
            </mesh>
            <mesh position={[0, 1.35, 0.07]}>
              <boxGeometry args={[1.9, 0.6, 0.08]} />
              <meshStandardMaterial color="#D6A46C" flatShading />
            </mesh>
            <mesh position={[0, 1.35, 0.115]}>
              <boxGeometry args={[1.78, 0.48, 0.01]} />
              <meshStandardMaterial color={ROJO} flatShading />
            </mesh>
          </group>
        ) : null}
        {kMar > 0 && !enRemate ? <MarDeCofres k={kMar} t={t} /> : null}
        {/* monedas hacia la bolsita */}
        {t > tMonedas
          ? MONEDAS.map((m, i) => {
              const k = interpolate(t - tMonedas - m.retraso, [0, 1.1], [0, 1], clamp);
              if (k <= 0 || k >= 1) return null;
              const p = mezcla([m.x, 0.6, m.z], bolsaPos, suave(k));
              p[1] += Math.sin(k * Math.PI) * 4;
              return (
                <mesh key={i} position={p} rotation={[Math.PI / 2, t * 6 + i, 0]}>
                  <cylinderGeometry args={[0.32, 0.32, 0.08, 10]} />
                  <meshStandardMaterial color={ORO} metalness={0.5} roughness={0.35} emissive="#7A5600" emissiveIntensity={0.4} />
                </mesh>
              );
            })
          : null}
        {t > tCierre ? <Bolsita pos={bolsaPos} brillo={brilloBolsa} escala={enRemate ? 0.7 : 3.4} /> : null}
      </ThreeCanvas>
    </>
  );
};

/* ---------- HUD y rótulos ---------- */
const Hud: React.FC<{ t: number; T: Record<string, number> }> = ({ t, T }) => {
  const enAzar = t >= T.tAbre + 0.3 && t < T.tGiro;
  const enGiro = t >= T.tGiro && t < T.tCierre;
  const enCierre = t >= T.tCierre;
  const golpeCero = enAzar ? Math.exp(-(t - T.tAbre - 0.3) * 6) : 0;
  const contador = interpolate(t, [T.tMar + 0.3, T.tMar + 4], [12, 26000], { ...clamp, easing: (x) => x * x * x });
  const kGiroTxt = ventana(t, T.tGiro + 3.2, T.tCierre);
  const panel = (contenido: React.ReactNode, chip: React.ReactNode, chipColor = ORO) => (
    <div style={{ position: "absolute", top: 230, left: 90, right: 120, display: "flex", alignItems: "center", gap: 18 }}>
      <div
        style={{
          flex: 1,
          background: "rgba(17,12,8,0.78)",
          border: `4px solid ${ORO}`,
          borderRadius: 26,
          padding: "14px 24px",
          fontFamily: F.anton,
          color: "white",
          boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
        }}
      >
        {contenido}
      </div>
      <div
        style={{
          background: chipColor,
          color: "#1C1206",
          fontFamily: F.anton,
          fontSize: 50,
          padding: "16px 22px",
          borderRadius: 22,
          whiteSpace: "nowrap",
          scale: String(1 + 0.25 * golpeCero),
        }}
      >
        {chip}
      </div>
    </div>
  );
  return (
    <>
      {t < T.tRemate - 0.15
        ? enGiro || enCierre
          ? panel(
              <>
                <div style={{ fontSize: 30, color: "#FDE68A", letterSpacing: 2 }}>ACCIONES DE EE. UU. · 1926–2016</div>
                <div style={{ fontSize: 96, lineHeight: 1 }}>{fmt(enCierre ? 26000 : contador)}</div>
              </>,
              <>{t > T.tGiro + 3.2 ? "4 de 100 ✨" : "…"}</>,
            )
          : panel(
              <>
                <div style={{ fontSize: 96, lineHeight: 1, color: enAzar ? ROJO : ORO, scale: String(1 + 0.2 * golpeCero), transformOrigin: "left center" }}>
                  {enAzar ? "0 MXN" : "2.000.000 MXN"}
                </div>
                <div style={{ fontSize: 36, color: "#E5E7EB" }}>{enAzar ? "11 de 12 = 0" : "≈ 99.000 US$"}</div>
              </>,
              <>{enAzar ? "11 de 12" : "1 de 12"}</>,
              enAzar ? ROJO : ORO,
            )
        : null}
      {/* promesa */}
      <Rotulo k={ventana(t, T.tProm + 1.2, T.tAzar)} y={640}>
        ¿Y la bolsa?
      </Rotulo>
      {/* bucle */}
      <Rotulo k={ventana(t, T.tCartel + 0.1, T.tGiro + 1.2)} y={1000} size={96} fondo={ROJO}>
        Prohibido
      </Rotulo>
      <Rotulo k={ventana(t, T.tBucle + 1.6, T.tGiro + 1.2)} y={620}>
        ¿Qué truco?
      </Rotulo>
      {/* giro */}
      {kGiroTxt > 0.01 ? (
        <div style={{ position: "absolute", top: 520, left: 90, right: 120, textAlign: "center", opacity: Math.min(1, kGiroTxt) }}>
          <div style={{ fontFamily: F.anton, fontSize: 92, lineHeight: 1.05, color: "white", textShadow: "0 6px 0 rgba(0,0,0,0.5)" }}>
            ≈4 de cada 100 acciones
            <br />
            <span style={{ background: ORO, color: "#1C1206", padding: "0 16px", borderRadius: 12 }}>= toda la ganancia neta</span>
          </div>
          <div style={{ fontFamily: F.inter, fontWeight: 700, fontSize: 30, color: "#FDE68A", marginTop: 16, textShadow: "0 2px 6px rgba(0,0,0,0.8)" }}>
            EE. UU., 1926–2016 · Bessembinder (2018)
          </div>
        </div>
      ) : null}
      {/* cierre */}
      {t >= T.tCierre + 0.3 && t < T.tRemate - 0.15 ? (
        <div style={{ position: "absolute", top: 560, left: 90, right: 120, textAlign: "center", opacity: entrada(t, T.tCierre + 0.3) }}>
          <div style={{ fontFamily: F.anton, fontSize: 96, lineHeight: 1.05, color: "white", textShadow: "0 6px 0 rgba(0,0,0,0.5)" }}>
            Fondo indexado
            <br />
            <span style={{ background: ORO, color: "#1C1206", padding: "0 16px", borderRadius: 12 }}>= un pedacito de todos</span>
          </div>
          <div style={{ fontFamily: F.inter, fontWeight: 700, fontSize: 32, color: "white", marginTop: 18, textShadow: "0 2px 6px rgba(0,0,0,0.8)" }}>
            Rentabilidades pasadas no garantizan nada
          </div>
        </div>
      ) : null}
      {t >= T.tRemate - 0.15 ? <Aviso texto="Contenido informativo, no es asesoramiento financiero." y={300} caja /> : null}
      {/* efectos */}
      <Sfx s="whoosh" en={T.tProm + 0.2} volumen={0.25} />
      <Sfx s="click" en={T.tAbre} volumen={0.4} />
      <Sfx s="pop" en={T.tAbre + 0.15} volumen={0.3} />
      <Sfx s="impacto" en={T.tCartel + 0.15} volumen={0.45} />
      <Sfx s="riser" en={T.tGiro} volumen={0.25} />
      <Sfx s="ding" en={T.tGiro + 3.2} volumen={0.3} />
      <Sfx s="ding" en={T.tCierre + 2.7} volumen={0.25} />
      <Sfx s="tick" en={T.tCierre + 3.1} volumen={0.25} />
      <Sfx s="tick" en={T.tCierre + 3.5} volumen={0.25} />
      <Sfx s="swoosh" en={T.tRemate - 0.15} volumen={0.3} />
    </>
  );
};

const IDS = ["hook", "promesa", "azar", "bucle", "giro", "cierre", "remate"];
const ESCENAS: DefEscena[] = IDS.map((id) => ({ id, render: () => null }));

export const W5114: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5114}
      pista="tech-synthpop.mp3"
      nivelMusica={0.8}
      subtitulos="caja"
      subY={470}
      fondoFijo={({ inicios }) => (
        <>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #2B1B4A 0%, #B5476B 38%, #F59E5B 62%, #FCD9A0 100%)" }} />
          <Patio inicios={inicios} voz={voz} capa="3d" />
        </>
      )}
      capa={({ inicios }) => <Patio inicios={inicios} voz={voz} capa="hud" />}
    />
  ) : null;
