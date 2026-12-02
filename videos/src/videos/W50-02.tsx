import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { DefEscena, Escena, EscenaVoz, Montaje, PropsVoz, useSpring } from "../kit";
import {
  Aviso,
  BarraPixel,
  CajaDialogo,
  CALAVERA,
  clamp,
  DISQUETE,
  ESTRELLA,
  FondoRPG,
  FR,
  MASCOTA,
  Mosaico,
  NumeroFlotante,
  paletaDisquete,
  paletaMascota,
  pesos,
  POCION,
  RPG,
  Sfx8,
  Sprite,
  useSeg,
} from "../estilos";

// W50-02 · «Misma lana, distinta comisión: el veneno lento» · Reel · estilo rpg (nuevo, src/estilos/rpg.tsx).
// ESCALAR comparación de dos personajes con cifra años después (Ana y Pablo) en pesos + CTA guardar («4 fugas») + H27.
// CIERRE guardar («guarda la partida»). Karla (morada, comisión 0.5 %) no habla: al final se toma un cafecito.
// Cuentas (ejemplo hipotético, 7 % anual bruto): 50,000 × 1.065^n (Karla) y 50,000 × 1.05^n (Pepe).
//   n=5: 68,504 / 63,814 · n=10: 93,857 / 81,445 · n=15: 128,592 / 103,946 · n=20: 176,182 / 132,665 → −43,517.

export const EXTRA_W5002: Record<string, number> = { hook: 0.3, trago: 0.4, niveles: 1.9, wow: 0.9, sintio: 0.2, cierre: 1.6 };

const SUELO = 1080;
const PX = 18; // mascotas de 12×12 → 216 px
const KX = 280;
const PEX = 800;
const MAX = 180000;
const AÑO = (n: number, r: number) => Math.round(50000 * (1 + r) ** n);

type EstadoPepe = { cara?: keyof typeof MASCOTA; envenenado?: number; verde?: boolean };

const Mascota: React.FC<{ cx: number; cuerpo: string; cara?: keyof typeof MASCOTA; semilla?: number; salto?: number; lazo?: boolean }> = ({ cx, cuerpo, cara = "normal", semilla = 0, salto, lazo }) => {
  const t = useSeg();
  const bote = Math.abs(Math.sin(t * 3 + semilla)) * 10;
  const brinco = salto !== undefined && t > salto && t < salto + 0.5 ? Math.sin(((t - salto) / 0.5) * Math.PI) * 60 : 0;
  const y = SUELO - 12 * PX - bote - brinco;
  return (
    <>
      <div style={{ position: "absolute", left: cx - 90, top: SUELO - 10, width: 180, height: 20, borderRadius: "50%", background: "rgba(0,0,0,0.35)" }} />
      <Sprite m={MASCOTA[cara]} paleta={paletaMascota(cuerpo)} x={cx - 6 * PX} y={y} px={PX} />
      {lazo ? <Sprite m={["L...L", "LLKLL", "L...L"]} paleta={{ L: RPG.oro, K: RPG.noche }} x={cx + 30} y={y - 30} px={14} /> : null}
    </>
  );
};

/** Panel de jugador: nombre, lana, barra y etiqueta de comisión. */
const Panel: React.FC<{ x: number; nombre: string; color: string; lana: number; entra?: number; comision?: { texto: string; en: number; color: string }; parpadea?: boolean }> = ({
  x,
  nombre,
  color,
  lana,
  entra = 0,
  comision,
  parpadea,
}) => {
  const t = useSeg();
  const s = useSpring(entra, 12, 0.6);
  return (
    <div style={{ position: "absolute", left: x, top: 470, width: 350, opacity: s, translate: `0px ${(1 - s) * -40}px` }}>
      <div style={{ fontFamily: FR.pixel, fontSize: 28, color }}>{nombre}</div>
      <div style={{ fontFamily: FR.pixel, fontSize: 40, color: RPG.oro, marginTop: 14, textShadow: `4px 4px 0 ${RPG.noche}` }}>{pesos(lana)}</div>
      <div style={{ position: "relative", height: 56, marginTop: 10 }}>
        <BarraPixel x={0} y={0} w={330} valor={Math.min(1, lana / MAX)} color={color} parpadea={parpadea} />
      </div>
      {comision && t >= comision.en ? (
        <div style={{ display: "inline-block", marginTop: 6, background: RPG.noche, border: `4px solid ${comision.color}`, padding: "2px 10px", fontFamily: FR.vt, fontSize: 36, color: comision.color }}>{comision.texto}</div>
      ) : null}
    </div>
  );
};

