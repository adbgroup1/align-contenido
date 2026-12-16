// W52-03 · «El regalo a 12 meses» · salto de fechas con personaje que crece (H76) + CTA a una persona concreta (H70).
// Encargo E-16 · RADAR #3. Estilo collage sobre papel de regalo rojo: recortes con borde de tijera, letras de nota de
// secuestro y tiras de papel como subtítulo. Arriba, cartel de cuotas tipo bingo (1 → 12) y calendario de pared que
// pierde hojas. Santi crece en cada escena (el chiste visual). Bucle: el cierre repite el plano del fotograma 0 con
// dos contadores a la vez (12 de 12 + 1 de 12). Sin cifras de dinero, sin tiendas ni bancos.
import React from "react";
import { interpolate } from "remotion";
import { DefEscena, Inicios, Montaje, PropsVoz, Sfx, Voz } from "../kit";
import { AvisoRecorte, BORDE_RECORTE, clamp, COLLAGE, en, entrada, FC, LetrasRecortadas, Periodico, Recorte, TiraPapel, useSeg } from "../estilos";
import { PersonaPlana } from "../estilos/documental";

export const EXTRA_W5203: Record<string, number> = { promesa: 0.5, enero: 0.2, marzo: 0.6, junio: 0.3, septiembre: 0.6, noviembre: 0.5, cierre: 2.2 };

const SUELO = 1300;
const BETO_X = 250;
const SANTI_X = 830;

type Est = { id: string; mes: string; cuota: number; santi: number; texto: string };
const ESTADOS: Est[] = [
  { id: "hook", mes: "24 DIC", cuota: 1, santi: 0.95, texto: "«¡A doce meses! ¡Ni se siente!»" },
  { id: "promesa", mes: "24 DIC", cuota: 1, santi: 0.95, texto: "Vamos a ver cuánto dura cada cosa." },
  { id: "enero", mes: "ENERO", cuota: 2, santi: 1.0, texto: "«¡Papá, ya no prende!»" },
  { id: "marzo", mes: "MARZO", cuota: 4, santi: 1.08, texto: "Y aún falta lo mejor." },
  { id: "junio", mes: "JUNIO", cuota: 7, santi: 1.22, texto: "«Bueno… de maceta se ve bonito.»" },
  { id: "septiembre", mes: "SEPTIEMBRE", cuota: 10, santi: 1.4, texto: "«¿Qué robot?»" },
  { id: "noviembre", mes: "NOVIEMBRE", cuota: 11, santi: 1.52, texto: "«Papá, para Navidad quiero otro igual.»" },
  { id: "cierre", mes: "24 DIC", cuota: 12, santi: 1.56, texto: "«¡A doce meses! ¡Ni se siente!»" },
];

const limpia = (s: string) => s.replace(/[¡¿«»…!?:.,]/g, "").toLowerCase();

/* ---------- Papel de regalo rojo ---------- */
const PapelRegalo: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: "#B91C1C", overflow: "hidden" }}>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 12 }, (_, r) =>
        Array.from({ length: 7 }, (_, c) => {
          const x = c * 170 + (r % 2) * 85;
          const y = r * 170 + 40;
          return (
            <g key={`${r}-${c}`} transform={`translate(${x} ${y}) rotate(${(r * 13 + c * 29) % 40 - 20})`} opacity={0.35}>
              <path d="M0 -26 L7 -8 L26 -8 L11 4 L17 24 L0 12 L-17 24 L-11 4 L-26 -8 L-7 -8 Z" fill="#FDE68A" />
            </g>
          );
        }),
      )}
      {Array.from({ length: 30 }, (_, i) => (
        <line key={i} x1={-200 + i * 80} y1={0} x2={-200 + i * 80 + 600} y2={1920} stroke="#991B1B" strokeWidth={14} opacity={0.35} />
      ))}
    </svg>
    <Periodico x={-60} y={1620} w={360} h={260} rot={5} />
    <Periodico x={780} y={1650} w={360} h={240} rot={-6} />
    {/* suelo de madera recortado */}
    <div style={{ position: "absolute", left: 40, right: 40, top: SUELO - 10, height: 60, background: "#92400E", filter: BORDE_RECORTE, rotate: "-0.6deg" }} />
  </div>
);

