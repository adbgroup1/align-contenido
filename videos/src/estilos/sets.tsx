// Sets completos de la cuenta (29 dic 2026). Cada uno es un sitio que se reconoce; lo que pasa en él lo pone el vídeo con `children`.
// Se añade un set nuevo por serie. Medidas en metros. Manual en KIT.md, «Escenario».
import React from "react";
import * as THREE from "three";
import { azar, Bola, Caja, Cap, Cil, Halo, Lamina, M } from "./escenario";
import { Base, Lampara, Libreria, usarLienzo, Ventana } from "./serie";

/** Rayo de sol que entra por una ventana: un haz de luz suave sobre el suelo o la mesa (aditivo, sin coste de sombras). */
const Haz: React.FC<{ p: [number, number, number]; r: [number, number, number]; an: number; al: number; op?: number }> = ({ p, r, an, al, op = 0.5 }) => {
  const m = usarLienzo(256, 256, (x) => {
    x.clearRect(0, 0, 256, 256);
    x.filter = "blur(10px)";
    const g = x.createLinearGradient(0, 0, 256, 0);
    g.addColorStop(0, "rgba(255,226,170,.95)");
    g.addColorStop(1, "rgba(255,214,150,0)");
    x.fillStyle = g;
    [[20, 70], [100, 140], [160, 236]].forEach(([a, b]) => x.fillRect(0, a, 256, b - a));
    x.filter = "none";
  }, []);
  return (
    <mesh position={p} rotation={r}>
      <planeGeometry args={[an, al]} />
      <meshBasicMaterial map={m} transparent opacity={op} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
    </mesh>
  );
};

/** Motas de polvo flotando en el sol de la mañana. `caja`: [x0, x1, y0, y1, z0, z1]. */
const Polvo: React.FC<{ t: number; caja: [number, number, number, number, number, number]; n?: number }> = ({ t, caja: [x0, x1, y0, y1, z0, z1], n = 46 }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const y = y0 + ((azar(i + 0.1) * (y1 - y0) + t * 0.03 * (0.5 + azar(i + 0.2))) % (y1 - y0));
      return <Halo key={i} p={[x0 + azar(i + 0.3) * (x1 - x0) + Math.sin(t * 0.4 + i) * 0.03, y, z0 + azar(i + 0.4) * (z1 - z0)]} a={0.018 + azar(i + 0.5) * 0.02} c="#FFE9C0" op={0.35 + 0.3 * Math.sin(t * 1.3 + i * 2.1) ** 2} />;
    })}
  </>
);

