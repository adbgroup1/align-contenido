import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Alain, type PoseAlain } from "../estilos/alain";
import { F } from "../estilos/comun";

// PERFIL de Instagram (26 dic 2026, 2.ª versión): 3 carruseles fijados (1080×1350), historias (1080×1920) y portadas.
// Andrés: solo Alain (en fotos reales y como personaje animado) y lo que hacemos, con nuestro método. Ni la Tía Chuy ni el
// Cochinito. No se vende nada.
// Método: presupuesto que suma cero, una cuenta por cubo, 5 pasos, 4 cubos y 4 perfiles. No se nombra el curso.
// Las fotos están en public/perfil-local/, solo en el Mac (el repo es público).

const C = { tinta: "#10151C", menta: "#35CBA2", crema: "#F7F2E7", gris: "#5E6672", blanco: "#FFFFFF", linea: "#D9D2C2" };
type Tono = "tinta" | "crema" | "menta";
const FONDO: Record<Tono, { bg: string; c: string; acento: string; suave: string; caja: string }> = {
  tinta: { bg: C.tinta, c: C.blanco, acento: C.menta, suave: "#B4BBC5", caja: "#1D2530" },
  crema: { bg: C.crema, c: C.tinta, acento: "#0E8F6E", suave: C.gris, caja: C.blanco },
  menta: { bg: C.menta, c: C.tinta, acento: C.tinta, suave: "#123A30", caja: "#FFFFFF" },
};
const Ctx = React.createContext<{ t: Tono; hist: boolean }>({ t: "crema", hist: false });
const useTono = () => FONDO[React.useContext(Ctx).t];

