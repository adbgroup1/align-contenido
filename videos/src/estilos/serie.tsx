// Biblioteca de la cuenta (29 dic 2026): lo que comparten las HISTORIAS y los BÁSICOS. Manual en KIT.md, «Escenario».
// Piezas y cámara: escenario.tsx · Sets completos: sets.tsx · Modelo: src/videos/EJ-herencia.tsx
import { Audio } from "@remotion/media";
import { loadFont as cargarCaveat } from "@remotion/google-fonts/Caveat";
import { loadFont as cargarFigtree } from "@remotion/google-fonts/Figtree";
import { loadFont as cargarElite } from "@remotion/google-fonts/SpecialElite";
import { useLoader } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import React, { useEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { calcularInicios, PropsVoz, Voz } from "../kit";
import { Ambiente, azar, Caja, Camara, Cil, Halo, Lamina, lienzo, lim, Plano, planoEn, V3 } from "./escenario";

/** Letra a mano, letra de pantalla y máquina de escribir. */
export const letra = cargarCaveat("normal", { weights: ["700"], subsets: ["latin"] });
export const fig = cargarFigtree("normal", { weights: ["600", "900"], subsets: ["latin"] });
export const maq = cargarElite("normal", { weights: ["400"], subsets: ["latin"] });

/* ---------- tiempos absolutos en segundos: todo se engancha a la palabra que lo provoca ---------- */
export const tiempos = (voz: Voz, extra: Record<string, number>) => {
  const ini = calcularInicios(voz, extra);
  const de = Object.fromEntries(voz.escenas.map((e) => [e.id, e]));
  return {
    s: (id: string) => ini[id].escena / 30,
    f: (id: string) => (ini[id].escena + ini[id].dur) / 30,
    /** segundo en que se dice la palabra que empieza por `w` (n = aparición) */
    w: (id: string, w: string, n = 0) => {
      const ps = de[id].palabras.filter((p) => p.t.toLowerCase().replace(/[^\p{L}]/gu, "").startsWith(w));
      return ini[id].voz / 30 + (ps[n] ?? ps[0] ?? de[id].palabras[0]).inicio;
    },
    ini,
    de,
  };
};
export type T = ReturnType<typeof tiempos>;
/** Segundo en que se dice «la A» o «la B» (la palabra «la» que va justo antes de la letra), para las tarjetas y sus golpes. */
export const opcionEn = (T: T, id: string, letra: "a" | "b") => {
  const ps = T.de[id].palabras, limpia = (x: string) => x.toLowerCase().replace(/[^\p{L}]/gu, "");
  const i = ps.findIndex((p, k) => limpia(p.t) === "la" && limpia(ps[k + 1]?.t ?? "") === letra);
  return i < 0 ? T.w(id, "la", letra === "a" ? 0 : 1) : T.ini[id].voz / 30 + ps[i].inicio;
};
/** ¿Está sonando alguna palabra de la escena `id` desde la palabra `w`? Para mover la boca de quien habla. */
export const hablando = (T: T, t: number, id: string, w?: string) => {
  const q = T.ini[id].voz / 30, a = w ? T.w(id, w) - 0.01 : 0;
  return T.de[id].palabras.some((p) => t >= q + p.inicio && t < q + p.fin && q + p.inicio >= a);
};

/* ---------- papeles y texturas ---------- */
export const papel = (x: CanvasRenderingContext2D, w: number, h: number, c = "#F3E9D2") => {
  x.fillStyle = c;
  x.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) {
    x.fillStyle = `rgba(120,80,30,${azar(i) * 0.06})`;
    x.fillRect(azar(i + 0.3) * w, azar(i + 0.7) * h, 2 + azar(i) * 5, 1.5);
  }
  const g = x.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, h * 0.75);
  g.addColorStop(0, "rgba(110,70,20,0)");
  g.addColorStop(1, "rgba(110,70,20,.28)");
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
};
/** Nota escrita a mano, con la última línea subrayada en rojo si `raya`. */
export const nota = (lineas: string[], raya = true) =>
  lienzo(1200, 900, (x) => {
    papel(x, 1200, 900, "#EFE6D3");
    x.fillStyle = "#17171C";
    x.textAlign = "center";
    x.font = `700 176px ${letra.fontFamily}`;
    lineas.forEach((l, i) => {
      x.save();
      x.translate(600, 270 + i * 205);
      x.rotate(-0.035);
      x.fillText(l, 0, 0);
      x.restore();
    });
    if (!raya) return;
    x.strokeStyle = "#B3161B";
    x.lineWidth = 11;
    x.beginPath();
    x.moveTo(330, 730);
    x.quadraticCurveTo(620, 700, 880, 716);
    x.stroke();
  });
