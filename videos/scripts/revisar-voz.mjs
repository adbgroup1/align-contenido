#!/usr/bin/env node
// Busca cortes en la voz ya generada: sílabas de la frase siguiente colgadas al final, o frases que arrancan ya empezadas.
//   node scripts/revisar-voz.mjs <ID>      → termina con error si encuentra alguno
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, unlinkSync } from "node:fs";
import { join } from "node:path";
import { leerWav, niveles } from "./cortes.mjs";
const id = process.argv[2];
const dir = join("public", "voz", id);
const { escenas } = JSON.parse(readFileSync(join(dir, "voz.json"), "utf8"));
let fallos = 0;
for (const e of escenas) {
  const tmp = join(dir, "_rev.wav");
  const args = ["-v", "error", "-y", "-i", join(dir, e.archivo), "-ac", "1", "-ar", "24000", "-c:a", "pcm_s16le", tmp];
  try { execFileSync("ffmpeg", args); } catch (err) { if (err.code !== "ENOENT") throw err; execFileSync("npx", ["remotion", "ffmpeg", ...args]); }
  const { pcm, hz } = leerWav(readFileSync(tmp));
  if (existsSync(tmp)) unlinkSync(tmp);
  const db = niveles(pcm, hz);
  const habla = [...db].sort((a, b) => a - b)[Math.floor(db.length * 0.8)];
  const fuerte = (v) => v > habla - 14, callado = (v) => v < habla - 26;
  const cola = db.slice(-36); // últimos 180 ms
  let hueco = 0, colgada = false;
  cola.forEach((v) => { if (callado(v)) hueco++; else if (fuerte(v) && hueco >= 6) colgada = true; });
  const arranque = db.slice(3, 6).every(fuerte);
  const cortada = Math.max(...db.slice(-4)) > habla - 24; // aún suena fuerte cuando se acaba el archivo
  const mal = colgada || arranque || cortada;
  if (mal) fallos++;
  console.log(`${mal ? "✗" : "✓"} ${e.id}: entra a ${Math.round(db[3] - habla)} dB, sale a ${Math.round(db.at(-8) - habla)} dB${colgada ? " · SÍLABA COLGADA AL FINAL" : ""}${arranque ? " · ARRANCA YA EMPEZADA" : ""}${cortada ? " · ACABA CORTADA" : ""}`);
}
console.log(fallos ? `${fallos} escena(s) con cortes` : "Sin cortes");
process.exit(fallos ? 1 : 0);