/* ---------- Piezas ---------- */
// El logo verdadero (public/logo-align.png), teñido según el fondo
const Logo: React.FC<{ color: string }> = ({ color }) => {
  const m = `url(${staticFile("logo-align.png")}) left center / contain no-repeat`;
  return <div style={{ width: 150, height: 78, background: color, mask: m, WebkitMask: m }} />;
};
type Lam = { t?: Tono; hist?: boolean; paso?: string; sigue?: boolean; nota?: string; foto?: string; pos?: string; zoom?: number; abajo?: boolean; mini?: [PoseAlain, number, number, number?]; children: React.ReactNode }; // mini: [pose, alto, x, bottom]
const Lamina: React.FC<Lam> = ({ t = "crema", hist = false, paso, sigue, nota, foto, pos = "50% 30%", zoom = 1, abajo, mini, children }) => {
  const k = FONDO[t];
  return (
    <Ctx.Provider value={{ t, hist }}>
      <AbsoluteFill style={{ background: k.bg, color: k.c, fontFamily: F.inter, overflow: "hidden" }}>
        {foto ? (
          <>
            <Img src={staticFile(`perfil-local/${foto}.jpg`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: String(zoom), transformOrigin: pos }} />
            <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,21,28,.55) 0%, rgba(16,21,28,0) 22%, rgba(16,21,28,0) 38%, rgba(16,21,28,.88) 68%, rgba(16,21,28,.97) 100%)" }} />
          </>
        ) : null}
        {mini ? <Alain entrada={false} pose={mini[0]} alto={mini[1]} x={mini[2]} bottom={mini[3] ?? -14} /> : null}
        <div style={{ position: "absolute", inset: hist ? "260px 76px 290px" : "68px 76px 68px", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 48, flexShrink: 0 }}>
            <Logo color={foto ? C.blanco : t === "tinta" ? C.menta : C.tinta} />
            {paso ? <span style={{ fontSize: 32, fontWeight: 700, color: foto ? C.blanco : k.suave }}>{paso}</span> : null}
          </div>
          <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", justifyContent: abajo ? "flex-end" : "flex-start", paddingTop: 52, paddingBottom: 36 }}>{children}</div>
          {sigue || nota ? (
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", minHeight: 84, gap: 40, flexShrink: 0 }}>
              <span style={{ fontSize: 28, fontWeight: 600, lineHeight: 1.3, color: k.suave, textWrap: "balance" }}>{nota}</span>
              {sigue ? (
                <svg width={84} height={84} viewBox="0 0 84 84" style={{ flexShrink: 0 }}>
                  <circle cx={42} cy={42} r={42} fill={t === "tinta" ? C.menta : C.tinta} />
                  <path d="M24 42 H58 M44 27 L59 42 L44 57" stroke={t === "tinta" ? C.tinta : C.blanco} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : null}
            </div>
          ) : null}
        </div>
      </AbsoluteFill>
    </Ctx.Provider>
  );
};
const T: React.FC<{ s?: number; children: React.ReactNode }> = ({ s = 118, children }) => <div style={{ fontFamily: F.anton, fontSize: s, lineHeight: 1.14, textTransform: "uppercase", textWrap: "balance" }}>{children}</div>;
const P: React.FC<{ s?: number; mt?: number; suave?: boolean; children: React.ReactNode }> = ({ s = 46, mt = 28, suave, children }) => {
  const k = useTono();
  return <div style={{ fontSize: s, fontWeight: 600, lineHeight: 1.32, letterSpacing: -0.6, marginTop: mt, color: suave ? k.suave : undefined, textWrap: "pretty" }}>{children}</div>;
};
const Ac: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: useTono().acento }}>{children}</span>;
const Ante: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ fontSize: 38, fontWeight: 800, color: useTono().acento, marginBottom: 10 }}>{children}</div>;
const Zona: React.FC<{ arriba?: boolean; children: React.ReactNode }> = ({ arriba, children }) => <div style={{ flex: arriba ? undefined : 1, minHeight: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 22, paddingTop: arriba ? 44 : 30 }}>{children}</div>;
const Fila: React.FC<{ n?: React.ReactNode; h: string; p?: string; on?: boolean; v?: string }> = ({ n, h, p, on, v }) => {
  const { t, hist } = React.useContext(Ctx);
  const k = FONDO[t];
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 32, background: on ? C.menta : k.caja, color: on || t !== "tinta" ? C.tinta : C.blanco, borderRadius: 26, padding: hist ? "32px 36px" : "26px 36px" }}>
      {n !== undefined ? <span style={{ fontFamily: F.anton, fontSize: 68, lineHeight: 1.1, minWidth: 48, color: on || t === "menta" ? C.tinta : k.acento }}>{n}</span> : null}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: hist ? 50 : 44, fontWeight: 800, lineHeight: 1.2, letterSpacing: -0.8 }}>{h}</div>
        {p ? <div style={{ fontSize: hist ? 44 : 35, fontWeight: 600, lineHeight: 1.28, marginTop: 6, opacity: 0.78 }}>{p}</div> : null}
      </div>
      {v ? <span style={{ fontFamily: F.anton, fontSize: 58, whiteSpace: "nowrap" }}>{v}</span> : null}
    </div>
  );
};
const AVISO = "Contenido informativo, no es asesoramiento financiero.";
const EJ = "Ejemplo con 2.000 $ al mes. Tus números serán otros.";

/* Cubo que se llena: el dibujo de todo el método */
const Cubo: React.FC<{ nivel: number; w?: number; n?: React.ReactNode; borde?: string }> = ({ nivel, w = 200, n, borde }) => {
  const c = borde ?? useTono().c;
  const y = 40 + (1 - nivel) * 170;
  const id = `c${Math.round(nivel * 100)}${w}`;
  return (
    <svg width={w} height={w * 1.1} viewBox="0 0 200 220" style={{ flexShrink: 0 }}>
      <clipPath id={id}><path d="M18 30 H182 L160 206 Q159 212 152 212 H48 Q41 212 40 206 Z" /></clipPath>
      <rect clipPath={`url(#${id})`} x={0} y={y} width={200} height={220} fill={c === C.tinta && borde ? C.blanco : C.menta} />
      <path d="M18 30 H182 L160 206 Q159 212 152 212 H48 Q41 212 40 206 Z" fill="none" stroke={c} strokeWidth={9} strokeLinejoin="round" />
      <path d="M8 30 H192" stroke={c} strokeWidth={13} strokeLinecap="round" />
      {n !== undefined ? <text x={100} y={156} textAnchor="middle" fontFamily={F.anton} fontSize={92} fill={nivel > 0.5 ? C.tinta : c}>{n}</text> : null}
    </svg>
  );
};

