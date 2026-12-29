// Tira de fotogramas para revisar un vídeo sin renderizarlo entero (reutiliza navegador y paquete; en paralelo).
//   node scripts/tira.mjs <ID> <carpeta_salida> 30,60,110 [escala=0.34] [gl=angle]
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync, rmSync } from "node:fs";
const [id, out, lista, escala = "0.34", gl = "angle"] = process.argv.slice(2);
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: "src/index.ts" });
const chromiumOptions = { gl };
const ejecutable = process.env.CHROMIUM ? { browserExecutable: process.env.CHROMIUM, chromeMode: "chrome-for-testing" } : {};
const browser = await openBrowser("chrome", { chromiumOptions, ...ejecutable });
const composition = await selectComposition({ serveUrl, id, puppeteerInstance: browser, chromiumOptions, logLevel: "error" });
console.log(`${id}: ${composition.durationInFrames} fotogramas`);
const cola = lista.split(",").map(Number);
await Promise.all(Array.from({ length: 4 }, async () => {
  while (cola.length) {
    const frame = cola.shift();
    await renderStill({ serveUrl, composition, frame, output: `${out}/${String(frame).padStart(5, "0")}.png`, scale: Number(escala), puppeteerInstance: browser, chromiumOptions, logLevel: "error", timeoutInMilliseconds: 180000, onBrowserLog: (l) => l.type === "error" && console.log(l.text.slice(0, 300)) });
  }
}));
await browser.close({ silent: true });
