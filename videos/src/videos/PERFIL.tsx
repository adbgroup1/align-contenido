import React from "react";
import { AbsoluteFill, Freeze, useCurrentFrame } from "remotion";
import { Alain, type PoseAlain } from "../estilos/alain";
import { F } from "../estilos/comun";
import { Cochinito, Tarjeta } from "../estilos/objetos";
import { Calcu } from "./W50-20";
import { TiaChuy } from "./W51-04";

// PERFIL de Instagram (26 dic 2026): 3 carruseles fijados (1080×1350), historias (1080×1920) y portadas de destacadas.
// Un fotograma por lámina. Objetivo: que quien entra al perfil siga la cuenta. No se vende nada.
// Cálculos: 1.000/1,04^10 = 676 · 1.000×1,3^3 = 2.197 · 100/mes al 7 % anual (mensual): 17.308 a 10 años, 121.997 a 30 ·
// pizza de 30 cm = 707 cm², dos de 20 cm = 628 cm² · 1e9 s = 31,7 años · 0,01×2^29 = 5.368.709 · 3×3.650 = 10.950.

const C = { tinta: "#10151C", menta: "#35CBA2", amarillo: "#FFCB3D", violeta: "#6A4CF5", crema: "#FFF6E3", coral: "#FF6B57", blanco: "#FFFFFF" };
type Fmt = { h: number; top: number; bottom: number };
const POST: Fmt = { h: 1350, top: 64, bottom: 64 };
const HIST: Fmt = { h: 1920, top: 270, bottom: 300 };