/* ---------- 1 · Alain ---------- */
const ALAIN = [
  <Lamina key={1} t="tinta" foto="retrato" pos="50% 62%" sigue abajo><T s={132}>Nadie me enseñó a manejar <Ac>mi dinero</Ac></T><P s={48} mt={18}>Tuve que construir mi propio sistema.</P></Lamina>,
  <Lamina key={2} t="tinta" foto="parque" pos="50% 40%" paso="1/5" sigue abajo><T>Hola, soy Alain</T><P>Venezolano, ingeniero mecánico y deportista. El último que esperaba acabar hablando de finanzas.</P></Lamina>,
  <Lamina key={3} paso="2/5" sigue mini={["triste", 530, 350]}><T s={124}>Tenía sueldo. Y a fin de mes, <Ac>nada claro</Ac></T><P s={48} mt={30}>En Colorado tuve mi primer sueldo de verdad. El dinero entraba, salía y yo no sabía adónde había ido.</P></Lamina>,
  <Lamina key={4} t="tinta" foto="camina" pos="50% 25%" paso="3/5" sigue abajo><T>En Madrid empecé de cero</T><P>Nuevo país, nueva moneda y sin red de seguridad. Monté un sistema porque no podía permitirme no tenerlo.</P></Lamina>,
  <Lamina key={5} paso="4/5" sigue mini={["presenta", 345, 370]}><T s={112}>Eso es lo que hacemos en <Ac>ALIGN</Ac></T><P>Ayudar a quien nunca estudió finanzas a:</P><Zona arriba><Fila n={1} h="Ordenar su dinero" /><Fila n={2} h="Tener un colchón" /><Fila n={3} h="Invertir con un plan" /></Zona></Lamina>,
  <Lamina key={6} t="tinta" foto="banco" pos="50% 40%" paso="5/5" nota={AVISO} abajo><T>Un video al día, sin palabras raras</T><P>Síguenos y cuéntame: ¿a ti quién te enseñó a manejar el dinero?</P></Lamina>,
];

