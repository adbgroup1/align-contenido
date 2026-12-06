// Ejemplo del estilo `3d` (KIT.md, «3D low-poly»): tres pilas de monedas que crecen a distinto ritmo.
// Es una prueba del kit: no se publica.
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { fontFamily } from "../brand";
import { Bloque, Escena3D, PALETA_3D, PilaMonedas, Suelo } from "../estilos";

export const EJ3d: React.FC = () => {
  const frame = useCurrentFrame();
  const t = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <Escena3D giro={30} distancia={17} altura={7}>
        <Suelo />
        <PilaMonedas cuantas={6} x={-1.7} desde={10} />
        <PilaMonedas cuantas={12} x={0} desde={40} />
        <PilaMonedas cuantas={28} x={1.7} desde={70} cadencia={2} color={PALETA_3D.verde} />
        <Bloque pos={[0, 0.25, 2.2]} tam={[5, 0.5, 0.6]} color={PALETA_3D.madera} desde={0} />
      </Escena3D>
      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 300, fontFamily }}>
        <div style={{ fontSize: 86, fontWeight: 900, color: "#0F172A", opacity: t(0, 12), textAlign: "center" }}>
          Mismo ahorro,
          <br />
          <span style={{ background: "#F2B705", padding: "0 18px" }}>distinto tiempo</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