const Calavera: React.FC<{ en: number; cx: number }> = ({ en, cx }) => {
  const t = useSeg();
  const s = useSpring(en, 9, 0.5);
  if (t < en) return null;
  return (
    <div style={{ position: "absolute", left: cx - 72, top: SUELO - 12 * PX - 150 + Math.sin(t * 4) * 6, scale: String(s) }}>
      <Sprite m={CALAVERA} paleta={{ G: RPG.veneno, K: RPG.noche }} x={20} y={0} px={13} />
      <div style={{ position: "absolute", left: -40, top: 96, width: 230, textAlign: "center", fontFamily: FR.pixel, fontSize: 18, color: RPG.veneno, textShadow: `3px 3px 0 ${RPG.noche}` }}>ENVENENADO</div>
    </div>
  );
};

/** Burbujas de veneno que suben de Pepe. */
const Burbujas: React.FC<{ desde: number }> = ({ desde }) => {
  const t = useSeg();
  if (t < desde) return null;
  return (
    <>
      {[0, 1, 2, 3].map((k) => {
        const p = (t * 0.8 + k * 0.25) % 1;
        return <div key={k} style={{ position: "absolute", left: PEX - 70 + k * 40, top: SUELO - 100 - p * 260, width: 14, height: 14, background: RPG.veneno, opacity: 1 - p }} />;
      })}
    </>
  );
};

const Nota: React.FC = () => (
  <div style={{ position: "absolute", left: 90, right: 120, top: SUELO + 46, textAlign: "center", fontFamily: FR.vt, fontSize: 30, lineHeight: 1.0, color: RPG.texto, opacity: 0.85 }}>
    *Ejemplo hipotético (7 % anual antes de comisión). Los rendimientos reales suben y bajan. Invertir tiene riesgo.
  </div>
);

const Hud: React.FC<{ nivel: number }> = ({ nivel }) => (
  <div style={{ position: "absolute", left: 90, right: 120, top: 246, display: "flex", justifyContent: "space-between", fontFamily: FR.pixel, fontSize: 28, color: RPG.texto }}>
    <span>NIVEL {nivel}</span>
    <span style={{ color: RPG.oro }}>P1 vs P2</span>
  </div>
);

const Mundo: React.FC<{ nivel: number; karla: number; pepe: number; estado?: EstadoPepe; comisiones?: number; pepeParpadea?: boolean; nota?: boolean; entra?: [number, number]; karlaCafe?: boolean }> = ({
  nivel,
  karla,
  pepe,
  estado = {},
  comisiones,
  pepeParpadea,
  nota = false,
  entra = [-1, -1],
  karlaCafe = false,
}) => {
  const verde = estado.verde ?? estado.envenenado !== undefined;
  return (
    <>
      <FondoRPG sueloY={SUELO} />
      <Hud nivel={nivel} />
      <Panel x={100} nombre="P1 KARLA" color={RPG.morado} lana={karla} entra={entra[0]} comision={comisiones !== undefined ? { texto: "COMISIÓN -0.5 %", en: comisiones, color: RPG.texto } : undefined} />
      <Panel x={610} nombre="P2 PEPE" color={verde ? RPG.veneno : RPG.naranja} lana={pepe} entra={entra[1]} parpadea={pepeParpadea} comision={estado.envenenado !== undefined ? { texto: "COMISIÓN -2 %/AÑO", en: estado.envenenado, color: RPG.veneno } : undefined} />
      <Mascota cx={KX} cuerpo={RPG.morado} lazo semilla={0} />
      {karlaCafe ? <Cafe /> : null}
      <Mascota cx={PEX} cuerpo={verde ? "#7BC86C" : RPG.naranja} cara={estado.cara} semilla={1.3} />
      {estado.envenenado !== undefined ? (
        <>
          <Calavera en={estado.envenenado} cx={PEX} />
          <Burbujas desde={estado.envenenado} />
        </>
      ) : null}
      {nota ? <Nota /> : null}
    </>
  );
};

