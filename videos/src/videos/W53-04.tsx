// W53-04 · «¿Cuánto vale una empresa? Ni su jefe lo sabe» (Tesla–SpaceX, 7 dic 2026) · narra Alain
// (H86 paradoja de cuenta en el segundo 0 + H65 Alain). Encargo E-24. Estilo pizarrón (variante de `libreta`).
// Una sola metáfora: la balanza que no se queda quieta. Dos puestos de feria («COCHES» y «COHETES», sin marcas ni
// logos) del mismo dueño (silueta genérica, sin rasgos). Contador 2,5 ↔ 3 = el bucle visual. La balanza se cae el
// 7 dic y el cartel de precio del puesto de coches baja ≈ −10 % aunque el puesto no cambia.
// Cifras (fuentes en la página de Notion): fusión ≈3,4 billones $ según la prensa; canje discutido ≈2,5 a ≈3;
// Tesla ≈ −10 % al cierre del 7 dic (Reuters citado). Los nombres solo en los rótulos de hechos.
import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Chispas, DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz, type Palabra } from "../kit";
import { Aviso, clamp, en, entrada, F, GIS, Pizarron, useSeg } from "../estilos";
import { Alain, type PoseAlain } from "../estilos/alain";
import { PersonaPlana } from "../estilos/documental";

export const EXTRA_W5304: Record<string, number> = { wow: 0.3, cierre: 0.8 };

const AMARILLO = "#FDE68A";
const ROJO = "#FCA5A5";
const ROJO_F = "#EF4444";
const VERDE = "#86EFAC";
const AZUL = "#93C5FD";
const CREMA = "#FFF1F2";

const limpia = (s: string) => s.replace(/[¡¿«»…!?:;.,\[\]]/g, "").toLowerCase();
const ventana = (t: number, a: number, b: number, f = 0.3) => Math.min(entrada(t, a, f), interpolate(t, [b - 0.25, b], [1, 0], clamp));

const SfxArchivo: React.FC<{ src: string; en: number; volumen?: number }> = ({ src, en: s, volumen = 0.4 }) => (
  <Sequence from={Math.max(0, Math.round(s * 30))} layout="none" durationInFrames={75}>
    <Audio src={staticFile(src)} volume={volumen} />
  </Sequence>
);

/* ---------- Texto de gis ---------- */
const Gis: React.FC<{ x: number; y: number; size?: number; color?: string; k?: number; w?: number; rot?: number; children: React.ReactNode }> = ({ x, y, size = 80, color = GIS, k = 1, w = 860, rot = -2, children }) =>
  k <= 0.01 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: size, lineHeight: 1.02, color, rotate: `${rot}deg`, opacity: Math.min(1, k), scale: String(0.7 + 0.3 * Math.min(1, k)), textShadow: "0 0 2px rgba(255,255,255,0.35)" }}>
      {children}
    </div>
  );

