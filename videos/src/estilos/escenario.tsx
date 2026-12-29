// Estilo `escenario` (29 dic 2026): sets 3D completos con luz de cine, manos en primera persona, papeles y pantallas
// dibujados en canvas y una cámara por planos. Es la base de la serie «¿Tú qué harías?» (EJ-herencia). Todo en metros.
import { useThree } from "@react-three/fiber";
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type V3 = [number, number, number];
export const lim = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
/** 0→1 entre a y b, suavizado */
export const paso = (t: number, a: number, b: number) => {
  const x = lim((t - a) / Math.max(1e-6, b - a));
  return x * x * (3 - 2 * x);
};
export const mezcla = (a: number, b: number, k: number) => a + (b - a) * k;
export const azar = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/* ---------- cámara por planos ---------- */
export type Cam = { p: V3; m: V3; f?: number; r?: number };
export type Plano = { en: number; set: string; de: Cam; a?: Cam; modo?: "suave" | "lineal" | "frena"; mano?: number; hasta?: number };
export const planoEn = (planos: Plano[], t: number) => {
  let i = 0;
  while (i + 1 < planos.length && planos[i + 1].en <= t) i++;
  return i;
};
export const Camara: React.FC<{ planos: Plano[]; t: number; fin: number }> = ({ planos, t, fin }) => {
  const cam = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const i = planoEn(planos, t);
  const pl = planos[i];
  const b = pl.hasta ?? planos[i + 1]?.en ?? fin;
  let k = lim((t - pl.en) / Math.max(0.01, b - pl.en));
  if (pl.modo === "suave") k = k * k * (3 - 2 * k);
  if (pl.modo === "frena") k = 1 - Math.pow(1 - k, 3);
  const a = pl.a ?? pl.de;
  const q = pl.mano ?? 1;
  const v = (n: number, x: number) => (Math.sin(t * x + n * 2.3) + Math.sin(t * x * 0.57 + n * 5.1)) * 0.0022 * q;
  cam.position.set(...([0, 1, 2].map((n) => mezcla(pl.de.p[n], a.p[n], k) + v(n, 1.7)) as V3));
  cam.up.set(0, 1, 0);
  cam.lookAt(...([0, 1, 2].map((n) => mezcla(pl.de.m[n], a.m[n], k) + v(n + 3, 1.3)) as V3));
  cam.rotateZ(mezcla(pl.de.r ?? 0, a.r ?? 0, k));
  cam.fov = mezcla(pl.de.f ?? 42, a.f ?? pl.de.f ?? 42, k);
  cam.near = 0.01;
  cam.far = 60;
  cam.updateProjectionMatrix();
  return null;
};

/** Reflejos suaves para que madera, metal y cristal no parezcan plástico. */
export const Ambiente: React.FC<{ fuerza: number }> = ({ fuerza }) => {
  const { gl, scene } = useThree();
  useMemo(() => {
    const g = new THREE.PMREMGenerator(gl);
    scene.environment = g.fromScene(new RoomEnvironment(), 0.04).texture;
  }, [gl, scene]);
  scene.environmentIntensity = fuerza;
  return null;
};

/* ---------- piezas ---------- */
type Mat = { c?: string; ru?: number; me?: number; em?: string; ei?: number; map?: THREE.Texture | null; op?: number };
export const M: React.FC<Mat> = ({ c = "#ffffff", ru = 0.75, me = 0, em, ei = 1, map, op }) => (
  <meshStandardMaterial color={c} roughness={ru} metalness={me} emissive={em ?? "#000000"} emissiveIntensity={em ? ei : 0} map={map ?? null} transparent={op !== undefined} opacity={op ?? 1} />
);
type Caj = Mat & { p: V3; s: V3; r?: V3; b?: number; sombra?: boolean };
const cacheCaja = new Map<string, THREE.BufferGeometry>();
export const Caja: React.FC<Caj> = ({ p, s, r = [0, 0, 0], b = 0.008, sombra = true, ...m }) => {
  const k = [...s, b].join();
  if (!cacheCaja.has(k)) cacheCaja.set(k, b > 0 ? new RoundedBoxGeometry(s[0], s[1], s[2], 3, Math.min(b, ...s.map((x) => x / 2.01))) : new THREE.BoxGeometry(...s));
  return (
    <mesh position={p} rotation={r} geometry={cacheCaja.get(k)} castShadow={sombra} receiveShadow>
      <M {...m} />
    </mesh>
  );
};
export const Cil: React.FC<Mat & { p: V3; a: number; b?: number; h: number; r?: V3; seg?: number; sombra?: boolean }> = ({ p, a, b, h, r = [0, 0, 0], seg = 28, sombra = true, ...m }) => (
  <mesh position={p} rotation={r} castShadow={sombra} receiveShadow>
    <cylinderGeometry args={[a, b ?? a, h, seg]} />
    <M {...m} />
  </mesh>
);
export const Bola: React.FC<Mat & { p: V3; a: number; e?: V3 }> = ({ p, a, e = [1, 1, 1], ...m }) => (
  <mesh position={p} scale={e} castShadow receiveShadow>
    <sphereGeometry args={[a, 28, 20]} />
    <M {...m} />
  </mesh>
);
export const Cap: React.FC<Mat & { p: V3; a: number; l: number; r?: V3 }> = ({ p, a, l, r = [0, 0, 0], ...m }) => (
  <mesh position={p} rotation={r} castShadow receiveShadow>
    <capsuleGeometry args={[a, l, 8, 18]} />
    <M {...m} />
  </mesh>
);
/** Lámina con imagen o canvas (papel, foto, pantalla). `luz` = brilla sola. */
export const Lamina: React.FC<{ p?: V3; r?: V3; an: number; al: number; map: THREE.Texture; luz?: number; recorte?: boolean; tinte?: string; ambos?: boolean }> = ({ p = [0, 0, 0], r = [0, 0, 0], an, al, map, luz, recorte, tinte = "#ffffff", ambos }) => (
  <mesh position={p} rotation={r} receiveShadow castShadow={!recorte && !luz}>
    <planeGeometry args={[an, al]} />
    {luz !== undefined ? (
      <meshBasicMaterial map={map} color={new THREE.Color(tinte).multiplyScalar(luz)} transparent={recorte} alphaTest={recorte ? 0.02 : 0} toneMapped={false} side={ambos ? THREE.DoubleSide : THREE.FrontSide} />
    ) : (
      <meshStandardMaterial map={map} color={tinte} roughness={0.85} side={ambos ? THREE.DoubleSide : THREE.FrontSide} />
    )}
  </mesh>
);
let halo: THREE.Texture | null = null;
const texHalo = () => {
  if (halo) return halo;
  halo = lienzo(256, 256, (x) => {
    const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(255,255,255,.35)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 256, 256);
  });
  return halo;
};
export const Halo: React.FC<{ p: V3; a: number; c?: string; op?: number }> = ({ p, a, c = "#FFC879", op = 0.6 }) => (
  <sprite position={p} scale={[a, a, 1]}>
    <spriteMaterial map={texHalo()} color={c} opacity={op} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
  </sprite>
);