/** Papel que se redibuja en cada fotograma (una firma, una pantalla). `pinta` recibe el canvas; `claves` dicen cuándo repintar. */
export const usarLienzo = (w: number, h: number, pinta: (x: CanvasRenderingContext2D) => void, claves: unknown[]) => {
  const l = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const tx = new THREE.CanvasTexture(c);
    tx.colorSpace = THREE.SRGBColorSpace;
    tx.anisotropy = 16;
    return { x: c.getContext("2d") as CanvasRenderingContext2D, tx };
  }, [w, h]);
  useMemo(() => {
    pinta(l.x);
    l.tx.needsUpdate = true;
  }, [l, ...claves]);
  return l.tx;
};
/** Imágenes del vídeo, en el orden pedido (rutas dentro de public/). */
export const usarImagenes = (rutas: string[]) => {
  const ys = useLoader(THREE.TextureLoader, rutas.map((n) => staticFile(n)));
  const clave = rutas.join("|");
  return useMemo(() => {
    const xs = ys.map((y, i) => (/-verde\.(jpe?g|png|webp)$/.test(clave.split("|")[i]) ? sinVerde(y) : y));
    xs.forEach((x) => {
      x.colorSpace = THREE.SRGBColorSpace;
      x.anisotropy = 16;
    });
    return xs;
  }, [ys, clave]);
};
/** Los personajes llegan sobre verde (#00FF00) en un archivo «…-verde.jpg»: aquí se recortan solos y se les quita el reflejo verde. */
const sinVerde = (t: THREE.Texture): THREE.Texture => {
  const im = t.image as HTMLImageElement;
  const c = document.createElement("canvas");
  c.width = im.width;
  c.height = im.height;
  const x = c.getContext("2d", { willReadFrequently: true })!;
  x.drawImage(im, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height);
  for (let i = 0; i < d.data.length; i += 4) {
    const mx = Math.max(d.data[i], d.data[i + 2]);
    const sobra = d.data[i + 1] - mx;
    if (sobra <= 0) continue;
    d.data[i + 1] = mx;
    if (sobra >= 18) d.data[i + 3] = sobra > 150 ? 0 : Math.round((255 * (150 - sobra)) / 132);
  }
  x.putImageData(d, 0, 0);
  return new THREE.CanvasTexture(c);
};
/** Texturas comunes: maderas, papeles pintados, ciudad de noche, billete y sobre. */
export const usarBase = () => {
  const [madera, ciudad] = usarImagenes(["img/escenarios/madera.jpg", "img/escenarios/ciudad.jpg"]);
  return useMemo(() => {
    const rep = (a: number, b: number, giro = 0) => {
      const c = madera.clone();
      c.wrapS = c.wrapT = THREE.RepeatWrapping;
      c.repeat.set(a, b);
      c.rotation = giro;
      c.needsUpdate = true;
      return c;
    };
    const pared = (fondo: string, dib: string) => {
      const c = lienzo(256, 256, (x) => {
        x.fillStyle = fondo;
        x.fillRect(0, 0, 256, 256);
        x.strokeStyle = dib;
        x.lineWidth = 5;
        for (const [a, b] of [[64, 64], [192, 192]]) {
          x.beginPath();
          x.moveTo(a, b - 46);
          x.quadraticCurveTo(a + 34, b, a, b + 46);
          x.quadraticCurveTo(a - 34, b, a, b - 46);
          x.stroke();
          x.beginPath();
          x.arc(a, b, 7, 0, 7);
          x.stroke();
        }
      });
      c.wrapS = c.wrapT = THREE.RepeatWrapping;
      return c;
    };
    const pOf = pared("#1E2B4F", "#2E4177");
    pOf.repeat.set(16, 9);
    const pCa = pared("#5C6B4E", "#6C7C5C");
    pCa.repeat.set(16, 8);
    return {
      cielo: lienzo(512, 640, (x) => {
        const g = x.createLinearGradient(0, 0, 0, 640);
        g.addColorStop(0, "#7FB4E6");
        g.addColorStop(0.65, "#CFE3F2");
        g.addColorStop(1, "#F6E7C8");
        x.fillStyle = g;
        x.fillRect(0, 0, 512, 640);
        const s = x.createRadialGradient(390, 150, 10, 390, 150, 260);
        s.addColorStop(0, "rgba(255,246,214,1)");
        s.addColorStop(0.25, "rgba(255,236,190,.6)");
        s.addColorStop(1, "rgba(255,236,190,0)");
        x.fillStyle = s;
        x.fillRect(0, 0, 512, 640);
        for (let i = 0; i < 14; i++) {
          const w = 30 + azar(i) * 60, h = 120 + azar(i + 0.5) * 260, X = i * 38 - 20;
          x.fillStyle = `rgba(${150 + azar(i + 1) * 40},${160 + azar(i + 2) * 40},${185 + azar(i + 3) * 30},.85)`;
          x.fillRect(X, 640 - h, w, h);
          x.fillStyle = "rgba(255,255,255,.35)";
          for (let k = 0; k < h / 26; k++) x.fillRect(X + 6, 640 - h + 10 + k * 26, w - 12, 6);
        }
      }),
      suelo: rep(3, 3), mesa: rep(1.1, 0.55), sueloCasa: rep(3.4, 3.4, Math.PI / 2), mesaCasa: rep(0.9, 0.6), ciudad, pOf, pCa,
      billete: lienzo(512, 256, (x) => {
        x.fillStyle = "#E9C9A0";
        x.fillRect(0, 0, 512, 256);
        x.fillStyle = "#D98A3D";
        x.fillRect(14, 14, 484, 228);
        x.fillStyle = "#F0C48E";
        x.beginPath();
        x.ellipse(330, 128, 92, 84, 0, 0, 7);
        x.fill();
        x.fillStyle = "#8A4A12";
        x.font = `900 96px ${fig.fontFamily}`;
        x.fillText("50", 40, 116);
        x.font = `900 54px ${fig.fontFamily}`;
        x.fillText("50", 420, 224);
      }),
      sobre: lienzo(900, 600, (x) => {
        papel(x, 900, 600, "#E9D9B4");
        x.strokeStyle = "rgba(90,55,20,.55)";
        x.lineWidth = 5;
        x.beginPath();
        x.moveTo(0, 0);
        x.lineTo(450, 330);
        x.lineTo(900, 0);
        x.stroke();
        x.fillStyle = "#A3161B";
        x.beginPath();
        x.arc(450, 330, 62, 0, 7);
        x.fill();
        x.fillStyle = "#7C0E13";
        x.beginPath();
        x.arc(450, 330, 42, 0, 7);
        x.fill();
      }),
    };
  }, [madera, ciudad]);
};
export type Base = ReturnType<typeof usarBase>;