/* ---------- Puesto de feria de gis ---------- */
const Puesto: React.FC<{ x: number; y: number; s?: number; letrero: string; color: string; precio?: string; bajaPrecio?: number; tipo: "coche" | "cohete"; t: number }> = ({ x, y, s = 1, letrero, color, precio, bajaPrecio = 0, tipo, t }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 300, height: 300, scale: String(s), transformOrigin: "150px 300px" }}>
    <svg width={300} height={300} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {/* toldo a rayas */}
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={`M${20 + i * 43.3} 70 L${63.3 + i * 43.3} 70 L${63.3 + i * 43.3} 110 Q${41.6 + i * 43.3} 128 ${20 + i * 43.3} 110 Z`} fill={i % 2 ? "none" : color} opacity={0.75} stroke={GIS} strokeWidth={4} />
      ))}
      <path d="M20 70 L150 30 L280 70" stroke={GIS} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* postes y mostrador */}
      <path d="M30 110 L30 290 M270 110 L270 290" stroke={GIS} strokeWidth={6} strokeLinecap="round" />
      <rect x={20} y={200} width={260} height={90} rx={6} fill="rgba(255,255,255,0.06)" stroke={GIS} strokeWidth={6} />
      {/* producto */}
      {tipo === "coche" ? (
        <g transform="translate(95 150)" stroke={GIS} strokeWidth={5} fill="none" strokeLinecap="round">
          <path d="M0 40 L10 18 L35 10 L75 10 L95 28 L110 32 L110 46 L0 46 Z" />
          <circle cx={25} cy={48} r={10} fill="#1C3A2E" />
          <circle cx={85} cy={48} r={10} fill="#1C3A2E" />
        </g>
      ) : (
        <g transform={`translate(132 ${118 - Math.abs(Math.sin(t * 3)) * 4})`} stroke={GIS} strokeWidth={5} fill="none" strokeLinecap="round">
          <path d="M18 0 Q36 20 36 60 L36 80 L0 80 L0 60 Q0 20 18 0 Z" />
          <circle cx={18} cy={40} r={8} />
          <path d="M0 64 L-12 84 L0 80 M36 64 L48 84 L36 80" />
          <path d={`M10 84 Q18 ${100 + Math.sin(t * 20) * 6} 26 84`} stroke={AMARILLO} />
        </g>
      )}
    </svg>
    <div style={{ position: "absolute", left: 20, right: 20, top: 214, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: 56, color: AMARILLO }}>{letrero}</div>
    {precio ? (
      <div style={{ position: "absolute", left: 190, top: -40 + bajaPrecio * 150, padding: "2px 16px", borderRadius: 10, border: `4px solid ${bajaPrecio > 0.5 ? ROJO_F : VERDE}`, background: "rgba(10,25,18,0.7)", fontFamily: F.caveat, fontWeight: 700, fontSize: 44, color: bajaPrecio > 0.5 ? ROJO_F : VERDE, rotate: `${6 + bajaPrecio * 10}deg`, whiteSpace: "nowrap" }}>
        {precio}
      </div>
    ) : null}
  </div>
);

/* ---------- Silueta genérica del dueño (sin rasgos) ---------- */
const Silueta: React.FC<{ x: number; y: number; t: number; k: number }> = ({ x, y, t, k }) =>
  k <= 0.01 ? null : (
    <svg width={260} height={330} style={{ position: "absolute", left: x, top: y, opacity: Math.min(1, k), overflow: "visible" }}>
      <g fill="#0F2419" stroke={GIS} strokeWidth={5} strokeLinejoin="round">
        <circle cx={130} cy={48} r={36} />
        <path d="M86 92 Q130 80 174 92 L182 200 L78 200 Z" />
        {/* un pie en cada puesto: piernas abiertas */}
        <path d={`M96 196 L${10 + Math.sin(t * 2) * 4} 318 L34 322 L118 206 Z`} />
        <path d={`M164 196 L${250 - Math.sin(t * 2) * 4} 318 L226 322 L142 206 Z`} />
        <path d="M86 100 L30 150 M174 100 L230 150" fill="none" strokeLinecap="round" strokeWidth={14} stroke="#0F2419" />
      </g>
      <path d="M86 100 L30 150 M174 100 L230 150" fill="none" strokeLinecap="round" strokeWidth={4} stroke={GIS} opacity={0.6} />
      <text x={130} y={-10} textAnchor="middle" fontFamily="Caveat, cursive" fontWeight={700} fontSize={40} fill={GIS} opacity={0.8}>el mismo dueño</text>
    </svg>
  );

