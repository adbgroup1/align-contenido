// Manda a Andrés el correo de un vídeo con un enlace que se REPRODUCE en el móvil.
//   cd videos && node scripts/aviso-video.mjs <semana> <ID> "<título>" "<día en que sale>"
// El enlace de raw.githubusercontent se descarga en vez de abrirse. Por eso hace una copia ligera
// (media/<semana>/<ID>-movil.mp4, 720p, menos de 19 MB), la sube y enlaza a jsDelivr con el commit exacto.
// Ese enlace es SOLO para el correo: en Notion y Metricool va siempre el vídeo original.
import {execFileSync as x} from 'node:child_process';
import {existsSync, statSync} from 'node:fs';
import path from 'node:path';

const [semana, id, titulo, dia] = process.argv.slice(2);
if (!dia) { console.error('Uso: node scripts/aviso-video.mjs <semana> <ID> "<título>" "<día>"'); process.exit(1); }
const url = process.env.AVISO_URL;
if (!url) { console.error('Falta AVISO_URL: no se manda nada.'); process.exit(1); }
const repo = path.resolve(import.meta.dirname, '../..');
const git = (...a) => x('git', a, {cwd: repo, encoding: 'utf8'}).trim();
const rel = `media/${semana}/${id}-movil.mp4`;
const original = path.join(repo, `media/${semana}/${id}.mp4`), copia = path.join(repo, rel);
if (!existsSync(original)) { console.error(`No existe ${original}`); process.exit(1); }

for (const crf of [25, 29, 33]) {
  x('npx', ['remotion', 'ffmpeg', '-y', '-loglevel', 'error', '-i', original, '-vf', 'scale=720:-2', '-c:v', 'libx264', '-crf', String(crf),
    '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', copia], {cwd: path.join(repo, 'videos'), stdio: 'inherit'});
  if (statSync(copia).size < 19e6) break;
}
if (statSync(copia).size >= 19e6) { console.error('La copia pasa de 19 MB: jsDelivr no la sirve.'); process.exit(1); }

git('add', '--', rel);
if (git('diff', '--cached', '--name-only', '--', rel)) git('commit', '-q', '-m', `copia para el móvil: ${id}`, '--', rel);
for (let i = 0; ; i++) {
  try { git('push', '-q', 'origin', 'HEAD:main'); break; }
  catch (e) { if (i === 3) throw e; git('pull', '-q', '--rebase', '--autostash', 'origin', 'main'); }
}
const enlace = `https://cdn.jsdelivr.net/gh/adbgroup1/align-contenido@${git('rev-parse', 'HEAD')}/${rel}`;
const texto = `ALIGN: «${titulo}» sale ${dia}\nToca para ver el vídeo:\n${enlace}\n\nSi no te gusta, dilo; si no dices nada, se publica.`;
const r = await fetch(url, {method: 'POST', headers: {'Content-Type': 'text/plain'}, body: texto});
const resp = (await r.text()).trim();
console.log(enlace); console.log('Correo:', resp.slice(0, 80));
if (resp !== 'ok') process.exit(1);