/* ---------- Piezas ---------- */
const Marco: React.FC<{ bg: string; fmt?: Fmt; claro?: boolean; paso?: string; sigue?: boolean; children: React.ReactNode }> = ({ bg, fmt = POST, claro, paso, sigue, children }) => {
  const c = claro ? C.blanco : C.tinta;
  return (
    <AbsoluteFill style={{ background: bg, color: c, fontFamily: F.inter, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: `radial-gradient(${c} 3px, transparent 3.5px)`, backgroundSize: "36px 36px", opacity: 0.08 }} />
      {children}
      <div style={{ position: "absolute", top: fmt.top, left: 72, fontSize: 46, fontWeight: 900, letterSpacing: -2.5, lineHeight: 1 }}>align</div>
      {paso ? <div style={{ position: "absolute", top: fmt.top + 4, right: 72, fontSize: 34, fontWeight: 800 }}>{paso}</div> : null}
      {sigue ? (
        <svg width={104} height={104} viewBox="0 0 104 104" style={{ position: "absolute", right: 64, bottom: fmt.bottom - 6 }}>
          <circle cx={52} cy={52} r={48} fill={C.tinta} stroke={C.blanco} strokeWidth={claro ? 5 : 0} />
          <path d="M28 52 H74 M54 31 L75 52 L54 73" stroke={C.blanco} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};

const T: React.FC<{ y: number; size: number; children: React.ReactNode; x?: number; w?: number; color?: string; centro?: boolean }> = ({ y, size, children, x = 72, w = 936, color, centro }) => (
  <div style={{ position: "absolute", top: y, left: x, width: w, fontFamily: F.anton, fontSize: size, lineHeight: 1.12, textTransform: "uppercase", color, textAlign: centro ? "center" : "left" }}>{children}</div>
);
const P: React.FC<{ y: number; size?: number; children: React.ReactNode; x?: number; w?: number; color?: string; centro?: boolean }> = ({ y, size = 46, children, x = 72, w = 936, color, centro }) => (
  <div style={{ position: "absolute", top: y, left: x, width: w, fontSize: size, fontWeight: 700, lineHeight: 1.26, letterSpacing: -0.6, color, textAlign: centro ? "center" : "left", textWrap: "balance" }}>{children}</div>
);
const Caja: React.FC<{ x: number; y: number; w: number; h: number; bg?: string; rot?: number; children?: React.ReactNode; r?: number; sombra?: number }> = ({ x, y, w, h, bg = C.blanco, rot = 0, children, r = 28, sombra = 12 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", background: bg, color: C.tinta, border: `7px solid ${C.tinta}`, borderRadius: r, boxShadow: `${sombra}px ${sombra}px 0 ${C.tinta}`, rotate: `${rot}deg` }}>{children}</div>
);
const Nota: React.FC<{ children: React.ReactNode; fmt?: Fmt; w?: number }> = ({ children, fmt = POST, w = 780 }) => (
  <div style={{ position: "absolute", left: 72, bottom: fmt.bottom + 6, width: w, fontSize: 28, fontWeight: 700, lineHeight: 1.3, opacity: 0.8 }}>{children}</div>
);
const A: React.FC<{ pose: PoseAlain; alto: number; x: number; bottom?: number; espejo?: boolean }> = (p) => <Alain entrada={false} {...p} />;
const Centro: React.CSSProperties = { position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" };

/* ---------- Carrusel 1 · Quiénes somos ---------- */
const MiniFamilia: React.FC<{ y: number }> = ({ y }) => {
  const fichas: { n: string; t: string; d: React.ReactNode; bg: string }[] = [
    { n: "La Tía Chuy", t: "Te paga el viernes. No dice cuál.", bg: "#E4D5FF", d: <TiaChuy x={215} y={148} escala={0.78} /> },
    { n: "La Calcu", t: "Hace la cuenta que tú evitas.", bg: "#D6E6FF", d: <Calcu x={215} y={262} escala={0.56} pantalla="0.00" gesto="malvada" t={0} /> },
    { n: "El Cochinito", t: "Lleva vacío desde enero.", bg: "#FFE0EF", d: <Cochinito x={215} y={150} escala={0.6} /> },
    { n: "La Tarjeta", t: "Encantadora. Hasta fin de mes.", bg: "#FFEDBF", d: <Tarjeta x={215} y={150} escala={0.66} /> },
  ];
  return (
    <>
      {fichas.map((f, i) => (
        <Caja key={f.n} x={72 + (i % 2) * 480} y={y + Math.floor(i / 2) * 482} w={444} h={452} bg={f.bg}>
          {f.d}
          <div style={{ position: "absolute", left: 20, right: 20, top: 282, textAlign: "center" }}>
            <div style={{ fontFamily: F.anton, fontSize: 48, textTransform: "uppercase", lineHeight: 1.15 }}>{f.n}</div>
            <div style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.2, textWrap: "balance" }}>{f.t}</div>
          </div>
        </Caja>
      ))}
    </>
  );
};
const Tema: React.FC<{ y: number; h: string; e: string; bg: string; rot: number }> = ({ y, h, e, bg, rot }) => (
  <Caja x={72} y={y} w={924} h={210} bg={bg} rot={rot}>
    <div style={{ padding: "22px 36px" }}>
      <div style={{ fontFamily: F.anton, fontSize: 58, textTransform: "uppercase", lineHeight: 1.15 }}>{h}</div>
      <div style={{ fontSize: 38, fontWeight: 700, marginTop: 8 }}>{e}</div>
    </div>
  </Caja>
);
const QUIENES = [
  <Marco key={1} bg={C.menta} sigue>
    <T y={168} size={168}>El dinero</T>
    <T y={352} size={168}>es</T>
    <div style={{ position: "absolute", left: 236, top: 372, background: C.tinta, color: C.blanco, fontFamily: F.anton, fontSize: 158, lineHeight: 1.12, padding: "4px 34px 10px", rotate: "-2deg", textTransform: "uppercase" }}>
      aburrido
      <div style={{ position: "absolute", left: -18, right: -18, top: "48%", height: 20, background: C.coral, rotate: "-3deg" }} />
    </div>
    <A pose="carcajada" alto={740} x={300} bottom={-30} />
    <P y={660} size={50} w={330}>No como lo contamos aquí.</P>
  </Marco>,
  <Marco key={2} bg={C.menta} paso="1/4" sigue>
    <T y={160} size={138}>Hola, soy Alain</T>
    <P y={350} size={52} w={880}>Te explico el dinero con dibujos animados. Sin palabras raras y sin regañarte.</P>
    <A pose="sentado" alto={830} x={270} bottom={-36} />
  </Marco>,
  <Marco key={3} bg={C.menta} paso="2/4">
    <T y={150} size={100}>Y esta es la familia</T>
    <MiniFamilia y={306} />
  </Marco>,
  <Marco key={4} bg={C.menta} paso="3/4" sigue>
    <T y={150} size={124}>Un video al día</T>
    <P y={308} size={46}>Tres temas que no dan en la escuela:</P>
    <Tema y={420} h="Invertir" e="10.000 $ en el año 2000: ¿oro o acciones?" bg="#FFFFFF" rot={-1} />
    <Tema y={668} h="Negocios famosos" e="4.000 millones de dólares… ¿por cómics?" bg="#FFEDBF" rot={1} />
    <Tema y={916} h="La vida con dinero" e="Tu tía te pide prestado. Otra vez." bg="#E4D5FF" rot={-1} />
  </Marco>,
  <Marco key={5} bg={C.menta} paso="4/4">
    <T y={164} size={134}>Mañana hay otro</T>
    <P y={356} size={54} w={900}>Síguenos y te sale solo.</P>
    <A pose="pulgar" alto={790} x={-10} bottom={-30} />
    <Caja x={530} y={560} w={462} h={400} rot={2}>
      <div style={{ ...Centro, padding: 30, fontSize: 48, fontWeight: 800, lineHeight: 1.2 }}>¿Quién de tu familia es la Tía Chuy? Etiquétala (si te atreves).</div>
    </Caja>
    <div style={{ position: "absolute", right: 72, bottom: 64, width: 460, textAlign: "right", fontSize: 28, fontWeight: 700, lineHeight: 1.3 }}>Contenido informativo, no es asesoramiento financiero.</div>
  </Marco>,
];

/* ---------- Carrusel 2 · Empieza por aquí ---------- */
const Num: React.FC<{ n: number }> = ({ n }) => (
  <div style={{ position: "absolute", left: 72, top: 158, width: 130, height: 130, borderRadius: 99, background: C.tinta, color: C.amarillo, fontFamily: F.anton, fontSize: 84 }}><div style={Centro}>{n}</div></div>
);
const Idea: React.FC<{ n: number; t: string; p: string; nota?: string; children: React.ReactNode }> = ({ n, t, p, nota, children }) => (
  <Marco bg={C.amarillo} paso={`${n}/5`} sigue>
    <Num n={n} />
    <T y={148} size={92} x={236} w={760}>{t}</T>
    <P y={396} size={46}>{p}</P>
    {children}
    {nota ? <Nota>{nota}</Nota> : null}
  </Marco>
);
const Billete: React.FC<{ x: number; y: number; w: number; txt: string; pie: string; bg?: string }> = ({ x, y, w, txt, pie, bg = "#9BE7A8" }) => (
  <>
    <Caja x={x} y={y} w={w} h={w * 0.5} bg={bg} r={20}>
      <div style={{ position: "absolute", inset: w * 0.03, border: `4px dashed ${C.tinta}`, borderRadius: 12, opacity: 0.45 }} />
      <div style={{ ...Centro, fontFamily: F.anton, fontSize: w * 0.23 }}>{txt}</div>
    </Caja>
    <div style={{ position: "absolute", left: x - 40, width: w + 80, top: y + w * 0.5 + 28, textAlign: "center", fontSize: 38, fontWeight: 800 }}>{pie}</div>
  </>
);
const Columna: React.FC<{ x: number; h: number; puesto: number; txt: string; pie: string; w?: number }> = ({ x, h, puesto, txt, pie, w = 250 }) => (
  <>
    <div style={{ position: "absolute", left: x, bottom: 236, width: w, height: h, boxSizing: "border-box", border: `7px solid ${C.tinta}`, background: C.menta, borderRadius: 18, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${puesto * 100}%`, background: C.tinta }} />
    </div>
    <div style={{ position: "absolute", left: x - 100, width: w + 200, bottom: 236 + h + 12, textAlign: "center", fontFamily: F.anton, fontSize: 64 }}>{txt}</div>
    <div style={{ position: "absolute", left: x - 100, width: w + 200, bottom: 178, textAlign: "center", fontSize: 38, fontWeight: 800 }}>{pie}</div>
  </>
);
const EMPRESAS = ["#FF6B57", "#35CBA2", "#6A4CF5", "#FFFFFF", "#9BE7A8", "#FF9F68", "#7CC4FF", "#E4D5FF"];
const EMPIEZA = [
  <Marco key={1} bg={C.amarillo} sigue>
    <T y={160} size={176}>Empieza</T>
    <T y={352} size={176}>por aquí</T>
    <P y={584} size={54} w={480}>5 ideas de dinero que se entienden en un minuto.</P>
    <A pose="idea" alto={840} x={440} bottom={-36} />
    <Caja x={72} y={900} w={350} h={120} bg={C.blanco} rot={-3}><div style={{ ...Centro, fontSize: 42, fontWeight: 900 }}>Guárdalo</div></Caja>
  </Marco>,
  <Idea key={2} n={1} t="Primero, un colchón" p="Dinero aparte para cuando se rompe algo. Una referencia común: de 3 a 6 meses de tus gastos." nota="Ejemplo hipotético.">
    {[0, 1, 2].map((i) => (
      <Caja key={i} x={430 - i * 14} y={1000 - i * 132} w={520} h={122} bg={["#7CC4FF", "#FFFFFF", "#FF9F68"][i]} r={50} sombra={6}>
        <div style={{ ...Centro, fontSize: 42, fontWeight: 900 }}>{`Mes ${i + 1}: 1.000 $`}</div>
      </Caja>
    ))}
    <div style={{ position: "absolute", left: 40, bottom: 150 }}><A pose="pulgar" alto={500} x={20} bottom={0} /></div>
  </Idea>,
  <Idea key={3} n={2} t="El dinero quieto encoge" p="Los precios suben. Tus 1.000 $ siguen ahí, pero cada año compran menos." nota="Ejemplo hipotético, con una inflación del 4 % al año.">
    <Billete x={80} y={690} w={520} txt="1.000 $" pie="Hoy" />
    <Billete x={690} y={752} w={290} txt="676 $" pie="Lo que compran en 10 años" bg="#E8E2D0" />
  </Idea>,
  <Idea key={4} n={3} t="La deuda cara corre más" p="Debes 1.000 $ al 30 % anual y no pagas nada. Mira lo que debes después:" nota="Ejemplo hipotético, sin comisiones. Por eso suele ir antes que invertir.">
    <Columna x={110} h={200} puesto={1} txt="1.000 $" pie="Hoy" w={200} />
    <Columna x={440} h={338} puesto={0.592} txt="1.690 $" pie="2 años" w={200} />
    <Columna x={770} h={440} puesto={0.455} txt="2.197 $" pie="3 años" w={200} />
  </Idea>,
  <Idea key={5} n={4} t="El tiempo hace el trabajo" p="100 $ al mes. En negro, lo que pones tú. En verde, lo que se suma solo." nota="Ejemplo hipotético al 7 % anual. No garantiza nada: también puede bajar.">
    <Columna x={190} h={63} puesto={0.69} txt="17.308 $" pie="10 años" />
    <Columna x={630} h={444} puesto={0.295} txt="121.997 $" pie="30 años" />
  </Idea>,
  <Idea key={6} n={5} t="No todo en una canasta" p="Si una empresa cae y solo tienes esa, caes con ella. Con muchas, el golpe se reparte." nota="Repartir reduce el riesgo. No lo quita.">
    <Caja x={96} y={690} w={330} h={330} bg={C.crema}>
      <svg viewBox="0 0 316 316" width={316} height={316}><path d="M50 250 L110 170 L160 200 L262 70" stroke="#ccc" strokeWidth={14} fill="none" /><path d="M50 70 L120 120 L165 110 L262 246 M262 190 V246 H204" stroke={C.coral} strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </Caja>
    {[...Array(16)].map((_, i) => (
      <Caja key={i} x={560 + (i % 4) * 108} y={690 + Math.floor(i / 4) * 87} w={92} h={72} bg={i === 6 ? "#BDB6A6" : EMPRESAS[i % 8]} r={14} sombra={4}>
        {i === 6 ? <div style={{ ...Centro, fontSize: 48, fontWeight: 900, color: C.coral }}>×</div> : null}
      </Caja>
    ))}
    <P y={1056} x={96} w={344} size={40} centro>Solo una</P>
    <P y={1056} x={560} w={420} size={40} centro>Muchas a la vez</P>
  </Idea>,
  <Marco key={7} bg={C.amarillo}>
    <T y={160} size={140}>Ya sabes más que ayer</T>
    <P y={520} size={52} w={520}>¿Cuál de las cinco no conocías? Escribe el número.</P>
    <P y={760} size={52} w={480}>Guárdalo y síguenos: un video al día.</P>
    <A pose="celebra" alto={760} x={480} bottom={-24} />
    <Nota w={440}>Contenido informativo, no es asesoramiento financiero.</Nota>
  </Marco>,
];

/* ---------- Carrusel 3 · ¿Cuántas aciertas? ---------- */
const Opciones: React.FC<{ y: number; o: string[]; ok?: number; alto?: number }> = ({ y, o, ok, alto = 138 }) => (
  <>
    {o.map((t, i) => (
      <Caja key={t} x={72} y={y + i * (alto + 32)} w={924} h={alto} bg={ok === undefined ? C.blanco : i === ok ? C.menta : "#B9ADEF"}>
        <div style={{ position: "absolute", left: 26, top: 0, bottom: 0, display: "flex", alignItems: "center", gap: 30 }}>
          <span style={{ fontFamily: F.anton, fontSize: 70, lineHeight: 1 }}>{"ABC"[i]}</span>
          <span style={{ fontSize: 46, fontWeight: 800 }}>{t}</span>
        </div>
      </Caja>
    ))}
  </>
);
const Preg: React.FC<{ n: number; t: string; o: string[]; size?: number; y?: number }> = ({ n, t, o, size = 98, y = 640 }) => (
  <Marco bg={C.violeta} claro paso={`Pregunta ${n} de 4`} sigue>
    <T y={176} size={size}>{t}</T>
    <Opciones y={y} o={o} />
    <Nota>Elige antes de pasar</Nota>
  </Marco>
);
const Resp: React.FC<{ n: number; r: string; p: string; children: React.ReactNode; nota?: string }> = ({ n, r, p, children, nota }) => (
  <Marco bg={C.tinta} claro paso={`Respuesta ${n}`} sigue>
    <T y={150} size={150} color={C.menta}>{r}</T>
    <P y={350} size={48}>{p}</P>
    {children}
    {nota ? <Nota>{nota}</Nota> : null}
  </Marco>
);
const Pizza: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <svg width={2 * r} height={2 * r} viewBox="-100 -100 200 200" style={{ position: "absolute", left: x - r, top: y - r }}>
    <circle r={96} fill="#E0A04A" stroke="#fff" strokeWidth={5} /><circle r={80} fill="#FFD766" />
    {[[-35, -30], [30, -42], [0, 8], [-42, 28], [42, 22], [4, 54]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r={14} fill={C.coral} />)}
  </svg>
);
const Barrita: React.FC<{ x: number; h: number; txt: string; bg: string; pie: string }> = ({ x, h, txt, bg, pie }) => (
  <>
    <div style={{ position: "absolute", left: x, bottom: 270, width: 220, height: h, background: bg, borderRadius: 16 }} />
    <div style={{ position: "absolute", left: x - 90, width: 400, bottom: 270 + h + 10, textAlign: "center", whiteSpace: "nowrap", fontFamily: F.anton, fontSize: 66 }}>{txt}</div>
    <div style={{ position: "absolute", left: x - 40, width: 300, bottom: 212, textAlign: "center", fontSize: 36, fontWeight: 800 }}>{pie}</div>
  </>
);
const QUIZ = [
  <Marco key={1} bg={C.violeta} claro sigue>
    <T y={160} size={176}>¿Cuántas</T>
    <T y={352} size={176} color={C.amarillo}>aciertas?</T>
    <P y={584} size={54} w={470}>4 preguntas de dinero. Sin calculadora.</P>
    <A pose="piensa" alto={800} x={470} bottom={-30} />
    <Caja x={72} y={880} w={330} h={120} bg={C.amarillo} rot={-3}><div style={{ ...Centro, fontSize: 42, fontWeight: 900 }}>No vale mirar</div></Caja>
  </Marco>,
  <Preg key={2} n={1} t="Las dos opciones cuestan 10 $. ¿Dónde hay más pizza?" o={["Una de 30 cm", "Dos de 20 cm", "Es lo mismo"]} />,
  <Resp key={3} n={1} r="A. La grande" p="Trae un 12 % más de pizza que las dos pequeñas juntas. Dos suena a más, pero no lo es.">
    <Pizza x={300} y={830} r={225} /><Pizza x={690} y={830} r={150} /><Pizza x={900} y={960} r={150} />
    <P y={1090} x={100} w={400} size={42} centro>707 cm²</P><P y={1130} x={590} w={300} size={42} centro>628 cm²</P>
  </Resp>,
  <Preg key={4} n={2} t="Tus 1.000 $ bajan un 50 %. Luego suben un 50 %. ¿Qué tienes?" o={["1.000 $", "750 $", "1.250 $"]} />,
  <Resp key={5} n={2} r="B. 750 $" p="La subida se calcula sobre lo que quedó, no sobre lo que tenías. Para volver a 1.000 $ hace falta un 100 %.">
    <Barrita x={110} h={420} txt="1.000 $" bg={C.blanco} pie="Al principio" /><Barrita x={430} h={210} txt="500 $" bg={C.coral} pie="−50 %" /><Barrita x={750} h={315} txt="750 $" bg={C.menta} pie="+50 %" />
  </Resp>,
  <Preg key={6} n={3} t="Un millón de segundos son 11 días y medio. ¿Y mil millones?" o={["4 meses", "3 años", "Casi 32 años"]} />,
  <Resp key={7} n={3} r="C. Casi 32 años" p="Por eso cuesta imaginar una fortuna de mil millones: no es «un poco más» que un millón.">
    <div style={{ position: "absolute", left: 72, top: 690, width: 12, height: 90, background: C.amarillo, borderRadius: 4 }} />
    <P y={702} x={110} size={46}>Un millón: 11 días y medio</P>
    <div style={{ position: "absolute", left: 72, top: 860, width: 1100, height: 90, background: C.menta, borderRadius: 12 }} />
    <P y={970} size={46}>Mil millones: la barra se sale de la pantalla… 1.000 veces la de arriba</P>
  </Resp>,
  <Preg key={8} n={4} t="¿Un millón de dólares hoy, o un centavo que se duplica cada día durante 30 días?" o={["El millón", "El centavo"]} size={92} y={760} />,
  <Resp key={9} n={4} r="B. El centavo" p="El día 20 parece un mal negocio. El día 30 ya no.">
    <Barrita x={110} h={8} txt="0,01 $" bg={C.coral} pie="Día 1" /><Barrita x={430} h={14} txt="5.243 $" bg={C.amarillo} pie="Día 20" /><Barrita x={750} h={470} txt="5.368.709 $" bg={C.menta} pie="Día 30" />
  </Resp>,
  <Marco key={10} bg={C.violeta} claro>
    <T y={150} size={136}>Tu resultado</T>
    {[["0–1", "Eres la Tía Chuy. Con cariño."], ["2–3", "La Calcu empieza a respetarte."], ["4", "¿Tú qué haces aquí? Enséñanos."]].map(([a, b], i) => (
      <Caja key={a} x={72} y={346 + i * 170} w={924} h={138} bg={[C.coral, C.amarillo, C.menta][i]}>
        <div style={{ position: "absolute", left: 30, top: 0, bottom: 0, display: "flex", alignItems: "center" }}>
          <span style={{ fontFamily: F.anton, fontSize: 70, width: 170 }}>{a}</span><span style={{ fontSize: 42, fontWeight: 800 }}>{b}</span>
        </div>
      </Caja>
    ))}
    <P y={876} size={46} w={590}>Pon tu nota en los comentarios y mándaselo a quien presume de ser bueno con los números.</P>
    <A pose="brazos-cruzados" alto={520} x={690} bottom={-70} />
    <Nota w={470}>Contenido informativo, no es asesoramiento financiero.</Nota>
  </Marco>,
];

/* ---------- Historias (1080×1920) ---------- */
const H: React.FC<{ bg: string; claro?: boolean; children: React.ReactNode }> = (p) => <Marco {...p} fmt={HIST}>{p.children}</Marco>;
const Ficha: React.FC<{ bg: string; n: string; datos: [string, string][]; children: React.ReactNode }> = ({ bg, n, datos, children }) => (
  <H bg={bg}>
    <T y={360} size={150} centro>{n}</T>
    {children}
    <Caja x={72} y={1130} w={924} h={430}>
      <div style={{ padding: "26px 38px", display: "grid", gap: 18 }}>
        {datos.map(([a, b]) => (
          <div key={a}><div style={{ fontSize: 32, fontWeight: 800, opacity: 0.6 }}>{a}</div><div style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.15 }}>{b}</div></div>
        ))}
      </div>
    </Caja>
  </H>
);
const Palabra: React.FC<{ n: string; d: string; e: string; pose: PoseAlain; x?: number }> = ({ n, d, e, pose, x = 260 }) => (
  <H bg={C.amarillo}>
    <P y={370} size={44}>En una frase:</P>
    <T y={430} size={n.length > 12 ? 128 : 170}>{n}</T>
    <P y={n.length > 12 ? 750 : 680} size={58}>{d}</P>
    <Caja x={72} y={980} w={924} h={150} bg={C.blanco} rot={-1}><div style={{ ...Centro, padding: "0 24px", fontSize: 42, fontWeight: 800, lineHeight: 1.15 }}>{e}</div></Caja>
    <A pose={pose} alto={720} x={x} bottom={-20} />
  </H>
);
const RetoP: React.FC<{ t: string; o: string[]; size?: number }> = ({ t, o, size = 116 }) => (
  <H bg={C.violeta} claro><T y={370} size={size}>{t}</T><Opciones y={980} o={o} alto={150} /></H>
);
const RetoR: React.FC<{ r: string; p: string; children?: React.ReactNode }> = ({ r, p, children }) => (
  <H bg={C.tinta} claro><T y={370} size={170} color={C.menta}>{r}</T><P y={600} size={56}>{p}</P>{children}</H>
);
const HISTORIAS = [
  // Empieza (1–3)
  <H key="e1" bg={C.menta}><T y={370} size={190}>¿Nuevo por aquí?</T><P y={830} size={58} w={860}>Soy Alain. Aquí el dinero se cuenta con dibujos y con humor.</P><A pose="presenta" alto={860} x={170} bottom={-20} /></H>,
  <H key="e2" bg={C.menta}><T y={370} size={150}>Un video al día</T>{[["Invertir", "sin palabras raras"], ["Negocios famosos", "y sus cifras de locura"], ["La vida con dinero", "y la Tía Chuy"]].map(([a, b], i) => (
    <Caja key={a} x={72} y={650 + i * 300} w={924} h={250} bg={["#FFFFFF", "#FFEDBF", "#E4D5FF"][i]} rot={[-1, 1, -1][i]}><div style={{ padding: "32px 40px" }}><div style={{ fontFamily: F.anton, fontSize: 82, textTransform: "uppercase", lineHeight: 1.15 }}>{a}</div><div style={{ fontSize: 48, fontWeight: 700 }}>{b}</div></div></Caja>
  ))}</H>,
  <H key="e3" bg={C.menta}><T y={370} size={160}>Primero, mira esto</T><P y={760} size={56} w={860}>Los tres carruseles de arriba del perfil. Y si te ríes, te quedas.</P><A pose="senala" alto={860} x={150} bottom={-20} /></H>,
  // Familia (4–7)
  <Ficha key="f1" bg="#C9AEFF" n="La Tía Chuy" datos={[["Frase favorita", "«Te lo pago el viernes»"], ["Punto fuerte", "Una memoria excelente, menos para eso"], ["Te debe", "Sí"]]}><TiaChuy x={540} y={840} escala={1.55} /></Ficha>,
  <Ficha key="f2" bg="#A9CDFF" n="La Calcu" datos={[["Frase favorita", "«¿Seguro que quieres saberlo?»"], ["Punto fuerte", "Hace la cuenta que tú evitas"], ["Miedo", "Las pilas a medias"]]}><Calcu x={540} y={1080} escala={1.15} pantalla="NO" gesto="malvada" t={0} /></Ficha>,
  <Ficha key="f3" bg="#FFC2DF" n="El Cochinito" datos={[["Frase favorita", "«¿Y si este mes sí?»"], ["Punto fuerte", "La esperanza"], ["Vacío desde", "Enero"]]}><Cochinito x={540} y={840} escala={1.35} /></Ficha>,
  <Ficha key="f4" bg="#FFD978" n="La Tarjeta" datos={[["Frase favorita", "«Llévatelo, luego vemos»"], ["Punto fuerte", "Encantadora hasta fin de mes"], ["Letra pequeña", "Toda"]]}><Tarjeta x={540} y={840} escala={1.45} /></Ficha>,
  // Retos (8–11)
  <RetoP key="r1" t="Un café de 3 $ cada día. ¿Cuánto es en 10 años?" o={["1.095 $", "5.475 $", "10.950 $"]} />,
  <RetoR key="r2" r="10.950 $" p="No te digo que dejes el café. Te digo que ahora ya sabes lo que cuesta."><A pose="sorpresa" alto={850} x={230} bottom={-20} /></RetoR>,
  <RetoP key="r3" t="Necesitas una camisa de 50 $. ¿Qué oferta te conviene?" o={["2 por 1", "50 % de descuento"]} />,
  <RetoR key="r4" r="50 %" p="Pagas 25 $ y te llevas la que necesitas. Con el 2 por 1 pagas 50 $. La Tía Chuy salió con cuatro."><TiaChuy x={540} y={1260} escala={1.7} gesto="feliz" /></RetoR>,
  // Palabras (12–15)
  <Palabra key="p1" n="Inflación" d="El billete es el mismo. El carrito de la compra, no." e="100 $ de hoy llenan menos bolsas mañana" pose="triste" />,
  <Palabra key="p2" n="Interés compuesto" d="Ganar también sobre lo que ya ganaste." e="Una bola de nieve: al principio da risa" pose="billetes" />,
  <Palabra key="p3" n="Fondo índice" d="Una canasta con muchas empresas dentro." e="Compras un pedacito de todas. Y también puede bajar" pose="senala" x={220} />,
  <Palabra key="p4" n="Liquidez" d="Lo rápido que algo se convierte en dinero." e="Un billete: ya. Tu casa: dentro de unos meses" pose="movil" />,
];

/* ---------- Portadas de destacadas (1080×1080; Instagram recorta un círculo) ---------- */
const PORTADAS = [
  <Marco key={1} bg={C.menta} fmt={{ h: 1080, top: -200, bottom: 0 }}><div style={{ position: "absolute", left: 60, top: 210, width: 960, height: 1500 }}><A pose="pulgar" alto={1500} x={-20} bottom={0} /></div></Marco>,
  <Marco key={2} bg="#C9AEFF" fmt={{ h: 1080, top: -200, bottom: 0 }}><TiaChuy x={540} y={560} escala={2.2} /></Marco>,
  <Marco key={3} bg={C.violeta} fmt={{ h: 1080, top: -200, bottom: 0 }} claro><div style={{ ...Centro, fontFamily: F.anton, fontSize: 620, lineHeight: 1 }}>?</div></Marco>,
  <Marco key={4} bg={C.amarillo} fmt={{ h: 1080, top: -200, bottom: 0 }}><div style={{ ...Centro, fontFamily: F.anton, fontSize: 440, lineHeight: 1 }}>Aa</div></Marco>,
];

const hacer = (l: React.ReactNode[]): React.FC => {
  const Pieza: React.FC = () => {
    const f = useCurrentFrame();
    return <Freeze frame={40}>{l[f]}</Freeze>;
  };
  return Pieza;
};
export const PERFIL = [
  { id: "PERFIL-1-quienes-somos", c: hacer(QUIENES), n: QUIENES.length, h: 1350 },
  { id: "PERFIL-2-empieza-aqui", c: hacer(EMPIEZA), n: EMPIEZA.length, h: 1350 },
  { id: "PERFIL-3-cuantas-aciertas", c: hacer(QUIZ), n: QUIZ.length, h: 1350 },
  { id: "PERFIL-historias", c: hacer(HISTORIAS), n: HISTORIAS.length, h: 1920 },
  { id: "PERFIL-portadas", c: hacer(PORTADAS), n: PORTADAS.length, h: 1080 },
];