/* ---------- La balanza de gis ---------- */
const Balanza: React.FC<{ ang: number; cx?: number; top?: number; caida?: number; children?: (lado: "izq" | "der") => React.ReactNode }> = ({ ang, cx = 458, top = 250, caida = 0, children }) => {
  const brazo = 300;
  const r = (ang * Math.PI) / 180;
  const ix = cx - Math.cos(r) * brazo;
  const iy = top - Math.sin(r) * brazo;
  const dx = cx + Math.cos(r) * brazo;
  const dy = top + Math.sin(r) * brazo;
  const plato = (px: number, py: number, lado: "izq" | "der") => (
    <g key={lado}>
      <path d={`M${px} ${py} L${px - 90} ${py + 150} M${px} ${py} L${px + 90} ${py + 150}`} stroke={GIS} strokeWidth={4} opacity={0.8} />
      <path d={`M${px - 120} ${py + 150} Q${px} ${py + 200} ${px + 120} ${py + 150} Z`} stroke={GIS} strokeWidth={6} fill="rgba(255,255,255,0.05)" />
    </g>
  );
  return (
    <div style={{ position: "absolute", inset: 0, translate: `0 ${caida * 330}px`, rotate: `${caida * 24}deg`, transformOrigin: `${cx}px ${top + 520}px` }}>
      <svg width={916} height={856} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path d={`M${cx} ${top} L${cx} ${top + 470} M${cx - 120} ${top + 480} L${cx + 120} ${top + 480}`} stroke={GIS} strokeWidth={10} strokeLinecap="round" />
        <path d={`M${ix} ${iy} L${dx} ${dy}`} stroke={GIS} strokeWidth={10} strokeLinecap="round" />
        <circle cx={cx} cy={top} r={16} fill={AMARILLO} />
        {plato(ix, iy, "izq")}
        {plato(dx, dy, "der")}
      </svg>
      {children ? (
        <>
          <div style={{ position: "absolute", left: ix - 150, top: iy + 165 - 300 * 0.55, width: 300, height: 300 }}>{children("izq")}</div>
          <div style={{ position: "absolute", left: dx - 150, top: dy + 165 - 300 * 0.55, width: 300, height: 300 }}>{children("der")}</div>
        </>
      ) : null}
    </div>
  );
};

/* ---------- Los dos Comités (idénticos, con corbata) tirando de la pluma ---------- */
const Comites: React.FC<{ t: number; tira: number; parte: number; k: number }> = ({ t, tira, parte, k }) => {
  if (k <= 0.01) return null;
  const sep = parte > 0 ? 40 + parte * 90 : Math.sin(t * 7) * 14 * tira;
  const corbata = <path d="M100 150 L92 172 L100 230 L108 172 Z" fill={ROJO_F} />;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, k) }}>
      <PersonaPlana x={230 - sep} y={800} escala={0.95} cuerpo="#475569" cuerpo2="#334155" brazoDer={80} brazoIzq={20} boca={parte > 0 ? "o" : "plana"} ojos={parte > 0 ? "sorpresa" : "abiertos"} semilla={3}>
        {corbata}
      </PersonaPlana>
      <PersonaPlana x={686 + sep} y={800} escala={0.95} cuerpo="#475569" cuerpo2="#334155" brazoDer={80} brazoIzq={20} boca={parte > 0 ? "o" : "plana"} ojos={parte > 0 ? "sorpresa" : "abiertos"} espejo semilla={3}>
        {corbata}
      </PersonaPlana>
      <div style={{ position: "absolute", left: 170 - sep, top: 700, width: 120, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: 36, color: AZUL }}>COMITÉ A</div>
      <div style={{ position: "absolute", left: 626 + sep, top: 700, width: 120, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: 36, color: AZUL }}>COMITÉ B</div>
      {/* la pluma: entera o partida */}
      <svg width={916} height={856} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {parte <= 0 ? (
          <path d={`M${330 - sep} 640 L${586 + sep} 640`} stroke={AMARILLO} strokeWidth={14} strokeLinecap="round" />
        ) : (
          <>
            <path d={`M${330 - sep} 640 L${458 - sep * 0.2} ${640 + parte * 30}`} stroke={AMARILLO} strokeWidth={14} strokeLinecap="round" />
            <path d={`M${458 + sep * 0.2} ${640 + parte * 30} L${586 + sep} 640`} stroke={AMARILLO} strokeWidth={14} strokeLinecap="round" />
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={`M458 ${650} l${Math.cos(i * 1.3) * 40 * parte} ${Math.sin(i * 1.3) * 40 * parte}`} stroke={GIS} strokeWidth={4} opacity={1 - parte} />
            ))}
          </>
        )}
      </svg>
    </div>
  );
};

