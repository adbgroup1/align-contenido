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
//                "error_evitado": "qué error de investigacion/ERRORES.md podía repetir y cómo lo evita" }
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const PROHIBIDO = [
  [/\bpesos\b|\bMXN\b|MX\$|\bun peso\b/i, "pesos: usa dólares o euros (convierte el dato, con su fecha; si es la función pesos() del código, usa dolares())"],
  [/\b(INEGI|Banxico|CONDUSEF|CONSAR|CNBV|SAT|Afore|CETES|Conasami|Oxxo)\b/i, "referencia que solo se entiende en México"],
  [/\bBuen Fin\b|\bjitomates?\b|\bgod[ií]n(ez)?\b/i, "referencia que solo se entiende en México"],
  [/no manches|\bla neta\b|¿neta|\bchamba\b|un buen de lana|\bqué oso\b|\bcarnal\b|\bguay\b|\bvosotros\b/i, "jerga de un solo país"],
];
const AVISO = [[/\bquincenas?\b|\baguinaldos?\b|\btandas?\b/i, "¿se entiende igual en España y en toda Latinoamérica? Mejor «sueldo», «paga extra», «día de cobro»"]];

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
  for (const k of ["patron", "eleccion", "error_evitado"])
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
  console.log(`✓ Control ${id}: moneda, neutralidad y apuesta correctas.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!process.argv[2]) { console.error("Uso: node scripts/control.mjs <ID>"); process.exit(1); }
  exigir(process.argv[2]);
}