/** El cafecito de Karla: sube a la boca y baja, con vapor. */
const Cafe: React.FC = () => {
  const t = useSeg();
  const sorbo = Math.max(0, Math.sin(t * 1.6)) ** 3;
  const x = KX + 70;
  const y = SUELO - 120 - sorbo * 60;
  return (
    <>
      <Sprite m={["WWWWW.", "WCCCWW", "WCCCW.W", "WCCCWW", ".WWW.."]} paleta={{ W: RPG.texto, C: "#6B3E24" }} x={x} y={y} px={14} />
      {[0, 1].map((k) => {
        const p = (t * 0.9 + k * 0.5) % 1;
        return <div key={k} style={{ position: "absolute", left: x + 14 + k * 28, top: y - 20 - p * 60, width: 10, height: 10, background: RPG.texto, opacity: 0.6 * (1 - p) }} />;
      })}
    </>
  );
};

const MERCADER = ["....HHHH....", "...HHHHHH...", "..HHSSSSHH..", "..HSYSSYSH..", "..HSSSSSSH..", "..HHSSSSHH..", ".HHHHHHHHHH.", "HHHHHHHHHHHH", "HHHHGGHHHHHH", "HHHHGGHHHHHH", "HHHHHHHHHHHH", ".HHHHHHHHHH.", ".HH......HH."];

/* ---------- escenas ---------- */
const Hook: React.FC<{ voz: EscenaVoz }> = ({ voz }) => {
  const t = useSeg();
  const cuenta = (desde: number) => Math.round(interpolate(t, [desde, desde + 0.9], [0, 50000], clamp) / 50) * 50;
  const sobre = Math.floor(t * 4) % 2 ? KX : PEX;
  return (
    <Escena sinEntrada>
      <Mundo nivel={0} karla={cuenta(2.3)} pepe={cuenta(2.3)} entra={[0.15, 0.6]} />
      <div style={{ position: "absolute", left: 90, right: 120, top: 320, textAlign: "center", fontFamily: FR.pixel, lineHeight: 1.35 }}>
        <div style={{ fontSize: 46, color: RPG.texto, textShadow: `5px 5px 0 ${RPG.noche}` }}>MISMA LANA.</div>
        <div style={{ fontSize: 40, color: RPG.veneno, textShadow: `5px 5px 0 ${RPG.noche}` }}>UNO ESTA ENVENENADO</div>
      </div>
      <div style={{ position: "absolute", left: sobre - 52, top: SUELO - 12 * PX - 120 }}>
        <Sprite m={CALAVERA} paleta={{ G: RPG.veneno, K: RPG.noche }} x={0} y={0} px={13} />
        <div style={{ position: "absolute", left: 120, top: -10, fontFamily: FR.pixel, fontSize: 50, color: RPG.oro }}>?</div>
      </div>
      <CajaDialogo palabras={voz.palabras} quien="★ JUEGO" />
      <Sfx8 s="menu" en={0.15} />
      <Sfx8 s="menu" en={0.6} />
      <Sfx8 s="moneda" en={3.2} />
    </Escena>
  );
};