export const lienzo = (w: number, h: number, pinta: (x: CanvasRenderingContext2D) => void) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  pinta(c.getContext("2d") as CanvasRenderingContext2D);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16;
  return t;
};

/* ---------- mano en primera persona: dedos hacia -z, palma hacia abajo ---------- */
export const Mano: React.FC<{ p: V3; r?: V3; cierre?: number; pulgar?: number; izq?: boolean; manga?: string; e?: number }> = ({ p, r = [0, 0, 0], cierre = 0.25, pulgar = 0.3, izq, manga = "#3F6EA8", e = 1 }) => {
  const piel = "#C98A63";
  const dedos: [number, number, number][] = [[-0.031, 0.036, 0.0095], [-0.0105, 0.041, 0.0098], [0.0105, 0.038, 0.0094], [0.031, 0.03, 0.0084]];
  return (
    <group position={p} rotation={r} scale={[izq ? -e : e, e, e]}>
      <Caja p={[0, 0, 0.005]} s={[0.084, 0.03, 0.09]} b={0.0145} c={piel} ru={0.6} />
      {dedos.map(([x, l, a], i) => {
        const g = cierre * (1 + i * 0.06);
        return (
          <group key={i} position={[x, 0.001, -0.036]} rotation={[-g * 1.15, -x * 1.6, 0]}>
            <Cap p={[0, 0, -l / 2]} r={[Math.PI / 2, 0, 0]} a={a} l={l} c={piel} ru={0.6} />
            <group position={[0, 0, -l]} rotation={[-g * 1.35, 0, 0]}>
              <Cap p={[0, 0, -l * 0.4]} r={[Math.PI / 2, 0, 0]} a={a * 0.94} l={l * 0.72} c={piel} ru={0.6} />
              <mesh position={[0, a * 0.62, -l * 0.86]} scale={[0.72, 0.3, 1]}>
                <sphereGeometry args={[a * 0.85, 14, 10]} />
                <M c="#E3B08E" ru={0.35} />
              </mesh>
            </group>
          </group>
        );
      })}
      <group position={[-0.037, -0.003, 0.018]} rotation={[-pulgar * 0.7, 0.85 - pulgar * 0.6, 0]}>
        <Cap p={[0, 0, -0.022]} r={[Math.PI / 2, 0, 0]} a={0.0125} l={0.036} c={piel} ru={0.6} />
        <group position={[0, 0, -0.044]} rotation={[-pulgar * 0.5, -0.35, 0]}>
          <Cap p={[0, 0, -0.012]} r={[Math.PI / 2, 0, 0]} a={0.0112} l={0.024} c={piel} ru={0.6} />
        </group>
      </group>
      <Cap p={[0, -0.001, 0.07]} r={[Math.PI / 2, 0, 0]} a={0.026} l={0.05} c={piel} ru={0.6} />
      <Cil p={[0, 0, 0.115]} a={0.041} b={0.039} h={0.035} r={[Math.PI / 2, 0, 0]} c={manga} ru={0.95} />
      <Cil p={[0, 0, 0.33]} a={0.056} b={0.042} h={0.42} r={[Math.PI / 2, 0, 0]} c={manga} ru={0.95} />
    </group>
  );
};