/** DESPACHO de noche, con lluvia (o `dia`: sol de mañana por la ventana, W01-03). Mesa a y=0,79 (x ±1, z ±0,5); quien atiende, en z=−0,62. `k`: luz (1 normal, 0,25 parpadeo). `quien`: textura del personaje. */
export const Despacho: React.FC<{ t: number; tex: Base; k?: number; quien?: THREE.Texture; dia?: boolean; children?: React.ReactNode }> = ({ t, tex, k = 1, quien, dia, children }) => (
  <group>
    <hemisphereLight args={dia ? ["#E2ECFF", "#7A5A3A", 1.6] : ["#6D86C9", "#3A2412", 0.55]} />
    {dia ? (
      <spotLight position={[-2.3, 2.3, 0.15]} target-position={[0.15, 0.78, 0.05]} angle={0.8} penumbra={0.7} intensity={16} color="#FFE1AE" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.01} shadow-radius={4} />
    ) : (
      <spotLight position={[-0.55, 2.0, 0.75]} target-position={[0.05, 0.78, 0.1]} angle={0.85} penumbra={0.9} intensity={6.2 * k} color="#FFC98A" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.01} shadow-radius={5} />
    )}
    <pointLight position={[-0.62, 1.03, -0.02]} intensity={(dia ? 0.25 : 0.9) * k} color="#FFBE73" distance={4} />
    <pointLight position={[0.9, 1.9, -1.4]} intensity={(dia ? 2.2 : 3.2) * k} color={dia ? "#FFD9A8" : "#FFB163"} distance={5} />
    <pointLight position={[-2.0, 1.8, 0.2]} intensity={dia ? 3.4 : 2.6} color={dia ? "#FFF1D6" : "#6FA0FF"} distance={5} />
    {dia ? <Haz p={[-1.3, 0.006, -0.3]} r={[-Math.PI / 2, 0, -0.25]} an={2.2} al={1.2} op={0.45} /> : null}
    {dia ? <Haz p={[-0.35, 0.7955, 0.02]} r={[-Math.PI / 2, 0, -0.3]} an={1.5} al={0.85} op={0.3} /> : null}
    {dia ? <Haz p={[-0.9, 1.75, -2.43]} r={[0, 0, -0.5]} an={1.8} al={1.1} op={0.35} /> : null}
    {dia ? <Polvo t={t} caja={[-1.6, 0.9, 0.85, 2.1, -0.7, 0.9]} /> : null}
    {/* sala */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[7, 7]} /><M map={tex.suelo} ru={0.5} c="#B98E6B" /></mesh>
    <mesh position={[0, 1.6, -2.45]} receiveShadow><planeGeometry args={[7, 3.4]} /><M map={tex.pOf} ru={0.9} /></mesh>
    <mesh position={[-2.5, 1.6, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow><planeGeometry args={[7, 3.4]} /><M map={tex.pOf} ru={0.9} /></mesh>
    <mesh position={[2.5, 1.6, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow><planeGeometry args={[7, 3.4]} /><M map={tex.pOf} ru={0.9} /></mesh>
    <Libreria p={[0, 0, -2.2]} an={3.4} />
    <Ventana p={[-2.46, 1.6, -0.5]} r={[0, Math.PI / 2, 0]} an={1.3} al={1.7} tex={tex} t={t} dia={dia} />
    {/* archivadores */}
    {[0, 1, 2, 3].map((c) => [0, 1, 2, 3, 4].map((f) => (
      <group key={`${c}${f}`} position={[2.3, 0.28 + f * 0.42, -1.9 + c * 0.52]}>
        <Caja p={[0, 0, 0]} s={[0.36, 0.39, 0.49]} c="#5A3A22" />
        <Caja p={[-0.185, 0.05, 0]} s={[0.01, 0.09, 0.2]} b={0.002} c="#EADFC4" />
        <Bola p={[-0.2, -0.08, 0]} a={0.018} c="#C99B3B" me={0.9} ru={0.3} />
      </group>
    )))}
    {/* mesa */}
    <mesh position={[0, 0.765, 0]} castShadow receiveShadow><boxGeometry args={[2.1, 0.05, 1.05]} /><M map={tex.mesa} c="#C98F63" ru={0.32} /></mesh>
    <Caja p={[0, 0.735, 0]} s={[2.14, 0.03, 1.09]} c="#3A2012" ru={0.4} />
    <Caja p={[0, 0.36, -0.1]} s={[1.9, 0.72, 0.75]} c="#4A2A17" ru={0.5} />
    <Caja p={[0, 0.7915, 0.2]} s={[0.78, 0.004, 0.6]} b={0.0015} c="#1F4B3A" ru={0.8} />
    <Lampara p={[-0.68, 0.79, -0.14]} k={dia ? 0.35 * k : k} />
    {/* tintero, sello y timbre */}
    <Cil p={[0.36, 0.815, -0.18]} a={0.032} b={0.038} h={0.05} c="#10131C" ru={0.1} me={0.3} />
    <Cil p={[0.2, 0.812, -0.25]} a={0.025} h={0.04} c="#3A2012" />
    <Bola p={[0.2, 0.862, -0.25]} a={0.024} c="#7A2E2A" ru={0.35} />
    <Bola p={[0.5, 0.798, -0.28]} a={0.05} e={[1, 0.7, 1]} c="#C99B3B" me={0.95} ru={0.2} />
    {/* sillón y notario */}
    <Caja p={[0, 1.2, -1.02]} s={[0.9, 1.25, 0.14]} b={0.07} c="#5B1F22" ru={0.45} />
    {[-0.3, 0, 0.3].map((x) => [0.95, 1.2, 1.45, 1.68].map((y) => <Bola key={`${x}${y}`} p={[x, y, -0.945]} a={0.012} c="#C99B3B" me={0.9} ru={0.3} />))}
    {quien ? <Lamina p={[0, 1.243 + Math.sin(t * 1.9) * 0.004, -0.62]} r={[-0.03, 0, Math.sin(t * 0.8) * 0.006]} an={0.76} al={1.14} map={quien} luz={0.42 + 0.54 * k} recorte /> : null}
    {children}
  </group>
);

export const PUERTA_Z = -3;
/** El rellano que se ve al abrir: pared cálida, aplique, felpudo y la puerta de enfrente. */
const Rellano: React.FC = () => (
  <group position={[0.2, 0, PUERTA_Z]}>
    <pointLight position={[0.35, 1.95, -0.7]} intensity={2.4} color="#FFC58A" distance={4} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, -1]} receiveShadow><planeGeometry args={[2.6, 2]} /><M c="#8C7B6A" ru={0.6} /></mesh>
    <mesh position={[0, 1.4, -1.9]} receiveShadow><planeGeometry args={[2.6, 2.8]} /><M c="#C98F63" ru={0.95} /></mesh>
    {[-1.3, 1.3].map((x) => <mesh key={x} position={[x, 1.4, -1]} rotation={[0, x < 0 ? Math.PI / 2 : -Math.PI / 2, 0]}><planeGeometry args={[2, 2.8]} /><M c="#B97F55" ru={0.95} /></mesh>)}
    <mesh position={[0, 2.75, -1]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[2.6, 2]} /><M c="#E7DCC6" ru={0.95} /></mesh>
    <Caja p={[-0.55, 1.02, -1.87]} s={[0.8, 2.0, 0.05]} c="#6B3F2A" ru={0.5} />
    <Bola p={[-0.24, 1.0, -1.82]} a={0.03} c="#C99B3B" me={0.95} ru={0.2} />
    <Cil p={[0.5, 1.8, -1.84]} a={0.07} b={0.05} h={0.16} c="#FFF1CF" em="#FFD48A" ei={2.4} sombra={false} />
    <Halo p={[0.5, 1.8, -1.75]} a={0.9} op={0.45} />
    <Caja p={[0, 0.012, -0.42]} s={[0.75, 0.02, 0.42]} b={0.006} c="#7A5A3A" ru={1} />
  </group>
);
/**
 * CASA de noche: mesa a y=0,763, puerta en z=−3 (x=0,2), aparador con cajón en [1.55, 0, −2.62].
 * `cajon`: metros que está abierto (0 a 0,3) y `enCajon`, lo que hay dentro · `pies`: dónde está quien espera tras la puerta (null = nadie; 0 = delante)
 * · `picaporte`: giro en radianes · `puerta`: 0 cerrada, 1 abierta hacia dentro (quien entra, de pie en [0.2, 0, −3.35]) · `movil`: si alumbra una pantalla en la mesa.
 * · `luces`: 1 normal, 0 = sala a oscuras (la lámpara de la mesa sigue) · `pasillo`: 0 a 1, la luz del pasillo (hueco en la pared derecha, x=2,6, z=0,9; quien sale, de pie en [2.85, 0, 0.9]).
 */
export const PASILLO: [number, number, number] = [2.6, 0, 0.9];
export const Casa: React.FC<{ t: number; tex: Base; cajon?: number; enCajon?: React.ReactNode; pies?: number | null; picaporte?: number; puerta?: number; movil?: boolean; luces?: number; pasillo?: number; dia?: boolean; children?: React.ReactNode }> = ({ t, tex, cajon = 0, enCajon, pies = null, picaporte = 0, puerta = 0, movil, luces = 1, pasillo = 0, dia, children }) => {
  const rendija = usarLienzo(416, 256, (x) => {
    const X = (m: number) => (m / 1.3 + 0.5) * 416;
    x.globalCompositeOperation = "source-over";
    x.fillStyle = "#000";
    x.fillRect(0, 0, 416, 256);
    x.filter = "blur(7px)";
    const g = x.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, "rgba(255,194,107,.95)");
    g.addColorStop(0.25, "rgba(255,180,90,.4)");
    g.addColorStop(1, "rgba(255,170,80,0)");
    x.fillStyle = g;
    x.beginPath();
    x.moveTo(X(-0.45), -20);
    x.lineTo(X(0.45), -20);
    x.lineTo(X(0.6), 256);
    x.lineTo(X(-0.6), 256);
    x.fill();
    x.fillStyle = "rgba(0,0,0,.93)";
    if (pies !== null) for (const d of [-0.1, 0.1]) {
      x.beginPath();
      x.moveTo(X(pies + d - 0.045), -20);
      x.lineTo(X(pies + d + 0.045), -20);
      x.lineTo(X((pies + d) * 1.3 + 0.07), 256);
      x.lineTo(X((pies + d) * 1.3 - 0.07), 256);
      x.fill();
    }
    x.filter = "none";
  }, [pies]);
  const franja = usarLienzo(256, 160, (x) => {
    x.clearRect(0, 0, 256, 160);
    x.filter = "blur(6px)";
    const g = x.createLinearGradient(256, 0, 0, 0);
    g.addColorStop(0, "rgba(255,190,110,.9)");
    g.addColorStop(1, "rgba(255,170,90,0)");
    x.fillStyle = g;
    x.beginPath();
    x.moveTo(256, 18);
    x.lineTo(256, 142);
    x.lineTo(0, 160);
    x.lineTo(0, 0);
    x.fill();
    x.filter = "none";
  }, []);
  return (
    <group>
      <hemisphereLight args={dia ? ["#E2ECFF", "#7A5A3A", 1.55] : ["#8FA6DE", "#4A3522", 0.85 * (0.12 + 0.88 * luces)]} />
      {dia ? (
        <spotLight position={[-2.35, 2.25, -0.7]} target-position={[0.1, 0.74, 0.0]} angle={0.85} penumbra={0.7} intensity={18} color="#FFE1AE" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.012} shadow-radius={4} />
      ) : (
        <spotLight position={[0, 2.35, 0]} target-position={[0, 0, -0.1]} angle={0.95} penumbra={0.85} intensity={13} color="#FFCB8E" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.012} shadow-radius={5} />
      )}
      <pointLight position={[1.4, 1.7, -0.6]} intensity={(dia ? 2.4 : 1.9) * luces} color={dia ? "#FFE6C4" : "#FFC07A"} distance={4} />
      <pointLight position={[-2.1, 1.7, -0.9]} intensity={(dia ? 3.6 : 2.3) * (0.3 + 0.7 * luces)} color={dia ? "#FFF1D6" : "#6FA0FF"} distance={5} />
      {dia ? <Haz p={[-1.45, 0.006, -0.9]} r={[-Math.PI / 2, 0, -0.2]} an={2.3} al={1.3} op={0.4} /> : null}
      {dia ? <Haz p={[-0.2, 0.7655, -0.1]} r={[-Math.PI / 2, 0, -0.25]} an={1.3} al={0.7} op={0.28} /> : null}
      {dia ? <Polvo t={t} caja={[-1.7, 0.8, 0.85, 2.1, -1.3, 0.6]} /> : null}
      {movil ? <pointLight position={[0.0, 0.95, 0.1]} intensity={0.35} color="#7FB2FF" distance={1.4} /> : null}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -0.5]} receiveShadow><planeGeometry args={[7, 8]} /><M map={tex.sueloCasa} c="#D9AE86" ru={0.45} /></mesh>
      {/* pared del fondo, con hueco para la puerta */}
      {[[-1.515, 2.37], [1.715, 1.97]].map(([x, w]) => <mesh key={x} position={[x, 1.5, PUERTA_Z]} receiveShadow><planeGeometry args={[w, 3]} /><M map={tex.pCa} ru={0.95} /></mesh>)}
      <mesh position={[0.2, 2.58, PUERTA_Z]} receiveShadow><planeGeometry args={[1.4, 0.84]} /><M map={tex.pCa} ru={0.95} /></mesh>
      <mesh position={[-2.6, 1.5, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow><planeGeometry args={[8, 3]} /><M map={tex.pCa} ru={0.95} /></mesh>
      {/* pared derecha, con el hueco del pasillo */}
      {([[-1.775, 4.45, 1.5, 3], [2.675, 2.65, 1.5, 3], [0.9, 0.9, 2.55, 0.9]] as const).map(([z, w, y, h]) => <mesh key={z} position={[2.6, y, z]} rotation={[0, -Math.PI / 2, 0]} receiveShadow><planeGeometry args={[w, h]} /><M map={tex.pCa} ru={0.95} /></mesh>)}
      {[0.43, 1.37].map((z) => <Caja key={z} p={[2.58, 1.06, z]} s={[0.1, 2.12, 0.06]} c="#E7DCC6" />)}
      <Caja p={[2.58, 2.13, 0.9]} s={[0.1, 0.07, 1.0]} c="#E7DCC6" />
      <group position={[2.6, 0, 0.9]}>
        <pointLight position={[0.9, 2.3, 0]} intensity={5 * pasillo} color="#FFC27A" distance={5} decay={1.6} />
        <pointLight position={[-0.5, 1.4, 0]} intensity={1.6 * pasillo} color="#FFB36B" distance={3} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.8, 0.002, 0]}><planeGeometry args={[1.6, 0.9]} /><M c="#8C6A4E" ru={0.6} /></mesh>
        {[-0.45, 0.45].map((z) => <mesh key={z} position={[0.8, 1.4, z]} rotation={[0, z < 0 ? 0 : Math.PI, 0]}><planeGeometry args={[1.6, 2.8]} /><M c="#D9B48A" ru={0.95} /></mesh>)}
        <mesh position={[1.6, 1.4, 0]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[0.9, 2.8]} /><M c="#C9A07A" ru={0.95} /></mesh>
        <mesh position={[0.8, 2.6, 0]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[1.6, 0.9]} /><M c="#E7DCC6" ru={0.95} /></mesh>
        <Bola p={[0.9, 2.52, 0]} a={0.06} c="#FFF3D6" em="#FFD48A" ei={0.2 + 3 * pasillo} />
        {pasillo > 0.01 ? <Halo p={[0.9, 2.45, 0]} a={0.8} op={0.5 * pasillo} /> : null}
        {/* la franja de luz que entra en la cocina */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.75, 0.005, 0]}>
          <planeGeometry args={[1.5, 0.95]} />
          <meshBasicMaterial map={franja} transparent opacity={pasillo} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
        </mesh>
      </group>
      <Caja p={[-1.55, 0.07, PUERTA_Z + 0.02]} s={[2.3, 0.14, 0.03]} c="#E7DCC6" />
      <Caja p={[1.75, 0.07, PUERTA_Z + 0.02]} s={[2.0, 0.14, 0.03]} c="#E7DCC6" />
      {/* puerta (gira sobre el lado izquierdo) y rellano */}
      {puerta > 0.01 ? <Rellano /> : <mesh position={[0.2, 0.05, PUERTA_Z - 0.16]}><planeGeometry args={[1.0, 0.16]} /><meshBasicMaterial color={new THREE.Color("#FFD58A").multiplyScalar(1.6)} toneMapped={false} /></mesh>}
      {pies !== null && puerta < 0.02 ? [-0.1, 0.1].map((dx) => <Caja key={dx} p={[0.2 + pies + dx, 0.05, PUERTA_Z - 0.1]} s={[0.1, 0.14, 0.05]} b={0.02} c="#000000" sombra={false} />) : null}
      {[-0.31, 0.71].map((x) => <Caja key={x} p={[x, 1.08, PUERTA_Z + 0.02]} s={[0.09, 2.18, 0.1]} c="#E7DCC6" />)}
      <Caja p={[0.2, 2.17, PUERTA_Z + 0.02]} s={[1.11, 0.09, 0.1]} c="#E7DCC6" />
      <group position={[-0.28, 0, PUERTA_Z]} rotation={[0, -1.75 * puerta, 0]}>
        <group position={[0.28, 0, -PUERTA_Z]}>
          <Caja p={[0.2, 1.085, PUERTA_Z]} s={[0.96, 2.09, 0.05]} b={0.004} c="#4F8C98" ru={0.45} />
          {[[1.62, 0.62], [0.62, 0.72]].map(([y, h]) => <Caja key={y} p={[0.2, y, PUERTA_Z + 0.025]} s={[0.66, h, 0.02]} b={0.008} c="#3B7480" ru={0.45} />)}
          <Cil p={[0.56, 1.03, PUERTA_Z + 0.05]} a={0.026} h={0.03} r={[Math.PI / 2, 0, 0]} c="#C99B3B" me={0.95} ru={0.2} />
          <group position={[0.56, 1.03, PUERTA_Z + 0.085]} rotation={[0, 0, picaporte]}>
            <Cap p={[-0.05, 0, 0]} a={0.011} l={0.1} r={[0, 0, Math.PI / 2]} c="#C99B3B" me={0.95} ru={0.2} />
          </group>
          <Cil p={[0.2, 1.5, PUERTA_Z + 0.032]} a={0.014} h={0.02} r={[Math.PI / 2, 0, 0]} c="#C99B3B" me={0.95} ru={0.2} />
        </group>
      </group>
      {/* luz del rellano en el suelo, cortada por los pies */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.2, 0.004, PUERTA_Z + 0.43]}>
        <planeGeometry args={[1.3, 0.8]} />
        <meshBasicMaterial map={rendija} transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>
      {/* muebles */}
      <Ventana p={[-2.56, 1.6, -1]} r={[0, Math.PI / 2, 0]} an={1.4} al={1.5} tex={tex} t={t} marco="#E7DCC6" dia={dia} />
      <mesh position={[0, 0.74, 0]} castShadow receiveShadow><boxGeometry args={[1.5, 0.045, 0.85]} /><M map={tex.mesaCasa} c="#F0C194" ru={0.55} /></mesh>
      {[[-0.67, -0.35], [0.67, -0.35], [-0.67, 0.35], [0.67, 0.35]].map(([x, z]) => <Cil key={`${x}${z}`} p={[x, 0.36, z]} a={0.03} b={0.02} h={0.72} c="#A9713F" />)}
      {/* lámpara de techo */}
      <Cil p={[0, 2.55, -0.05]} a={0.006} h={0.9} c="#222222" sombra={false} />
      <mesh position={[0, 2.05, -0.05]}><coneGeometry args={[0.22, 0.2, 32, 1, true]} /><meshStandardMaterial color="#C24A2E" emissive="#C24A2E" emissiveIntensity={0.25} side={THREE.DoubleSide} roughness={0.5} /></mesh>
      <Bola p={[0, 1.98, -0.05]} a={0.045} c="#FFF3D6" em="#FFD48A" ei={dia ? 0.3 : 3} />
      {dia ? null : <Halo p={[0, 1.97, 0]} a={0.9} op={0.4} />}
      {/* silla enfrente, taza, frutero */}
      <group position={[-1.0, 0, -0.05]} rotation={[0, Math.PI / 2 + 0.2, 0]}>
        <Caja p={[0, 0.45, 0]} s={[0.42, 0.045, 0.42]} c="#A9713F" />
        <Caja p={[0, 0.83, -0.2]} s={[0.42, 0.34, 0.035]} b={0.015} c="#A9713F" />
        {[-0.17, 0.17].map((x) => <Cil key={x} p={[x, 0.45, -0.2]} a={0.016} h={0.9} c="#8A5A30" />)}
        {[-0.17, 0.17].map((x) => <Cil key={x} p={[x, 0.22, 0.17]} a={0.016} h={0.44} c="#8A5A30" />)}
      </group>
      <Cil p={[0.44, 0.81, -0.06]} a={0.042} b={0.036} h={0.095} c="#E7E2D6" ru={0.25} />
      <mesh position={[0.487, 0.81, -0.06]} castShadow><torusGeometry args={[0.024, 0.007, 10, 24]} /><M c="#E7E2D6" ru={0.25} /></mesh>
      <Cil p={[0.44, 0.855, -0.06]} a={0.037} h={0.004} c="#3B1F10" ru={0.1} sombra={false} />
      <Cil p={[-0.48, 0.795, -0.2]} a={0.13} b={0.07} h={0.065} c="#2F5560" ru={0.3} />
      {[[-0.52, -0.2, "#D9482B"], [-0.43, -0.23, "#E7A92B"], [-0.47, -0.14, "#7FA83A"]].map(([x, z, c]) => <Bola key={c as string} p={[x as number, 0.85, z as number]} a={0.045} c={c as string} ru={0.35} />)}
      {/* aparador con el cajón del sobre */}
      <group position={[1.55, 0, -2.62]}>
        <Caja p={[0.02, 0.2, 0]} s={[1.1, 0.36, 0.5]} c="#7A4A28" />
        {/* hueco del cajón */}
        <Caja p={[-0.52, 0.55, 0]} s={[0.04, 0.36, 0.5]} c="#7A4A28" />
        <Caja p={[0.56, 0.55, 0]} s={[0.04, 0.36, 0.5]} c="#7A4A28" />
        <Caja p={[0.02, 0.55, -0.23]} s={[1.1, 0.36, 0.03]} c="#5A341B" />
        <Caja p={[0.02, 0.745, 0]} s={[1.14, 0.035, 0.54]} c="#8A5A30" ru={0.35} />
        <group position={[0.02, 0, cajon]}>
          <Caja p={[0, 0.42, 0]} s={[0.98, 0.02, 0.42]} c="#B98A5C" />
          {[-0.49, 0.49].map((x) => <Caja key={x} p={[x, 0.52, 0]} s={[0.02, 0.2, 0.42]} c="#B98A5C" />)}
          <Caja p={[0, 0.555, 0.235]} s={[1.02, 0.32, 0.03]} b={0.01} c="#9A6436" ru={0.4} />
          {[-0.25, 0.25].map((x) => <Bola key={x} p={[x, 0.56, 0.265]} a={0.022} c="#C99B3B" me={0.95} ru={0.2} />)}
          {enCajon}
        </group>
        <Cil p={[-0.34, 0.87, 0]} a={0.06} b={0.05} h={0.2} c="#C24A2E" ru={0.4} />
        {Array.from({ length: 9 }, (_, i) => <Cap key={i} p={[-0.34 + Math.sin(i * 0.7) * 0.07, 1.09 + azar(i) * 0.06, Math.cos(i * 0.7) * 0.07]} a={0.02} l={0.2} r={[Math.cos(i * 0.7) * 0.5, 0, -Math.sin(i * 0.7) * 0.5]} c={i % 2 ? "#4F7A3F" : "#3B6633"} />)}
        <group position={[0.24, 0.87, -0.02]} rotation={[-0.12, -0.2, 0]}>
          <Caja p={[0, 0, 0]} s={[0.24, 0.19, 0.02]} c="#E7DCC6" />
          <Caja p={[0, 0, 0.008]} s={[0.2, 0.15, 0.01]} b={0.001} c="#D98F6B" />
          <Bola p={[-0.035, 0.01, 0.014]} a={0.026} e={[1, 1, 0.15]} c="#8A4A2B" /><Bola p={[0.035, 0.015, 0.014]} a={0.026} e={[1, 1, 0.15]} c="#3B2416" />
          <Bola p={[-0.035, -0.05, 0.014]} a={0.036} e={[1, 0.8, 0.15]} c="#E7DCC6" /><Bola p={[0.035, -0.05, 0.014]} a={0.036} e={[1, 0.8, 0.15]} c="#3F6EA8" />
        </group>
      </group>
      {/* perchero y cuadros */}
      <Cil p={[-0.85, 0.85, -2.7]} a={0.018} h={1.7} c="#3A2415" />
      <Cap p={[-0.85, 1.25, -2.64]} a={0.13} l={0.5} c="#7A2E2A" ru={0.95} />
      <Bola p={[-0.85, 1.72, -2.7]} a={0.04} c="#3A2415" />
      {[[-1.55, 1.75, 0.42, 0.55, "#C24A2E"], [-2.1, 1.6, 0.32, 0.4, "#E7A92B"]].map(([x, y, w, h, c]) => (
        <group key={x as number} position={[x as number, y as number, PUERTA_Z + 0.02]}>
          <Caja p={[0, 0, 0]} s={[w as number, h as number, 0.03]} c="#E7DCC6" />
          <Caja p={[0, -0.03, 0.012]} s={[(w as number) * 0.8, (h as number) * 0.8, 0.015]} b={0.002} c="#23364A" />
          <Bola p={[0.03, 0.04, 0.02]} a={0.07} e={[1, 1, 0.1]} c={c as string} />
        </group>
      ))}
      <Caja p={[0.2, 0.008, -1.9]} s={[1.3, 0.012, 0.75]} b={0.005} c="#8F3B2A" ru={1} />
      {children}
    </group>
  );
};