/* ---------- Robot ---------- */
const Robot: React.FC<{ x: number; y: number; s?: number; t: number; estado: "regalo" | "apagado" | "manco" | "maceta" | "nuevo"; rot?: number }> = ({ x, y, s = 1, t, estado, rot = 0 }) => {
  const encendido = estado === "regalo" || estado === "nuevo";
  const ojo = encendido ? (Math.floor(t * 3) % 6 === 0 ? "#FDE68A" : "#22D3EE") : "#475569";
  const brazoIzq = estado !== "manco" && estado !== "maceta";
  return (
    <div style={{ position: "absolute", left: x - 160 * s, top: y - 380 * s, width: 320 * s, height: 380 * s, rotate: `${rot}deg`, transformOrigin: "50% 100%", filter: BORDE_RECORTE }}>
      <svg width={320 * s} height={380 * s} viewBox="0 0 320 380" style={{ overflow: "visible" }}>
        {estado !== "maceta" ? (
          <>
            <line x1={160} y1={40} x2={160} y2={70} stroke="#334155" strokeWidth={8} />
            <circle cx={160} cy={34} r={14} fill={encendido ? "#F43F5E" : "#64748B"} />
          </>
        ) : null}
        {/* cabeza */}
        <rect x={80} y={70} width={160} height={110} rx={22} fill="#CBD5E1" stroke="#334155" strokeWidth={8} />
        <circle cx={125} cy={122} r={18} fill={ojo} stroke="#334155" strokeWidth={6} />
        <circle cx={195} cy={122} r={18} fill={ojo} stroke="#334155" strokeWidth={6} />
        <rect x={130} y={154} width={60} height={10} rx={5} fill="#334155" />
        {/* cuerpo */}
        <rect x={70} y={190} width={180} height={150} rx={20} fill={estado === "maceta" ? "#B45309" : "#94A3B8"} stroke="#334155" strokeWidth={8} />
        <rect x={110} y={225} width={100} height={60} rx={10} fill={encendido ? "#1E293B" : "#475569"} />
        {encendido ? <circle cx={160} cy={255} r={14} fill="#22C55E" opacity={0.6 + 0.4 * Math.sin(t * 6)} /> : null}
        {/* brazos */}
        {brazoIzq ? <rect x={26} y={200} width={40} height={110} rx={20} fill="#94A3B8" stroke="#334155" strokeWidth={8} /> : null}
        {estado !== "maceta" ? <rect x={254} y={200} width={40} height={110} rx={20} fill="#94A3B8" stroke="#334155" strokeWidth={8} /> : null}
        {/* piernas */}
        <rect x={100} y={336} width={40} height={40} rx={8} fill="#64748B" />
        <rect x={180} y={336} width={40} height={40} rx={8} fill="#64748B" />
        {/* moño */}
        {estado === "regalo" || estado === "nuevo" ? (
          <g transform="translate(160 186)">
            <path d="M0 0 C -60 -50 -80 10 -10 6 Z" fill={COLLAGE.amarillo} stroke="#A16207" strokeWidth={5} />
            <path d="M0 0 C 60 -50 80 10 10 6 Z" fill={COLLAGE.amarillo} stroke="#A16207" strokeWidth={5} />
            <circle cx={0} cy={2} r={14} fill="#EAB308" stroke="#A16207" strokeWidth={5} />
          </g>
        ) : null}
        {/* cactus que sale de la cabeza */}
        {estado === "maceta" ? (
          <g>
            <rect x={140} y={-30} width={40} height={110} rx={20} fill="#16A34A" stroke="#14532D" strokeWidth={6} />
            <rect x={98} y={0} width={30} height={60} rx={15} fill="#16A34A" stroke="#14532D" strokeWidth={6} />
            <rect x={112} y={44} width={40} height={20} fill="#16A34A" />
            <rect x={196} y={10} width={30} height={50} rx={15} fill="#16A34A" stroke="#14532D" strokeWidth={6} />
            <rect x={170} y={44} width={40} height={20} fill="#16A34A" />
            <circle cx={160} cy={-34} r={12} fill="#F472B6" />
          </g>
        ) : null}
      </svg>
    </div>
  );
};