const Pocion: React.FC<{ voz: EscenaVoz }> = ({ voz }) => {
  const t = useSeg();
  const mx = interpolate(t, [0, 0.5], [1100, 444], clamp);
  const s2 = useSpring(3.0, 10, 0.6);
  return (
    <Escena sonidoEntrada={null}>
      <Mundo nivel={0} karla={50000} pepe={50000} comisiones={3.6} />
      <Sprite m={MERCADER} paleta={{ H: "#5D275D", S: RPG.noche, Y: RPG.oro, G: RPG.oro }} x={mx} y={SUELO - 13 * 16} px={16} />
      {/* la poción en alto, con su letrero */}
      <div style={{ position: "absolute", left: mx + 40, top: SUELO - 13 * 16 - 170 + Math.sin(t * 5) * 8, opacity: t > 0.4 ? 1 : 0 }}>
        <div style={{ position: "absolute", left: -10, top: 0, width: 160, height: 160, background: `radial-gradient(circle, ${RPG.veneno}66, transparent 70%)` }} />
        <Sprite m={POCION} paleta={{ W: RPG.texto, B: RPG.noche, L: RPG.veneno }} x={20} y={20} px={14} />
      </div>
      <div style={{ position: "absolute", left: 90, right: 120, top: 296, textAlign: "center" }}>
        <div style={{ display: "inline-block", background: RPG.caja, border: `6px solid ${RPG.oro}`, padding: "8px 20px", fontFamily: FR.pixel, fontSize: 28, color: RPG.oro, lineHeight: 1.3 }}>
          ★★★★★ LA MAS POPULAR
          <div style={{ fontFamily: FR.vt, fontSize: 60, color: RPG.veneno, opacity: s2, scale: String(0.6 + 0.4 * s2) }}>{t > 3.0 ? "COMISIÓN: 2 %/AÑO" : " "}</div>
        </div>
      </div>
      <CajaDialogo palabras={voz.palabras} quien="MERCADER" color="#C084FC" />
      <Sfx8 s="menu" en={0.4} />
      <Sfx8 s="moneda" en={3.1} />
    </Escena>
  );
};

const Trago: React.FC<{ voz: EscenaVoz }> = ({ voz }) => {
  const t = useSeg();
  const k = interpolate(t, [0.2, 0.8], [0, 1], clamp);
  const px = interpolate(k, [0, 1], [484, PEX - 56]);
  const py = SUELO - 13 * 16 - 150 + (SUELO - 12 * PX - 40 - (SUELO - 13 * 16 - 150)) * k - Math.sin(k * Math.PI) * 120;
  const mx = interpolate(t, [2.2, 2.8], [444, -300], clamp);
  const flash = interpolate(t, [0.9, 1.0, 1.3], [0, 0.7, 0], clamp);
  return (
    <Escena sonidoEntrada={null} sacudidas={[1.0]}>
      <Mundo nivel={0} karla={50000} pepe={50000} comisiones={0} estado={{ cara: "rie", envenenado: 1.0 }} />
      <Sprite m={MERCADER} paleta={{ H: "#5D275D", S: RPG.noche, Y: RPG.oro, G: RPG.oro }} x={mx} y={SUELO - 13 * 16} px={16} flip />
      {t < 0.9 ? <Sprite m={POCION} paleta={{ W: RPG.texto, B: RPG.noche, L: RPG.veneno }} x={px} y={py} px={14} style={{ rotate: `${k * 160}deg` }} /> : null}
      <AbsoluteFill style={{ background: RPG.veneno, opacity: flash }} />
      <NumeroFlotante texto="-2 %/ANO" en={1.1} x={PEX} y={SUELO - 12 * PX - 60} color={RPG.veneno} />
      <CajaDialogo palabras={voz.palabras} quien="PEPE" color={RPG.naranja} />
      <Sfx8 s="veneno" en={0.95} volumen={0.45} />
    </Escena>
  );
};

const NIVELES: [number, number][] = [
  [0.0, 5],
  [1.1, 10],
  [2.2, 15],
];