/* ---------- 2 · El método en 5 pasos ---------- */
const REPARTO: [string, number, string][] = [["Gastos fijos", 900, "#10151C"], ["Compra, luz, transporte", 200, "#3C5A66"], ["Tu salario (tus gustos)", 300, "#35CBA2"], ["Ahorro", 200, "#8FE3CB"], ["Inversión", 400, "#C9BFA6"]];
const Reparto: React.FC = () => (
  <div style={{ display: "flex", gap: 44, height: 610 }}>
    <div style={{ width: 230, display: "flex", flexDirection: "column", gap: 6, borderRadius: 26, overflow: "hidden" }}>{REPARTO.map(([n, v, c]) => <div key={n} style={{ flex: v, background: c }} />)}</div>
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      {REPARTO.map(([n, v, c]) => <div key={n} style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 40, fontWeight: 700 }}><i style={{ width: 30, height: 30, borderRadius: 8, background: c }} /><span style={{ flex: 1 }}>{n}</span><b style={{ fontFamily: F.anton, fontWeight: 400, fontSize: 48 }}>{v} $</b></div>)}
      <div style={{ borderTop: `5px solid ${C.tinta}`, paddingTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 40, fontWeight: 800 }}><span>Sin destino</span><b style={{ fontFamily: F.anton, fontWeight: 400, fontSize: 68, color: "#0E8F6E" }}>0 $</b></div>
    </div>
  </div>
);
const Cuentas: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
    <div style={{ background: C.tinta, color: C.blanco, borderRadius: 24, padding: "24px 56px", fontSize: 44, fontWeight: 800 }}>Cuenta principal · 2.000 $</div>
    <svg width={928} height={90} viewBox="0 0 928 90"><path d="M464 0 V40 M93 90 V40 H835 V90 M278 40 V90 M464 40 V90 M650 40 V90" stroke={C.tinta} strokeWidth={6} fill="none" /></svg>
    <div style={{ display: "flex", width: 928, justifyContent: "space-between" }}>
      {([["Fijos", 900], ["Básicos", 200], ["Tu salario", 300], ["Ahorro", 200], ["Inversión", 400]] as const).map(([n, v]) => (
        <div key={n} style={{ width: 180, textAlign: "center" }}><Cubo nivel={0.25 + v / 1300} w={154} /><div style={{ fontSize: 33, fontWeight: 800, marginTop: 14, whiteSpace: "nowrap" }}>{n}</div><div style={{ fontFamily: F.anton, fontSize: 46 }}>{v} $</div></div>
      ))}
    </div>
  </div>
);
const MESES: [string, string[]][] = [["", ["Ene", "Feb", "Mar", "Abr"]], ["Ingresos", ["2.000", "2.000", "2.200", "2.200"]], ["Fijos", ["900", "900", "900", "950"]], ["Básicos", ["200", "210", "200", "200"]], ["Tu salario", ["300", "300", "300", "300"]], ["Ahorro", ["200", "200", "300", "250"]], ["Inversión", ["400", "390", "500", "500"]]];
const Tabla: React.FC = () => (
  <div style={{ background: C.blanco, borderRadius: 26, padding: "14px 36px" }}>
    {MESES.map(([n, v], i) => <div key={i} style={{ display: "flex", alignItems: "center", height: 82, borderTop: i ? `3px solid ${C.linea}` : undefined, fontSize: 36, fontWeight: i < 2 ? 800 : 600, color: i ? C.tinta : C.gris }}><span style={{ width: 240 }}>{n}</span>{v.map((x, j) => <span key={j} style={{ flex: 1, textAlign: "right" }}>{x}</span>)}</div>)}
  </div>
);
const Paso: React.FC<{ n: number; h: string; p: string; nota?: string; s?: number; mini?: Lam["mini"]; children: React.ReactNode }> = ({ n, h, p, nota, s = 104, mini, children }) => (
  <Lamina paso={`${n}/5`} sigue nota={nota} mini={mini}><Ante>Paso {n}</Ante><T s={s}>{h}</T><P s={44} mt={18}>{p}</P><Zona>{children}</Zona></Lamina>
);
const METODO = [
  <Lamina key={1} t="menta" sigue mini={["presenta", 590, 70]}><T s={176}>Tu dinero, en 5 pasos</T><P s={52}>El método que usamos en ALIGN. Se monta una vez y luego casi va solo.</P><div style={{ position: "absolute", right: 60, bottom: 170 }}><Cubo n={5} nivel={0.72} w={350} borde={C.tinta} /></div></Lamina>,
  <Lamina key={2} t="tinta" sigue><T s={128}>No es controlar gastos. Es <Ac>decidir antes</Ac></T><Zona><Fila h="Sin sistema" p="Miras los gastos cuando ya pasaron. Cada mes empiezas de cero." /><Fila on h="Con sistema" p="El dinero llega ya repartido. Solo miras un número." /></Zona></Lamina>,
  <Paso key={3} n={1} h="Que sume cero" p="Reparte todo lo que entra. Lo que no tiene destino, desaparece." nota={EJ}><Reparto /></Paso>,
  <Paso key={4} n={2} h="Una cuenta por cubo" p="Todo entra por una y se reparte a inicio de mes. Lo montas una sola vez." nota={EJ}><Cuentas /></Paso>,
  <Paso key={5} n={3} h="Mira hacia adelante" p="Apunta los próximos meses. Así decides con tiempo, no con prisa." nota="Ejemplo, en dólares."><Tabla /></Paso>,
  <Paso key={6} n={4} mini={["movil", 660, 50, 150]} h="Vigila un solo número" p="Tu salario: lo que puedes gastar en salir, comer fuera y tus cosas." nota={EJ}><div style={{ marginLeft: 440, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, textAlign: "center" }}><div style={{ fontFamily: F.anton, fontSize: 150, lineHeight: 1.1 }}>300 $</div><Cubo nivel={0.55} w={290} /><div style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.3 }}>Cuando baja, lo ves. El resto ya está en su sitio.</div></div></Paso>,
  <Paso key={7} n={5} h="Mira de dónde vienes" p="Apunta lo que tienes y lo que debes. En unos años verás todo lo que avanzaste."><Fila n={1} h="Al principio, cada semana" p="Para entender tu sistema." /><Fila n={2} h="Después, cada mes" p="Cuando ya lo lees sin esfuerzo." /><Fila n={3} h="Al final, cada tres meses" p="Cuando va solo." /></Paso>,
  <Lamina key={8} t="tinta" foto="estudio" pos="50% 22%" zoom={1.75} nota={AVISO} abajo><T>¿En qué paso estás tú?</T><P>Escribe el número en los comentarios. Guárdalo para montarlo este mes.</P></Lamina>,
];

