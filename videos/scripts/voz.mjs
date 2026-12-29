#!/usr/bin/env node
// Genera la voz en off de un vídeo, escena a escena, con los tiempos de cada palabra.
//
//   node scripts/voz.mjs W47-02            → ElevenLabs (necesita ELEVENLABS_API_KEY)
//   node scripts/voz.mjs W47-02 --say      → voz de macOS, solo para pruebas en local
//
// Entrada:  public/voz/<ID>/guion.json  →  { "escenas": [ { "id": "hook", "texto": "…" }, … ] }
// Salida:   public/voz/<ID>/<escena>.mp3  y  public/voz/<ID>/voz.json
//           voz.json = { proveedor, voz, escenas: [ { id, texto, archivo, segundos, palabras: [{ t, inicio, fin }] } ] }
//
// Escribe los números con letras en «texto» («cinco mil dólares», no «$5,000»): la voz los lee mejor.
//
// PERSONAJES (27 nov): un vídeo puede tener varias voces. En guion.json:
//   "reparto": { "narrador": "<voice_id>", "mama": "<voice_id>", "compa": "<voice_id>" }
//   y en cada escena "personaje": "mama" (sin personaje = "narrador", que usa la voz de la rotación).
//   Los nombres del reparto también pueden ser claves de "personajes" en voces.json (voces fijas de la serie).
// ACTUACIÓN: las etiquetas entre corchetes ([laughs], [curious]…) solo se envían para quien graba «de una tirada» (Alain).
//   A las demás voces se les quitan (Andrés eligió de oído la versión sin etiquetas, 28 dic). Nunca salen en los subtítulos.
// AIRE: cada escena guarda en voz.json su pausa final («aire»): casi nada entre frases, 0,35 s tras la última.
// DE UNA TIRADA (28 dic): un personaje con "tirada": true en voces.json (Alain) graba todas sus escenas seguidas, en una sola
//   petición, y el audio se corta después por escenas en los silencios. Así la entonación fluye; escena a escena suena apagado.
//   Sus mp3 no se suben al repo (público): se crea un .gitignore en la carpeta.
// MODELO: "modelo" en guion.json → "modelo" en voces.json → ELEVENLABS_MODEL_ID → eleven_multilingual_v2.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { exigir } from "./control.mjs";
import { buscarCorte, leerWav, niveles } from "./cortes.mjs";

const [id, ...flags] = process.argv.slice(2);
if (!id) {
  console.error("Uso: node scripts/voz.mjs <ID> [--say]");
  process.exit(1);
}
const usarSay = flags.includes("--say");
exigir(id); // v6 (26 dic): sin pasar el control (moneda, neutro, apuesta) no hay voz
const dir = join("public", "voz", id);
const guion = JSON.parse(readFileSync(join(dir, "guion.json"), "utf8"));