/* ---------- objetos ---------- */
export const Fajo: React.FC<{ p: V3; ry?: number; tex: Base; n?: number }> = ({ p, ry = 0, tex, n = 1 }) => (
  <group position={p} rotation={[0, ry, 0]}>
    {Array.from({ length: n }, (_, i) => (
      <group key={i} position={[(azar(i + p[0] * 9) - 0.5) * 0.008, 0.0125 + i * 0.025, 0]} rotation={[0, (azar(i * 3 + p[0]) - 0.5) * 0.12, 0]}>
        <Caja p={[0, 0, 0]} s={[0.16, 0.024, 0.082]} b={0.002} c="#EBD6B4" ru={0.9} />
        <Lamina p={[0, 0.0127, 0]} r={[-Math.PI / 2, 0, 0]} an={0.158} al={0.08} map={tex.billete} />
        <Caja p={[0, 0, 0]} s={[0.034, 0.0265, 0.0835]} b={0.001} c="#F6F2E7" ru={0.8} />
      </group>
    ))}
  </group>
);
export const Lampara: React.FC<{ p: V3; k: number }> = ({ p, k }) => (
  <group position={p}>
    <Cil p={[0, 0.012, 0]} a={0.075} h={0.024} c="#B98A2F" me={0.9} ru={0.28} />
    <Cil p={[0, 0.16, 0]} a={0.009} h={0.3} c="#B98A2F" me={0.9} ru={0.28} />
    <mesh position={[0, 0.315, 0.02]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.06, 0.06, 0.26, 28, 1, true, 0, Math.PI]} />
      <meshStandardMaterial color="#0E7A4B" emissive="#1FBF77" emissiveIntensity={0.55 * k} roughness={0.2} side={THREE.DoubleSide} />
    </mesh>
    <Cil p={[0, 0.3, 0.02]} a={0.014} h={0.2} r={[0, 0, Math.PI / 2]} c="#FFF1CF" em="#FFD48A" ei={3 * k} sombra={false} />
    <Halo p={[0, 0.3, 0.06]} a={0.75} op={0.42 * k} />
  </group>
);
export const Lluvia: React.FC<{ t: number; w: number; h: number }> = ({ t, w, h }) => (
  <>
    {Array.from({ length: 42 }, (_, i) => {
      const y = h / 2 - ((azar(i) * h + t * (1.6 + azar(i + 4))) % h);
      return (
        <mesh key={i} position={[(azar(i + 0.5) - 0.5) * w, y, 0.012]}>
          <planeGeometry args={[0.004, 0.07 + azar(i + 2) * 0.09]} />
          <meshBasicMaterial color="#BFD8FF" transparent opacity={0.35} />
        </mesh>
      );
    })}
  </>
);
/** Ventana con la ciudad de noche y lluvia; `dia`: cielo de mañana, sin lluvia, y el sol que entra. */
export const Ventana: React.FC<{ p: V3; r?: V3; an: number; al: number; tex: Base; t: number; marco?: string; dia?: boolean }> = ({ p, r, an, al, tex, t, marco = "#3A2415", dia }) => (
  <group position={p} rotation={r}>
    {dia ? <Lamina an={an} al={al} map={tex.cielo} luz={1.25} /> : <Lamina an={an} al={al} map={tex.ciudad} luz={0.85} />}
    {dia ? <Halo p={[an * 0.22, al * 0.3, 0.05]} a={an * 1.6} c="#FFE2A8" op={0.55} /> : <Lluvia t={t} w={an} h={al} />}
    {[-an / 2, 0, an / 2].map((x) => <Caja key={x} p={[x, 0, 0.03]} s={[0.055, al + 0.05, 0.07]} c={marco} />)}
    {[-al / 2, al * 0.12, al / 2].map((y) => <Caja key={y} p={[0, y, 0.03]} s={[an + 0.05, 0.05, 0.07]} c={marco} />)}
    <Caja p={[0, -al / 2 - 0.04, 0.09]} s={[an + 0.2, 0.05, 0.22]} c={marco} />
  </group>
);
const LIBROS = ["#7A2E2A", "#2D4B6E", "#8B6B2E", "#35543B", "#5A3A5E", "#B9A27A", "#24303F", "#9A4B2A"];
export const Libreria: React.FC<{ p: V3; an: number }> = ({ p, an }) => {
  const filas = [0.95, 1.4, 1.85, 2.3];
  return (
    <group position={p}>
      <Caja p={[0, 1.4, -0.16]} s={[an, 2.8, 0.03]} c="#2B1A10" />
      {[-an / 2, -an / 6, an / 6, an / 2].map((x) => <Caja key={x} p={[x, 1.4, 0]} s={[0.05, 2.8, 0.34]} c="#4A2D1A" />)}
      {[0.46, ...filas.map((y) => y - 0.02), 2.77].map((y) => <Caja key={y} p={[0, y, 0]} s={[an, 0.04, 0.34]} c="#4A2D1A" />)}
      <Caja p={[0, 0.23, 0.02]} s={[an, 0.44, 0.36]} c="#3A2214" />
      {filas.map((y, f) => {
        const out: React.ReactNode[] = [];
        let x = -an / 2 + 0.05, i = f * 50;
        while (x < an / 2 - 0.08) {
          const w = 0.028 + azar(i) * 0.034, h = 0.25 + azar(i + 0.4) * 0.12;
          if (azar(i + 0.8) > 0.1) out.push(<Caja key={i} p={[x + w / 2, y + h / 2, 0.04 + azar(i) * 0.03]} s={[w, h, 0.2]} b={0.004} r={[0, 0, azar(i + 0.2) > 0.92 ? 0.12 : 0]} c={LIBROS[Math.floor(azar(i + 0.6) * LIBROS.length)]} ru={0.7} />);
          x += w + 0.002;
          i++;
        }
        return <React.Fragment key={y}>{out}</React.Fragment>;
      })}
    </group>
  );
};
/** Móvil sobre la mesa. `pantalla`: textura de usarLienzo(600, 1280, …). `vib`: −1 a 1 cuando vibra. */
export const Movil: React.FC<{ p: V3; ry?: number; pantalla: THREE.Texture; encendido: boolean; vib?: number }> = ({ p, ry = 0, pantalla, encendido, vib = 0 }) => (
  <group position={[p[0] + vib * 0.0022, p[1], p[2] + vib * 0.001]} rotation={[0, ry + vib * 0.006, 0]}>
    <Caja p={[0, 0, 0]} s={[0.092, 0.01, 0.19]} b={0.0048} c="#0C0D11" ru={0.2} me={0.4} />
    <Lamina p={[0, 0.0053, 0]} r={[-Math.PI / 2, 0, 0]} an={0.084} al={0.18} map={pantalla} luz={encendido ? 1 : 0.4} />
    {encendido ? <Halo p={[0, 0.05, 0]} a={0.55} c="#6FA8FF" op={0.22} /> : null}
  </group>
);
export const pintaMovil = (x: CanvasRenderingContext2D, hablando: boolean, t: number, quien = "Primo Dani", linea = "Última llamada: hace 6 años") => {
  const g = x.createLinearGradient(0, 0, 0, 1280);
  g.addColorStop(0, "#16324F");
  g.addColorStop(1, "#0A1420");
  x.fillStyle = g;
  x.fillRect(0, 0, 600, 1280);
  x.textAlign = "center";
  x.fillStyle = "#F2B705";
  x.beginPath();
  x.arc(300, 370, 130, 0, 7);
  x.fill();
  x.fillStyle = "#16324F";
  x.font = `900 150px ${fig.fontFamily}`;
  x.fillText((quien.split(" ").pop() ?? "").slice(0, 1), 300, 424);
  x.fillStyle = "#fff";
  x.font = `900 84px ${fig.fontFamily}`;
  x.fillText(quien, 300, 620);
  x.font = `600 42px ${fig.fontFamily}`;
  x.fillStyle = "#A9C4DD";
  x.fillText(hablando ? "En llamada" : linea, 300, 690);
  if (hablando) {
    x.fillStyle = "#4ADE80";
    for (let i = 0; i < 17; i++) {
      const h = 18 + Math.abs(Math.sin(t * 13 + i * 1.7) * Math.sin(t * 5 + i * 0.6)) * 170;
      x.beginPath();
      x.roundRect(62 + i * 28, 850 - h / 2, 16, h, 8);
      x.fill();
    }
  }
  [["#E5484D", 160], ["#30A46C", 440]].forEach(([c, cx], i) => {
    if (hablando && i) return;
    x.fillStyle = c as string;
    x.beginPath();
    x.arc(hablando ? 300 : (cx as number), 1090, 76, 0, 7);
    x.fill();
    x.fillStyle = "#fff";
    x.save();
    x.translate(hablando ? 300 : (cx as number), 1090);
    x.rotate(i ? -2.36 : 0);
    x.beginPath();
    x.roundRect(-34, -14, 68, 20, 9);
    x.fill();
    x.fillRect(-34, -8, 20, 28);
    x.fillRect(14, -8, 20, 28);
    x.restore();
  });
};