/* ---------- 3 · Los 4 cubos ---------- */
const CuboL: React.FC<{ n: number; h: string; p: string; d: [string, string][]; nota?: string }> = ({ n, h, p, d, nota }) => (
  <Lamina paso={`${n}/4`} sigue nota={nota}>
    <div style={{ display: "flex", alignItems: "center", gap: 48 }}><Cubo n={n} nivel={0.72} w={230} /><div style={{ flex: 1 }}><Ante>Cubo {n}</Ante><T s={92}>{h}</T></div></div>
    <P s={50} mt={48}>{p}</P><Zona>{d.map(([a, b]) => <Fila key={a} h={a} p={b} />)}</Zona>
  </Lamina>
);
const CUBOS = [
  <Lamina key={1} t="tinta" foto="cerca" pos="50% 55%" sigue abajo><T s={150}>Invertir no es <Ac>el primer paso</Ac></T><P s={48} mt={18}>Es el segundo. Hay 4 cubos y se llenan en orden.</P></Lamina>,
  <CuboL key={2} n={1} h="Emergencias" p="De 3 a 6 meses de gastos fijos. Para no tocar nunca lo invertido." d={[["¿Ingresos estables?", "Unos 3 meses."], ["¿Ingresos que cambian?", "Unos 6 meses."], ["¿Dónde?", "Disponible en 24 a 48 horas. Aquí no buscas ganar."]]} />,
  <CuboL key={3} n={2} h="Jubilación" p="Se mide en décadas. Lo que metes hoy no lo tocas en 20 o 30 años." d={[["Más tiempo", "Tus ganancias también pueden generar ganancias."], ["Más calma", "Hay años para recuperarse de una caída."], ["Empieza pequeño", "Antes de tenerlo todo resuelto."]]} nota="Invertir tiene riesgo: también puedes perder." />,
  <CuboL key={4} n={3} h="Objetivos con fecha" p="Lo que quieres lograr dentro de 3 a 10 años." d={[["Una casa", "La entrada es el ejemplo más común."], ["Un proyecto", "Un negocio, un cambio de vida, una decisión grande."], ["La fecha manda", "Cuanto más cerca está, menos riesgo cabe."]]} nota="Invertir tiene riesgo: también puedes perder." />,
  <CuboL key={5} n={4} h="Ingresos" p="Dinero que genera dinero: dividendos, alquileres o intereses." d={[["¿De dónde sale?", "Casi siempre, del cubo 3 cuando ha crecido."], ["¿Para qué?", "Puede ir llenando los otros cubos."], ["La meta", "Que un día cubra tus gastos."]]} nota="Ningún ingreso está garantizado." />,
  <Lamina key={6} t="tinta" sigue nota="Ejemplo hipotético." mini={["panico", 440, 420]}><T s={124}>El mercado cae <Ac>un 20 %</Ac></T><Zona arriba><Fila h="No sabes para qué es ese dinero" p="Te asustas y vendes. La bajada pasa a ser pérdida." /><Fila on h="Es tu cubo 2, para dentro de 25 años" p="Sigues con tu plan." /></Zona></Lamina>,
  <Lamina key={7} t="menta" nota={AVISO} mini={["piensa", 500, 80, 150]}><T s={150}>¿Qué cubo te toca llenar?</T><P s={52}>El siguiente cubo vacío. Escribe el número y síguenos: un video al día.</P><div style={{ flex: 1, marginLeft: 440, display: "flex", flexWrap: "wrap", alignContent: "center", gap: "24px 60px" }}>{[1, 0.6, 0.25, 0].map((v, i) => <Cubo key={i} n={i + 1} nivel={v} w={190} borde={C.tinta} />)}</div></Lamina>,
];