/* ---------- Contador 2,5 ↔ 3 ---------- */
const Canje: React.FC<{ t: number; k: number; desde: number; roto: number }> = ({ t, k, desde, roto }) => {
  if (k <= 0.01) return null;
  const dt = Math.max(0, t - desde);
  const fase = Math.floor(dt / 0.55);
  const valor = roto > 0 ? "¿?" : fase % 2 ? "3" : "2,5";
  const golpe = roto > 0 ? 0 : Math.exp(-((dt % 0.55) * 9));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 40, display: "flex", flexDirection: "column", alignItems: "center", opacity: Math.min(1, k) }}>
      <div style={{ fontFamily: F.caveat, fontWeight: 700, fontSize: 44, color: GIS }}>1 de COCHES =</div>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ minWidth: 260, padding: "0 20px", border: `6px solid ${roto > 0 ? ROJO_F : AMARILLO}`, borderRadius: 24, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: 120, lineHeight: "130px", color: roto > 0 ? ROJO_F : AMARILLO, scale: String(1 + 0.08 * golpe), background: "rgba(10,25,18,0.55)" }}>{valor}</div>
        <div style={{ fontFamily: F.caveat, fontWeight: 700, fontSize: 50, color: GIS, lineHeight: 1 }}>de<br />COHETES</div>
      </div>
      <div style={{ fontFamily: F.inter, fontWeight: 700, fontSize: 24, color: GIS, opacity: 0.8, marginTop: 6 }}>«se discutía», según la prensa</div>
    </div>
  );
};

/* ---------- Poses de Alain ---------- */
type Ancla = number | `${"ini" | "fin"}:${string}`;
type Tramo = { id: string; poses: [Ancla, PoseAlain][] };
const TRAMOS: Tramo[] = [
  { id: "hook", poses: [[0, "piensa"]] },
  { id: "promesa", poses: [[0, "senala"], ["ini:sin", "habla"]] },
  { id: "duenos", poses: [[0, "habla"], ["ini:querían", "idea"]] },
  { id: "precio", poses: [[0, "habla"], ["ini:el", "senala"]] },
  { id: "comites", poses: [[0, "habla"], ["ini:ningún", "carcajada"]] },
  { id: "rompe", poses: [[0, "habla"], ["ini:rompió", "sorpresa"], ["ini:mira", "senala"]] },
  { id: "wow", poses: [[0, "habla"], ["ini:misma", "senala"], ["ini:solo", "brazos-cruzados"]] },
  { id: "cierre", poses: [[0, "habla"], ["ini:tú", "encoge"]] },
];
const segAncla = (a: Ancla, palabras: Palabra[]) => {
  if (typeof a === "number") return a;
  const [lado, pre] = a.split(":");
  const p = palabras.find((x) => limpia(x.t).startsWith(pre));
  return p ? (lado === "ini" ? p.inicio : p.fin) : 0;
};

