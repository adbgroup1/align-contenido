#!/usr/bin/env node
// REGISTRO DE VARIEDAD. v5 (6 dic, Andrés: «quita todas las reglas, tienen vía libre»): YA NO FRENA NADA.
// Apunta cada vídeo en registro.json para que Resultados cruce estilo/cierre/materia/CTA con las cifras, y AVISA si
// algo se repite. Sale siempre con código 0. Lo de abajo es la historia de las reglas, que ahora son solo avisos.
//
// CONTROL DE VARIEDAD (27 nov). Andrés: «los vídeos son todos iguales… siempre el formato y la manera es la misma,
// y pones la misma pantalla de CTA». Este script lo impide con datos, no con buenas intenciones.
//
//   node scripts/variedad.mjs W49-31 --estilo chat --formato historia --cierre remate --pista lay-back.mp3 --tema mexico
//      → comprueba contra los últimos vídeos de registro.json y, si pasa, lo apunta. Si no pasa, sale con código 2
//        y dice qué cambiar. Producción lo ejecuta ANTES de renderizar; el manager, al aprobar guiones.
//   node scripts/variedad.mjs --ver   → enseña los últimos 10 y el reparto de estilos, cierres y temas.
//
// Reglas (se pueden cambiar aquí si los datos lo piden; apúntalo en investigacion/EXPERIMENTOS.md):
//   (28 nov) Las reglas de repetición de estilo, cierre y pista NO se aplican a lo que está en escala.json (lo que
//   Resultados ha marcado ESCALAR): lo que funciona se repite todo lo que haga falta; lo que no tiene datos, rota.
//   La tarjeta de CTA (como mucho 2 de cada 7) y las cuotas de tema, materia, lección y CTA son de Andrés y se aplican
//   siempre.
//   · el estilo no se repite en ninguno de los 2 vídeos anteriores (salvo --escalar, para escalar a propósito);
//   · en los últimos 7, como mucho 2 del mismo estilo;
//   · el cierre no se repite en el vídeo anterior, y la tarjeta (cierre «tarjeta») como mucho 2 de cada 7;
//   · la pista de música no se repite en los 2 anteriores;
//   · de cada 10, al menos 3 son de tema «general» (para todo hispano) y al menos 5 de «mexico».
//   (28 nov, Andrés: «haz más vídeos de inversión… que no siempre tenga que ser todo de aprender… prueba que algún
//    vídeo no tenga la pantalla de los CTA»). Cuentan solo los vídeos que ya llevan el campo (desde el 28 nov):
//   · --materia inversion|finanzas|vida: de cada 10, al menos 3 de inversión (bolsa, interés compuesto, CETES,
//     fondos indexados, Afore, riesgo, inflación…) y como mucho 6 de finanzas del día a día;
//   · --leccion si|no: de cada 7, al menos 2 sin lección (comedia pura de la vida con dinero, sin enseñar nada);
//   · --cta si|no: «no» = ni tarjeta, ni personaje que lo pida, ni «síguenos»; solo el aviso legal. De cada 7, al
//     menos 2 sin ningún CTA (hipótesis H26);
//   · --formato se apunta pero NO se frena (28 nov, Andrés: «el formato se puede repetir; eso depende de la
//     retroalimentación y de los agentes que analizan»): lo decide Resultados con EXPERIMENTOS.md.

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
  console.error("Uso: node scripts/variedad.mjs <ID> --estilo <e> --cierre <c> --materia inversion|finanzas|vida --leccion si|no --cta si|no [--formato f] [--pista p] [--tema mexico|general] [--escalar]");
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
const diez = [...ult(9).filter((v) => !String(v.fecha).startsWith("antes")), nuevo]; // la regla de temas cuenta desde el 27 nov
if (diez.length >= 10 && diez.filter((v) => v.tema === "general").length < 3) fallos.push("En los últimos 10 hay menos de 3 de tema «general»: este debería serlo.");
const conCampo = (n) => [...previos.filter((v) => v.materia).slice(-(n - 1)), nuevo]; // reglas del 28 nov
const d = conCampo(10), s7 = conCampo(7);
if (d.length >= 4 && d.filter((v) => v.materia === "inversion").length < Math.floor((3 * d.length) / 10))
  fallos.push(`De los últimos ${d.length} solo ${d.filter((v) => v.materia === "inversion").length} son de inversión (mínimo 3 de cada 10): este debería ser de inversión.`);
if (d.length >= 10 && d.filter((v) => v.materia === "finanzas").length > 6) fallos.push("Más de 6 de finanzas del día a día en los últimos 10: haz uno de inversión o de vida.");
if (s7.length >= 4 && s7.filter((v) => v.leccion === "no").length < Math.floor((2 * s7.length) / 7))
  fallos.push("Faltan vídeos sin lección (mínimo 2 de cada 7): este debería ser comedia pura, sin enseñar nada.");
if (s7.length >= 4 && s7.filter((v) => v.cta === "no").length < Math.floor((2 * s7.length) / 7))
  fallos.push("Faltan vídeos sin ningún CTA (mínimo 2 de cada 7, H26): quita la tarjeta y que nadie lo pida; solo el aviso legal.");

if (fallos.length) console.warn(`Avisos de variedad para ${id} (v5: no frenan; decide tú si repetir a propósito):\n- ${fallos.join("\n- ")}`);
reg.videos = [...previos, nuevo];
writeFileSync(RUTA, JSON.stringify(reg, null, 1) + "\n");
console.log(`✓ ${id} apuntado (${nuevo.estilo} · ${nuevo.cierre} · ${nuevo.pista} · ${nuevo.tema}). Apuntado en ${RUTA}.`);