/* ---------- Historias ---------- */
const Perfil: React.FC<{ n: number; h: string; q: string; v: string; s: string; pose: PoseAlain }> = ({ n, h, q, v, s, pose }) => (
  <Lamina hist paso={`${n} de 4`} mini={[pose, n === 2 ? 480 : 540, 360]}><T s={142}>{h}</T><P s={56} mt={36}>{q}</P><Zona arriba><Fila h="Qué hay detrás" p={v} /><Fila on h="Por dónde empezar" p={s} /></Zona></Lamina>
);
const HISTORIAS = [
  // Alain (1-3)
  <Lamina key="a1" hist t="tinta" foto="parque" pos="42% 40%" abajo><T s={150}>Hola, soy Alain</T><P s={54}>Venezolano, ingeniero mecánico y vivo en Madrid. Nadie me enseñó a manejar mi dinero, así que monté mi propio sistema.</P></Lamina>,
  <Lamina key="a2" hist mini={["presenta", 530, 330]}><T s={140}>Qué hacemos en <Ac>ALIGN</Ac></T><P s={54}>Ayudar a quien nunca estudió finanzas a:</P><Zona arriba><Fila n={1} h="Ordenar su dinero" /><Fila n={2} h="Tener un colchón" /><Fila n={3} h="Invertir con un plan" /></Zona></Lamina>,
  <Lamina key="a3" hist t="tinta" foto="banco" pos="58% 40%" abajo><T s={140}>¿Por dónde empiezo?</T><P s={54}>Por los tres carruseles fijados del perfil. Después, un video al día.</P></Lamina>,
  // Método (4-6)
  <Lamina key="m1" hist t="menta"><T s={150}>El método en 5 pasos</T><Zona><Fila n={1} h="Que sume cero" /><Fila n={2} h="Una cuenta por cubo" /><Fila n={3} h="Mira hacia adelante" /><Fila n={4} h="Vigila un solo número" /><Fila n={5} h="Mira de dónde vienes" /></Zona></Lamina>,
  <Lamina key="m2" hist nota={EJ}><Ante>Paso 1</Ante><T s={140}>Que sume cero</T><P s={52}>Reparte todo lo que entra, antes de gastarlo.</P><Zona><Reparto /></Zona></Lamina>,
  <Lamina key="m3" hist t="tinta" mini={["idea", 520, 360]}><Ante>Tu colchón</Ante><T s={140}>¿Cuánto necesitas?</T><P s={54}>Suma solo lo mínimo para vivir un mes. Después, multiplica:</P><Zona arriba><Fila n="x3" h="Si cobras lo mismo cada mes" /><Fila n="x6" h="Si tus ingresos cambian" /></Zona><P s={48}>Ese es tu fondo de emergencia.</P></Lamina>,
  // Cubos (7-9)
  <Lamina key="c1" hist t="menta"><T s={150}>4 cubos, en este orden</T><Zona><Fila n={1} h="Emergencias" p="Lo urgente, cubierto." /><Fila n={2} h="Jubilación" p="Décadas por delante." /><Fila n={3} h="Objetivos con fecha" p="De 3 a 10 años." /><Fila n={4} h="Ingresos" p="Dinero que genera dinero." /></Zona></Lamina>,
  <Lamina key="c2" hist t="tinta" nota="Ejemplo hipotético." mini={["panico", 740, 400]}><T s={140}>El mercado cae <Ac>un 20 %</Ac></T><Zona arriba><Fila h="No sabes para qué es ese dinero" p="Te asustas y vendes." /><Fila on h="Es para dentro de 25 años" p="Sigues con tu plan." /></Zona></Lamina>,
  <Lamina key="c3" hist><T s={140}>¿Cuál te toca?</T><P s={54}>El siguiente cubo vacío. Siempre.</P><div style={{ flex: 1, display: "flex", flexWrap: "wrap", alignContent: "center", justifyContent: "center", gap: "50px 110px" }}>{[1, 0.6, 0.25, 0].map((v, i) => <Cubo key={i} n={i + 1} nivel={v} w={300} />)}</div></Lamina>,
  // ¿Cuál eres? (10-14)
  <Lamina key="p0" hist t="tinta" foto="cerca" pos="50% 55%" abajo><T s={180}>¿Cuál eres tú?</T><P s={58}>4 formas de llevarse mal con el dinero. Y cómo salir de cada una.</P></Lamina>,
  <Perfil key="p1" pose="sorpresa" n={1} h="El que no mira" q="Le da miedo abrir la app del banco." v="Asusta porque no lo entiende." s="Mirar una vez, con calma. La claridad da tranquilidad." />,
  <Perfil key="p2" pose="billetes" n={2} h="El que solo guarda" q="Gastar le da culpa. No tener, miedo." v="No tiene un plan que le diga que va bien." s="Poner cifras: cuánto es suficiente y para qué." />,
  <Perfil key="p3" pose="carcajada" n={3} h="El «me lo merezco»" q="Cada mal día acaba en una compra." v="Compensa algo que falta en otra parte." s="Preguntarse qué falta de verdad antes de pagar." />,
  <Perfil key="p4" pose="encoge" n={4} h="El «ya lo haré»" q="Empieza el lunes. Nunca dice cuál." v="Su futuro todavía no le importa lo suficiente." s="Escribir una meta concreta, con fecha." />,
];

