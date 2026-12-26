// Renderiza las láminas del perfil: node scripts/perfil.mjs [filtro]  [carpeta de salida]. Sin carpeta, van a ALIGN/perfil-instagram/, fuera del repo
import { bundle } from "@remotion/bundler";
import { getCompositions, openBrowser, renderStill } from "@remotion/renderer";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
const chromium = "/opt/pw-browsers/chromium";
const nav = existsSync(chromium) ? { browserExecutable: chromium, chromeMode: "chrome-for-testing" } : {};
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const puppeteerInstance = await openBrowser("chrome", nav);
const comps = (await getCompositions(serveUrl, { puppeteerInstance, ...nav })).filter((c) => c.id.startsWith("PERFIL-") && c.id.includes(process.argv[2] ?? ""));
const cola = comps.flatMap((c) => Array.from({ length: c.durationInFrames }, (_, frame) => ({ c, frame })));
const obrero = async () => {
  for (let x = cola.shift(); x; x = cola.shift()) {
    const dir = path.resolve(process.argv[3] ?? "../../perfil-instagram", x.c.id.replace("PERFIL-", ""));
    mkdirSync(dir, { recursive: true });
    await renderStill({ composition: x.c, serveUrl, frame: x.frame, output: path.join(dir, `${String(x.frame + 1).padStart(2, "0")}.jpg`), imageFormat: "jpeg", jpegQuality: 92, puppeteerInstance, ...nav });
  }
};
await Promise.all([obrero(), obrero(), obrero()]);
await puppeteerInstance.close({ silent: true });
console.log("listo");