// Qué voz se usa, por orden: «voz» del guion.json (prueba de una voz concreta) → la ya asignada a este vídeo en
// voces.json → si no hay ganadora, la de «rotacion» menos usada (H6: la voz la deciden los datos) → «principal»
// → ELEVENLABS_VOICE_ID del entorno (reserva). La asignación se guarda en voces.json: haz commit de ese archivo.
const voces = existsSync("voces.json") ? JSON.parse(readFileSync("voces.json", "utf8")) : {};
const elegirVoz = () => {
  if (guion.voz) return guion.voz;
  const fijo = voces.personajes?.[guion.reparto?.narrador]?.id;
  if (fijo) return fijo; // narrador con voz fija (p. ej. Alain): no entra en la rotación
  voces.asignadas ??= {};
  if (voces.asignadas[id]) return voces.asignadas[id];
  let rot = voces.principal?.ganadora ? [] : voces.rotacion ?? [];
  // "reparto": { "narrador": "narradora" } pide narradora: solo las voces de mujer de la rotación (si las hay)
  const genero = { narradora: "female" }[guion.reparto?.narrador];
  const generoDe = (v) => (voces.en_prueba ?? []).find((x) => x.id === v)?.genero;
  if (genero && rot.some((v) => generoDe(v) === genero)) rot = rot.filter((v) => generoDe(v) === genero);
  if (!rot.length || usarSay) return voces.principal?.id || process.env.ELEVENLABS_VOICE_ID || "";
  const usos = (v) => Object.values(voces.asignadas).filter((x) => x === v).length;
  const voz = [...rot].sort((a, b) => usos(a) - usos(b))[0];
  voces.asignadas[id] = voz;
  writeFileSync("voces.json", JSON.stringify(voces, null, 1) + "\n");
  return voz;
};
const VOICE_ID = elegirVoz();
console.log(`Voz del narrador: ${VOICE_ID}`);
const MODEL_ID = guion.modelo ?? voces.modelo ?? process.env.ELEVENLABS_MODEL_ID ?? "eleven_multilingual_v2";
if (voces.personajes?.[guion.reparto?.narrador]?.modelo) console.log(`Narrador «${guion.reparto.narrador}»: modelo propio ${voces.personajes[guion.reparto.narrador].modelo}`);
else console.log(`Modelo: ${MODEL_ID}`);
const vozDe = (personaje) => {
  if (!personaje || personaje === "narrador") {
    // el narrador puede ser un voice_id, un rol de voces.json → «personajes» o «narrador»/«narradora» (= la rotación)
    const ref = guion.reparto?.narrador;
    if (!ref || ["narrador", "narradora"].includes(ref)) return VOICE_ID;
    return voces.personajes?.[ref]?.id ?? (/^[A-Za-z0-9]{18,}$/.test(ref) ? ref : VOICE_ID);
  }
  const ref = guion.reparto?.[personaje] ?? personaje; // el reparto puede dar un voice_id o un rol de voces.json
  const v = voces.personajes?.[ref]?.id ?? (/^[A-Za-z0-9]{18,}$/.test(ref) ? ref : null);
  if (v) return v;
  // sin voz fija para ese personaje: una de la rotación distinta de la del narrador (siempre la misma por nombre)
  const otras = (voces.rotacion ?? []).filter((x) => x !== VOICE_ID);
  if (!otras.length) throw new Error(`El personaje «${personaje}» no tiene voz: añádelo a "reparto" en guion.json o a "personajes" en voces.json`);
  const h = [...personaje].reduce((a, c) => a + c.charCodeAt(0), 0);
  console.warn(`«${personaje}» sin voz fija: uso una de la rotación`);
  return otras[h % otras.length];
};
// Etiquetas de actuación [así]: se quitan para los subtítulos (y del audio si el modelo no es v3)
const ETIQUETA = /\[[^\]]*\]\s*/g;
const sinEtiquetas = (x) => x.replace(ETIQUETA, "").replace(/\s+/g, " ").trim();
const esV3 = (m) => /v[34]/.test(m); // eleven_v3 y eleven_v4 admiten etiquetas de actuación

// Duración: WAV por cabecera; MP3 con ffprobe (en la nube) o, si no hay, con el de Remotion
const duracion = (archivo) => {
  if (archivo.endsWith(".wav")) {
    const b = readFileSync(archivo);
    const dataPos = b.indexOf("data");
    return b.readUInt32LE(dataPos + 4) / b.readUInt32LE(28);
  }
  const args = ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", archivo];
  try {
    return Number(execFileSync("ffprobe", args).toString().trim());
  } catch {
    return Number(execFileSync("npx", ["remotion", "ffprobe", ...args]).toString().trim());
  }
};

// Agrupa tiempos por carácter (ElevenLabs) en palabras
const palabrasDesdeCaracteres = (al) => {
  const out = [];
  let actual = null;
  let enCorchete = false;
  al.characters.forEach((c, i) => {
    if (c === "[") enCorchete = true;
    if (enCorchete) {
      if (c === "]") enCorchete = false;
      return;
    }
    if (/\s/.test(c)) {
      if (actual) out.push(actual);
      actual = null;
      return;
    }
    if (!actual) actual = { t: "", inicio: al.character_start_times_seconds[i], fin: 0 };
    actual.t += c;
    actual.fin = al.character_end_times_seconds[i];
  });
  if (actual) out.push(actual);
  return out;
};

// Sin tiempos reales (voz de macOS): reparte la duración según la longitud de cada palabra
const palabrasEstimadas = (texto, segundos) => {
  const ws = texto.split(/\s+/).filter(Boolean);
  const pesos = ws.map((w) => w.replace(/[^\p{L}\p{N}]/gu, "").length + 2 + (/[.,;:!?…]$/.test(w) ? 3 : 0));
  const total = pesos.reduce((a, b) => a + b, 0);
  const util = segundos * 0.94;
  let t = segundos * 0.03;
  return ws.map((w, i) => {
    const d = (pesos[i] / total) * util;
    const p = { t: w, inicio: t, fin: t + d };
    t += d;
    return p;
  });
};

