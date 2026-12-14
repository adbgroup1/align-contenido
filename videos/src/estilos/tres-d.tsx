// Estilo `3d` (6 dic 2026): escenas en 3D low-poly con @remotion/three (Three.js), sin Blender ni descargas.
// Inspirado en los reels que pasó Andrés (habitación 3D cálida, carretera low-poly por niveles): patrones, no copia.
// Uso: <Escena3D> como fondo de una escena y, dentro, piezas 3D (PilaMonedas, Bloque, Suelo…). Texto encima con
// las piezas 2D de siempre (cinetica, subtítulos). Manual en KIT.md, «3D low-poly».
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";

export const PALETA_3D = {
  fondo: "#F4E9D8",
  suelo: "#E7D3B5",
  oro: "#F2B705",
  oroOscuro: "#C98F00",
  verde: "#22C55E",
  azul: "#1D4ED8",
  rojo: "#EF4444",
  madera: "#B07B4F",
};

/** Lienzo 3D con luz cálida y cámara que gira despacio alrededor del centro. */
export const Escena3D: React.FC<{
  children: React.ReactNode;
  fondo?: string;
  /** grados que gira la cámara a lo largo de la escena */
  giro?: number;
  distancia?: number;
  altura?: number;
}> = ({ children, fondo = PALETA_3D.fondo, giro = 25, distancia = 9, altura = 4 }) => {
  const { width, height } = useVideoConfig();
  return (
    <ThreeCanvas
      width={width}
      height={height}
      style={{ backgroundColor: fondo }}
      camera={{ fov: 40, position: [0, altura, distancia] }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 10, 6]} intensity={1.6} />
      <directionalLight position={[-6, 4, -4]} intensity={0.4} color="#FFD9A8" />
      <Camara giro={giro} distancia={distancia} altura={altura} />
      {children}
    </ThreeCanvas>
  );
};

// Coloca la cámara en cada fotograma (gira despacio) y la deja mirando al centro.
const Camara: React.FC<{ giro: number; distancia: number; altura: number }> = ({ giro, distancia, altura }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const camera = useThree((st) => st.camera);
  const a = (interpolate(frame, [0, durationInFrames], [-giro / 2, giro / 2]) * Math.PI) / 180;
  camera.position.set(Math.sin(a) * distancia, altura, Math.cos(a) * distancia);
  camera.lookAt(0, 1.8, 0);
  return null;
};

export const Suelo: React.FC<{ color?: string; tam?: number }> = ({ color = PALETA_3D.suelo, tam = 30 }) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
    <planeGeometry args={[tam, tam]} />
    <meshStandardMaterial color={color} flatShading />
  </mesh>
);

/** Caja low-poly que entra con un muelle (rebote) a partir de `desde` (frames). */
export const Bloque: React.FC<{
  pos: [number, number, number];
  tam?: [number, number, number];
  color?: string;
  desde?: number;
}> = ({ pos, tam = [1, 1, 1], color = PALETA_3D.azul, desde = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - desde, fps, config: { damping: 11 } });
  return (
    <mesh position={[pos[0], pos[1] + (1 - s) * 3, pos[2]]} scale={Math.max(s, 0.001)}>
      <boxGeometry args={tam} />
      <meshStandardMaterial color={color} flatShading />
    </mesh>
  );
};

/**
 * Pila de monedas que crece: cada moneda cae con rebote. `cuantas` puede ir subiendo con el tiempo
 * (p. ej. interés compuesto: cada año, más monedas que el anterior).
 */
export const PilaMonedas: React.FC<{
  cuantas: number;
  x?: number;
  z?: number;
  desde?: number;
  /** frames entre moneda y moneda */
  cadencia?: number;
  color?: string;
}> = ({ cuantas, x = 0, z = 0, desde = 0, cadencia = 3, color = PALETA_3D.oro }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const alto = 0.14;
  return (
    <group position={[x, 0, z]}>
      {Array.from({ length: cuantas }, (_, i) => {
        const s = spring({ frame: frame - desde - i * cadencia, fps, config: { damping: 14, mass: 0.6 } });
        if (s <= 0.001) return null;
        const y = alto / 2 + i * alto + (1 - s) * 2.5;
        return (
          <mesh key={i} position={[0, y, 0]} rotation={[0, i * 0.4, 0]}>
            <cylinderGeometry args={[0.5, 0.5, alto * 0.92, 12]} />
            <meshStandardMaterial color={i % 2 ? color : PALETA_3D.oroOscuro} flatShading metalness={0.3} roughness={0.5} />
          </mesh>
        );
      })}
    </group>
  );
};

/* ------------------------------------------------------------------------------------------------
 * Montaña rusa (14 dic 2026, W51-08): vía que sigue una curva, vagoneta que la recorre y muñecos cápsula.
 * La curva es un THREE.CatmullRomCurve3; la vagoneta se coloca con `poseEnCurva(curva, u)` (u = 0…1 por longitud).
 * La cámara la mueve el vídeo (no Escena3D): usa <CamaraLibre pos mira fov />.
 * ---------------------------------------------------------------------------------------------- */

export const CamaraLibre: React.FC<{ pos: [number, number, number]; mira: [number, number, number]; fov?: number }> = ({ pos, mira, fov = 50 }) => {
  const camera = useThree((st) => st.camera) as THREE.PerspectiveCamera;
  camera.position.set(...pos);
  if (camera.fov !== fov) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
  camera.lookAt(...mira);
  return null;
};

