#!/usr/bin/env node
// CONTROL OBLIGATORIO (26 dic). Este SÍ frena: sale con código 2 y no se genera la voz ni se renderiza.
// Andrés, 26 dic: «ponlo todo en euros o dólares y déjate de los pesos, que sea más general» y «que no sean todo el
// rato los mismos errores». La regla ya estaba escrita y no se cumplía: por eso ahora la comprueba un script.
//
//   node scripts/control.mjs W53-06     → lo ejecuta solo voz.mjs; Producción lo repite antes de renderizar, porque
//                                          entonces ya existe el .tsx y se revisa también el texto en pantalla.
//
// En guion.json hace falta, además de las escenas:
//   "apuesta": { "patron": "a qué vídeo que funcionó se parece (ID nuestro o ficha de fuera, con sus vistas)",
//                "eleccion": "qué decide, calcula o apuesta el que mira",
//                "error_evitado": "qué error de investigacion/ERRORES.md podía repetir y cómo lo evita",
//                "sorpresa": "qué cambia la escena y en qué segundo",
//                "distinto": "en qué se diferencia su composición de los 5 vídeos anteriores" }
// 28 dic (Andrés: «el bot dice todos los datos que están en pantalla… las personas no dicen "Año 1: perdiste 5 dólares"»):
// frena también con más de dos cifras en la voz, frases de tabla («Año uno: …») y rótulos leídos tal cual.
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const PROHIBIDO = [
  [/\bpesos\b|\bMXN\b|MX\$|\bun peso\b/i, "pesos: usa dólares o euros (convierte el dato, con su fecha; si es la función pesos() del código, usa dolares())"],
  [/\b(INEGI|Banxico|CONDUSEF|CONSAR|CNBV|SAT|Afore|CETES|Conasami|Oxxo)\b/i, "referencia que solo se entiende en México"],
  [/\bBuen Fin\b|\bjitomates?\b|\bgod[ií]n(ez)?\b/i, "referencia que solo se entiende en México"],
  [/no manches|\bla neta\b|¿neta|\bchamba\b|un buen de lana|\bqué oso\b|\bcarnal\b|\bguay\b|\bvosotros\b/i, "jerga de un solo país"],
];
const AVISO = [[/\bquincenas?\b|\baguinaldos?\b|\btandas?\b/i, "¿se entiende igual en España y en toda Latinoamérica? Mejor «sueldo», «paga extra», «día de cobro»"]];

const NUM = "cero|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|dieci\\w+|veinte|veinti\\w+|treinta|cuarenta|cincuenta|sesenta|setenta|ochenta|noventa|cien|ciento|\\w*cient[oa]s|quinient[oa]s|mil|mill[oó]n|millones|billones|\\d[\\d.,]*";
const UNE = "y|coma|un|una|uno|punto";
const CIFRA = new RegExp(`(?<![\\p{L}\\d])(?:(?:un|una|uno) )?(?:${NUM})(?: (?:(?:${UNE}) )?(?:${NUM}|uno|una|un(?= (?:mil|mill))))*(?![\\p{L}\\d])`, "giu");
// Cifras de verdad: no cuentan los números de menos de diez sueltos («dos amigos») ni los plazos y fechas («diez años después»).
export function cifras(texto) {
  const t = texto.replace(/\[[^\]]*\]/g, " ").replace(/por ciento/gi, "%").replace(/\s+/g, " ");
  const vistas = [...t.matchAll(CIFRA)].filter((m) => {
    const x = m[0].trim(), sigue = t.slice(m.index + m[0].length), antes = t.slice(0, m.index);
    if (/^\s*(más )?(años?|mes(es)?|semanas?|d[ií]as?|horas?|minutos?|segundos?|de (enero|febrero|marzo|abril|mayo|junio|julio|agosto|sep\w+|oct\w+|nov\w+|dic\w+))(?!\p{L})/iu.test(sigue)) return false;
    if (/(^|\P{L})(año|en|desde|hasta|de|del) $/iu.test(antes) && /^(dos mil( \p{L}+( y \p{L}+)?)?|mil novecient.*|(19|20)\d\d)$/iu.test(x) && !/^\s*(dólares|euros|millones|personas)/i.test(sigue)) return false;
    if (/^(dos|tres|cuatro|cinco|seis|siete|ocho|nueve)$/i.test(x) && !/^\s*(dólares|euros|%|de cada)/i.test(sigue)) return false;
    return true;
  }).map((m) => m[0].trim().toLowerCase());
  return [...new Set(vistas)]; // repetir la misma cifra no suma
}
const TABLA = /(^|[.!?…]\s+)(año|mes|semana|día|paso|caso|opción|resultado|total)\s+[\p{L}\d]+\s*:/iu;
const plano = (s) => s.replace(/\[[^\]]*\]/g, " ").toLowerCase().replace(/[^\p{L}\d ]+/gu, " ").replace(/\s+/g, " ").trim();