// Voz fija de un personaje con su propio modelo (p. ej. Alain: su clon suena a él con eleven_v4 / multilingual_v2;
// con eleven_v3 el clon instantáneo pierde su acento). «modelo» y «ajustes» en voces.json → personajes.<rol>.
const rolDe = (personaje) => {
  const ref = !personaje || personaje === "narrador" ? guion.reparto?.narrador : guion.reparto?.[personaje] ?? personaje;
  return voces.personajes?.[ref] ? ref : null;
};
const modelosDe = (personaje) => {
  const p = voces.personajes?.[rolDe(personaje)];
  if (p?.modelo) return [p.modelo, ...(p.respaldo ? [p.respaldo] : [])];
  return esV3(MODEL_ID) ? [MODEL_ID, "eleven_multilingual_v2"] : [MODEL_ID];
};
const ajustesDe = (personaje) => voces.personajes?.[rolDe(personaje)]?.ajustes ?? {};

// Tiempos de palabra para un audio que no los trae: alineación forzada de ElevenLabs (texto + audio → palabras)
const alinear = async (audio, texto) => {
  const key = process.env.ELEVENLABS_API_KEY;
  const fd = new FormData();
  fd.append("file", new Blob([audio], { type: "audio/mpeg" }), "voz.mp3");
  fd.append("text", texto);
  const res = await fetch("https://api.elevenlabs.io/v1/forced-alignment", { method: "POST", headers: { "xi-api-key": key }, body: fd });
  if (!res.ok) throw new Error(`forced-alignment ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const j = await res.json();
  return (j.words ?? []).filter((w) => w.text.trim()).map((w) => ({ t: w.text.trim(), inicio: w.start, fin: w.end }));
};

const elevenlabs = async (texto, anterior, siguiente, voiceId = VOICE_ID, modelo = MODEL_ID, extra = {}) => {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) throw new Error("Falta ELEVENLABS_API_KEY (variables del entorno de la nube).");
  if (!VOICE_ID) throw new Error("Falta la voz: pon «principal» en voces.json o ELEVENLABS_VOICE_ID en el entorno.");
  const v3 = esV3(modelo);
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/with-timestamps`, {
    method: "POST",
    headers: { "xi-api-key": key, "Content-Type": "application/json" },
    body: JSON.stringify({
      text: v3 ? texto : sinEtiquetas(texto),
      model_id: modelo,
      language_code: "es",
      previous_text: v3 ? undefined : sinEtiquetas(anterior || "") || undefined,
      next_text: v3 ? undefined : sinEtiquetas(siguiente || "") || undefined,
      voice_settings: v3
        ? { stability: 0.5, similarity_boost: 0.8, ...(voces.ajustesV3 ?? {}), ...(guion.ajustes ?? {}), ...extra }
        : { stability: 0.4, similarity_boost: 0.8, style: 0.45, use_speaker_boost: true, speed: 1.05, ...(voces.ajustes ?? {}), ...(guion.ajustes ?? {}), ...extra },
    }),
  });
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const j = await res.json();
  const al = j.alignment ?? j.normalized_alignment;
  const audio = Buffer.from(j.audio_base64, "base64");
  if (al) return { audio, palabras: palabrasDesdeCaracteres(al), tiempos: "elevenlabs" };
  // sin tiempos: alineación forzada; si también falla, se estiman por longitud de palabra
  try {
    return { audio, palabras: await alinear(audio, sinEtiquetas(texto)), tiempos: "alineacion-forzada" };
  } catch (err) {
    console.warn(`Sin tiempos con ${modelo} (${err.message.slice(0, 100)}): tiempos estimados`);
    return { audio, palabras: null, tiempos: "estimados" };
  }
};

mkdirSync(dir, { recursive: true });

const ffmpeg = (args) => {
  try {
    execFileSync("ffmpeg", args, { stdio: "pipe" });
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
    execFileSync("npx", ["remotion", "ffmpeg", ...args], { stdio: "pipe" });
  }
};

// Etiquetas que suenan (una risa, un suspiro): si abren una escena, el corte va antes de ellas
const SUENA = /^\s*(\[[^\]]*\]\s*)*\[[^\]]*(laugh|chuckl|giggl|sigh|gasp|scoff|exhal|inhal|snort|clear)/i;

