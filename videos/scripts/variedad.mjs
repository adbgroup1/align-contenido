#!/usr/bin/env node
// REGISTRO DE VARIEDAD. NO FRENA: apunta cada vídeo en registro.json, para que Resultados cruce estilo, cierre, materia y CTA
// con las cifras, y AVISA si algo se repite. Sale siempre con código 0. El que frena es control.mjs.
//
//   node scripts/variedad.mjs W53-07 --estilo chat --formato historia --cierre remate --pista lay-back.mp3 \
//        --materia inversion|finanzas|vida --leccion si|no --cta si|no
//   node scripts/variedad.mjs --ver   → los últimos 10 y el reparto de estilos, cierres y materias.
//
// Avisa si: el estilo está en uno de los 2 anteriores o ya van 2 en 7; el cierre es el del vídeo anterior; hay más de 2
// tarjetas de CTA en 7; la pista sonó en los 2 anteriores; o de los últimos 7 menos de 3 son de inversión o más de 2 de finanzas
// del día a día (reparto de Alain, GUIA.md). Lo que está en escala.json (ESCALAR) se puede repetir sin aviso.

import { existsSync, readFileSync, writeFileSync } from "node:fs";

const RUTA = "registro.json";
const reg = existsSync(RUTA) ? JSON.parse(readFileSync(RUTA, "utf8")) : { videos: [] };
const args = process.argv.slice(2);
const val = (k) => (args.includes(`--${k}`) ? args[args.indexOf(`--${k}`) + 1] : undefined);

const ESTILOS = ["chat", "notas", "banco", "ticket", "noticiero", "rpg", "split", "buscador", "libreta", "collage", "documental", "cinetica", "ranking", "grafica", "meme", "telenovela", "blob", "carrusel", "3d", "objetos", "otro"];
const CIERRES = ["remate", "bucle", "personaje", "pregunta", "comentario", "serie", "tarjeta", "silencio", "guardar"];

if (args.includes("--ver")) {
  const ult = reg.videos.slice(-10);
  console.table(ult.map((v) => ({ id: v.id, estilo: v.estilo, formato: v.formato, cierre: v.cierre, pista: v.pista, tema: v.tema, materia: v.materia ?? "", leccion: v.leccion ?? "", cta: v.cta ?? "" })));
  const cuenta = (k) => Object.entries(ult.reduce((a, v) => ((a[v[k]] = (a[v[k]] ?? 0) + 1), a), {})).map(([x, n]) => `${x} ${n}`).join(" · ");
  console.log(`Estilos: ${cuenta("estilo")}\nCierres: ${cuenta("cierre")}\nTemas: ${cuenta("tema")}\nMaterias: ${cuenta("materia")}\nLección: ${cuenta("leccion")}\nCTA: ${cuenta("cta")}`);
  process.exit(0);
}

const id = args[0];
const nuevo = { id, estilo: val("estilo"), formato: val("formato") ?? "", cierre: val("cierre"), pista: val("pista") ?? "ninguna", tema: val("tema") ?? "general", materia: val("materia"), leccion: val("leccion"), cta: val("cta"), fecha: new Date().toISOString().slice(0, 10) };
if (!id || !nuevo.estilo || !nuevo.cierre) {
  console.error("Uso: node scripts/variedad.mjs <ID> --estilo <e> --cierre <c> --materia inversion|finanzas|vida --leccion si|no --cta si|no [--formato f] [--pista p] [--tema general] [--escalar]");
  process.exit(1);
}
if (!["inversion", "finanzas", "vida"].includes(nuevo.materia) || !["si", "no"].includes(nuevo.leccion) || !["si", "no"].includes(nuevo.cta))
  console.warn("Aviso: conviene apuntar --materia inversion|finanzas|vida, --leccion si|no y --cta si|no para que Resultados los cruce.");
if (!ESTILOS.includes(nuevo.estilo)) console.warn(`Estilo nuevo «${nuevo.estilo}»: añádelo a ESTILOS y a KIT.md si se queda.`);
if (!CIERRES.includes(nuevo.cierre)) console.warn(`Cierre nuevo «${nuevo.cierre}»: añádelo a CIERRES si se queda.`);

const ESCALA = existsSync("escala.json") ? JSON.parse(readFileSync("escala.json", "utf8")) : {};
const escala = (k, v) => (ESCALA[k] ?? []).some((e) => (typeof e === "string" ? e : e.valor) === v);
const libre = { estilo: args.includes("--escalar") || escala("estilo", nuevo.estilo), cierre: escala("cierre", nuevo.cierre), pista: escala("pista", nuevo.pista) };
for (const k of ["estilo", "cierre", "pista"]) if (escala(k, nuevo[k])) console.log(`↗ ${k} «${nuevo[k]}» está en ESCALAR (escala.json): se puede repetir.`);
const previos = reg.videos.filter((v) => v.id !== id);
const ult = (n) => previos.slice(-n);
const fallos = [];
if (!libre.estilo && ult(2).some((v) => v.estilo === nuevo.estilo))
  fallos.push(`El estilo «${nuevo.estilo}» ya está en uno de los 2 anteriores (${ult(2).map((v) => `${v.id}: ${v.estilo}`).join(", ")}). Cambia de estilo o usa --escalar si es a propósito (apúntalo en la hipótesis).`);
if (!libre.estilo && ult(6).filter((v) => v.estilo === nuevo.estilo).length >= 2) fallos.push(`Ya hay 2 vídeos «${nuevo.estilo}» en los últimos 7.`);
if (!libre.cierre && ult(1).some((v) => v.cierre === nuevo.cierre)) fallos.push(`El cierre «${nuevo.cierre}» es el mismo que el del vídeo anterior.`);
if (nuevo.cierre === "tarjeta" && ult(6).filter((v) => v.cierre === "tarjeta").length >= 2) fallos.push("Ya hay 2 tarjetas de CTA en los últimos 7: cierra con remate, bucle, personaje, pregunta o comentario.");
if (nuevo.pista !== "ninguna" && !libre.pista && ult(2).some((v) => v.pista === nuevo.pista)) fallos.push(`La pista «${nuevo.pista}» sonó en uno de los 2 anteriores.`);
if (nuevo.tema !== "general") fallos.push("El tema tiene que ser «general»: nada que solo se entienda en un país.");
const conCampo = (n) => [...previos.filter((v) => v.materia).slice(-(n - 1)), nuevo];
const s7 = conCampo(7);
const de = (m) => s7.filter((v) => v.materia === m).length;
if (s7.length >= 7 && de("inversion") < 3) fallos.push(`Solo ${de("inversion")} de los últimos 7 son de inversión (el reparto de Alain pide unos 4).`);
if (s7.length >= 7 && de("finanzas") > 2) fallos.push("Más de 2 de finanzas del día a día en los últimos 7: haz uno de inversión o de actualidad.");

if (fallos.length) console.warn(`Avisos de variedad para ${id} (no frenan; decide tú si repetir a propósito):\n- ${fallos.join("\n- ")}`);
reg.videos = [...previos, nuevo];
writeFileSync(RUTA, JSON.stringify(reg, null, 1) + "\n");
console.log(`✓ ${id} apuntado (${nuevo.estilo} · ${nuevo.cierre} · ${nuevo.pista} · ${nuevo.tema}). Apuntado en ${RUTA}.`);