export function revisar(id) {
  if (/^(EJ-|prueba)/i.test(id)) return { fallos: [], avisos: [] };
  const fallos = [], avisos = [];
  const ruta = `public/voz/${id}/guion.json`;
  const g = JSON.parse(readFileSync(ruta, "utf8"));
  const textos = (g.escenas ?? []).map((e) => [`voz «${e.id}»`, e.texto ?? ""]);
  const tsx = `src/videos/${id}.tsx`;
  if (existsSync(tsx)) {
    const codigo = readFileSync(tsx, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/.*$/gm, "");
    codigo.split("\n").forEach((l) => textos.push([`pantalla «${l.trim().slice(0, 60)}»`, l]));
  }
  for (const [donde, t] of textos) {
    for (const [re, por] of PROHIBIDO) if (re.test(t)) fallos.push(`${donde}: «${t.match(re)[0]}» → ${por}`);
    for (const [re, por] of AVISO) if (re.test(t)) avisos.push(`${donde}: «${t.match(re)[0]}» → ${por}`);
  }
  const voz = (g.escenas ?? []).map((e) => e.texto ?? "").join(" ");
  const c = cifras(voz);
  if (c.length > 2) fallos.push(`la voz dice ${c.length} cifras (${c.join(" · ")}): como máximo dos; las demás, solo en pantalla`);
  for (const e of g.escenas ?? []) if (TABLA.test(e.texto ?? "")) fallos.push(`voz «${e.id}»: habla como una tabla («${e.texto.slice(0, 50)}»). Dilo como una persona: «El primer año solo pierdes 5 dólares»`);
  if (existsSync(tsx)) {
    const v = ` ${plano(voz)} `;
    const cod = readFileSync(tsx, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/.*$/gm, "");
    for (const m of cod.matchAll(/"([^"\n]{12,})"|`([^`$]{12,})`|>([^<>{}\n]{12,})</g)) {
      const s = plano(m[1] ?? m[2] ?? m[3]);
      if (s.split(" ").length >= 4 && v.includes(` ${s} `)) fallos.push(`la voz lee el rótulo «${s}»: cambia uno de los dos`);
    }
  }
  for (const k of ["patron", "eleccion", "error_evitado", "sorpresa", "distinto"])
    if (!String(g.apuesta?.[k] ?? "").trim()) fallos.push(`falta "apuesta.${k}" en ${ruta} (ver la cabecera de scripts/control.mjs)`);
  return { fallos, avisos };
}

export function exigir(id) {
  const { fallos, avisos } = revisar(id);
  if (avisos.length) console.warn(`Avisos de control para ${id}:\n- ${avisos.join("\n- ")}`);
  if (fallos.length) {
    console.error(`✗ CONTROL: ${id} NO se produce hasta corregir:\n- ${fallos.join("\n- ")}`);
    process.exit(2);
  }
  console.log(`✓ Control ${id}: moneda, neutralidad, forma de hablar y apuesta correctas.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!process.argv[2]) { console.error("Uso: node scripts/control.mjs <ID>"); process.exit(1); }
  exigir(process.argv[2]);
}