// Graba seguidas las escenas de un rol y las corta. Devuelve { índice de escena → { palabras, modelo } } o lanza un error.
const unaTirada = async (rol, indices) => {
  const textos = indices.map((i) => guion.escenas[i].texto.trim());
  const personaje = guion.escenas[indices[0]].personaje ?? "narrador";
  if (!/\[[^\]]+\]/.test(textos.join(" "))) console.warn(`«${rol}» sin etiquetas de actuación: sonará más plano. Pon una cuando cambie la emoción.`);
  let r;
  let modelo;
  for (const m of modelosDe(personaje)) {
    try {
      r = await elevenlabs(textos.join("\n\n"), "", "", vozDe(personaje), m, ajustesDe(personaje));
      modelo = m;
      break;
    } catch (err) {
      console.warn(`${m} falló en la tirada de «${rol}» (${err.message.slice(0, 120)})`);
    }
  }
  if (!r) throw new Error("ningún modelo ha respondido");
  const cuantas = textos.map((x) => sinEtiquetas(x).split(" ").filter(Boolean).length);
  const total = cuantas.reduce((a, b) => a + b, 0);
  if (r.palabras?.length !== total) throw new Error(`tiempos de ${r.palabras?.length ?? 0} palabras y el texto tiene ${total}`);
  const entera = join(dir, `_tirada-${rol}.mp3`);
  writeFileSync(entera, r.audio);
  const fin = duracion(entera);
  let n = 0;
  const grupos = cuantas.map((c) => r.palabras.slice(n, (n += c)));
  const plano = join(dir, `_tirada-${rol}.wav`);
  ffmpeg(["-v", "error", "-y", "-i", entera, "-ac", "1", "-ar", "44100", "-c:a", "pcm_s16le", plano]);
  const { pcm, hz } = leerWav(readFileSync(plano));
  const db = niveles(pcm, hz);
  const cortes = [0];
  const pegadas = [];
  for (let k = 1; k < grupos.length; k++) {
    const { corte, silencio } = buscarCorte(db, grupos[k - 1].at(-1).fin, grupos[k][0].inicio, SUENA.test(textos[k]));
    cortes.push(corte);
    if (silencio < 0.05) pegadas.push(guion.escenas[indices[k]].id);
  }
  cortes.push(fin);
  const partes = {};
  indices.forEach((i, k) => {
    const [a, b] = [cortes[k], cortes[k + 1]];
    ffmpeg(["-v", "error", "-y", "-i", plano, "-af", `atrim=${a.toFixed(3)}:${b.toFixed(3)},asetpts=PTS-STARTPTS,afade=t=in:d=0.008,afade=t=out:st=${(b - a - 0.03).toFixed(3)}:d=0.03`, "-ar", "44100", "-b:a", "160k", join(dir, `${guion.escenas[i].id}.mp3`)]);
    partes[i] = { modelo, tiempos: `${r.tiempos}, de una tirada`, palabras: grupos[k].map((p) => ({ t: p.t, inicio: Math.max(0, p.inicio - a), fin: p.fin - a })) };
  });
  unlinkSync(entera);
  unlinkSync(plano);
  return { partes, pegadas };
};

// Si dos frases salen pegadas (sin silencio entre ellas) el corte se oye: se repite la toma, tres como mucho, y se queda la mejor.
const grabarTirada = async (rol, indices) => {
  const mp3 = () => indices.map((i) => join(dir, `${guion.escenas[i].id}.mp3`));
  let mejor = null;
  for (let toma = 1; toma <= 3; toma++) {
    let r;
    try {
      r = await unaTirada(rol, indices);
    } catch (err) {
      if (!mejor) throw err;
      break;
    }
    console.log(`Toma ${toma} de «${rol}»: ${r.pegadas.length ? `frases pegadas antes de ${r.pegadas.join(", ")}` : "limpia"}`);
    if (!mejor || r.pegadas.length < mejor.pegadas.length) mejor = { ...r, audios: mp3().map((f) => readFileSync(f)) };
    if (!mejor.pegadas.length) break;
  }
  mp3().forEach((f, k) => writeFileSync(f, mejor.audios[k]));
  if (mejor.pegadas.length) console.warn(`CORTE DUDOSO antes de: ${mejor.pegadas.join(", ")}. Acaba la frase anterior con «…» en guion.json y vuelve a grabar.`);
  return mejor.partes;
};

// ElevenLabs a veces entrega el audio cortado en la última sílaba: ¿sigue sonando fuerte en los últimos 20 ms?
const acabaCortado = (archivo) => {
  const plano = join(dir, "_cola.wav");
  ffmpeg(["-v", "error", "-y", "-i", archivo, "-ac", "1", "-ar", "24000", "-c:a", "pcm_s16le", plano]);
  const { pcm, hz } = leerWav(readFileSync(plano));
  unlinkSync(plano);
  const db = niveles(pcm, hz);
  const habla = [...db].sort((a, b) => a - b)[Math.floor(db.length * 0.8)];
  return Math.max(...db.slice(-4)) > habla - 24;
};