/* ---------- Bocadillo = subtítulo ---------- */
const Bocadillo: React.FC<{ t: number; palabras: Palabra[]; desde: number; hasta: number }> = ({ t, palabras, desde, hasta }) => {
  const k = entrada(t, desde, 0.22) * interpolate(t, [hasta - 0.12, hasta], [1, 0], clamp);
  if (k <= 0) return null;
  const tl = t - desde;
  const sig = palabras.findIndex((p) => p.inicio > tl);
  const pag = sig === -1 ? palabras.length - 1 : Math.max(0, sig - 1);
  const ini = Math.floor(pag / 8) * 8;
  const trozo = palabras.slice(ini, ini + 8);
  return (
    <div style={{ position: "absolute", top: 1170, left: 70, width: 560, padding: "22px 28px", borderRadius: 32, background: "white", color: "#0F172A", fontFamily: F.inter, fontSize: 46, fontWeight: 800, lineHeight: 1.16, boxShadow: "0 20px 50px rgba(0,0,0,0.45)", opacity: Math.min(1, k), scale: String(0.85 + 0.15 * Math.min(1, k)), transformOrigin: "100% 50%" }}>
      <div style={{ position: "absolute", right: -28, top: 50, width: 0, height: 0, borderTop: "20px solid transparent", borderBottom: "20px solid transparent", borderLeft: "30px solid white" }} />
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

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const { durationInFrames, fps } = useVideoConfig();
  const fin = durationInFrames / fps;
  const w = (id: string, pre: string, def = 0) => {
    const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => limpia(x.t).startsWith(pre.toLowerCase()));
    return en(inicios, id, p?.inicio ?? def);
  };
  const ini = (id: string) => inicios[id].escena / fps;

  const tJefe = w("hook", "ni", 1.6);
  const tProm = ini("promesa");
  const tDiez = w("promesa", "diez", 2.2);
  const tDuenos = ini("duenos");
  const tCohetes = w("duenos", "cohetes", 3.4);
  const tJuntar = w("duenos", "querían", 4.4);
  const tPrecio = ini("precio");
  const tElPrecio = w("precio", "precio", 2.6);
  const tComites = ini("comites");
  const tDos = w("comites", "dos", 1.2);
  const tNingun = w("comites", "ningún", 4.0);
  const tRompe = ini("rompe");
  const tRompio = w("rompe", "rompió", 2.0);
  const tMira = w("rompe", "mira", 2.8);
  const tWow = ini("wow");
  const tCayo = w("wow", "cayó", 0.6);
  const tMisma = w("wow", "misma", 3.0);
  const tSolo = w("wow", "solo", 4.6);
  const tCierre = ini("cierre");
  const tTu = w("cierre", "tú", 3.2);

  // escena actual, pose y bocadillo
  const ids = voz.escenas.map((e) => e.id);
  const actual = [...ids].reverse().find((id) => t >= inicios[id].escena / fps) ?? ids[0];
  const ev = voz.escenas.find((e) => e.id === actual)!;
  const v0 = en(inicios, actual, 0);
  const tramo = TRAMOS.find((x) => x.id === actual)!;
  const previo = TRAMOS[TRAMOS.indexOf(tramo) - 1];
  const pose = t < v0 && previo ? previo.poses[previo.poses.length - 1][1] : [...tramo.poses].reverse().find(([a]) => t - v0 >= segAncla(a, ev.palabras))?.[1] ?? "habla";
  const palabrasAbs = ev.palabras.map((p) => ({ ...p, inicio: p.inicio + v0, fin: p.fin + v0 }));
  const siguiente = ids[ids.indexOf(actual) + 1];
  const finEscena = siguiente ? inicios[siguiente].escena / fps : fin;

  // ---- balanza que sube y baja sola ----
  const angLibre = Math.sin(t * 2.6) * 16 + Math.sin(t * 5.3) * 5;
  const kBal1 = ventana(t, -1, tProm + 0.1, 0.3); // hook
  const kBal2 = ventana(t, tPrecio, tWow + 0.05, 0.35); // precio → rompe
  const caida = interpolate(t, [tRompio, tRompio + 0.7], [0, 1], { ...clamp, easing: (x) => x * x });
  const kBalFin = entrada(t, tCierre + 0.1, 0.4);
  const angTira = t >= tComites ? Math.sin(t * 7) * 18 : angLibre;

  // ---- flecha roja ----
  const kFlecha = ventana(t, tProm, tDuenos + 0.1, 0.3);
  const flecha = interpolate(t, [tDiez - 0.3, tDiez + 0.5], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });

  // ---- puestos ----
  const kPuestos = ventana(t, tDuenos, tPrecio + 0.4, 0.35);
  const kSil = entrada(t, tCohetes + 0.2, 0.3);
  const kFusion = entrada(t, tJuntar, 0.3);

  // ---- comités ----
  const kCom = ventana(t, tComites + 0.1, tRompe + 0.1, 0.3);
  const parte = interpolate(t, [tNingun + 0.3, tNingun + 0.8], [0, 1], clamp);
  const kCanje = ventana(t, tDos - 0.1, tWow + 0.05, 0.25);
  const kBocCom = entrada(t, tNingun - 0.6, 0.25);

  // ---- wow: el puesto idéntico, baja el cartel ----
  const kWow = ventana(t, tWow, tCierre + 0.1, 0.3);
  const baja = interpolate(t, [tCayo, tCayo + 0.8], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  const kSello = entrada(t, tSolo + 0.5, 0.2);

  const kCierre = entrada(t, tCierre, 0.3);

  const sac = [0.02, tDiez + 0.4, tNingun + 0.4, tRompio + 0.7, tCayo + 0.5, tSolo + 0.5].reduce((a, g) => a + (t >= g ? Math.exp(-(t - g) * 10) : 0), 0);
  const dx = Math.sin(t * 90) * 10 * sac;
  const dy = Math.cos(t * 77) * 8 * sac;

  return (
    <>
      <div style={{ position: "absolute", inset: 0, translate: `${dx}px ${dy}px` }}>
        <Pizarron x={60} y={220} w={960} h={900}>
          {/* 1 · gancho: la balanza que no se está quieta */}
          {kBal1 > 0 ? (
            <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kBal1) }}>
              <Gis x={28} y={20} size={92} color={GIS} k={1}>¿CUÁNTO VALE UNA EMPRESA?</Gis>
              <Gis x={28} y={205} size={84} color={AMARILLO} k={1}>NI SU JEFE LO SABE</Gis>
              <Balanza ang={angLibre} top={420} />
              <div style={{ position: "absolute", left: 180, top: 765, width: 560, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: 64, color: GIS }}>
                <span style={{ color: AMARILLO }}>{(60 + angLibre * 2.2).toFixed(0)}</span> · <span style={{ color: VERDE }}>{(75 - angLibre * 1.7).toFixed(0)}</span> · <span style={{ color: ROJO }}>{(68 + Math.sin(t * 9) * 9).toFixed(0)}</span> … ?
              </div>
              <Gis x={300} y={300} w={600} size={44} color={ROJO} k={entrada(t, tJefe + 0.8, 0.3)} rot={4}>(en realidad, sus comités)</Gis>
            </div>
          ) : null}

          {/* 2 · promesa: −10 % ¿POR QUÉ? */}
          {kFlecha > 0 ? (
            <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kFlecha) }}>
              <svg width={916} height={856} style={{ position: "absolute", inset: 0 }}>
                <path d={`M140 180 L${140 + 300 * flecha} ${180 + 420 * flecha}`} stroke={ROJO_F} strokeWidth={22} strokeLinecap="round" />
                {flecha > 0.95 ? <path d="M400 560 L440 600 L380 610 Z" fill={ROJO_F} stroke={ROJO_F} strokeWidth={14} strokeLinejoin="round" /> : null}
              </svg>
              <Gis x={300} y={180} w={600} size={150} color={ROJO_F} k={entrada(t, tDiez, 0.2)}>−10 %</Gis>
              <Gis x={300} y={340} w={600} size={70} color={GIS} k={entrada(t, tDiez + 0.3, 0.3)}>EN UN DÍA</Gis>
              <Gis x={240} y={460} w={700} size={110} color={AMARILLO} k={entrada(t, tDiez + 0.7, 0.3)} rot={3}>¿POR QUÉ?</Gis>
            </div>
          ) : null}
          {/* el «?» se queda en la esquina hasta el wow (bucle visible) */}
          {t >= tDuenos && t < tWow + 0.3 ? (
            <div style={{ position: "absolute", right: 34, top: 24, width: 84, height: 84, borderRadius: 42, border: `5px solid ${AMARILLO}`, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: 70, lineHeight: "80px", color: AMARILLO, rotate: `${Math.sin(t * 4) * 10}deg`, opacity: entrada(t, tDuenos, 0.3) }}>?</div>
          ) : null}

          {/* 3 · los dos puestos del mismo dueño */}
          {kPuestos > 0 && t < tPrecio + 0.4 ? (
            <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kPuestos) }}>
              <Puesto x={60} y={330} letrero="COCHES" color={AZUL} tipo="coche" t={t} />
              <div style={{ position: "absolute", left: 556, top: 330, opacity: entrada(t, tCohetes - 0.2, 0.3) }}>
                <Puesto x={0} y={0} letrero="COHETES" color={ROJO} tipo="cohete" t={t} />
              </div>
              <Silueta x={328} y={300} t={t} k={kSil} />
              <Gis x={28} y={30} size={72} color={GIS} k={kFusion}>COCHES <span style={{ color: AMARILLO }}>+</span> COHETES</Gis>
              <Gis x={28} y={120} size={60} color={AMARILLO} k={entrada(t, tJuntar + 0.4, 0.3)}>FUSIÓN DE ≈3,4 BILLONES $</Gis>
              {kFusion > 0 ? <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", fontFamily: F.inter, fontWeight: 700, fontSize: 24, color: GIS, opacity: 0.8 * kFusion }}>según la prensa</div> : null}
            </div>
          ) : null}

          {/* 4–6 · los puestos en la balanza; los comités; se rompe */}
          {kBal2 > 0 ? (
            <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kBal2) }}>
              <div style={{ position: "absolute", inset: 0, opacity: t >= tComites && t < tRompe ? 0 : Math.min(1, entrada(t, tRompe, 0.3) + (t < tComites ? 1 : 0)) }}>
                <Balanza ang={angTira} top={t >= tComites ? 320 : 260} caida={caida}>
                  {(lado) => (
                    <Puesto x={0} y={0} s={0.55} letrero={lado === "izq" ? "COCHES" : "COHETES"} color={lado === "izq" ? AZUL : ROJO} tipo={lado === "izq" ? "coche" : "cohete"} t={t} />
                  )}
                </Balanza>
              </div>
              {t < tComites ? (
                <>
                  <Gis x={28} y={40} size={120} color={AMARILLO} k={entrada(t, tElPrecio - 0.2, 0.25)}>EL PRECIO</Gis>
                  <Gis x={28} y={170} size={54} color={GIS} k={entrada(t, tPrecio + 0.2, 0.3)}>solo faltaba una cosa:</Gis>
                </>
              ) : null}
              <Canje t={t} k={kCanje} desde={tDos} roto={t >= tRompio ? 1 : 0} />
              {t >= tRompe ? (
                <>
                  <Gis x={28} y={290} size={92} color={ROJO_F} k={entrada(t, tRompio, 0.2)} rot={-6}>7 DIC 2026 · SE ROMPE</Gis>
                  {caida > 0.95 ? <Gis x={28} y={410} size={60} color={GIS} k={entrada(t, tMira, 0.3)} rot={0}>mira el cartel de precio…</Gis> : null}
                </>
              ) : null}
            </div>
          ) : null}
          {kCom > 0 && t < tRompe + 0.1 ? (
            <div style={{ position: "absolute", inset: 0, translate: "0 40px" }}>
              <Comites t={t} tira={1} parte={parte} k={kCom} />
              {kBocCom > 0 ? (
                <div style={{ position: "absolute", left: 190, top: 300, width: 540, padding: "10px 20px", borderRadius: 26, background: CREMA, color: "#1C3A2E", textAlign: "center", fontFamily: F.caveat, fontWeight: 700, fontSize: 46, lineHeight: 1.05, opacity: kBocCom, scale: String(0.8 + 0.2 * kBocCom), rotate: "-2deg", boxShadow: "0 8px 0 rgba(0,0,0,0.25)" }}>
                  «Mi abogado hablará con mi abogado»
                </div>
              ) : null}
            </div>
          ) : null}

          {/* 7 · wow: misma empresa, otro precio */}
          {kWow > 0 ? (
            <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kWow) }}>
              <Gis x={28} y={20} size={56} color={GIS} k={entrada(t, tWow, 0.3)} rot={0}>
                6 DIC <span style={{ color: VERDE }}>✓</span> · 7 DIC <span style={{ color: VERDE }}>✓</span> · el mismo puesto
              </Gis>
              <Puesto x={70} y={200} s={1.25} letrero="COCHES" color={AZUL} tipo="coche" t={t} precio={baja > 0.5 ? "−10 %" : "PRECIO"} bajaPrecio={baja} />
              <Gis x={480} y={170} w={420} size={56} color={AMARILLO} k={entrada(t, tMisma, 0.3)} rot={3}>MISMA EMPRESA</Gis>
              <div style={{ position: "absolute", left: 500, top: 260, width: 380, textAlign: "center", fontFamily: F.caveat, fontWeight: 700, lineHeight: 0.95, fontSize: 96, color: ROJO_F, opacity: entrada(t, tCayo + 0.6, 0.25) }}>TESLA<br />≈ −10 %</div>
              <div style={{ position: "absolute", left: 500, top: 455, width: 380, textAlign: "center", fontFamily: F.inter, fontWeight: 700, fontSize: 24, color: GIS, opacity: 0.85 * entrada(t, tCayo + 0.8, 0.3) }}>al cierre del 7 dic · según Reuters</div>
              {kSello > 0 ? (
                <div style={{ position: "absolute", left: 40, right: 40, top: 560, textAlign: "center", scale: String(1.6 - 0.6 * kSello), opacity: kSello }}>
                  <span style={{ display: "inline-block", background: CREMA, color: "#1C3A2E", fontFamily: F.caveat, fontWeight: 700, fontSize: 76, lineHeight: 1.05, padding: "10px 28px", borderRadius: 20, rotate: "-4deg", boxShadow: "0 10px 0 rgba(0,0,0,0.25)" }}>
                    PRECIO = <span style={{ color: "#B45309" }}>OPINIÓN</span>, NO VERDAD
                  </span>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* 8 · cierre: la balanza vuelve a moverse sola */}
          {kCierre > 0 ? (
            <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, kCierre) }}>
              <Gis x={28} y={20} size={64} color={GIS} k={kCierre}>UNA ACCIÓN NO TIENE PRECIO:</Gis>
              <Gis x={28} y={100} size={80} color={AMARILLO} k={entrada(t, tCierre + 0.8, 0.3)}>TIENE UNA DISCUSIÓN</Gis>
              <div style={{ position: "absolute", inset: 0, opacity: kBalFin, scale: "0.62", transformOrigin: "458px 200px" }}>
                <Balanza ang={angLibre} top={230} />
              </div>
              <Gis x={28} y={540} size={120} color={AMARILLO} k={entrada(t, tTu - 0.3, 0.25)} rot={-3}>¿2,5 O 3?</Gis>
              <Gis x={28} y={680} size={56} color={GIS} k={entrada(t, tTu + 0.5, 0.3)} rot={0}>comenta tu número ↓</Gis>
            </div>
          ) : null}
        </Pizarron>
      </div>

      <Alain pose={pose} palabras={pose === "habla" ? palabrasAbs : undefined} alto={720} x={560} entrada={false} />
      <Bocadillo t={t} palabras={ev.palabras} desde={v0} hasta={finEscena} />
      {t >= tCierre + 0.2 ? <Aviso y={1010} texto="No es una recomendación de inversión. Contenido informativo, no es asesoramiento financiero." /> : null}

      {/* efectos */}
      <Sfx s="impacto" en={0.05} volumen={0.4} />
      <Sfx s="pop" en={tJefe + 0.8} volumen={0.3} />
      <Sfx s="swoosh" en={tProm + 0.1} volumen={0.3} />
      <SfxArchivo src="sfx/resta.mp3" en={tDiez} volumen={0.35} />
      <Sfx s="pop" en={tDiez + 0.7} volumen={0.35} />
      <Sfx s="whoosh" en={tDuenos} volumen={0.3} />
      <Sfx s="pop" en={tCohetes} volumen={0.35} />
      <SfxArchivo src="sfx/caja-registradora.mp3" en={tJuntar + 0.4} volumen={0.25} />
      <Sfx s="pop" en={tElPrecio - 0.2} volumen={0.4} />
      <SfxArchivo src="sfx/tictac.mp3" en={tDos} volumen={0.25} />
      <SfxArchivo src="sfx/extra/rayon.wav" en={tNingun + 0.3} volumen={0.4} />
      <Sfx s="impacto" en={tRompio + 0.65} volumen={0.5} />
      <Sfx s="riser" en={tMira} volumen={0.28} />
      <SfxArchivo src="sfx/resta.mp3" en={tCayo + 0.2} volumen={0.4} />
      <Sfx s="ding" en={tCayo + 0.6} volumen={0.35} />
      <SfxArchivo src="sfx/sello.mp3" en={tSolo + 0.5} volumen={0.45} />
      <Chispas en={tSolo + 0.55} x={540} y={900} color={AMARILLO} n={20} />
      <Sfx s="click" en={tTu - 0.3} volumen={0.35} />
    </>
  );
};

const ESCENAS: DefEscena[] = TRAMOS.map(({ id }) => ({ id, render: () => null }));

const FondoAula: React.FC = () => {
  const t = useSeg();
  return (
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 70% at 50% 30%, #1F2A3A 0%, #151C28 60%, #0A0E15 100%)" }}>
      {Array.from({ length: 24 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: (i * 211) % 1080, top: 180 + ((i * 337) % 1500), width: 6, height: 6, borderRadius: 3, background: "#93C5FD", opacity: 0.06 + 0.08 * Math.sin(t * 1.3 + i) }} />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1160, bottom: 0, background: "linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.5))" }} />
    </div>
  );
};

export const W5304: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5304}
      pista="quiet-courtyard.mp3"
      nivelMusica={0.85}
      subtitulos="ninguno"
      fondoFijo={() => <FondoAula />}
      capa={({ inicios }) => <Escenario inicios={inicios} voz={voz} />}
    />
  ) : null;