const Niveles: React.FC<{ voz: EscenaVoz }> = ({ voz }) => {
  const t = useSeg();
  let n = 0;
  NIVELES.forEach(([s, nv]) => {
    if (t >= s) n = nv;
  });
  const [ini] = NIVELES.filter(([s]) => t >= s).slice(-1);
  const k = ini ? interpolate(t - ini[0], [0, 0.15, 0.7, 0.95], [0, 1, 1, 0], clamp) : 0;
  return (
    <Escena sonidoEntrada={null}>
      <Mundo nivel={n} karla={AÑO(n, 0.065)} pepe={AÑO(n, 0.05)} comisiones={0} estado={{ cara: "normal", envenenado: -5 }} pepeParpadea={k > 0.2} nota />
      <AbsoluteFill style={{ background: `rgba(26,28,44,${0.55 * k})` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: FR.pixel, fontSize: 84, color: RPG.oro, opacity: k, scale: String(0.8 + 0.2 * k), textShadow: `6px 6px 0 ${RPG.noche}` }}>
        NIVEL {n}
        <div style={{ fontFamily: FR.vt, fontSize: 56, color: RPG.texto, marginTop: 14 }}>AÑO {n}</div>
      </div>
      {NIVELES.map(([s]) => (
        <React.Fragment key={s}>
          <NumeroFlotante texto="-2 %" en={s + 0.3} x={PEX} y={SUELO - 12 * PX - 30} color={RPG.vida} size={48} />
          <Sfx8 s="nivel" en={s} volumen={0.3} />
          <Sfx8 s="golpe" en={s + 0.3} volumen={0.45} />
        </React.Fragment>
      ))}
      <Mosaico en={0} />
      <CajaDialogo palabras={voz.palabras} quien="★ JUEGO" />
    </Escena>
  );
};

const Wow: React.FC<{ voz: EscenaVoz }> = ({ voz }) => {
  const t = useSeg();
  const karla = Math.round(interpolate(t, [1.9, 3.1], [AÑO(15, 0.065), 176182], clamp));
  const pepe = Math.round(interpolate(t, [4.4, 5.5], [AÑO(15, 0.05), 132665], clamp));
  const d = useSpring(5.7, 9, 0.5);
  const banner = interpolate(t, [0, 0.15, 0.9, 1.1], [0, 1, 1, 0], clamp);
  return (
    <Escena sonidoEntrada={null} sacudidas={[5.7]}>
      <Mundo nivel={20} karla={karla} pepe={pepe} comisiones={0} estado={{ cara: t > 5.5 ? "triste" : "normal", envenenado: -5 }} nota />
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: FR.pixel, fontSize: 84, color: RPG.oro, opacity: banner, textShadow: `6px 6px 0 ${RPG.noche}` }}>NIVEL 20</div>
      {t > 5.7 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center", scale: String(d) }}>
          <div style={{ display: "inline-block", background: RPG.noche, border: `8px solid ${RPG.vida}`, padding: "18px 26px", fontFamily: FR.pixel, fontSize: 64, color: RPG.vida, textShadow: `4px 4px 0 #000` }}>-$43,517</div>
          <div style={{ fontFamily: FR.vt, fontSize: 48, color: RPG.texto, marginTop: 10 }}>MISMO DINERO · 20 AÑOS</div>
        </div>
      ) : null}
      <CajaDialogo palabras={voz.palabras} quien="★ JUEGO" />
      <Sfx8 s="nivel" en={0.05} volumen={0.35} />
      <Sfx8 s="moneda" en={3.1} />
      <Sfx8 s="golpe" en={5.7} volumen={0.5} />
    </Escena>
  );
};

