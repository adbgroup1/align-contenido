#!/usr/bin/env node
// Gemini «ve» Shorts de YouTube (imagen + sonido) y devuelve una ficha técnica en JSON.
//   node scripts/ver-videos.mjs --n 10          → los 10 primeros candidatos sin ver de candidatos.json
//   node scripts/ver-videos.mjs <url> [<url>…]  → vídeos concretos
// Salida: ../investigacion/fichas/<id>.json  (y marca visto=true en candidatos.json)
// Requiere GEMINI_API_KEY. Modelo: GEMINI_MODEL (por defecto gemini-3.8-flash).
// 10 dic: ya no se rinde al primer 503. Pide a Gemini la lista de modelos que admite la clave y, si uno está
// saturado (503/500) o sin cupo (429), prueba el siguiente; reintenta cada vídeo con esperas crecientes. Solo sale
// con código 3 si 3 vídeos seguidos fallan en todos los modelos. Cada ficha guarda qué modelo la hizo.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const KEY = process.env.GEMINI_API_KEY;
if (!KEY) throw new Error("Falta GEMINI_API_KEY.");
const MODEL = process.env.GEMINI_MODEL ?? "gemini-3.8-flash";
const ESPERA_MS = Number(process.env.GEMINI_ESPERA_MS ?? 7000); // tier gratis: ~10 peticiones/min

const args = process.argv.slice(2);
const nIdx = args.indexOf("--n");
const candPath = "../investigacion/candidatos.json";
const cand = existsSync(candPath) ? JSON.parse(readFileSync(candPath, "utf8")) : [];
let urls = args.filter((a, i) => a.startsWith("http") && (nIdx < 0 || i !== nIdx + 1));
if (nIdx >= 0) urls = cand.filter((c) => !c.visto).slice(0, Number(args[nIdx + 1])).map((c) => c.url);
mkdirSync("../investigacion/fichas", { recursive: true });

const PROMPT = `Eres director de motion graphics y experto en retención de vídeo corto vertical.
Mira este Short entero, con imagen y sonido, y analízalo para que un equipo que hace vídeos animados
en código (Remotion/React) sobre finanzas personales pueda aprender sus TÉCNICAS. No copies frases.
Responde SOLO un JSON en español con esta forma:
{
 "duracion_s": number,
 "formato": "motion sin cara | cara + gráficos | grabación de pantalla | otro",
 "nicho": string,
 "hook": {"texto_y_visual_0_3s": string, "tecnica": string, "por_que_engancha": string},
 "segundo_gancho": string,
 "escenas": [{"desde_s": number, "hasta_s": number, "que_se_ve": string, "tecnica_visual": string}],
 "ritmo": {"cortes_totales": number, "segundos_por_plano_medio": number, "comentario": string},
 "momento_wow": {"segundo": number, "que_pasa": string},
 "cierre": {"tipo": string, "hace_bucle": boolean, "cta": string},
 "tipografia": {"estilo": string, "animacion": string, "subtitulos": string},
 "color_y_luz": string,
 "camara_y_transiciones": [string],
 "efectos": [string],
 "graficos_y_datos": string,
 "sonido": {"voz": string, "musica": string, "efectos_sonido": [string], "mezcla": string},
 "que_lo_hace_premium": [string],
 "nota_calidad_visual_1_10": number,
 "recetas_remotion": [{"tecnica": string, "como_hacerlo_en_codigo": string}],
 "idea_para_ALIGN": string
}`;

