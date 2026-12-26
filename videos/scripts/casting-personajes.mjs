#!/usr/bin/env node
// CASTING NEUTRO DE PERSONAJES (26 dic, v6). Andrés pidió voces neutras también para la mamá, la abuelita, la tía, el
// compa y el villano (las de antes eran mexicanas). Para cada rol:
//   1) busca en la Voice Library voces en español etiquetadas «latin american», del género y la edad del personaje;
//   2) genera la misma muestra neutra, con una frase propia del rol (eleven_v3);
//   3) Gemini la escucha y puntúa neutralidad, personaje, gracia y claridad;
//   4) deja RANKING.md y casting.json en ../media/pruebas/casting-personajes/;
//   5) con --aplicar, cambia voces.json → «personajes». Las mexicanas pasan a «personajes_mexico». Nunca toca a Alain.
//
//   node scripts/casting-personajes.mjs --n 3 --aplicar            (3 candidatas por rol, unos 4.000 créditos)
//   node scripts/casting-personajes.mjs --rol abuelita --n 5 --aplicar
//
// La nota de Gemini NO distingue bien los acentos (27 nov: dio 9 a una voz de España como «chilango»). Por eso solo
// entran voces que la biblioteca etiqueta «latin american», y Gemini solo sirve para descartar y ordenar.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const val = (k, d) => (args.includes(`--${k}`) ? args[args.indexOf(`--${k}`) + 1] : d);
const N = Number(val("n", 3));
const SOLO = val("rol");
const KEY = process.env.ELEVENLABS_API_KEY;
const GEMINI = process.env.GEMINI_API_KEY;
if (!KEY || !GEMINI) throw new Error("Faltan ELEVENLABS_API_KEY o GEMINI_API_KEY.");
const API = "https://api.elevenlabs.io";
const H = { "xi-api-key": KEY, "Content-Type": "application/json" };
const MODELOS = (process.env.GEMINI_MODEL ?? "gemini-3.8-flash,gemini-flash-latest,gemini-flash-lite-latest").split(",");

const ROLES = {
  mama: { genero: "female", edades: ["middle_aged"], es: "una madre de unos 50 años, cariñosa pero regañona",
    frase: "[sighs] Te lo dije, hijo, te lo dije. [sarcastic] Pero claro, tú necesitabas otro teléfono nuevo. [laughs] Ven, siéntate, que esto lo arreglamos." },
  abuelita: { genero: "female", edades: ["old", "middle_aged"], es: "una abuela de unos 75 años, dulce y sabia",
    frase: "[sighs] Ay, mi vida, en mis tiempos una casa costaba menos que ese teléfono. [laughs] [whispers] Yo guardaba el dinero en una lata, y mira cuánto vale ahora." },
  tia: { genero: "female", edades: ["middle_aged", "young"], es: "una tía de unos 45 años, exagerada, mandona y muy segura de sí misma",
    frase: "[excited] ¡Familia, descubrí la bolsa! [mischievously] Ya le dije a todo el mundo que me voy a jubilar en marzo. [sarcastic] ¿Riesgo? Riesgo es no hacerme caso." },
  compa: { genero: "male", edades: ["young"], es: "un amigo de unos 25 años, simpático y con mucha cara, que siempre pide dinero",
    frase: "[excited] ¡Amigo mío, justo a ti te buscaba! [mischievously] ¿Te acuerdas de los veinte dólares que te debo? [laughs] Pues ahora van a ser cuarenta." },
  villano: { genero: null, edades: ["middle_aged", "old", "young"], es: "la villana o el villano de una telenovela, elegante y amenazante, con humor",
    frase: "[whispers] Paga solo el mínimo, cariño. [laughs] [mischievously] Yo no tengo prisa. Los intereses y yo te vamos a acompañar toda la vida." },
};
const FUERA = /(ivr|call ?center|contact center|corporate|e-?learning|news|meditat)/i;
const sin = (x) => x.replace(/\[[^\]]*\]\s*/g, "");
const dir = "../media/pruebas/casting-personajes";
mkdirSync(dir, { recursive: true });
const voces = JSON.parse(readFileSync("voces.json", "utf8"));
const usadas = new Set(voces.rotacion); // un personaje no puede sonar igual que un narrador
const previas = existsSync(`${dir}/casting.json`) ? JSON.parse(readFileSync(`${dir}/casting.json`, "utf8")) : [];