const deTirada = {};
if (!usarSay) {
  const porRol = {};
  guion.escenas.forEach((e, i) => {
    const rol = rolDe(e.personaje);
    if (rol && voces.personajes[rol].tirada) (porRol[rol] ??= []).push(i);
  });
  for (const [rol, indices] of Object.entries(porRol)) {
    if (rol === "alain") writeFileSync(join(dir, ".gitignore"), "# Los audios de Alain no se suben al repo (público)\n*.mp3\n");
    try {
      Object.assign(deTirada, await grabarTirada(rol, indices));
      console.log(`«${rol}»: ${indices.length} escenas grabadas de una tirada`);
    } catch (err) {
      console.warn(`TIRADA FALLIDA de «${rol}» (${err.message.slice(0, 160)}): va escena a escena. Apúntalo en «Nota del manager».`);
    }
  }
}

const escenas = [];
for (const [i, e] of guion.escenas.entries()) {
  const archivo = `${e.id}.${usarSay ? "wav" : "mp3"}`;
  const ruta = join(dir, archivo);
  let palabras;
  let modeloUsado = usarSay ? "say" : MODEL_ID;
  let tiempos = "estimados";
  const limpio = sinEtiquetas(e.texto);
  const personaje = e.personaje ?? "narrador";
  if (usarSay) {
    // prueba local: voces de macOS de México, una por personaje
    const VOCES_SAY = ["Paulina", "Eddy (Spanish (Mexico))", "Flo (Spanish (Mexico))", "Reed (Spanish (Mexico))", "Grandma (Spanish (Mexico))", "Rocko (Spanish (Mexico))"];
    const reparto = ["narrador", ...Object.keys(guion.reparto ?? {}).filter((k) => k !== "narrador")];
    const vs = VOCES_SAY[Math.max(0, reparto.indexOf(personaje)) % VOCES_SAY.length];
    execFileSync("say", ["-v", vs, "-r", "195", "--file-format=WAVE", "--data-format=LEI16@44100", "-o", ruta, limpio]);
  } else if (deTirada[i]) {
    ({ palabras, tiempos, modelo: modeloUsado } = deTirada[i]);
  } else {
    let r;
    const modelos = modelosDe(personaje);
    for (const [k, m] of modelos.entries()) {
      try {
        r = await elevenlabs(voces.personajes?.[rolDe(personaje)]?.tirada ? e.texto : limpio, guion.escenas[i - 1]?.texto, guion.escenas[i + 1]?.texto, vozDe(personaje), m, ajustesDe(personaje));
        modeloUsado = m;
        if (k) console.warn(`${e.id}: hecho con ${m}`);
        break;
      } catch (err) {
        if (k === modelos.length - 1) throw err;
        console.warn(`${m} falló en ${e.id} (${err.message.slice(0, 120)}); pruebo ${modelos[k + 1]}`);
      }
    }
    writeFileSync(ruta, r.audio);
    for (let k = 0; k < 3 && acabaCortado(ruta); k++) {
      console.warn(`${e.id}: el audio llega cortado al final; lo repito`);
      r = await elevenlabs(voces.personajes?.[rolDe(personaje)]?.tirada ? e.texto : limpio, guion.escenas[i - 1]?.texto, guion.escenas[i + 1]?.texto, vozDe(personaje), modeloUsado, ajustesDe(personaje));
      writeFileSync(ruta, r.audio);
    }
    palabras = r.palabras;
    tiempos = r.tiempos;
  }
  const segundos = duracion(ruta);
  // la tirada ya trae sus pausas; las demás suman ~0,15 s con los 3 fotogramas de entrada del kit
  const aire = i === guion.escenas.length - 1 ? 0.35 : deTirada[i] && deTirada[i + 1] ? 0 : 0.05;
  escenas.push({ id: e.id, personaje, voz: usarSay ? "say" : vozDe(personaje), modelo: modeloUsado, tiempos, texto: limpio, archivo, segundos, aire, palabras: palabras ?? palabrasEstimadas(limpio, segundos) });
  console.log(`${e.id} (${personaje}): ${segundos.toFixed(2)} s · ${modeloUsado} · tiempos ${tiempos}`);
}

writeFileSync(
  join(dir, "voz.json"),
  JSON.stringify({ proveedor: usarSay ? "say (prueba)" : "elevenlabs", modelo: usarSay ? "say" : [...new Set(escenas.map((x) => x.modelo))].join(" + "), voz: usarSay ? "Paulina" : [...new Set(escenas.map((x) => x.voz))].join(" + "), reparto: guion.reparto ?? null, escenas }, null, 1),
);
if (!existsSync(join(dir, "voz.json"))) process.exit(1);
console.log(`Listo: ${join(dir, "voz.json")}`);
