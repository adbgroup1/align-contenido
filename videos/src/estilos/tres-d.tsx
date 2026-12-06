// Estilo `3d` (6 dic 2026): escenas en 3D low-poly con @remotion/three (Three.js), sin Blender ni descargas.
// Inspirado en los reels que pasó Andrés (habitación 3D cálida, carretera low-poly por niveles): patrones, no copia.
// Uso: <Escena3D> como fondo de una escena y, dentro, piezas 3D (PilaMonedas, Bloque, Suelo…). Texto encima con
// las piezas 2D de siempre (cinetica, subtítulos). Manual en KIT.md, «3D low-poly».
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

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