/* ---------- Perro con el brazo del robot ---------- */
const Perro: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <div style={{ position: "absolute", left: x - 130, top: y - 180, width: 260, height: 180, filter: BORDE_RECORTE, rotate: `${Math.sin(t * 8) * 2}deg` }}>
    <svg width={260} height={180} viewBox="0 0 260 180">
      <ellipse cx={120} cy={110} rx={90} ry={48} fill="#A16207" />
      <circle cx={200} cy={70} r={42} fill="#A16207" />
      <ellipse cx={176} cy={46} rx={14} ry={28} fill="#713F12" transform="rotate(-20 176 46)" />
      <circle cx={212} cy={62} r={7} fill="#111" />
      <ellipse cx={240} cy={80} rx={10} ry={8} fill="#111" />
      <path d={`M30 100 q -30 ${-20 + Math.sin(t * 20) * 14} -20 -40`} stroke="#A16207" strokeWidth={14} fill="none" strokeLinecap="round" />
      {[60, 100, 140, 175].map((lx) => (
        <rect key={lx} x={lx} y={140} width={18} height={38} rx={8} fill="#854D0E" />
      ))}
      {/* brazo del robot en la boca */}
      <rect x={196} y={92} width={110} height={30} rx={14} fill="#94A3B8" stroke="#334155" strokeWidth={6} transform="rotate(-8 196 92)" />
    </svg>
  </div>
);

/* ---------- Celular con ticket de cuotas ---------- */
const Celular: React.FC<{ x: number; y: number; ticket: number; cuota: number }> = ({ x, y, ticket, cuota }) => (
  <div style={{ position: "absolute", left: x, top: y }}>
    {ticket > 0 ? (
      <div style={{ position: "absolute", left: 14, top: 120, width: 62, height: ticket, background: "#F7F3EA", boxShadow: "4px 4px 0 rgba(0,0,0,0.3)", overflow: "hidden", fontFamily: FC.grotesk, fontWeight: 700, fontSize: 13, color: "#111", textAlign: "center", lineHeight: "22px" }}>
        {Array.from({ length: Math.max(1, Math.floor(ticket / 22)) }, (_, i) => (
          <div key={i}>{i === 0 ? `${cuota}/12 ✓` : `${Math.max(1, cuota - i)}/12 ✓`}</div>
        ))}
      </div>
    ) : null}
    <div style={{ position: "absolute", left: 0, top: 0, width: 90, height: 150, borderRadius: 16, background: "#111827", border: "5px solid #334155", filter: BORDE_RECORTE }}>
      <div style={{ position: "absolute", left: 8, top: 14, right: 8, height: 100, borderRadius: 8, background: "#22C55E", textAlign: "center", fontFamily: FC.archivo, fontSize: 18, color: "white", paddingTop: 22, lineHeight: 1.1 }}>
        PAGO
        <br />✓
      </div>
    </div>
  </div>
);

/* ---------- Gorra, audífonos y suéter ---------- */
const Gorra: React.FC<{ x: number; base: number; esc: number }> = ({ x, base, esc }) => (
  <svg width={200 * esc} height={440 * esc} viewBox="0 0 200 440" style={{ position: "absolute", left: x - 100 * esc, top: base - 440 * esc, overflow: "visible" }}>
    <path d="M32 92 Q100 14 168 92 Z" fill="#2563EB" />
    <rect x={-2} y={80} width={60} height={16} rx={8} fill="#1D4ED8" />
  </svg>
);
const Audifonos: React.FC<{ x: number; base: number; esc: number }> = ({ x, base, esc }) => (
  <svg width={200 * esc} height={440 * esc} viewBox="0 0 200 440" style={{ position: "absolute", left: x - 100 * esc, top: base - 440 * esc, overflow: "visible" }}>
    <path d="M30 110 Q30 30 100 30 Q170 30 170 110" stroke="#111827" strokeWidth={12} fill="none" />
    <rect x={14} y={92} width={30} height={50} rx={12} fill="#F43F5E" />
    <rect x={156} y={92} width={30} height={50} rx={12} fill="#F43F5E" />
  </svg>
);
const Sueter: React.FC<{ x: number; base: number; esc: number }> = ({ x, base, esc }) => (
  <svg width={200 * esc} height={440 * esc} viewBox="0 0 200 440" style={{ position: "absolute", left: x - 100 * esc, top: base - 440 * esc, overflow: "visible" }}>
    <path d="M34 250 L50 236 L66 250 L82 236 L98 250 L114 236 L130 250 L146 236 L162 250 L166 262 L34 262 Z" fill="white" />
    {/* renos */}
    {[66, 134].map((cx) => (
      <g key={cx} transform={`translate(${cx} 300)`}>
        <circle r={14} fill="#7C2D12" />
        <path d="M-8 -12 l-8 -16 M-12 -20 l-10 -2 M8 -12 l8 -16 M12 -20 l10 -2" stroke="#FDE68A" strokeWidth={4} strokeLinecap="round" />
        <circle cx={0} cy={6} r={4} fill="#EF4444" />
      </g>
    ))}
    <path d="M34 340 L166 340" stroke="white" strokeWidth={8} strokeDasharray="10 10" />
  </svg>
);