/* ---------- capas 2D ---------- */
const Subs: React.FC<{ T: T; voz: Voz; t: number }> = ({ T, voz, t }) => {
  for (const e of voz.escenas) {
    const q = T.ini[e.id].voz / 30;
    if (t < q - 0.05 || t > T.f(e.id)) continue;
    const pags: (typeof e.palabras)[] = [];
    let act: typeof e.palabras = [];
    e.palabras.forEach((p) => {
      act.push(p);
      if (act.length >= 5 || /[.,;:!?…»]$/.test(p.t)) { pags.push(act); act = []; }
    });
    if (act.length) pags.push(act);
    let i = 0;
    while (i + 1 < pags.length && t >= q + pags[i + 1][0].inicio - 0.04) i++;
    return (
      <div style={{ position: "absolute", top: 292, left: 90, right: 130, textAlign: "center", fontFamily: fig.fontFamily, fontWeight: 900, fontSize: 74, lineHeight: 1.12, letterSpacing: -1 }}>
        {pags[i].map((p, j) => {
          const on = t >= q + p.inicio - 0.04, ya = t >= q + p.fin + 0.03;
          return <span key={j} style={{ color: on && !ya ? "#FFD66B" : "#fff", opacity: on ? 1 : 0, textShadow: "0 3px 14px rgba(0,0,0,.9), 0 0 3px rgba(0,0,0,.9)" }}>{p.t.replace(/[.,;:]+(»?)$/, "$1")}{" "}</span>;
        })}
      </div>
    );
  }
  return null;
};
const Opcion: React.FC<{ y: number; l: string; c: string; a: string; b: string; k: number; viva: boolean }> = ({ y, l, c, a, b, k, viva }) => (
  <div style={{ position: "absolute", left: 90, width: 830, top: y, height: 176, borderRadius: 28, background: "rgba(8,11,20,.88)", border: `5px solid ${viva ? c : "rgba(255,255,255,.18)"}`, display: "flex", alignItems: "center", gap: 32, padding: "0 32px", translate: `${(1 - k) * -1000}px 0`, scale: viva ? "1.03" : "1", fontFamily: fig.fontFamily, color: "#fff" }}>
    <div style={{ width: 112, height: 112, borderRadius: 24, background: c, color: "#0B1020", fontWeight: 900, fontSize: 84, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{l}</div>
    <div><div style={{ fontWeight: 900, fontSize: 54, lineHeight: 1.05 }}>{a}</div><div style={{ fontWeight: 600, fontSize: 40, opacity: 0.75, marginTop: 6 }}>{b}</div></div>
  </div>
);
export type Eleccion = { escena: string; hasta: string; A: [string, string]; B: [string, string] };
/** Subtítulos, viñeta, grano, fundidos y tarjetas A/B. `cortes`: segundos en que se cambia de set (fundido a negro). `oscuro`: tramos con un papel claro detrás del subtítulo. */
const Capas: React.FC<{ T: T; voz: Voz; t: number; fin: number; elige?: Eleccion; cortes?: number[]; oscuro?: [number, number][]; pie: string; pieDesde: number }> = ({ T, voz, t, fin, elige, cortes = [], oscuro = [], pie, pieDesde }) => {
  const f = Math.round(t * 30);
  const ta = elige ? opcionEn(T, elige.escena, "a") : 0, tb = elige ? opcionEn(T, elige.escena, "b") : 0;
  const m = (a: number) => Easing.out(Easing.back(1.2))(lim((t - a) / 0.35));
  const negro = [...cortes.map((c) => interpolate(Math.abs(t - c), [0, 0.16], [1, 0], { extrapolateRight: "clamp" })), interpolate(t, [fin - 0.25, fin], [0, 1], { extrapolateLeft: "clamp" })];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(3,5,12,.72) 0%, rgba(3,5,12,.5) 22%, transparent 36%, transparent 78%, rgba(3,5,12,.45) 100%)" }} />
      {oscuro.some(([a, b]) => t > a && t < b) ? <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(3,5,12,.88) 0%, rgba(3,5,12,.82) 19%, transparent 29%)" }} /> : null}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 52%, transparent 48%, rgba(2,3,8,.62) 100%)" }} />
      <AbsoluteFill style={{ opacity: 0.07, mixBlendMode: "overlay" }}>
        <svg width="1080" height="1920"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.8" seed={f % 12} /></filter><rect width="1080" height="1920" filter="url(#g)" /></svg>
      </AbsoluteFill>
      {elige && t >= ta - 0.1 ? <Opcion y={1085} l="A" c="#5CC8FF" a={elige.A[0]} b={elige.A[1]} k={m(ta - 0.08)} viva={t < tb} /> : null}
      {elige && t >= tb - 0.1 ? <Opcion y={1285} l="B" c="#FFB13D" a={elige.B[0]} b={elige.B[1]} k={m(tb - 0.08)} viva={t < T.s(elige.hasta)} /> : null}
      <Subs T={T} voz={voz} t={t} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(...negro) }} />
      {t > pieDesde ? <div style={{ position: "absolute", bottom: 392, left: 90, width: 830, textAlign: "center", fontFamily: fig.fontFamily, fontWeight: 600, fontSize: 26, color: "rgba(255,255,255,.6)" }}>{pie}</div> : null}
    </AbsoluteFill>
  );
};

