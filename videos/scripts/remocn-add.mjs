#!/usr/bin/env node
// Copia componentes de remocn (MIT, github.com/Remocn/remocn) dentro del kit, sin pasar por remocn.dev
// (la red de la nube no lo deja). Lee los JSON del registro de un clon del repo de GitHub, resuelve las
// dependencias del registro y reescribe los imports "@/..." a rutas relativas.
//
//   node scripts/remocn-add.mjs number-wheel chat-gpt     # instala en src/remocn/
//   node scripts/remocn-add.mjs --lista caption            # busca nombres que contengan "caption"
//
// El clon va a /tmp/remocn, fijado al commit REMOCN_COMMIT (revisado por Claude el 11 dic 2026).
// Para subir de versión: revisar el código nuevo y cambiar el commit aquí.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const REMOCN_COMMIT = 'dcb684f';
const CLON = process.env.REMOCN_DIR || '/tmp/remocn';
const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DESTINO = path.join(RAIZ, 'src', 'remocn');

function asegurarClon() {
  if (fs.existsSync(path.join(CLON, 'registry-artifacts'))) return;
  execFileSync('git', ['clone', '-q', 'https://github.com/Remocn/remocn.git', CLON], {stdio: 'inherit'});
  execFileSync('git', ['-C', CLON, 'checkout', '-q', REMOCN_COMMIT], {stdio: 'inherit'});
}

const args = process.argv.slice(2);
asegurarClon();
const ART = path.join(CLON, 'registry-artifacts');

if (args[0] === '--lista') {
  const q = (args[1] || '').toLowerCase();
  const nombres = fs.readdirSync(ART).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5));
  console.log(nombres.filter((n) => n.includes(q)).join('\n'));
  process.exit(0);
}
if (!args.length) {
  console.error('Uso: node scripts/remocn-add.mjs <componente> [...]  |  --lista <texto>');
  process.exit(1);
}

const hechos = new Set();
const npm = new Set();
const escritos = [];

function instalar(nombre) {
  if (hechos.has(nombre)) return;
  hechos.add(nombre);
  const p = path.join(ART, `${nombre}.json`);
  if (!fs.existsSync(p)) throw new Error(`No existe el componente «${nombre}» en remocn`);
  const item = JSON.parse(fs.readFileSync(p, 'utf8'));
  for (const d of item.dependencies || []) npm.add(d.replace(/(.)@.*$/, '$1')); // quita la versión: "x@1.2" → "x"
  for (const dep of item.registryDependencies || []) instalar(dep.replace(/^@remocn\//, ''));
  for (const f of item.files || []) {
    const destino = path.join(DESTINO, f.target);
    if (!destino.startsWith(DESTINO + path.sep)) throw new Error(`Ruta fuera de src/remocn: ${f.target}`);
    const contenido = f.content.replace(/(from\s+|import\s*\(\s*)(["'])@\/([^"']+)\2/g, (_, pre, q, ruta) => {
      let rel = path.relative(path.dirname(destino), path.join(DESTINO, ruta));
      if (!rel.startsWith('.')) rel = './' + rel;
      return `${pre}${q}${rel}${q}`;
    });
    fs.mkdirSync(path.dirname(destino), {recursive: true});
    fs.writeFileSync(destino, `// remocn (MIT) · ${nombre} · commit ${REMOCN_COMMIT}\n${contenido}`);
    escritos.push(path.relative(RAIZ, destino));
  }
}

for (const n of args) instalar(n);
console.log(`Escritos ${escritos.length} archivos en src/remocn/:`);
for (const e of escritos) console.log('  ' + e);

const pkg = JSON.parse(fs.readFileSync(path.join(RAIZ, 'package.json'), 'utf8'));
const tengo = {...pkg.dependencies, ...pkg.devDependencies};
const faltan = [...npm].filter((d) => !tengo[d]);
if (faltan.length) console.log(`\nFaltan paquetes npm: ${faltan.join(' ')}\n  npm install ${faltan.join(' ')}`);