const Escenario: React.FC<{ inicios: Inicios; voz: Voz }> = ({ inicios, voz }) => {
  const t = useSeg();
  const ini = (id: string) => inicios[id].escena / 30;
  const w = (id: string, pre: string, def = 0) => {
    const p = voz.escenas.find((e) => e.id === id)?.palabras.find((x) => limpia(x.t).startsWith(pre));
    return en(inicios, id, p?.inicio ?? def);
  };
  const ids = ESTADOS.map((e) => e.id);
  const actual = [...ids].reverse().find((id) => t >= ini(id)) ?? "hook";
  const est = ESTADOS.find((e) => e.id === actual)!;
  const i = ids.indexOf(actual);
  const tCambio = ini(actual);
  const golpe = i > 0 ? Math.exp(-(t - tCambio) * 7) : 0;

  // crecimiento suave de Santi
  const prevS = i > 0 ? ESTADOS[i - 1].santi : est.santi;
  const santiEsc = interpolate(t, [tCambio, tCambio + 0.35], [prevS, est.santi], clamp);

  // calendario: en la promesa pasa hojas a toda velocidad
  const tProm = ini("promesa");
  const tEnero = ini("enero");
  const MESES = ["DIC", "ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];
  const flip = t >= tProm && t < tEnero ? Math.floor((t - tProm) * 14) : -1;
  const mesCal = flip >= 0 ? MESES[flip % 12] : ({ hook: "DIC", promesa: "DIC", enero: "ENE", marzo: "MAR", junio: "JUN", septiembre: "SEP", noviembre: "NOV", cierre: "DIC" } as Record<string, string>)[actual];
  const diaCal = actual === "hook" || actual === "promesa" || actual === "cierre" ? "24" : String(((i * 7) % 27) + 1);

  // robot
  const tNov = ini("noviembre");
  const tCierre = ini("cierre");
  const tCafe = w("noviembre", "otro", 1.7);
  const estadoRobot = actual === "hook" || actual === "promesa" ? "regalo" : actual === "enero" ? "apagado" : actual === "marzo" ? "manco" : actual === "cierre" ? "nuevo" : "maceta";
  const robotX = actual === "enero" ? 600 : 545;
  const robotRot = actual === "enero" ? -78 : 0;
  const robotS = actual === "septiembre" || actual === "noviembre" ? 0.8 : 1.0;
  const kRobot = actual === "cierre" ? entrada(t, tCierre, 0.3) : 1;

  // Beto: brazos y celular
  const pagando = actual !== "hook" && actual !== "promesa" && actual !== "cierre";
  const ticket = actual === "junio" ? interpolate(t, [ini("junio") + 0.3, ini("junio") + 3], [20, 260], clamp) : pagando ? 44 : 0;
  const entrega = actual === "hook" || actual === "cierre";
  const bocaBeto = actual === "noviembre" && t >= tCafe ? "o" : actual === "junio" ? "preocupado" : "sonrisa";
  const ojosBeto = actual === "noviembre" && t >= tCafe ? "sorpresa" : actual === "junio" ? "abajo" : "abiertos";
  const cafeCae = interpolate(t, [tCafe, tCafe + 0.45], [0, 1], clamp);

  // CTA final
  const tFinVoz = en(inicios, "cierre", voz.escenas.find((e) => e.id === "cierre")!.segundos);
  const kCta = t >= tFinVoz - 0.1;

  return (
    <>
      {/* ===== cartel de cuotas (bingo) con el calendario ===== */}
      <Recorte x={540} y={340} ancho={900} alto={230} rot={-1.5} en={-1} entrada="ya" semilla={3} papel cinta={["tl", "tr"]}>
        <div style={{ position: "absolute", left: 22, top: 22, width: 170, height: 186, background: "#F7F3EA", boxShadow: "3px 4px 0 rgba(0,0,0,0.3)", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 52, background: COLLAGE.azul, color: "white", fontFamily: FC.bebas, fontSize: 46, textAlign: "center", lineHeight: "54px" }}>{mesCal}</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 60, textAlign: "center", fontFamily: FC.archivo, fontSize: 96, color: "#111", lineHeight: 1.2 }}>{flip >= 0 ? String((flip * 11) % 28 + 1) : diaCal}</div>
          {flip >= 0 ? <div style={{ position: "absolute", left: 6, right: 6, top: 52, height: 134, background: "#EDE8DC", transformOrigin: "50% 0%", scale: `1 ${1 - (((t - tProm) * 14) % 1)}` }} /> : null}
        </div>
        <div style={{ position: "absolute", left: 210, right: 10, top: 0, bottom: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1 }}>
          <div style={{ fontFamily: FC.bebas, fontSize: 58, color: COLLAGE.rojo }}>{est.mes}</div>
          {actual === "cierre" ? (
            <>
              <div style={{ fontFamily: FC.archivo, fontSize: 48, color: "#111", textDecoration: "line-through", textDecorationColor: COLLAGE.rojo, textDecorationThickness: 8 }}>CUOTA 12 de 12</div>
              <div style={{ fontFamily: FC.archivo, fontSize: 62, color: COLLAGE.azul, marginTop: 6, scale: String(entrada(t, tCierre + 0.5, 0.3)) }}>CUOTA 1 de 12</div>
            </>
          ) : (
            <div style={{ fontFamily: FC.archivo, fontSize: 70, color: "#111", whiteSpace: "nowrap", scale: String(1 + 0.25 * golpe) }}>
              CUOTA <span style={{ background: COLLAGE.amarillo, padding: "0 12px" }}>{est.cuota}</span> de 12
            </div>
          )}
        </div>
      </Recorte>

      {/* hojas que vuelan en la promesa */}
      {flip >= 0
        ? Array.from({ length: 6 }, (_, k) => {
            const f = ((t - tProm) * 1.6 + k / 6) % 1;
            return <div key={k} style={{ position: "absolute", left: 160 + f * 600 + k * 20, top: 420 - f * 200 + Math.sin(f * 9 + k) * 60, width: 90, height: 90, background: "#F7F3EA", rotate: `${f * 540 + k * 40}deg`, opacity: 1 - f, boxShadow: "4px 4px 0 rgba(0,0,0,0.25)" }} />;
          })
        : null}

      {/* ===== robot ===== */}
      {actual === "noviembre" ? (
        <Recorte x={540} y={680} ancho={300} alto={220} rot={6} en={tNov + 0.2} entrada="pegar" semilla={41} papel cinta={["tl"]}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 8, textAlign: "center", fontFamily: FC.bebas, fontSize: 40, color: COLLAGE.rojo }}>CATÁLOGO · ¡NUEVO!</div>
          <div style={{ position: "absolute", left: 80, top: 30 }}>
            <Robot x={70} y={180} s={0.42} t={t} estado="regalo" />
          </div>
        </Recorte>
      ) : null}
      <div style={{ opacity: Math.min(1, kRobot) }}>
        <Robot x={robotX} y={actual === "enero" ? SUELO - 30 : SUELO} s={robotS * (actual === "cierre" ? 0.6 + 0.4 * kRobot : 1)} t={t} estado={estadoRobot} rot={robotRot} />
      </div>
      {actual === "marzo" ? <Perro x={interpolate(t, [ini("marzo"), ini("marzo") + 2.2], [1100, 640], clamp)} y={SUELO + 10} t={t} /> : null}

      {/* ===== Beto ===== */}
      <div style={{ position: "absolute", inset: 0, filter: BORDE_RECORTE }}>
        <PersonaPlana x={BETO_X} y={SUELO} escala={1.6} cuerpo="#DC2626" cuerpo2="#991B1B" bigote ojos={ojosBeto} boca={bocaBeto} brazoDer={entrega ? -60 : pagando ? -40 : 10} brazoIzq={10} semilla={1} />
        <Sueter x={BETO_X} base={SUELO} esc={1.6} />
      </div>
      {pagando ? <Celular x={BETO_X + 150} y={SUELO - 470} ticket={ticket} cuota={est.cuota} /> : null}
      {actual === "noviembre" ? (
        <div style={{ position: "absolute", left: BETO_X - 165, top: interpolate(cafeCae, [0, 1], [SUELO - 420, SUELO - 70]), rotate: `${cafeCae * 120}deg`, width: 70, height: 80, borderRadius: "8px 8px 20px 20px", background: "white", border: "6px solid #111", filter: BORDE_RECORTE }}>
          <div style={{ position: "absolute", left: 6, right: 6, top: 6, height: 20, background: "#78350F" }} />
        </div>
      ) : null}
      {actual === "noviembre" && cafeCae >= 1 ? (
        <div style={{ position: "absolute", left: BETO_X - 200, top: SUELO - 10, width: 200, height: 40, borderRadius: "50%", background: "#78350F", scale: String(entrada(t, tCafe + 0.45, 0.2)) }} />
      ) : null}

      {/* ===== Santi (crece) ===== */}
      <div style={{ position: "absolute", inset: 0, filter: BORDE_RECORTE }}>
        <PersonaPlana
          x={SANTI_X}
          y={SUELO}
          escala={santiEsc}
          cuerpo="#16A34A"
          cuerpo2="#15803D"
          piel="#D6A77A"
          ojos={actual === "septiembre" ? "cerrados" : actual === "enero" ? "sorpresa" : "abiertos"}
          boca={actual === "enero" ? "o" : actual === "septiembre" ? "plana" : actual === "noviembre" ? "picara" : "sonrisa"}
          brazoIzq={actual === "noviembre" ? 45 : actual === "hook" || actual === "cierre" ? 35 : 10}
          espejo
          semilla={2}
        />
        {i <= 4 ? <Gorra x={SANTI_X} base={SUELO} esc={santiEsc} /> : <Audifonos x={SANTI_X} base={SUELO} esc={santiEsc} />}
      </div>
      {/* altura de Santi: marcas en la pared */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {ESTADOS.slice(0, i + 1).map((e, k) =>
          k === 0 || e.santi === ESTADOS[k - 1].santi ? null : (
            <line key={k} x1={SANTI_X + 95} y1={SUELO - 440 * e.santi + 40} x2={SANTI_X + 125} y2={SUELO - 440 * e.santi + 40} stroke="#F7F3EA" strokeWidth={6} />
          ),
        )}
      </svg>

      {/* ===== tiras de papel (subtítulo) ===== */}
      {kCta ? (
        <>
          <TiraPapel texto="Envíaselo a quien todavía paga la Navidad pasada" en={tFinVoz - 0.1} y={1330} semilla={77} tam={42} />
          <AvisoRecorte y={1460} />
        </>
      ) : (
        <TiraPapel key={actual} texto={est.texto} en={en(inicios, actual, 0) - (actual === "hook" ? 1 : 0.05)} y={1340} semilla={10 + i} tam={est.texto.length > 30 ? 44 : 50} />
      )}
      {actual === "hook" ? <LetrasRecortadas texto="NI SE SIENTE" en={-1} semilla={5} tam={62} y={490} x={330} ancho={680} /> : null}
      {actual === "cierre" ? <LetrasRecortadas texto="NI SE SIENTE" en={tCierre} semilla={5} tam={62} y={490} x={330} ancho={680} /> : null}

      {/* efectos */}
      <Sfx s="impacto" en={0.03} volumen={0.4} />
      <Sfx s="riser" en={tProm} volumen={0.25} />
      {ESTADOS.slice(2).map((e) => (
        <Sfx key={e.id} s="pop" en={ini(e.id) + 0.05} volumen={0.35} />
      ))}
      <Sfx s="swoosh" en={ini("marzo") + 0.2} volumen={0.3} />
      <Sfx s="impacto" en={tCafe + 0.45} volumen={0.4} />
      <Sfx s="ding" en={tCierre + 0.5} volumen={0.35} />
      <Sfx s="click" en={tFinVoz} volumen={0.35} />
    </>
  );
};

const ESCENAS: DefEscena[] = ESTADOS.map(({ id }) => ({ id, render: () => null }));

export const W5203: React.FC<PropsVoz> = ({ voz, videoId }) =>
  voz ? (
    <Montaje
      videoId={videoId}
      voz={voz}
      escenas={ESCENAS}
      extra={EXTRA_W5203}
      pista="lay-back.mp3"
      nivelMusica={0.9}
      subtitulos="ninguno"
      fondoFijo={() => <PapelRegalo />}
      capa={({ inicios }) => <Escenario inicios={inicios} voz={voz} />}
    />
  ) : null;