const usarFuentes = () => {
  const [ok, pon] = useState(false);
  const [h] = useState(() => delayRender("fuentes"));
  useEffect(() => {
    Promise.all([letra.waitUntilDone(), fig.waitUntilDone(), maq.waitUntilDone()]).then(() => { pon(true); continueRender(h); });
  }, [h]);
  return ok;
};
const GL = { antialias: true, preserveDrawingBuffer: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15 } as const;

export type Parte = "todo" | "imagen" | "voz" | "fondo";
export type PropsReel = PropsVoz & { parte?: Parte };
/** El vídeo entero. `parte`: «todo», «imagen» (sin sonido) o «voz» y «fondo» (solo esa pista, para mezclarlas con mezclar.sh). */
export const Reel: React.FC<PropsReel & {
  extra: Record<string, number>;
  planos: (T: T, fin: number) => Plano[];
  Escena: React.FC<{ t: number; T: T; set: string }>;
  efectos: (T: T) => React.ReactNode;
  capas?: (T: T) => { elige?: Eleccion; cortes?: number[]; oscuro?: [number, number][]; pie: string; pieDesde: number };
}> = ({ voz, videoId, parte = "todo", extra, planos, Escena, efectos, capas }) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames, fps } = useVideoConfig();
  const ok = usarFuentes();
  const t = frame / fps, fin = durationInFrames / fps;
  const T = useMemo(() => (voz ? tiempos(voz, extra) : null), [voz, extra]);
  const ps = useMemo(() => (T ? planos(T, fin) : []), [T, planos, fin]);
  if (!voz || !T) return null;
  return (
    <AbsoluteFill style={{ background: "#05070D" }}>
      {(parte === "todo" || parte === "imagen") && ok ? (
        <>
          <ThreeCanvas width={width} height={height} shadows="soft" gl={GL}>
            <Camara planos={ps} t={t} fin={fin} />
            <Ambiente fuerza={0.28} />
            <color attach="background" args={["#05070D"]} />
            <Escena t={t} T={T} set={ps[planoEn(ps, t)].set} />
          </ThreeCanvas>
          {capas ? <Capas T={T} voz={voz} t={t} fin={fin} {...capas(T)} /> : null}
        </>
      ) : null}
      {parte === "todo" || parte === "voz" ? voz.escenas.map((e) => (
        <Sequence key={e.id} from={T.ini[e.id].voz} layout="none"><Audio src={staticFile(`voz/${videoId}/${e.archivo}`)} volume={0.95} /></Sequence>
      )) : null}
      {parte === "todo" || parte === "fondo" ? efectos(T) : null}
    </AbsoluteFill>
  );
};