/** Proyecta un punto 3D a píxeles de pantalla con la misma cámara (para rótulos 2D pegados al mundo). */
export const proyectar = (
  p: [number, number, number],
  cam: { pos: [number, number, number]; mira: [number, number, number]; fov: number },
  w = 1080,
  h = 1920,
) => {
  const c = new THREE.PerspectiveCamera(cam.fov, w / h, 0.1, 1000);
  c.position.set(...cam.pos);
  c.lookAt(...cam.mira);
  c.updateMatrixWorld();
  const v = new THREE.Vector3(...p).project(c);
  return { x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h, delante: v.z < 1 };
};

/** Posición, tangente y giro (cuaternión) de un punto de la curva. */
export const poseEnCurva = (curva: THREE.Curve<THREE.Vector3>, u: number) => {
  const uu = Math.min(0.9999, Math.max(0, u));
  const p = curva.getPointAt(uu);
  const tg = curva.getTangentAt(uu).normalize();
  const o = new THREE.Object3D();
  o.position.copy(p);
  o.lookAt(p.clone().add(tg));
  return { p, tg, q: o.quaternion.clone() };
};

/** Vía de montaña rusa: dos raíles, traviesas y pilares hasta el suelo. */
export const Via: React.FC<{ curva: THREE.Curve<THREE.Vector3>; color?: string; pilar?: string; ancho?: number }> = ({
  curva,
  color = PALETA_3D.rojo,
  pilar = "#F8FAFC",
  ancho = 0.9,
}) => {
  const datos = React.useMemo(() => {
    const largo = curva.getLength();
    const n = Math.round(largo * 8);
    const izq: THREE.Vector3[] = [];
    const der: THREE.Vector3[] = [];
    const arriba = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      const p = curva.getPointAt(u);
      const tg = curva.getTangentAt(u);
      const lado = new THREE.Vector3().crossVectors(tg, arriba).normalize().multiplyScalar(ancho / 2);
      izq.push(p.clone().add(lado));
      der.push(p.clone().sub(lado));
    }
    const tubo = (pts: THREE.Vector3[], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 2, r, 6, false);
    const centro = curva.getSpacedPoints(n).map((p) => p.clone().add(new THREE.Vector3(0, -0.22, 0)));
    const traviesas = Array.from({ length: Math.floor(largo / 0.55) }, (_, i) => poseEnCurva(curva, (i * 0.55) / largo));
    const pilares = Array.from({ length: Math.floor(largo / 2.6) }, (_, i) => curva.getPointAt((i * 2.6 + 1) / largo));
    return { railI: tubo(izq, 0.07), railD: tubo(der, 0.07), espina: tubo(centro, 0.13), traviesas, pilares };
  }, [curva, ancho]);
  return (
    <group>
      <mesh geometry={datos.railI}>
        <meshStandardMaterial color={color} metalness={0.4} roughness={0.4} />
      </mesh>
      <mesh geometry={datos.railD}>
        <meshStandardMaterial color={color} metalness={0.4} roughness={0.4} />
      </mesh>
      <mesh geometry={datos.espina}>
        <meshStandardMaterial color={pilar} flatShading />
      </mesh>
      {datos.traviesas.map((t, i) => (
        <mesh key={i} position={t.p} quaternion={t.q}>
          <boxGeometry args={[ancho + 0.25, 0.08, 0.16]} />
          <meshStandardMaterial color="#475569" flatShading />
        </mesh>
      ))}
      {datos.pilares.map((p, i) => (
        <mesh key={`p${i}`} position={[p.x, (p.y - 0.25) / 2, p.z]}>
          <cylinderGeometry args={[0.1, 0.14, Math.max(0.05, p.y - 0.25), 6]} />
          <meshStandardMaterial color={pilar} flatShading />
        </mesh>
      ))}
    </group>
  );
};

/** Muñeco cápsula low-poly (cuerpo + ojos de esfera). `brazosArriba` 0–1 (grito). */
export const Muneco: React.FC<{ color: string; pos?: [number, number, number]; rot?: number; escala?: number; brazosArriba?: number; mira?: number }> = ({
  color,
  pos = [0, 0, 0],
  rot = 0,
  escala = 1,
  brazosArriba = 0,
  mira = 0,
}) => (
  <group position={pos} rotation={[0, rot, 0]} scale={escala}>
    <mesh position={[0, 0.55, 0]}>
      <capsuleGeometry args={[0.28, 0.5, 4, 10]} />
      <meshStandardMaterial color={color} flatShading />
    </mesh>
    <group rotation={[-mira, 0, 0]} position={[0, 0.95, 0]}>
      {[-0.1, 0.1].map((x) => (
        <group key={x}>
          <mesh position={[x, 0, 0.24]}>
            <sphereGeometry args={[0.075, 10, 8]} />
            <meshStandardMaterial color="white" />
          </mesh>
          <mesh position={[x, 0, 0.31]}>
            <sphereGeometry args={[0.04, 8, 6]} />
            <meshStandardMaterial color="#0F172A" />
          </mesh>
        </group>
      ))}
    </group>
    {[-1, 1].map((s) => (
      <mesh key={s} position={[s * 0.33, 0.62 + brazosArriba * 0.3, 0]} rotation={[0, 0, s * (0.4 + brazosArriba * 2.2)]}>
        <capsuleGeometry args={[0.07, 0.35, 3, 6]} />
        <meshStandardMaterial color={color} flatShading />
      </mesh>
    ))}
  </group>
);