const BASE = "https://generativelanguage.googleapis.com/v1beta";
// Modelos de texto que ven vídeo: flash primero (más cupo gratis), después pro. Sin imagen, TTS, embeddings ni live.
let modelos = [MODEL];
try {
  const r = await fetch(`${BASE}/models?pageSize=200`, { headers: { "x-goog-api-key": KEY } });
  if (r.ok) {
    const lista = ((await r.json()).models ?? [])
      .filter((m) => (m.supportedGenerationMethods ?? []).includes("generateContent"))
      .map((m) => m.name.replace(/^models\//, ""))
      .filter((n) => /^gemini-[\d.]+-(flash|pro)(-lite)?(-latest)?$/.test(n) || /^gemini-(flash|pro)(-lite)?-latest$/.test(n));
    const peso = (n) => (n.includes("pro") ? 2 : n.includes("lite") ? 1 : 0);
    const version = (n) => parseFloat((n.match(/gemini-([\d.]+)/) || [])[1] ?? "0");
    lista.sort((a, b) => peso(a) - peso(b) || version(b) - version(a));
    modelos = [...new Set([MODEL, ...lista])];
  }
} catch {}
console.log(`Modelos que se probarán: ${modelos.join(", ")}`);
const agotados = new Set(); // 429 o 404: ese modelo no se vuelve a usar en esta ejecución
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

const verCon = async (url, modelo) => {
  const r = await fetch(`${BASE}/models/${modelo}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": KEY },
    // 17 dic: sin límite, un modelo colgado tenía la petición 5 min antes de «fetch failed».
    signal: AbortSignal.timeout(Number(process.env.GEMINI_TIMEOUT_MS ?? 180000)),
    body: JSON.stringify({
      contents: [{ parts: [{ file_data: { file_uri: url } }, { text: PROMPT }] }],
      generationConfig: { responseMimeType: "application/json", temperature: 0.3 },
    }),
  });
  if (!r.ok) {
    const e = new Error(`Gemini ${r.status}: ${(await r.text()).slice(0, 300)}`);
    e.status = r.status;
    throw e;
  }
  const j = await r.json();
  const txt = j.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") ?? "";
  return JSON.parse(txt);
};

// Hasta 3 vueltas por todos los modelos libres, esperando 20 s y 60 s entre vueltas.
const ver = async (url) => {
  let ultimo;
  for (const espera of [0, 20000, 60000]) {
    if (espera) await dormir(espera);
    for (const modelo of modelos) {
      if (agotados.has(modelo)) continue;
      try {
        return { ficha: await verCon(url, modelo), modelo };
      } catch (e) {
        ultimo = e;
        console.log(`  ${modelo}: ${e.message.slice(0, 90)}`);
        if (e.status === 429 || e.status === 404 || e.status === 403) agotados.add(modelo);
        // Red caída o colgada con ese modelo (timeout o «fetch failed»): no se vuelve a probar en esta ronda.
        else if (!e.status && !(e instanceof SyntaxError)) agotados.add(modelo);
        else if (e.status === 400) throw e; // el vídeo no se puede ver (privado, bloqueado…): no es cosa del modelo
        else if (e instanceof SyntaxError) continue; // JSON mal formado: otro modelo
      }
    }
    if (modelos.every((m) => agotados.has(m))) break;
  }
  const e = new Error(`TODOS LOS MODELOS FALLAN · ${ultimo?.message?.slice(0, 120)}`);
  e.todos = true;
  throw e;
};

let ok = 0;
let fallosSeguidos = 0;
for (const url of urls) {
  const id = (url.match(/(?:shorts\/|v=|youtu\.be\/)([\w-]{11})/) || [])[1] ?? url.replace(/\W+/g, "_").slice(-20);
  const destino = `../investigacion/fichas/${id}.json`;
  if (existsSync(destino)) continue;
  try {
    const { ficha, modelo } = await ver(url);
    fallosSeguidos = 0;
    const c = cand.find((x) => x.id === id);
    writeFileSync(destino, JSON.stringify({ id, url, fuente: "gemini", modelo, titulo: c?.titulo, canal: c?.canal, vistas: c?.vistas, ratio: c?.ratio, ...ficha }, null, 1));
    if (c) c.visto = true;
    ok++;
    console.log(`OK ${id} · ${modelo} · calidad ${ficha.nota_calidad_visual_1_10}`);
  } catch (e) {
    console.log(`FALLO ${id}: ${e.message}`);
    // Si 3 vídeos seguidos fallan en TODOS los modelos (o no hay red), se para: el agente sigue con el plan B
    // (datos-videos.mjs + hoja de fotogramas + Claude). Código de salida 3 = «usa el plan B».
    if (e.todos || /fetch failed|ECONN|ENOTFOUND/.test(e.message)) fallosSeguidos++;
    if (fallosSeguidos >= 3 || modelos.every((m) => agotados.has(m))) {
      if (cand.length) writeFileSync(candPath, JSON.stringify(cand, null, 1));
      console.log(`GEMINI NO DISPONIBLE · fichas nuevas: ${ok} · sigue con el plan B (Claude)`);
      process.exit(3);
    }
  }
  await new Promise((r) => setTimeout(r, ESPERA_MS));
}
if (cand.length) writeFileSync(candPath, JSON.stringify(cand, null, 1));
console.log(`Fichas nuevas: ${ok}`);