/* ---------- Portadas de destacadas (Instagram recorta un círculo) ---------- */
const Port: React.FC<{ bg: string; children: React.ReactNode }> = ({ bg, children }) => <AbsoluteFill style={{ background: bg, alignItems: "center", justifyContent: "center", overflow: "hidden", fontFamily: F.anton }}>{children}</AbsoluteFill>;
const PORTADAS = [
  <Port key={1} bg={C.tinta}><Img src={staticFile("perfil-local/parque.jpg")} style={{ position: "absolute", width: 2050, left: -485, top: -720 }} /></Port>,
  <Port key={2} bg={C.menta}><svg width={560} height={560} viewBox="0 0 56 56">{[8, 28, 48].map((y, i) => <g key={y}><circle cx={7} cy={y} r={6} fill={C.tinta} /><path d={`M20 ${y} H${[52, 44, 49][i]}`} stroke={C.tinta} strokeWidth={7} strokeLinecap="round" /></g>)}</svg></Port>,
  <Port key={3} bg={C.crema}><Cubo nivel={0.62} w={540} borde="#10151D" /></Port>,
  <Port key={4} bg={C.tinta}><span style={{ fontSize: 620, lineHeight: 1, color: C.menta }}>?</span></Port>,
];

const hacer = (l: React.ReactNode[]): React.FC => () => <>{l[useCurrentFrame()]}</>;
export const PERFIL = [
  { id: "PERFIL-1-alain", c: hacer(ALAIN), n: ALAIN.length, h: 1350 },
  { id: "PERFIL-2-metodo", c: hacer(METODO), n: METODO.length, h: 1350 },
  { id: "PERFIL-3-cubos", c: hacer(CUBOS), n: CUBOS.length, h: 1350 },
  { id: "PERFIL-historias", c: hacer(HISTORIAS), n: HISTORIAS.length, h: 1920 },
  { id: "PERFIL-portadas", c: hacer(PORTADAS), n: PORTADAS.length, h: 1080 },
];