const buscar = async (p) => {
  const u = new URL(`${API}/v1/shared-voices`);
  for (const [k, v] of Object.entries({ page_size: 100, language: "es", accent: "latin american", ...p })) if (v) u.searchParams.append(k, v);
  const r = await fetch(u, { headers: H });
  if (!r.ok) { console.warn(`shared-voices ${r.status}: ${(await r.text()).slice(0, 160)}`); return []; }
  return (await r.json()).voices ?? [];
};
const tts = async (id, texto) => {
  const r = await fetch(`${API}/v1/text-to-speech/${id}?output_format=mp3_44100_128`, { method: "POST", headers: H,
    body: JSON.stringify({ text: texto, model_id: "eleven_v3", language_code: "es", voice_settings: { stability: 0.4, similarity_boost: 0.75 } }) });
  return r.ok ? { audio: Buffer.from(await r.arrayBuffer()) } : { error: `${r.status} ${(await r.text()).slice(0, 160)}` };
};
const puntuar = async (buf, rol) => {
  const text = `Eres director de casting de sketches de humor para todo el público hispanohablante. Esta voz tiene que ser ${rol.es}. ` +
    "Puntúa de 1 a 10 con criterio duro: neutro (¿español latino que nadie situaría en un país concreto? Baja la nota si suena claramente mexicana, argentina, caribeña, chilena o de España), " +
    "personaje (¿es creíble como ese personaje, por edad y actitud?), gracia y claridad. Devuelve SOLO JSON: " +
    '{"neutro":n,"personaje":n,"gracia":n,"claridad":n,"edad_aparente":n,"pais_que_suena":"…","comentario":"una línea"}';
  for (const m of [...MODELOS, ...MODELOS]) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${GEMINI}`, { method: "POST",
      signal: AbortSignal.timeout(120000), headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ inline_data: { mime_type: "audio/mpeg", data: buf.toString("base64") } }, { text }] }],
        generationConfig: { responseMimeType: "application/json", temperature: 0.2 } }) }).catch((e) => ({ ok: false, status: e.name }));
    if (r.ok) { try { return JSON.parse((await r.json()).candidates[0].content.parts[0].text); } catch { /* otro modelo */ } }
    else { console.warn(`Gemini ${m} ${r.status}`); await new Promise((s) => setTimeout(s, 4000)); }
  }
  return null;
};
const total = (f) => (f.nota ? f.nota.neutro * 0.4 + f.nota.personaje * 0.35 + f.nota.gracia * 0.15 + f.nota.claridad * 0.1 : -1);
const vale = (f) => f.nota && f.nota.neutro >= 7 && f.nota.personaje >= 7 && f.nota.claridad >= 7;

const filas = [...previas];
const guardar = () => writeFileSync(`${dir}/casting.json`, JSON.stringify(filas, null, 1) + "\n");
for (const [nombre, rol] of Object.entries(ROLES)) {
  if (SOLO && SOLO !== nombre) continue;
  const cand = [];
  for (const age of rol.edades) for (const sort of ["trending", "cloned_by_count"])
    for (const v of await buscar({ gender: rol.genero, age, sort })) {
      if (v.language !== "es" || v.accent !== "latin american") continue;
      if (rol.genero && v.gender !== rol.genero) continue;
      if (usadas.has(v.voice_id) || cand.some((c) => c.voice_id === v.voice_id)) continue;
      if (FUERA.test(`${v.name} ${v.description ?? ""} ${v.use_case ?? ""}`)) continue;
      cand.push(v);
    }
  // primero las de uso «personajes» o conversación, sin perder el orden de edad y tendencia
  const uso = (v) => (/character|animation/i.test(v.use_case ?? "") ? 0 : /conversational|social/i.test(v.use_case ?? "") ? 1 : 2);
  const edad = (v) => rol.edades.indexOf(v.age);
  cand.sort((a, b) => edad(a) - edad(b) || uso(a) - uso(b));
  const nuevas = cand.filter((v) => !filas.some((f) => f.rol === nombre && f.id === v.voice_id)).slice(0, N);
  console.log(`${nombre}: ${cand.length} candidatas; pruebo ${nuevas.length}.`);
  for (const v of nuevas) {
    let r = await tts(v.voice_id, rol.frase);
    if (r.error) {
      await fetch(`${API}/v1/voices/add/${v.public_owner_id}/${v.voice_id}`, { method: "POST", headers: H, body: JSON.stringify({ new_name: `ALIGN LAT · ${v.name}`.slice(0, 60) }) });
      r = await tts(v.voice_id, rol.frase);
    }
    if (r.error) { console.warn(`${v.name}: ${r.error}`); continue; }
    const archivo = `${nombre}-${v.voice_id}.mp3`;
    writeFileSync(`${dir}/${archivo}`, r.audio);
    filas.push({ rol: nombre, id: v.voice_id, nombre: v.name, genero: v.gender, edad: v.age, uso: v.use_case, acento: v.accent, archivo, nota: await puntuar(r.audio, rol) });
    guardar();
  }
}
// las que se quedaron sin nota por una saturación de Gemini
for (const f of filas) if (!f.nota && (!SOLO || SOLO === f.rol)) f.nota = await puntuar(readFileSync(`${dir}/${f.archivo}`), ROLES[f.rol]);
filas.sort((a, b) => Object.keys(ROLES).indexOf(a.rol) - Object.keys(ROLES).indexOf(b.rol) || total(b) - total(a));
guardar();

const elegidas = {};
for (const rol of Object.keys(ROLES)) {
  const f = filas.find((x) => x.rol === rol && vale(x) && !Object.values(elegidas).some((e) => e.id === x.id));
  if (f) elegidas[rol] = f;
}
const raw = "https://raw.githubusercontent.com/adbgroup1/align-contenido/main/media/pruebas/casting-personajes";
writeFileSync(`${dir}/RANKING.md`, ["# Casting neutro de personajes", "", "| Rol | Voz | Total | Neutro | Personaje | Gracia | Suena a | Comentario | Escuchar |", "|---|---|---|---|---|---|---|---|---|",
  ...filas.map((f) => `| ${elegidas[f.rol] === f ? `**${f.rol} ✓**` : f.rol} | ${f.nombre} | ${f.nota ? total(f).toFixed(1) : "—"} | ${f.nota?.neutro ?? "—"} | ${f.nota?.personaje ?? "—"} | ${f.nota?.gracia ?? "—"} | ${f.nota?.pais_que_suena ?? ""} | ${(f.nota?.comentario ?? "").replace(/\|/g, "/")} | [mp3](${raw}/${f.archivo}) |`), ""].join("\n"));
console.log(readFileSync(`${dir}/RANKING.md`, "utf8"));

if (args.includes("--aplicar")) {
  voces.personajes_mexico ??= Object.fromEntries(Object.entries(voces.personajes).filter(([k]) => ROLES[k]));
  for (const [rol, f] of Object.entries(elegidas)) voces.personajes[rol] = { id: f.id, nombre: f.nombre, nota: Number(total(f).toFixed(1)), acento: "latin american" };
  writeFileSync("voces.json", JSON.stringify(voces, null, 1) + "\n");
}
const faltan = Object.keys(ROLES).filter((r) => voces.personajes[r]?.acento !== "latin american");
console.log(faltan.length ? `SIN VOZ NEUTRA TODAVÍA: ${faltan.join(", ")} (repite con --rol <rol> --n 5)` : "Los 5 personajes tienen voz neutra.");
