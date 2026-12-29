/* PRUEBA (29 dic 2026) · Serie «¿Tú qué harías?» · «La herencia», parte 1. Escenario 3D recorrido por la cámara, desde tus ojos. */
import { Audio } from "@remotion/media";
import { loadFont as cargarCaveat } from "@remotion/google-fonts/Caveat";
import { loadFont as cargarFigtree } from "@remotion/google-fonts/Figtree";
import { loadFont as cargarElite } from "@remotion/google-fonts/SpecialElite";
import { useLoader } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import React, { useEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { Son } from "../estilos/cine";
import { Ambiente, azar, Bola, Caja, Camara, Cap, Cil, Halo, Lamina, lienzo, lim, M, Mano, mezcla, paso, Plano, planoEn, V3 } from "../estilos/escenario";
import { calcularInicios, PropsVoz, Voz } from "../kit";

const letra = cargarCaveat("normal", { weights: ["700"], subsets: ["latin"] });
const fig = cargarFigtree("normal", { weights: ["600", "900"], subsets: ["latin"] });
const maq = cargarElite("normal", { weights: ["400"], subsets: ["latin"] });

export const EXTRA_EJHERENCIA: Record<string, number> = { hook: 0, clausula: 0.05, tio: 0.15, regla: 0.2, firma: 0.75, nombres: 0.3, contaron: 0.45, cajon: 0.25, movil: 0.1, primo: 0.1, justo: 0.25, puerta: 0.45, foto: 0.45, detras: 0.4, eliges: 0.2, sigue: 1.3 };
const DIR = "img/EJ-herencia/";

/* ---------- tiempos absolutos en segundos ---------- */
const tiempos = (voz: Voz) => {
  const ini = calcularInicios(voz, EXTRA_EJHERENCIA);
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
type T = ReturnType<typeof tiempos>;

/* ---------- papeles y pantallas ---------- */
const papel = (x: CanvasRenderingContext2D, w: number, h: number, c = "#F3E9D2") => {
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
const NOMBRES = ["Teresa Montiel", "Julián Ferrer", "Marta Ferrer", "Óscar Montiel"];
const DW = 0.36, DH = 0.51, PW = 1200, PH = 1700; // documento: metros y píxeles
const firmaPt = (u: number): [number, number] => {
  const a = u * Math.PI * 9;
  return [330 + u * 500 + Math.sin(a) * 38, 1525 - Math.sin(a * 0.5 + 0.6) * 52 * (1 - u * 0.45) - Math.cos(a) * 26];
};
const pintaDoc = (x: CanvasRenderingContext2D) => {
  papel(x, PW, PH);
  x.fillStyle = "#2A1C12";
  x.textAlign = "center";
  x.font = `74px ${maq.fontFamily}`;
  x.fillText("HERENCIA", PW / 2, 170);
  x.fillRect(PW / 2 - 230, 200, 460, 5);
  x.textAlign = "left";
  x.font = `58px ${maq.fontFamily}`;
  x.fillText("Recibes: 50.000 €", 130, 330);
  x.font = `54px ${maq.fontFamily}`;
  x.fillText("Condición única:", 130, 470);
  x.fillStyle = "#B3161B";
  x.font = `92px ${maq.fontFamily}`;
  x.fillText("SILENCIO TOTAL", 130, 580);
  x.fillRect(130, 600, 800, 7);
  x.fillStyle = "#2A1C12";
  x.font = `52px ${maq.fontFamily}`;
  x.fillText("Pareja, familia, amigos: nadie.", 130, 700);
  x.fillText("Plazo: 12 meses.", 130, 780);
  x.font = `50px ${maq.fontFamily}`;
  x.fillText("Firma de los herederos", 130, 930);
  NOMBRES.forEach((n, i) => {
    const y = 1035 + i * 105;
    x.save();
    x.translate(170, y);
    x.rotate(-0.02 + azar(i) * 0.03);
    x.fillStyle = "#1D2C66";
    x.font = `700 92px ${letra.fontFamily}`;
    x.fillText(n, 0, 0);
    const an = x.measureText(n).width;
    x.strokeStyle = "#B3161B";
    x.lineWidth = 10;
    x.lineCap = "round";
    x.beginPath();
    x.moveTo(-25, -20 + azar(i + 9) * 10);
    x.lineTo(an + 35, -34 + azar(i + 5) * 14);
    x.moveTo(-10, -38);
    x.lineTo(an + 20, -14);
    x.stroke();
    x.restore();
  });
  x.fillStyle = "#2A1C12";
  x.fillRect(250, 1585, 700, 4);
  x.font = `40px ${maq.fontFamily}`;
  x.fillText("Tú", 170, 1585);
};
const pintaMovil = (x: CanvasRenderingContext2D, hablando: boolean, t: number) => {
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
  x.fillText("D", 300, 424);
  x.fillStyle = "#fff";
  x.font = `900 84px ${fig.fontFamily}`;
  x.fillText("Primo Dani", 300, 620);
  x.font = `600 42px ${fig.fontFamily}`;
  x.fillStyle = "#A9C4DD";
  x.fillText(hablando ? "En llamada" : "Última llamada: hace 6 años", 300, 690);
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
const usarTexturas = () => {
  const [madera, ciudad, retrato, na, nb, foto] = useLoader(THREE.TextureLoader, ["madera.jpg", "ciudad.jpg", "retrato.jpg", "notario-a.webp", "notario-b.webp", "foto.jpg"].map((n) => staticFile(DIR + n)));
  return useMemo(() => {
    for (const x of [madera, ciudad, retrato, na, nb, foto]) {
      x.colorSpace = THREE.SRGBColorSpace;
      x.anisotropy = 16;
    }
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
      suelo: rep(3, 3), mesa: rep(1.1, 0.55), panel: rep(2.6, 0.5), sueloCasa: rep(3.4, 3.4, Math.PI / 2), mesaCasa: rep(0.9, 0.6), 
      ciudad, retrato, na, nb, foto, pOf, pCa,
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
      detras: lienzo(1200, 900, (x) => {
        papel(x, 1200, 900, "#EFE6D3");
        x.fillStyle = "#17171C";
        x.textAlign = "center";
        x.font = `700 176px ${letra.fontFamily}`;
        ["Díselo a tu", "pareja, o se", "lo digo yo."].forEach((l, i) => {
          x.save();
          x.translate(600, 270 + i * 205);
          x.rotate(-0.035);
          x.fillText(l, 0, 0);
          x.restore();
        });
        x.strokeStyle = "#B3161B";
        x.lineWidth = 11;
        x.beginPath();
        x.moveTo(330, 730);
        x.quadraticCurveTo(620, 700, 880, 716);
        x.stroke();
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
  }, [madera, ciudad, retrato, na, nb, foto]);
};
type Tex = ReturnType<typeof usarTexturas>;

/* ---------- objetos ---------- */
const Fajo: React.FC<{ p: V3; ry?: number; tex: Tex; n?: number }> = ({ p, ry = 0, tex, n = 1 }) => (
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
const Lampara: React.FC<{ p: V3; k: number }> = ({ p, k }) => (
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
const Lluvia: React.FC<{ t: number; w: number; h: number }> = ({ t, w, h }) => (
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
const Ventana: React.FC<{ p: V3; r?: V3; an: number; al: number; tex: Tex; t: number; marco?: string }> = ({ p, r, an, al, tex, t, marco = "#3A2415" }) => (
  <group position={p} rotation={r}>
    <Lamina an={an} al={al} map={tex.ciudad} luz={0.85} />
    <Lluvia t={t} w={an} h={al} />
    {[-an / 2, 0, an / 2].map((x) => <Caja key={x} p={[x, 0, 0.03]} s={[0.055, al + 0.05, 0.07]} c={marco} />)}
    {[-al / 2, al * 0.12, al / 2].map((y) => <Caja key={y} p={[0, y, 0.03]} s={[an + 0.05, 0.05, 0.07]} c={marco} />)}
    <Caja p={[0, -al / 2 - 0.04, 0.09]} s={[an + 0.2, 0.05, 0.22]} c={marco} />
  </group>
);
const LIBROS = ["#7A2E2A", "#2D4B6E", "#8B6B2E", "#35543B", "#5A3A5E", "#B9A27A", "#24303F", "#9A4B2A"];
const Libreria: React.FC<{ p: V3; an: number }> = ({ p, an }) => {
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

/* ---------- set 1: la notaría ---------- */
const DOC: V3 = [0, 0.792, 0.2];
const docAMundo = (px: number, py: number): V3 => [DOC[0] + (px / PW - 0.5) * DW, DOC[1], DOC[2] + (py / PH - 0.5) * DH];

const Oficina: React.FC<{ t: number; T: T; tex: Tex; posado?: boolean }> = ({ t, T, tex, posado }) => {
  // la luz parpadea cuando dice «Lo contaron»
  const tl = T.w("contaron", "contaron");
  const k = t > tl - 0.12 && t < tl + 0.75 ? (Math.sin(t * 61) > 0.1 ? 0.25 : 1) : 1;
  const u = posado ? 0.7 : paso(t, T.s("firma") + 0.12, T.f("firma") - 0.25);
  const doc = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = PW;
    c.height = PH;
    const x = c.getContext("2d") as CanvasRenderingContext2D;
    pintaDoc(x);
    const tx = new THREE.CanvasTexture(c);
    tx.colorSpace = THREE.SRGBColorSpace;
    tx.anisotropy = 16;
    return { x, tx };
  }, []);
  // firma: se redibuja en cada fotograma
  useMemo(() => {
    const x = doc.x;
    pintaDoc(x);
    if (u > 0) {
      x.strokeStyle = "#1D2C66";
      x.lineWidth = 9;
      x.lineCap = "round";
      x.lineJoin = "round";
      x.beginPath();
      const n = Math.max(2, Math.round(u * 220));
      for (let i = 0; i <= n; i++) x.lineTo(...firmaPt((i / n) * u));
      x.stroke();
    }
    doc.tx.needsUpdate = true;
  }, [doc, u]);
  const cae = (en: number) => (t < en ? 9 : (1 - Easing.out(Easing.quad)(lim((t - en) / 0.16))) * 0.5);
  const aparta = posado ? 0 : paso(t, T.w("nombres", "encima") - 0.1, T.w("nombres", "encima") + 0.55);
  const [px, py] = firmaPt(u);
  const pluma = docAMundo(px, py);
  const conMano = posado || (t > T.s("firma") - 0.05 && t < T.f("firma") + 0.02);
  const habla = [["regla", "si", 0], ["contaron", "lo", 0]] as const;
  let boca = false;
  for (const [id, w] of habla) {
    const a = T.w(id, w);
    if (t >= a && T.de[id].palabras.some((p) => { const q = T.ini[id].voz / 30; return t >= q + p.inicio && t < q + p.fin && q + p.inicio >= a - 0.01; })) boca = Math.floor(t * 9) % 2 === 0;
  }
  const resp = Math.sin(t * 1.9) * 0.004;
  const tono = mezcla(0.42, 0.96, k);
  const h0 = T.w("hook", "cincuenta");
  return (
    <group>
      <hemisphereLight args={["#6D86C9", "#3A2412", 0.55]} />
      <spotLight position={[-0.55, 2.0, 0.75]} target-position={[0.05, 0.78, 0.1]} angle={0.85} penumbra={0.9} intensity={6.2 * k} color="#FFC98A" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.01} shadow-radius={5} />
      <pointLight position={[-0.62, 1.03, -0.02]} intensity={0.9 * k} color="#FFBE73" distance={4} />
      <pointLight position={[0.9, 1.9, -1.4]} intensity={3.2 * k} color="#FFB163" distance={5} />
      <pointLight position={[-2.0, 1.8, 0.2]} intensity={2.6} color="#6FA0FF" distance={5} />
      {/* sala */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[7, 7]} /><M map={tex.suelo} ru={0.5} c="#B98E6B" /></mesh>
      <mesh position={[0, 1.6, -2.45]} receiveShadow><planeGeometry args={[7, 3.4]} /><M map={tex.pOf} ru={0.9} /></mesh>
      <mesh position={[-2.5, 1.6, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow><planeGeometry args={[7, 3.4]} /><M map={tex.pOf} ru={0.9} /></mesh>
      <mesh position={[2.5, 1.6, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow><planeGeometry args={[7, 3.4]} /><M map={tex.pOf} ru={0.9} /></mesh>
      <Libreria p={[0, 0, -2.2]} an={3.4} />
      <Ventana p={[-2.46, 1.6, -0.5]} r={[0, Math.PI / 2, 0]} an={1.3} al={1.7} tex={tex} t={t} />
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
      <Lampara p={[-0.68, 0.79, -0.14]} k={k} />
      <Lamina p={[DOC[0], DOC[1] + 0.0035, DOC[2]]} r={[-Math.PI / 2, 0, 0]} an={DW} al={DH} map={doc.tx} />
      {/* el sobre tapa las firmas hasta que se nombran */}
      {posado || aparta < 1 ? <Lamina p={[mezcla(-0.005, 0.62, aparta), 0.7995, mezcla(0.303, 0.36, aparta)]} r={[-Math.PI / 2, 0, mezcla(0.03, -0.5, aparta)]} an={0.37} al={0.155} map={tex.sobre} /> : null}
      {/* dinero: cae al ritmo de «cincuenta mil euros» */}
      {([[0.56, 0.1, 5, 0.12, 0], [0.75, 0.12, 5, -0.1, 0.17], [0.6, 0.23, 4, -0.2, 0.34], [0.8, 0.25, 3, 0.25, 0.5], [0.66, 0.36, 3, 0.05, 0.66]] as const).map(([x, z, n, ry, d], i) => (
        <Fajo key={i} p={[x, 0.79 + (posado ? 0 : cae(h0 - 0.15 + d)), z]} ry={ry} n={n} tex={tex} />
      ))}
      {/* retrato del tío */}
      <group position={[-0.36, 0.955, -0.2]} rotation={[-0.16, 0.32, 0]}>
        <Caja p={[0, 0, 0]} s={[0.255, 0.33, 0.02]} b={0.008} c="#B98A2F" me={0.85} ru={0.3} />
        <Lamina p={[0, 0, 0.0115]} an={0.205} al={0.28} map={tex.retrato} />
      </group>
      {/* tintero, sello y timbre */}
      <Cil p={[0.36, 0.815, -0.18]} a={0.032} b={0.038} h={0.05} c="#10131C" ru={0.1} me={0.3} />
      <Cil p={[0.2, 0.812, -0.25]} a={0.025} h={0.04} c="#3A2012" />
      <Bola p={[0.2, 0.862, -0.25]} a={0.024} c="#7A2E2A" ru={0.35} />
      <Bola p={[0.5, 0.798, -0.28]} a={0.05} e={[1, 0.7, 1]} c="#C99B3B" me={0.95} ru={0.2} />
      {/* sillón y notario */}
      <Caja p={[0, 1.2, -1.02]} s={[0.9, 1.25, 0.14]} b={0.07} c="#5B1F22" ru={0.45} />
      {[-0.3, 0, 0.3].map((x) => [0.95, 1.2, 1.45, 1.68].map((y) => <Bola key={`${x}${y}`} p={[x, y, -0.945]} a={0.012} c="#C99B3B" me={0.9} ru={0.3} />))}
      <Lamina p={[0, 1.243 + resp, -0.62]} r={[-0.03, 0, Math.sin(t * 0.8) * 0.006]} an={0.8 * 0.95} al={1.2 * 0.95} map={boca ? tex.nb : tex.na} luz={tono} recorte />
      {/* tu mano firmando */}
      {conMano ? (
        <group position={pluma}>
          <group rotation={[0, 0.0, 0]}>
            <Cil p={[0.022, 0.062, 0.032]} a={0.0058} b={0.0045} h={0.13} r={[0.45, 0, -0.32]} c="#14203F" ru={0.15} me={0.4} />
            <Cil p={[0.0015, 0.0055, 0.002]} a={0.0042} b={0.0006} h={0.016} r={[0.45, 0, -0.32]} c="#E7C25A" me={1} ru={0.2} />
            <Mano p={[0.05, 0.036, 0.066]} r={[0.12, 0.42, -0.5]} cierre={0.82} pulgar={0.75} />
          </group>
        </group>
      ) : null}
    </group>
  );
};

/* ---------- la foto: tú, de espaldas, vista desde la ventana ---------- */
const TuDeEspaldas: React.FC = () => (
  <group position={[0.06, 0, 1.0]}>
    <Cap p={[0, 0.9, 0]} a={0.17} l={0.28} c="#3F6EA8" ru={0.95} />
    <Cap p={[0, 1.08, 0]} a={0.085} l={0.24} r={[0, 0, Math.PI / 2]} c="#3F6EA8" ru={0.95} />
    <Cap p={[0.2, 0.96, -0.2]} a={0.055} l={0.34} r={[1.1, 0, 0.3]} c="#3F6EA8" ru={0.95} />
    <Cap p={[-0.2, 0.95, -0.16]} a={0.055} l={0.32} r={[1.0, 0, -0.2]} c="#3F6EA8" ru={0.95} />
    <Cil p={[0, 1.2, 0]} a={0.05} h={0.12} c="#C98A63" />
    <Bola p={[0, 1.36, -0.02]} a={0.135} c="#C98A63" />
    {Array.from({ length: 34 }, (_, i) => {
      const y = 1 - (i / 33) * 1.35, q = Math.sqrt(Math.max(0, 1 - y * y)), g = i * 2.4;
      const z = Math.sin(g) * q;
      return z < -0.45 && y < 0.6 ? null : <Bola key={i} p={[Math.cos(g) * q * 0.105, 1.385 + y * 0.095, z * 0.1 + 0.02]} a={0.062} c={i % 3 ? "#2B1B14" : "#3A251A"} ru={0.95} />;
    })}
    <Caja p={[0, 0.5, 0.05]} s={[0.5, 0.08, 0.5]} c="#3A2012" />
  </group>
);

/* ---------- set 2: tu casa ---------- */
const PUERTA_Z = -3;
const FOTO_W = 0.24, FOTO_H = 0.18;
const Casa: React.FC<{ t: number; T: T; tex: Tex }> = ({ t, T, tex }) => {
  const tm = T.s("movil");
  const suena = t > tm && t < T.s("primo");
  const hablando = t >= T.s("primo") && t < T.s("justo");
  const vib = suena && (t - tm) % 1.15 < 0.62 ? Math.sin(t * 210) : 0;
  const pant = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 600;
    c.height = 1280;
    const tx = new THREE.CanvasTexture(c);
    tx.colorSpace = THREE.SRGBColorSpace;
    tx.anisotropy = 16;
    return { x: c.getContext("2d") as CanvasRenderingContext2D, tx };
  }, []);
  const encendido = suena || hablando;
  useMemo(() => {
    if (encendido) pintaMovil(pant.x, hablando, t);
    else {
      pant.x.fillStyle = "#07090D";
      pant.x.fillRect(0, 0, 600, 1280);
    }
    pant.tx.needsUpdate = true;
  }, [pant, encendido, hablando, hablando ? t : 0]);
  // cajón: abierto, entra el sobre, se cierra
  const c0 = T.s("cajon"), c1 = T.f("cajon");
  const abre = 0.3 * (1 - paso(t, c1 - 0.62, c1 - 0.2));
  const mete = paso(t, c0 + 0.1, c0 + 1.25);
  const suelta = paso(t, c0 + 1.3, c0 + 1.7);
  // la sombra tras la puerta y la foto que se cuela
  const p0 = T.s("puerta"), f0 = T.s("foto"), d0 = T.s("detras"), e0 = T.s("eliges");
  const llega = paso(t, p0 + 0.05, p0 + 0.7);
  const desliza = Easing.out(Easing.cubic)(lim((t - T.w("puerta", "pasa")) / 0.85));
  const pies = t > p0 ? mezcla(0.75, 0.03, llega) : 0.9;
  const sombra = t > p0 && t < e0 + 40;
  const enMano = t >= f0 && t < e0;
  const gira = paso(t, d0 - 0.02, d0 + 0.55);
  const sube = Easing.out(Easing.cubic)(lim((t - f0) / 0.5));
  const rendija = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 416;
    c.height = 256;
    return { x: c.getContext("2d") as CanvasRenderingContext2D, tx: new THREE.CanvasTexture(c) };
  }, []);
  useMemo(() => {
    const x = rendija.x, X = (m: number) => (m / 1.3 + 0.5) * 416;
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
    if (sombra) for (const d of [-0.1, 0.1]) {
      x.beginPath();
      x.moveTo(X(pies + d - 0.045), -20);
      x.lineTo(X(pies + d + 0.045), -20);
      x.lineTo(X((pies + d) * 1.3 + 0.07), 256);
      x.lineTo(X((pies + d) * 1.3 - 0.07), 256);
      x.fill();
    }
    x.filter = "none";
    rendija.tx.needsUpdate = true;
  }, [rendija, pies, sombra]);
  return (
    <group>
      <hemisphereLight args={["#8FA6DE", "#4A3522", 0.85]} />
      <spotLight position={[0, 2.35, 0]} target-position={[0, 0, -0.1]} angle={0.95} penumbra={0.85} intensity={13} color="#FFCB8E" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.012} shadow-radius={5} />
      <pointLight position={[1.4, 1.7, -0.6]} intensity={1.9} color="#FFC07A" distance={4} />
      <pointLight position={[-2.1, 1.7, -0.9]} intensity={2.3} color="#6FA0FF" distance={5} />
      {encendido ? <pointLight position={[0.0, 0.95, 0.1]} intensity={0.35} color="#7FB2FF" distance={1.4} /> : null}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -0.5]} receiveShadow><planeGeometry args={[7, 8]} /><M map={tex.sueloCasa} c="#D9AE86" ru={0.45} /></mesh>
      {/* pared del fondo, con hueco para la puerta */}
      {[[-1.515, 2.37], [1.715, 1.97]].map(([x, w]) => <mesh key={x} position={[x, 1.5, PUERTA_Z]} receiveShadow><planeGeometry args={[w, 3]} /><M map={tex.pCa} ru={0.95} /></mesh>)}
      <mesh position={[0.2, 2.58, PUERTA_Z]} receiveShadow><planeGeometry args={[1.4, 0.84]} /><M map={tex.pCa} ru={0.95} /></mesh>
      <mesh position={[-2.6, 1.5, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow><planeGeometry args={[8, 3]} /><M map={tex.pCa} ru={0.95} /></mesh>
      <mesh position={[2.6, 1.5, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow><planeGeometry args={[8, 3]} /><M map={tex.pCa} ru={0.95} /></mesh>
      <Caja p={[-1.55, 0.07, PUERTA_Z + 0.02]} s={[2.3, 0.14, 0.03]} c="#E7DCC6" />
      <Caja p={[1.75, 0.07, PUERTA_Z + 0.02]} s={[2.0, 0.14, 0.03]} c="#E7DCC6" />
      {/* puerta */}
      <mesh position={[0.2, 0.05, PUERTA_Z - 0.16]}><planeGeometry args={[1.0, 0.16]} /><meshBasicMaterial color={new THREE.Color("#FFD58A").multiplyScalar(1.6)} toneMapped={false} /></mesh>
      {sombra ? [-0.1, 0.1].map((dx) => <Caja key={dx} p={[0.2 + pies + dx, 0.05, PUERTA_Z - 0.1]} s={[0.1, 0.14, 0.05]} b={0.02} c="#000000" sombra={false} />) : null}
      <Caja p={[0.2, 1.085, PUERTA_Z]} s={[0.96, 2.09, 0.05]} b={0.004} c="#4F8C98" ru={0.45} />
      {[[1.62, 0.62], [0.62, 0.72]].map(([y, h]) => <Caja key={y} p={[0.2, y, PUERTA_Z + 0.025]} s={[0.66, h, 0.02]} b={0.008} c="#3B7480" ru={0.45} />)}
      {[-0.31, 0.71].map((x) => <Caja key={x} p={[x, 1.08, PUERTA_Z + 0.02]} s={[0.09, 2.18, 0.1]} c="#E7DCC6" />)}
      <Caja p={[0.2, 2.17, PUERTA_Z + 0.02]} s={[1.11, 0.09, 0.1]} c="#E7DCC6" />
      <Cil p={[0.56, 1.03, PUERTA_Z + 0.05]} a={0.026} h={0.03} r={[Math.PI / 2, 0, 0]} c="#C99B3B" me={0.95} ru={0.2} />
      <group position={[0.56, 1.03, PUERTA_Z + 0.085]} rotation={[0, 0, 0.62 * paso(t, T.s("sigue") + 1.85, T.s("sigue") + 2.5)]}>
        <Cap p={[-0.05, 0, 0]} a={0.011} l={0.1} r={[0, 0, Math.PI / 2]} c="#C99B3B" me={0.95} ru={0.2} />
      </group>
      <Cil p={[0.2, 1.5, PUERTA_Z + 0.032]} a={0.014} h={0.02} r={[Math.PI / 2, 0, 0]} c="#C99B3B" me={0.95} ru={0.2} />
      {/* luz del rellano en el suelo, cortada por los pies */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.2, 0.004, PUERTA_Z + 0.43]}>
        <planeGeometry args={[1.3, 0.8]} />
        <meshBasicMaterial map={rendija.tx} transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>
      {t >= T.w("puerta", "pasa") && !enMano && t < f0 ? (
        <Lamina p={[mezcla(0.24, 0.3, desliza), 0.009, mezcla(PUERTA_Z - 0.12, PUERTA_Z + 0.62, desliza)]} r={[-Math.PI / 2, 0, mezcla(0, 0.5, desliza)]} an={FOTO_W} al={FOTO_H} map={tex.foto} tinte="#C9C9C9" />
      ) : null}
      {/* muebles */}
      <Ventana p={[-2.56, 1.6, -1]} r={[0, Math.PI / 2, 0]} an={1.4} al={1.5} tex={tex} t={t} marco="#E7DCC6" />
      <mesh position={[0, 0.74, 0]} castShadow receiveShadow><boxGeometry args={[1.5, 0.045, 0.85]} /><M map={tex.mesaCasa} c="#F0C194" ru={0.55} /></mesh>
      {[[-0.67, -0.35], [0.67, -0.35], [-0.67, 0.35], [0.67, 0.35]].map(([x, z]) => <Cil key={`${x}${z}`} p={[x, 0.36, z]} a={0.03} b={0.02} h={0.72} c="#A9713F" />)}
      {/* lámpara de techo */}
      <Cil p={[0, 2.55, -0.05]} a={0.006} h={0.9} c="#222222" sombra={false} />
      <mesh position={[0, 2.05, -0.05]}><coneGeometry args={[0.22, 0.2, 32, 1, true]} /><meshStandardMaterial color="#C24A2E" emissive="#C24A2E" emissiveIntensity={0.25} side={THREE.DoubleSide} roughness={0.5} /></mesh>
      <Bola p={[0, 1.98, -0.05]} a={0.045} c="#FFF3D6" em="#FFD48A" ei={3} />
      <Halo p={[0, 1.97, 0]} a={0.9} op={0.4} />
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
        <group position={[0.02, 0, t < c1 + 0.05 && t > c0 - 1 ? abre : 0]}>
          <Caja p={[0, 0.42, 0]} s={[0.98, 0.02, 0.42]} c="#B98A5C" />
          {[-0.49, 0.49].map((x) => <Caja key={x} p={[x, 0.52, 0]} s={[0.02, 0.2, 0.42]} c="#B98A5C" />)}
          <Caja p={[0, 0.555, 0.235]} s={[1.02, 0.32, 0.03]} b={0.01} c="#9A6436" ru={0.4} />
          {[-0.25, 0.25].map((x) => <Bola key={x} p={[x, 0.56, 0.265]} a={0.022} c="#C99B3B" me={0.95} ru={0.2} />)}
          {t > c0 - 1 ? <Lamina p={[0.05, mezcla(1.02, 0.45, paso(mete, 0.45, 1)), mezcla(0.42, 0.0, paso(mete, 0, 0.6))]} r={[-Math.PI / 2 + (1 - mete) * 0.35, 0, 0.12]} an={0.34} al={0.225} map={tex.sobre} ambos /> : null}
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
      {t > c0 - 0.5 && t < c1 ? <Mano p={[1.66, mezcla(1.045, 0.5, paso(mete, 0.45, 1)) + suelta * 0.6, mezcla(-2.08, -2.5, paso(mete, 0, 0.6)) + abre - 0.18 + suelta * 0.4]} r={[-0.5, 0.05, 0]} cierre={0.32} pulgar={0.8} e={1.15} /> : null}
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
      {/* móvil */}
      <group position={[0.02 + vib * 0.0022, 0.768, 0.1 + vib * 0.001]} rotation={[0, -0.16 + vib * 0.006, 0]}>
        <Caja p={[0, 0, 0]} s={[0.092, 0.01, 0.19]} b={0.0048} c="#0C0D11" ru={0.2} me={0.4} />
        <Lamina p={[0, 0.0053, 0]} r={[-Math.PI / 2, 0, 0]} an={0.084} al={0.18} map={pant.tx} luz={encendido ? 1 : 0.4} />
        {encendido ? <Halo p={[0, 0.05, 0]} a={0.55} c="#6FA8FF" op={0.22} /> : null}
      </group>
      {/* la foto en tu mano (delante de la puerta) */}
      {enMano ? (
        <group position={[0.2, mezcla(0.75, 1.14, sube), -1.35]} rotation={[mezcla(-0.9, -0.12, sube), 0, Math.sin(t * 1.3) * 0.012]}>
          <group rotation={[0, gira * Math.PI, 0]}>
            <Caja p={[0, 0, 0]} s={[FOTO_W * 1.5, FOTO_H * 1.5, 0.002]} b={0.0005} c="#F4EFE3" />
            <Lamina p={[0, 0.004, 0.0016]} an={FOTO_W * 1.42} al={FOTO_H * 1.36} map={tex.foto} luz={0.92} />
            <Lamina p={[0, 0, -0.0016]} r={[0, Math.PI, 0]} an={FOTO_W * 1.5} al={FOTO_H * 1.5} map={tex.detras} />
          </group>
          <Mano p={[0.12, -0.175, -0.035]} r={[1.15, 0.25, 0.35]} cierre={0.2} pulgar={0.25} e={1.12} />
        </group>
      ) : null}
    </group>
  );
};

/* ---------- los planos ---------- */
const planosDe = (T: T, fin: number): Plano[] => {
  const pre = 0.06;
  return [
    // gancho: el dinero cae delante de ti con el notario detrás; al decir la condición, salto al papel
    { en: 0, set: "of", de: { p: [1.0, 1.34, 1.55], m: [0.3, 1.13, 0], f: 44 }, a: { p: [0.98, 1.2, 1.2], m: [0.4, 1.03, 0.02], f: 44 }, modo: "frena" },
    { en: T.w("hook", "con") - pre, set: "of", de: { p: [0.1, 1.85, 0.62], m: [0.0, 0.79, 0.12], f: 42, r: 0.07 }, a: { p: [-0.01, 1.5, 0.38], m: [-0.02, 0.79, 0.08], f: 38 }, modo: "suave" },
    { en: T.s("clausula"), set: "of", de: { p: [-0.12, 1.2, 0.68], m: [-0.02, 0.79, 0.12], f: 40, r: 0.06 }, a: { p: [0.07, 1.2, 0.7], m: [0.0, 0.79, 0.14], f: 40, r: -0.03 }, modo: "lineal" },
    { en: T.s("tio"), set: "of", de: { p: [-0.02, 1.08, 0.55], m: [-0.34, 0.97, -0.2], f: 40 }, a: { p: [-0.24, 1.0, 0.24], m: [-0.36, 0.975, -0.2], f: 40 }, modo: "suave" },
    { en: T.s("regla"), set: "of", de: { p: [0.42, 1.28, 1.42], m: [0.05, 1.24, -0.6], f: 46 }, a: { p: [0.12, 1.36, 0.62], m: [0.0, 1.47, -0.62], f: 42 }, modo: "suave" },
    { en: T.s("firma"), set: "of", de: { p: [-0.12, 1.12, 0.86], m: [0.0, 0.81, 0.4], f: 42 }, a: { p: [-0.03, 1.08, 0.8], m: [0.03, 0.81, 0.4], f: 40 }, modo: "suave" },
    { en: T.s("nombres"), set: "of", de: { p: [0.02, 1.3, 0.72], m: [0.0, 0.79, 0.38], f: 40 }, a: { p: [-0.04, 1.28, 0.56], m: [-0.035, 0.79, 0.25], f: 38, r: -0.03 }, modo: "suave", hasta: T.w("nombres", "los") },
    { en: T.w("nombres", "los") - pre, set: "of", de: { p: [-0.34, 0.95, 0.66], m: [-0.03, 0.79, 0.25], f: 34, r: 0.1 }, a: { p: [-0.2, 0.97, 0.66], m: [-0.03, 0.79, 0.25], f: 32, r: 0.05 } },
    { en: T.s("contaron"), set: "of", de: { p: [0, 1.36, 0.7], m: [0, 1.45, -0.62], f: 40 }, a: { p: [0.02, 1.44, 0.2], m: [0, 1.53, -0.62], f: 38 }, modo: "suave" },
    // casa
    { en: T.s("cajon"), set: "ca", de: { p: [1.2, 1.75, -0.95], m: [1.55, 0.78, -2.4], f: 48 }, a: { p: [1.35, 1.6, -1.2], m: [1.57, 0.74, -2.4], f: 44 }, modo: "suave" },
    { en: T.s("movil"), set: "ca", de: { p: [-0.5, 0.98, 0.78], m: [0.12, 0.84, -0.1], f: 44 }, a: { p: [-0.22, 1.02, 0.52], m: [0.02, 0.8, 0.06], f: 42 }, modo: "suave", hasta: T.w("movil", "es") },
    { en: T.w("movil", "es") - pre, set: "ca", de: { p: [0.0, 1.12, 0.33], m: [0.02, 0.78, 0.085], f: 40, r: -0.1 }, a: { p: [0.015, 1.06, 0.28], m: [0.02, 0.775, 0.085], f: 40, r: -0.16 }, modo: "lineal" },
    { en: T.s("primo"), set: "ca", de: { p: [0.18, 0.97, 0.46], m: [0.02, 0.79, 0.07], f: 38, r: 0.1 }, a: { p: [0.07, 1.04, 0.42], m: [0.03, 0.785, 0.075], f: 38, r: 0.0 }, modo: "suave" },
    { en: T.s("justo"), set: "ca", de: { p: [0.45, 1.3, 0.2], m: [1.4, 0.85, -2.4], f: 44 }, a: { p: [1.15, 1.05, -1.0], m: [1.57, 0.7, -2.4], f: 38 }, modo: "suave" },
    { en: T.s("puerta"), set: "ca", de: { p: [0.05, 0.95, -0.3], m: [0.2, 0.7, -3], f: 48 }, a: { p: [0.14, 0.32, -1.35], m: [0.24, 0.17, -2.85], f: 42 }, modo: "suave", hasta: T.w("puerta", "pasa") + 0.5 },
    { en: T.s("foto"), set: "ca", de: { p: [0.2, 1.24, -0.28], m: [0.2, 1.15, -1.35], f: 44 }, a: { p: [0.2, 1.2, -0.5], m: [0.2, 1.17, -1.35], f: 42 }, modo: "suave" },
    { en: T.s("detras"), set: "ca", de: { p: [0.2, 1.22, -0.4], m: [0.2, 1.17, -1.35], f: 44 }, a: { p: [0.2, 1.19, -0.55], m: [0.2, 1.175, -1.35], f: 42 }, modo: "suave" },
    { en: T.s("eliges"), set: "ca", de: { p: [-0.05, 1.35, 0.1], m: [0.2, 0.42, -3], f: 50 }, a: { p: [0.18, 0.85, -0.95], m: [0.22, 0.02, -3], f: 46 }, modo: "lineal" },
    { en: T.s("sigue"), set: "ca", de: { p: [0.3, 1.2, -1.75], m: [0.47, 0.98, -3], f: 42 }, a: { p: [0.42, 1.12, -2.2], m: [0.49, 0.99, -3], f: 40 }, modo: "suave", hasta: fin },
  ];
};

const Mundo: React.FC<{ voz: Voz; t: number; fin: number; posado?: boolean }> = ({ voz, t, fin, posado }) => {
  const T = useMemo(() => tiempos(voz), [voz]);
  const planos = useMemo(() => (posado ? [{ en: 0, set: "of", de: { p: [-1.25, 1.95, 2.45], m: [0.02, 1.12, -0.05], f: 36, r: -0.07 }, mano: 0 } as Plano] : planosDe(T, fin)), [T, fin, posado]);
  const tex = usarTexturas();
  const set = planos[planoEn(planos, t)].set;
  return (
    <>
      <Camara planos={planos} t={t} fin={fin} />
      <Ambiente fuerza={0.28} />
      <color attach="background" args={["#05070D"]} />
      {set === "of" ? <Oficina t={t} T={T} tex={tex} posado={posado} /> : <Casa t={t} T={T} tex={tex} />}
      {posado ? <TuDeEspaldas /> : null}
    </>
  );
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
const Capas: React.FC<{ voz: Voz; t: number; fin: number }> = ({ voz, t, fin }) => {
  const T = useMemo(() => tiempos(voz), [voz]);
  const f = Math.round(t * 30);
  const ta = T.w("eliges", "la"), tb = T.w("eliges", "la", 1);
  const m = (a: number) => Easing.out(Easing.back(1.2))(lim((t - a) / 0.35));
  const corte = T.s("cajon");
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(3,5,12,.72) 0%, rgba(3,5,12,.5) 22%, transparent 36%, transparent 78%, rgba(3,5,12,.45) 100%)" }} />
      {t > T.s("firma") && t < T.s("contaron") ? <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(3,5,12,.88) 0%, rgba(3,5,12,.82) 19%, transparent 29%)" }} /> : null}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 52%, transparent 48%, rgba(2,3,8,.62) 100%)" }} />
      <AbsoluteFill style={{ opacity: 0.07, mixBlendMode: "overlay" }}>
        <svg width="1080" height="1920"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.8" seed={f % 12} /></filter><rect width="1080" height="1920" filter="url(#g)" /></svg>
      </AbsoluteFill>
      {t >= ta - 0.1 ? <Opcion y={1085} l="A" c="#5CC8FF" a="Se lo cuentas" b="Adiós a los 50.000 €" k={m(ta - 0.08)} viva={t < tb} /> : null}
      {t >= tb - 0.1 ? <Opcion y={1285} l="B" c="#FFB13D" a="Te callas" b="Y averiguas quién es" k={m(tb - 0.08)} viva={t < T.s("sigue")} /> : null}
      <Subs T={T} voz={voz} t={t} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(interpolate(Math.abs(t - corte), [0, 0.16], [1, 0], { extrapolateRight: "clamp" }), interpolate(t, [fin - 0.25, fin], [0, 1], { extrapolateLeft: "clamp" })) }} />
      {t > T.s("eliges") ? <div style={{ position: "absolute", bottom: 392, left: 90, width: 830, textAlign: "center", fontFamily: fig.fontFamily, fontWeight: 600, fontSize: 26, color: "rgba(255,255,255,.6)" }}>Parte 1 · Historia inventada</div> : null}
    </AbsoluteFill>
  );
};

const Sonido: React.FC<{ voz: Voz; videoId: string; pista: "todo" | "voz" | "fondo" }> = ({ voz, videoId, pista }) => {
  const T = tiempos(voz);
  const h = T.w("hook", "cincuenta") - 0.15;
  const S = "herencia/";
  const tm = T.s("movil");
  return (
    <>
      {(pista === "fondo" ? [] : voz.escenas).map((e) => (
        <Sequence key={e.id} from={T.ini[e.id].voz} layout="none"><Audio src={staticFile(`voz/${videoId}/${e.archivo}`)} volume={0.95} /></Sequence>
      ))}
      {pista === "voz" ? null : <>
      <Audio src={staticFile(`sfx/${S}tension.mp3`)} volume={0.55} />
      <Son f="lluvia.wav" vol={0.14} dur={T.f("contaron")} />
      {[0, 0.17, 0.34, 0.5, 0.66].map((d) => <Son key={d} f={`${S}fajo.wav`} en={h + d + 0.13} vol={0.55} dur={1} />)}
      <Son f={`${S}golpe.wav`} en={T.w("hook", "con") - 0.06} vol={0.6} dur={2.5} />
      <Son f={`${S}golpe.wav`} en={T.s("tio")} vol={0.35} dur={2.5} />
      <Son f={`${S}pluma.wav`} en={T.s("firma") + 0.12} vol={0.55} dur={T.f("firma") - T.s("firma") - 0.35} />
      <Son f={`${S}desliza.wav`} en={T.w("nombres", "encima") - 0.1} vol={0.5} dur={0.8} />
      <Son f={`${S}golpe.wav`} en={T.w("nombres", "los") - 0.06} vol={0.7} dur={2.5} />
      <Son f={`${S}chispa.wav`} en={T.w("contaron", "contaron") - 0.1} vol={0.45} dur={1} />
      <Son f={`${S}cajon.wav`} en={T.f("cajon") - 0.62} vol={0.6} dur={1} />
      {[0, 1.15, 2.3, 3.45, 4.6].filter((d) => tm + d + 0.3 < T.s("primo")).map((d) => <Son key={d} f={`${S}vibra.wav`} en={tm + d} vol={0.5} dur={0.7} />)}
      <Son f={`${S}golpe.wav`} en={T.s("justo")} vol={0.6} dur={2.5} />
      <Son f={`${S}pasos.wav`} en={T.s("puerta") - 0.1} vol={0.6} dur={1.4} />
      <Son f={`${S}desliza.wav`} en={T.w("puerta", "pasa")} vol={0.7} dur={1.2} />
      <Son f={`${S}golpe.wav`} en={T.w("foto", "eres")} vol={0.8} dur={2.5} />
      <Son f={`${S}desliza.wav`} en={T.s("detras")} vol={0.4} dur={0.8} />
      <Son f="extra/bombo.wav" en={T.w("eliges", "la") - 0.1} vol={0.3} />
      <Son f="extra/bombo.wav" en={T.w("eliges", "la", 1) - 0.1} vol={0.3} />
      <Son f="toc-toc.wav" en={T.s("sigue") + 1.05} vol={0.9} />
      </>}
    </>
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

/** `parte`: «todo» (normal), «imagen» (sin sonido) o «voz» y «fondo» (solo esa pista de audio, para mezclarlas aparte). */
export const EJHerencia: React.FC<PropsVoz & { parte?: "todo" | "imagen" | "voz" | "fondo"; posado?: boolean }> = ({ voz, videoId, parte = "todo", posado }) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames, fps } = useVideoConfig();
  const ok = usarFuentes();
  if (!voz) return null;
  const t = frame / fps, fin = durationInFrames / fps;
  return (
    <AbsoluteFill style={{ background: "#05070D" }}>
      {(parte === "todo" || parte === "imagen") && ok ? (
        <>
          <ThreeCanvas width={width} height={height} shadows="soft" gl={GL}>
            <Mundo voz={voz} t={t} fin={fin} posado={posado} />
          </ThreeCanvas>
          {posado ? null : <Capas voz={voz} t={t} fin={fin} />}
        </>
      ) : null}
      {parte !== "imagen" && !posado ? <Sonido voz={voz} videoId={videoId} pista={parte} /> : null}
    </AbsoluteFill>
  );
};