const Sintio: React.FC<{ voz: EscenaVoz }> = ({ voz }) => {
  const t = useSeg();
  const s = useSpring(0.6, 10, 0.6);
  return (
    <Escena sonidoEntrada="swoosh">
      <Mundo nivel={20} karla={176182} pepe={132665} comisiones={0} estado={{ cara: "mareo", envenenado: -5 }} karlaCafe nota />
      <div style={{ position: "absolute", left: 90, right: 120, top: 360, textAlign: "center", fontFamily: FR.vt, fontSize: 120, color: RPG.veneno, scale: String(s), textShadow: `5px 5px 0 ${RPG.noche}` }}>«SÍ SE SINTIÓ»</div>
      {/* poción vacía tirada */}
      <Sprite m={POCION} paleta={{ W: RPG.texto, B: RPG.noche, L: RPG.caja }} x={PEX + 120} y={SUELO - 90} px={10} style={{ rotate: "90deg" }} />
      {/* cinco estrellitas sobre la cabeza */}
      {[0, 1, 2, 3, 4].map((i) => {
        const a = t * 3 + (i * Math.PI * 2) / 5;
        const visible = t > 3.37 + i * 0.1;
        return visible ? <Sprite key={i} m={ESTRELLA} paleta={{ Y: RPG.oro }} x={PEX - 30 + Math.cos(a) * 110} y={SUELO - 12 * PX - 60 + Math.sin(a) * 26} px={12} /> : null;
      })}
      <CajaDialogo palabras={voz.palabras} quien="PEPE" color={RPG.veneno} />
      <Sfx8 s="gameover" en={0.3} volumen={0.25} />
      <Sfx8 s="moneda" en={3.4} volumen={0.25} />
    </Escena>
  );
};

const Cierre: React.FC<{ voz: EscenaVoz }> = ({ voz }) => {
  const t = useSeg();
  const s = useSpring(2.2, 10, 0.6);
  const progreso = interpolate(t, [3.4, 5.6], [0, 1], clamp);
  const fin = voz.segundos + 0.15;
  return (
    <Escena sonidoEntrada="swoosh">
      <Mundo nivel={20} karla={176182} pepe={132665} comisiones={0} estado={{ cara: "mareo", envenenado: -5 }} karlaCafe nota />
      <AbsoluteFill style={{ background: `rgba(26,28,44,${0.6 * s})` }} />
      {t > 2.2 ? (
        <div style={{ position: "absolute", left: 90, right: 120, top: 300, textAlign: "center", scale: String(s), background: RPG.caja, border: `8px solid ${RPG.texto}`, outline: `6px solid ${RPG.noche}`, padding: "30px 0 26px" }}>
          <div style={{ display: "inline-block" }}>
            <Sprite m={DISQUETE} paleta={paletaDisquete} x={0} y={0} px={16} style={{ position: "relative" }} />
          </div>
          <div style={{ fontFamily: FR.pixel, fontSize: 40, color: RPG.oro, marginTop: 20, textShadow: `5px 5px 0 ${RPG.noche}` }}>{progreso < 1 ? "GUARDA LA PARTIDA" : "PARTIDA GUARDADA ✓"}</div>
          <div style={{ margin: "24px auto 0", width: 600, height: 40, border: `6px solid ${RPG.texto}`, background: RPG.noche, position: "relative" }}>
            <div style={{ position: "absolute", left: 4, top: 4, bottom: 4, width: 580 * progreso, background: RPG.pasto }} />
          </div>
          <div style={{ fontFamily: FR.vt, fontSize: 40, color: RPG.texto, marginTop: 14 }}>para cuando te ofrezcan un fondo</div>
        </div>
      ) : null}
      {t < fin ? <CajaDialogo palabras={voz.palabras} quien="★ JUEGO" /> : <Aviso y={1260} caja texto="Ejemplo hipotético · Contenido informativo, no es asesoramiento financiero." />}
      <Sfx8 s="menu" en={2.3} />
      <Sfx8 s="nivel" en={5.6} volumen={0.3} />
    </Escena>
  );
};

const ESCENAS: DefEscena[] = [
  { id: "hook", render: ({ voz }) => <Hook voz={voz} /> },
  { id: "pocion", render: ({ voz }) => <Pocion voz={voz} /> },
  { id: "trago", render: ({ voz }) => <Trago voz={voz} /> },
  { id: "niveles", render: ({ voz }) => <Niveles voz={voz} /> },
  { id: "wow", render: ({ voz }) => <Wow voz={voz} /> },
  { id: "sintio", render: ({ voz }) => <Sintio voz={voz} /> },
  { id: "cierre", render: ({ voz }) => <Cierre voz={voz} /> },
];

export const W5002: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? <Montaje videoId={videoId} voz={voz} escenas={ESCENAS} extra={EXTRA_W5002} pista="tech-synthpop.mp3" subtitulos="ninguno" /> : null;
