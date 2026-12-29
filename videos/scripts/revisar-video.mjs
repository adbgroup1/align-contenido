#!/usr/bin/env node
// UN ESPECTADOR AJENO (28 dic). Gemini ve y oye un vídeo nuestro sin saber nada del guion y dice qué ha entendido.
// Es una ayuda para la revisión de fallos de GUIA.md: NO pone nota ni aprueba. Lo compara quien ha hecho el vídeo.
//   node scripts/revisar-video.mjs ../media/2026-W53/W53-14.mp4
// Salida: el informe por pantalla. Código 3 = Gemini no disponible (sigue el plan B de align-produccion).
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

let ruta = process.argv[2];
if (!ruta) { console.error("Uso: node scripts/revisar-video.mjs <ruta del mp4>"); process.exit(1); }
const KEY = process.env.GEMINI_API_KEY;
if (!KEY) { console.log("GEMINI NO DISPONIBLE: falta GEMINI_API_KEY"); process.exit(3); }
const pesa = (r) => statSync(r).size / 1048576;
if (pesa(ruta) > 14) { // por esta vía Gemini admite 14 MB: se le manda una copia ligera del mismo vídeo
  const ligero = join(mkdtempSync(join(tmpdir(), "rev-")), "ligero.mp4");
  execFileSync("npx", ["remotion", "ffmpeg", "-y", "-i", ruta, "-vf", "scale=540:-2", "-c:v", "libx264", "-crf", "30", "-c:a", "aac", "-b:a", "128k", ligero], { stdio: "ignore" });
  ruta = ligero;
}
if (pesa(ruta) > 14) { console.log(`GEMINI NO DISPONIBLE: el vídeo pesa ${pesa(ruta).toFixed(1)} MB y el máximo por esta vía son 14`); process.exit(3); }

const PROMPT = `Eres una persona de 28 años que ve vídeos en el móvil. No sabes de finanzas ni conoces este canal. Mira y escucha
este vídeo entero UNA vez y contesta con sinceridad, sin halagos. Si algo no lo sabes, dilo. Responde SOLO un JSON en español:
{
 "que_cuenta": "la historia en dos frases, como se la contarías a un amigo",
 "me_pasa_a_mi": "¿te ha pasado o te importa? por qué",
 "personajes": [{"quien": string, "se_entiende_quien_es_al_aparecer": boolean, "por_que": string}],
 "voz_lee_la_pantalla": {"si_o_no": "si|no", "frases": [string]},
 "cifras_que_dice_la_voz": [string],
 "voz_suena": {"natural_o_apagada": string, "momentos_planos_s": [number]},
 "palabras_cortadas": [{"segundo": number, "que_se_oye": "palabra o sílaba que empieza tarde, acaba de golpe o sale pegada a la siguiente; lista vacía si ninguna"}],
 "sorpresa": {"segundo": number|null, "que_pasa": string},
 "algo_te_hizo_gracia": string,
 "segundo_en_que_te_irias": number|null, "por_que_te_irias": string,
 "se_lo_mandarias_a": string
}`;

const BASE = "https://generativelanguage.googleapis.com/v1beta";
const datos = readFileSync(ruta).toString("base64");
const modelos = [...new Set([process.env.GEMINI_MODEL ?? "gemini-3.8-flash", "gemini-flash-latest", "gemini-flash-lite-latest"])];
for (const modelo of modelos) {
  for (const espera of [0, 20000]) {
    if (espera) await new Promise((r) => setTimeout(r, espera));
    try {
      const r = await fetch(`${BASE}/models/${modelo}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": KEY },
        signal: AbortSignal.timeout(180000),
        body: JSON.stringify({
          contents: [{ parts: [{ inline_data: { mime_type: "video/mp4", data: datos } }, { text: PROMPT }] }],
          generationConfig: { responseMimeType: "application/json", temperature: 0.4 },
        }),
      });
      if (!r.ok) {
        console.error(`  ${modelo}: ${r.status} ${(await r.text()).slice(0, 160).replace(/\s+/g, " ")}`);
        if ([400, 403, 404, 429].includes(r.status)) break; // otro modelo
        continue;
      }
      const txt = (await r.json()).candidates?.[0]?.content?.parts?.map((p) => p.text).join("") ?? "";
      console.log(`Espectador: ${modelo}\n${JSON.stringify(JSON.parse(txt), null, 1)}`);
      process.exit(0);
    } catch (e) {
      console.error(`  ${modelo}: ${e.message}`);
    }
  }
}
console.log("GEMINI NO DISPONIBLE: sigue con el plan B");
process.exit(3);
